#!/usr/bin/env python3
"""
Convenience launcher for the standalone Plant Disease Detection module.

Usage:
  python run_standalone.py            # Starts backend service on port 5001
  python run_standalone.py --test     # Runs verification test suite against backend
  python run_standalone.py --all      # Starts both backend and frontend concurrently
"""

import os
import sys
import time
import subprocess

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.join(ROOT_DIR, "backend")
FRONTEND_DIR = os.path.join(ROOT_DIR, "frontend")

def run_backend():
    print("🌾 Starting Plant Disease Detection Backend on http://localhost:5001...")
    env = os.environ.copy()
    env["PYTHONPATH"] = BACKEND_DIR
    subprocess.run([sys.executable, os.path.join(BACKEND_DIR, "app.py")], cwd=BACKEND_DIR, env=env)

def run_tests():
    print("🧪 Running Standalone Verification Tests...")
    test_script = os.path.join(BACKEND_DIR, "test_api.py")
    res = subprocess.run([sys.executable, test_script], cwd=BACKEND_DIR)
    sys.exit(res.returncode)

def run_all():
    print("🌾 Starting Plant Disease AI (Backend + Frontend)...")
    env = os.environ.copy()
    env["PYTHONPATH"] = BACKEND_DIR
    backend_proc = subprocess.Popen([sys.executable, os.path.join(BACKEND_DIR, "app.py")], cwd=BACKEND_DIR, env=env)
    time.sleep(2)
    frontend_proc = subprocess.Popen(["npm", "run", "dev"], cwd=FRONTEND_DIR, shell=True)

    print("\n✅ Services running:")
    print("   📡 Backend API:  http://localhost:5001")
    print("   💻 Frontend Web: http://localhost:5174 (or configured Vite port)")
    print("   Press Ctrl+C to stop.\n")

    try:
        while True:
            time.sleep(1)
            if backend_proc.poll() is not None or frontend_proc.poll() is not None:
                break
    except KeyboardInterrupt:
        pass
    finally:
        print("\n🛑 Shutting down services...")
        backend_proc.terminate()
        frontend_proc.terminate()
        backend_proc.wait()
        frontend_proc.wait()
        print("Done.")

if __name__ == "__main__":
    if "--test" in sys.argv:
        run_tests()
    elif "--all" in sys.argv:
        run_all()
    else:
        run_backend()
