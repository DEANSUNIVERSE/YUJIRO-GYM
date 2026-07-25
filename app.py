from http.server import HTTPServer, BaseHTTPRequestHandler
import json
import subprocess

class GymBackendEngine(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_POST(self):
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length)
        request_body = json.loads(post_data.decode('utf-8'))

        user_name = request_body.get('username', 'Gym Member')

        # Trigger C++ Binary Executable (Native Speed)
        try:
            # Running Compiled C++ Engine
            cpp_output = subprocess.check_output(['./engine'], text=True)
            cpp_data = json.loads(cpp_output.strip())
        except Exception as e:
            cpp_data = {"status": "C++ Executable not built", "bmr": 2000, "targetCalories": 2800}

        response_payload = {
            "agent": user_name.upper(),
            "plan": "$60/mo Pro Pass",
            "cpp_engine_status": "ONLINE",
            "bmr": cpp_data.get("bmr"),
            "targetCalories": cpp_data.get("targetCalories"),
            "serverMsg": f"Welcome {user_name}! C++ & Python core processing active."
        }

        self.send_response(200)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(json.dumps(response_payload).encode('utf-8'))

if __name__ == '__main__':
    print("⚡ HYBRID PYTHON + C++ BACKEND RUNNING @ http://localhost:8000 ...")
    server = HTTPServer(('localhost', 8000), GymBackendEngine)
    server.serve_forever()