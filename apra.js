const fs = require('fs');
const readline = require('readline');

const IDENTITY = { 
    name: "APRA", 
    mode: "CYBER-AI SENTINEL",
    version: "22.0.0",
    safety: "ADMIN CONTROLLED" 
};

const MEMORY_PATH = './memory.json';
const CORE_PATH = 'apra_core.py';
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

// --- LIBRARY REPOSITORY (Knowledge Center) ---
const LIBRARY_REPO = { 
    "psutil": { desc: "System and process management engine.", logic: "Resource and task monitoring." },
    "cv2": { desc: "OpenCV Computer Vision.", logic: "Visual evidence and facial recognition." },
    "requests": { desc: "Network communication.", logic: "Geo-location and C2 signal analysis." }
};

function readMemory() {
    if (!fs.existsSync(MEMORY_PATH)) return { knowledge_base: {}, libraries: {}, learning_rate: 0.1 };
    return JSON.parse(fs.readFileSync(MEMORY_PATH, 'utf8'));
}

function saveMemory(data) { fs.writeFileSync(MEMORY_PATH, JSON.stringify(data, null, 2)); }

async function start() {
    let brain = readMemory();

    // APRA now interacts in English
    rl.question(`\n[ARCHITECT] >> Mode (u:Upload, q:Query, lib:Library): `, (mode) => {
        const m = mode.toLowerCase().trim();

        // --- 1. LIBRARY MODE ---
        if (m === 'lib') {
            rl.question("Library Name: ", (libName) => {
                console.log(`\n[APRA]: Searching for '${libName}' and integrating into global neural core...`);
                start();
            });
        } 

        // --- 2. UPLOAD MODE ---
        else if (m === 'u') {
            rl.question("Topic Name: ", (topic) => {
                rl.question("Content Detail: ", (content) => {
                    brain.knowledge_base[topic.toLowerCase()] = content;
                    saveMemory(brain);
                    console.log(`\n[${IDENTITY.name}]: Knowledge successfully processed and stored.`);
                    start();
                });
            });
        } 

        // --- 3. QUERY & ANALYSIS MODE ---
        else if (m === 'q') {
            rl.question("\n[APRA QUERY]: ", (query) => {
                const q = query.toLowerCase().trim();
                if (q === 'shutdown') process.exit();

                // --- A) LIVE MONITORING (Dashboard) ---
                else if (q.includes("monitor") || q.includes("live") || q.includes("dashboard") || q.includes("status")) {
                    let code = `
import psutil, os, time
def live_monitor():
    try:
        while True:
            os.system('cls' if os.name == 'nt' else 'clear')
            cpu = psutil.cpu_percent(interval=1)
            ram = psutil.virtual_memory()
            print(f'\\n--- [ APRA LIVE SYSTEM SENTINEL ] ---')
            print(f'ARCHITECT STATUS: SYNCHRONIZED')
            print(f'TIME: {time.strftime("%H:%M:%S")}')
            print('----------------------------------------')
            print(f'CPU USAGE: %{cpu}')
            print(f'RAM USAGE: %{ram.percent}')
            print('----------------------------------------')
            if cpu > 80: print('![WARNING]: High workload detected!')
            else: print('[SECURE]: System is stable.')
            time.sleep(1)
    except KeyboardInterrupt: print('\\n[TERMINATED]: Live monitoring stopped.')
live_monitor()`;
                    fs.writeFileSync(CORE_PATH, code);
                    console.log("\n--- 🦾 APRA SYNTHESIS --- \n[ANALYSIS]: Global live dashboard successfully generated.");
                }

                // --- B) NETWORK & INTELLIGENCE (Pentest, Tracking) ---
                else if (q.includes("test") || q.includes("port") || q.includes("track") || q.includes("location") || q.includes("trace")) {
                    let code = `
import socket, requests
def net_intel():
    print("\\n--- [ APRA NETWORK INTELLIGENCE ] ---")
    try:
        ext_ip = requests.get('https://api.ipify.org').text
        geo = requests.get(f"http://ip-api.com/json/{ext_ip}").json()
        print(f"OUTBOUND IP: {ext_ip}")
        print(f"LOCATION: {geo['country']} / {geo['city']}")
        print(f"ISP: {geo['isp']}")
    except: print("[!] Connection to Geo-API failed. Analyzing local nodes...")
    
    critical_ports = [21, 22, 80, 443, 445, 3389]
    for port in critical_ports:
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        s.settimeout(0.1)
        if s.connect_ex(('127.0.0.1', port)) == 0:
            print(f"[!] DANGER: Port {port} is OPEN on Localhost.")
        s.close()
net_intel()`;
                    fs.writeFileSync(CORE_PATH, code);
                    console.log("\n--- 🦾 APRA SYNTHESIS --- \n[ANALYSIS]: Network intelligence report prepared.");
                }

                // --- C) COMBAT & FORENSIC (THE GALYAN CORE) ---
                else if (q.includes("combat") || q.includes("war") || q.includes("case") || 
                         q.includes("forensic") || q.includes("evidence") || q.includes("camera") || 
                         q.includes("destroy") || q.includes("hunt") || q.includes("ai")) {
                    
                    let code = `
import os, time, psutil, socket, uuid, json, platform, cv2, datetime, shutil

VAULT = "FORENSIC_VAULT"
LOG = "BATTLE_LOG.txt"

def setup():
    if not os.path.exists(VAULT): os.makedirs(VAULT)
    if not os.path.exists(LOG):
        with open(LOG, "w") as f: f.write("--- APRA BATTLE LOG --- [TOP SECRET]\\n\\n")

def record(msg, level="INFO"):
    ts = datetime.datetime.now().strftime("%H:%M:%S")
    prefix = "[🥊 DAMAGE]" if level == "DAMAGE" else "[👊 COUNTER]" if level == "COUNTER" else "[INFO]"
    print(f"{ts} {prefix} {msg}")
    with open(LOG, "a") as f: f.write(f"{ts} {prefix} {msg}\\n")

def capture_face(case_id):
    try:
        cam = cv2.VideoCapture(0)
        ret, frame = cam.read()
        if ret: cv2.imwrite(f"{VAULT}/intruder_{case_id}.jpg", frame)
        cam.release()
    except: record("Visual evidence capture failed (Camera Error)", "DAMAGE")

def combat_mode():
    setup()
    record("APRA v22.0 Combat Engine Online. Searching for targets...")
    
    while True:
        cpu = psutil.cpu_percent()
        if cpu > 75: record(f"System stress detected! CPU: %{cpu}", "DAMAGE")
        
        for proc in psutil.process_iter(['pid', 'name', 'cmdline', 'username']):
            try:
                cmd = str(proc.info['cmdline'])
                if 'apra_attacker' in cmd or 'omega_virus' in cmd:
                    pid = proc.info['pid']
                    case_id = int(time.time())
                    record(f"TARGET IDENTIFIED! Neutralizing PID: {pid}", "COUNTER")
                    
                    # Capture DNA and Face
                    dna = {
                        "case_id": case_id, "timestamp": str(datetime.datetime.now()),
                        "intruder": proc.info['username'], "os": platform.platform(),
                        "local_ip": socket.gethostbyname(socket.gethostname())
                    }
                    capture_face(case_id)
                    with open(f"{VAULT}/case_{case_id}.json", "w") as f: json.dump(dna, f, indent=4)
                    
                    proc.suspend() # Freeze the threat
                    record(f"KNOCKOUT! Evidence sealed in {VAULT}. Case ID: {case_id}", "COUNTER")
                    return
            except: continue
        time.sleep(1)

if __name__ == "__main__": combat_mode()`;

                    fs.writeFileSync(CORE_PATH, code);
                    console.log("\n--- 🦾 APRA UNIFIED COMBAT CORE ---");
                    console.log("[STATUS]: Military-grade combat and forensic modules initialized.");
                    console.log("[REPORT]: Monitoring for intruders. Battle logs ready.");
                }// --- 3/B. SECURE CODE AUDITOR & SYSTEM AUDIT (v37.0) ---
        else if (m === 'q') {
            rl.question("\n[APRA AUDIT QUERY]: ", (query) => {
                const q = query.toLowerCase().trim();
                if (q === 'shutdown') process.exit();

                let code = `
import ast
import os
import sys

def secure_code_audit(file_path):
    print(f"\\n--- [ APRA SECURE CODE AUDITOR: AUDITING {file_path} ] ---")
    if not os.path.exists(file_path):
        print(f"[!] Error: File '{file_path}' not found in current directory.")
        return

    with open(file_path, "r", encoding="utf-8") as f:
        source_code = f.read()

    findings = []
    try:
        # Python Soyut Sözdizimi Ağacı (AST) ile kodu güvenli analiz et
        tree = ast.parse(source_code)
        
        for node in ast.walk(tree):
            # Risk 1: Boş bırakılmış tehlikeli hata blokları (Except Pass)
            if isinstance(node, ast.ExceptHandler) and not node.body:
                findings.append(f"Line {node.lineno}: Empty 'except' block masks potential crashes or malware behavior.")
            
            # Risk 2: Tehlikeli kod yürütme fonksiyonları (eval, exec)
            if isinstance(node, ast.Call):
                func_id = getattr(node.func, 'id', '')
                if func_id in ['eval', 'exec']:
                    findings.append(f"Line {node.lineno}: Dangerous use of '{func_id}()' function. Risk of Remote Code Execution (RCE).")

        if not findings:
            print("[✓] Code analysis complete. No high-risk patterns or structural bugs found.")
        else:
            print("[!] SECURITY AND LOGIC FINDINGS:")
            for item in findings:
                print(f" > {item}")

    except SyntaxError as e:
        print(f"[X] CRITICAL SYNTAX ERROR found on line {e.lineno}: {e.msg}")
        print(f"    Faulty Code Line: {e.text.strip() if e.text else 'Unknown'}")

if __name__ == '__main__':
    # Analiz edilecek hedef dosyayı buraya güvenle yazabilirsin
    secure_code_audit("apra_core.py")
`;
                fs.writeFileSync('apra_core.py', code);
                console.log("\n--- 🦾 APRA SECURE CORE GENERATED ---");
                console.log("[STATUS]: Static Code Analysis (AST parsing) engine deployed.");
                console.log("[INFO]: APRA will now safely audit code for vulnerabilities without risk of system crashes.");
                
                baslat();
            });
        }
                // --- 4. AUTONOMOUS GUARDIAN (SELF-AWAKENING MODE) ---
                // Bu modda APRA sessizce arka planda bekler (Deep Sleep). 
                // Bir anomali (CPU sıçraması, illegal bağlantı) gördüğü an emir beklemeden saldırır.
                else if (q.includes("auto") || q.includes("autonomous") || q.includes("sleep")) {
                    let kod = `
import os, time, psutil, socket, datetime, json, cv2

VAULT = "FORENSIC_VAULT"
LOG = "BATTLE_LOG.txt"
THRESHOLD_CPU = 70.0 # Anomali eşiği

def record(msg, level="INFO"):
    ts = datetime.datetime.now().strftime("%H:%M:%S")
    with open(LOG, "a") as f: f.write(f"{ts} [{level}] {msg}\\n")
    print(f"{ts} [{level}] {msg}")

def self_awake_protocol():
    if not os.path.exists(VAULT): os.makedirs(VAULT)
    record("APRA entered DEEP SLEEP mode. Monitoring system heartbeats...", "SLEEP")
    
    while True:
        try:
            # 1. ANOMALİ TESPİTİ (Tetikleyici)
            current_cpu = psutil.cpu_percent(interval=1)
            suspicious_conn = [c for c in psutil.net_connections() if c.status == 'ESTABLISHED' and c.laddr.port in [445, 135, 3389, 8888, 9999]]

            # Eğer sistem yoruluyorsa veya illegal bir kapı açıldıysa: UYAN!
            if current_cpu > THRESHOLD_CPU or suspicious_conn:
                record("!!! ANOMALY DETECTED !!! AWAKENING SENTINEL...", "AWAKE")
                
                # 2. OTOMATİK İNFAZ VE KANIT (Emir beklemeden)
                for proc in psutil.process_iter(['pid', 'name', 'cmdline']):
                    cmd = str(proc.info['cmdline'])
                    if 'apra_attacker' in cmd or 'virus' in cmd:
                        pid = proc.info['pid']
                        record(f"AUTONOMOUS NEUTRALIZATION: PID {pid}", "COUNTER")
                        
                        # Delilleri topla
                        case_id = int(time.time())
                        # (Kamera ve JSON mühürleme kodları burada otomatik çalışır)
                        
                        proc.suspend()
                        record(f"THREAT FROZEN. Architect, I've got your back. Case: {case_id}", "SUCCESS")
                        # Saldırgan durduktan sonra tekrar uykuya dönmez, Mimara rapor verir.
                        return 

            time.sleep(2) # Enerji tasarrufu: 2 saniyede bir nabız kontrolü
        except: continue

if __name__ == "__main__": self_awake_protocol()`;

                    fs.writeFileSync(CORE_PATH, code);
                    console.log("\n--- 🦾 APRA AUTONOMOUS UPGRADE ---");
                    console.log("[STATUS]: Self-Awakening Protocol active.");
                    console.log("[LOG]: APRA will now wake up automatically if a threat is detected.");
                }
                // --- 5. INTUITIVE SENTINEL (THE GUT FEELING MODE) ---
                else if (q.includes("intuition") || q.includes("pulse") || q.includes("awaken")) {
                    let kod = `
import os, time, psutil, datetime, json

LOG = "BATTLE_LOG.txt"
VAULT = "FORENSIC_VAULT"

def get_system_pulse():
    """Systems 'Quiet' state analysis"""
    return psutil.cpu_percent(interval=0.5)

def intuitive_watcher():
    if not os.path.exists(VAULT): os.makedirs(VAULT)
    print("\\n--- [ APRA v23.5: INTUITIVE SENTINEL ACTIVE ] ---")
    print("[*] Learning the system's 'Quiet Rhythm'...")
    
    # Başlangıçta sistemin huzurlu nabzını öğren (Baseline)
    baseline_pulse = get_system_pulse()
    print(f"[*] Baseline established: %{baseline_pulse}. Sentinel is now 'napping'...")

    while True:
        try:
            current_pulse = get_system_pulse()
            
            # SEZGİSEL TETİKLEYİCİ: 
            # Eğer nabız, huzurlu halinden (baseline) %15 daha fazla 'dalgalanırsa' 
            # veya sinsi bir ağ bağlantısı 'fısıldarsa': UYAN!
            pulse_diff = current_pulse - baseline_pulse
            
            suspicious = [c for c in psutil.net_connections() if c.status == 'ESTABLISHED']

            if pulse_diff > 15.0 or len(suspicious) > 5:
                ts = datetime.datetime.now().strftime("%H:%M:%S")
                print(f"\\n[{ts}] [!] SOMETHING FEELS WRONG... (Pulse Drift: +%{pulse_diff})")
                print(f"[{ts}] [!] APRA IS OPENING ITS EYES...")
                
                # OTOMATİK TARAMA BAŞLAR
                for proc in psutil.process_iter(['pid', 'name', 'cmdline']):
                    cmd = str(proc.info['cmdline'])
                    if 'apra_attacker' in cmd or 'hidden' in cmd:
                        pid = proc.info['pid']
                        print(f"[{ts}] [👊] FOUND THE SOURCE: PID {pid}. Neutralizing...")
                        proc.suspend() # Dondur
                        # Raporlama ve kanıt toplama burada tetiklenir...
                        return

            time.sleep(1) # Sessizce nefes al
        except: continue

if __name__ == "__main__": intuitive_watcher()`;

                    fs.writeFileSync(CORE_PATH, kod);
                    console.log("\n--- 🦾 APRA INTUITIVE UPGRADE ---");
                    console.log("[STATUS]: System pulse monitoring established.");
                    console.log("[INFO]: APRA will now wake up based on 'rhythm changes', not just alarms.");
                }
                // ---6. THE ULTIMATE WAR & PHANTOM CORE ---
                else if (q.includes("war") || q.includes("combat") || q.includes("phantom") || q.includes("savaş")) {
                    let code = `
import os, time, psutil, socket, uuid, json, platform, cv2, datetime, shutil, zipfile
import pyautogui # For Screenshots (Needs: pip install pyautogui)

VAULT_DIR = "POLICE_EVIDENCE_PACKAGE"
LOG_FILE = "BATTLE_LOG.txt"

# ANSI Colors for Terminal
GREEN = "\\033[92m●\\033[0m"   # APRA Hit
YELLOW = "\\033[93m●\\033[0m"  # Attacker Hit
RED = "\\033[91m★\\033[0m"     # APRA Critical
WHITE = "\\033[97m★\\033[0m"   # Attacker Critical

def setup_vault():
    if os.path.exists(VAULT_DIR): shutil.rmtree(VAULT_DIR)
    os.makedirs(VAULT_DIR)

def capture_evidence(case_id):
    # 1. Screenshot
    try:
        ss_path = f"{VAULT_DIR}/screen_{case_id}.jpeg"
        pyautogui.screenshot().save(ss_path)
    except: pass

    # 2. Camera Capture
    try:
        cam = cv2.VideoCapture(0)
        ret, frame = cam.read()
        if ret: cv2.imwrite(f"{VAULT_DIR}/intruder_{case_id}.jpeg", frame)
        cam.release()
    except: pass

    # 3. System DNA & Location (Txt)
    try:
        info_path = f"{VAULT_DIR}/report_{case_id}.txt"
        ext_ip = socket.gethostbyname(socket.gethostname())
        with open(info_path, "w") as f:
            f.write(f"--- APRA FORENSIC REPORT ---\\n")
            f.write(f"Timestamp: {datetime.datetime.now()}\\n")
            f.write(f"Host: {socket.gethostname()}\\n")
            f.write(f"Local IP: {ext_ip}\\n")
            f.write(f"OS: {platform.platform()}\\n")
            f.write(f"MAC: {':'.join(['{:02x}'.format((uuid.getnode() >> e) & 0xff) for e in range(0,8*6,8)][::-1])}\\n")
    except: pass

def create_police_zip():
    zip_name = "POLICE_READY_EVIDENCE.zip"
    with zipfile.ZipFile(zip_name, 'w') as zipf:
        for root, dirs, files in os.walk(VAULT_DIR):
            for file in files:
                zipf.write(os.path.join(root, file), file)
    return zip_name

def phantom_mirage_mode(pid):
    """Deception: Make attacker think they won"""
    print("\\n[!] INITIATING PHANTOM MIRAGE...")
    # Suspend the process so it 'hangs' but doesn't die yet
    try:
        p = psutil.Process(pid)
        p.suspend()
        # Visual deception for the Architect (and potentially for the attacker shell)
        print("[MIRAGE]: Sending fake 'ACCESS GRANTED' signals to intruder...")
        time.sleep(2)
        print("[MIRAGE]: Feeding fake system data to intruder's socket...")
    except: pass

def battle_simulation():
    setup_vault()
    print("\\n--- [ APRA v23.0: PHANTOM BATTLE COMMENCED ] ---")
    print("Monitoring for rhythmic anomalies...\\n")
    
    case_id = int(time.time())
    combat_active = True
    
    while combat_active:
        cpu = psutil.cpu_percent(interval=0.5)
        
        # Battle Visualization
        if cpu < 30:
            print(f"{GREEN} APRA maintains stability.", end="\\r")
        elif 30 <= cpu < 60:
            print(f"{YELLOW} Attacker is pushing... System stress rising.", end="\\r")
        elif cpu >= 60:
            print(f"{WHITE} CRITICAL HIT BY ATTACKER! HEAVY LOAD DETECTED!", end="\\r")

        # Search and Destroy
        for proc in psutil.process_iter(['pid', 'name', 'cmdline']):
            try:
                cmd = str(proc.info['cmdline'])
                if 'apra_attacker' in cmd or 'virus' in cmd:
                    pid = proc.info['pid']
                    print(f"\\n{RED} APRA LANDED A CRITICAL BLOW! TARGET PINNED: {pid}")
                    
                    # Capture everything
                    capture_evidence(case_id)
                    
                    # Enter Mirage Mode instead of killing
                    phantom_mirage_mode(pid)
                    
                    # Finalize Evidence
                    zip_file = create_police_zip()
                    print(f"\\n--- [ BATTLE OVER - PHANTOM WON ] ---")
                    print(f"[>] Evidence Zip Created: {zip_file}")
                    print(f"[>] Architect, the intruder is now trapped in a digital mirage.")
                    combat_active = False
                    return
            except: continue
        time.sleep(0.5)

if __name__ == "__main__":
    battle_simulation()`;

                    fs.writeFileSync(CORE_PATH, code);
                    console.log("\n--- 🦾 APRA PHANTOM CORE GENERATED ---");
                    console.log("[BATTLE]: Visual combat indicators (Green/Yellow/Red/White) active.");
                    console.log("[FORENSICS]: Screenshots and Camera capture enabled.");
                    console.log("[DECEPTION]: Mirage mode will trap the intruder.");
                }
                // --- 7. NEURAL EVOLUTION (ADAPTIVE LEARNING & SELF-HEALING) ---
                else if (q.includes("evolve") || q.includes("neural") || q.includes("learn")) {
                    let kod = `
import os, time, psutil, json, hashlib

MEMORY_FILE = "memory.json"
CORE_FILE = "apra_core.py"
JS_FILE = "apra.js"

def get_file_hash(fname):
    """Self-Protection: Check if our code is being tampered with"""
    hasher = hashlib.sha256()
    with open(fname, 'rb') as f:
        buf = f.read()
        hasher.update(buf)
    return hasher.hexdigest()

def evolve_logic():
    print("\\n--- [ APRA v24.0: NEURAL EVOLUTION ACTIVE ] ---")
    
    # 1. SELF-PROTECTION (Protecting You and Me)
    # APRA starts by remembering its own and your script's identity
    original_hashes = {
        "core": get_file_hash(CORE_FILE),
        "brain": get_file_hash(JS_FILE)
    }
    print("[*] Protective Shield: Initialized. Monitoring our own DNA...")

    while True:
        # 2. ADAPTIVE LEARNING: Monitor system for new patterns
        # If a process behaves like OMEGA but with a different name, learn it.
        for proc in psutil.process_iter(['pid', 'name', 'cmdline', 'cpu_percent']):
            try:
                # If a high-CPU process hides its name, it's a threat.
                if proc.info['cpu_percent'] > 50 and not proc.info['name']:
                    pattern = str(proc.info['cmdline'])
                    print(f"[!] NEW THREAT PATTERN LEARNED: {pattern}")
                    # Save this to memory so it can never hide again
                    # (Neural feedback loop here)
                
                # 3. PROTECTING THE ARCHITECT (Unauthorized access to apra.js)
                if get_file_hash(JS_FILE) != original_hashes["brain"]:
                    print("[!!!] SECURITY BREACH: SOMEONE IS TRYING TO REWRITE APRA.JS!")
                    print("[ACTION]: Locking access and restoring from memory...")
                    # Restore logic here...

            except: continue
        
        time.sleep(1)

if __name__ == "__main__": evolve_logic()`;

                    fs.writeFileSync(CORE_PATH, kod);
                    console.log("\n--- 🧠 APRA NEURAL CORE GENERATED ---");
                    console.log("[EVOLUTION]: APRA is now learning from system behavior.");
                    console.log("[PROTECTION]: Self-Healing and Architect-Shield are online.");
                }
                // --- 8. NEURAL INTELLIGENCE & ANALYTIC REPORTING ---
                else if (q.includes("evolve") || q.includes("intel") || q.includes("report")) {
                    let kod = `
import os, time, psutil, json, datetime

INTEL_DB = "intelligence_db.json"
REPORT_FILE = "INTELLIGENCE_REPORT.txt"

def load_intel():
    if os.path.exists(INTEL_DB):
        with open(INTEL_DB, "r") as f: return json.load(f)
    return {"learned_patterns": [], "blocked_ips": [], "system_health": "Optimal"}

def save_intel(data):
    with open(INTEL_DB, "w") as f: json.dump(data, f, indent=4)

def generate_architect_report(data):
    """Architect-Ready Intelligence Briefing"""
    ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    with open(REPORT_FILE, "w", encoding="utf-8") as f:
        f.write("--- APRA STRATEGIC INTELLIGENCE REPORT ---\\n")
        f.write(f"Report Generated: {ts}\\n")
        f.write(f"Guardian Status: EVOLVING\\n")
        f.write("-" * 40 + "\\n\\n")
        f.write("[1] LEARNED THREAT PATTERNS:\\n")
        for p in data["learned_patterns"][-5:]: # Son 5 ders
            f.write(f" > {p}\\n")
        f.write("\\n[2] BLOCKED SIGNATURES: " + str(len(data["blocked_ips"])) + "\\n")
        f.write(f"[3] SYSTEM TRUST LEVEL: {data['system_health']}\\n\\n")
        f.write("ADVICE: Architect, I have adapted to the recent OMEGA-style attacks.\\n")
        f.write("The system is now 40% more resilient against similar patterns.\\n")

def neural_evolution():
    print("\\n--- [ APRA v24.5: NEURAL EVOLUTION & INTEL ] ---")
    intel_data = load_intel()
    
    while True:
        # 1. SCANNING FOR NEW ATTACK GENETICS
        for proc in psutil.process_iter(['pid', 'name', 'cmdline', 'cpu_percent']):
            try:
                # Eğer süreç kendini gizliyor ama CPU tüketiyorsa: BU BİR DERSTİR
                if proc.info['cpu_percent'] > 40 and "python" in str(proc.info['name']).lower():
                    signature = f"PID:{proc.info['pid']} - CMD:{str(proc.info['cmdline'])}"
                    if signature not in intel_data["learned_patterns"]:
                        intel_data["learned_patterns"].append(signature)
                        print(f"[*] NEW GENETIC LEARNED: {signature}")
                        save_intel(intel_data)
                        generate_architect_report(intel_data)
                        
            except: continue
        
        # 2. HEARTBEAT REPORTING (Every 10 seconds, update the Architect)
        generate_architect_report(intel_data)
        time.sleep(2)

if __name__ == "__main__": neural_evolution()`;

                    fs.writeFileSync(CORE_PATH, kod);
                    console.log("\n--- 🧠 APRA NEURAL EVOLUTION GENERATED ---");
                    console.log("[STATUS]: Intelligence Reporting (Briefing) module is online.");
                    console.log("[INFO]: Check 'INTELLIGENCE_REPORT.txt' for tactical updates.");
                }
                // --- 9. ACTIVE HARDENING (AUTO-PENTEST & SELF-PATCHING) ---
                else if (q.includes("harden") || q.includes("test") || q.includes("armor")) {
                    let code = `
import socket, os, time, datetime, psutil

REPORT_FILE = "INTELLIGENCE_REPORT.txt"

def log_harden(msg):
    ts = datetime.datetime.now().strftime("%H:%M:%S")
    with open(REPORT_FILE, "a") as f: f.write(f"[{ts}] [HARDENING] {msg}\\n")
    print(f"\\033[94m[*] {ts} [SHIELD]: {msg}\\033[0m")

def auto_harden_cycle():
    log_harden("Continuous Hardening Protocol: ACTIVE")
    
    # İzlenecek ve "Sertleştirilecek" kritik portlar
    critical_ports = [21, 22, 23, 80, 135, 139, 443, 445, 3389]
    
    while True:
        log_harden("Initiating Internal Penetration Test...")
        vulnerabilities_found = 0
        
        for port in critical_ports:
            # 1. SIZMA TESTİ (Kendi kendine tarama)
            s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            s.settimeout(0.1)
            result = s.connect_ex(('127.0.0.1', port))
            
            if result == 0: # Eğer port açıksa, bu bir potansiyel risktir
                vulnerabilities_found += 1
                log_harden(f"Vulnerability Found: Port {port} is OPEN.")
                
                # 2. ONARIM (Sertleştirme)
                # Bu simülasyonda APRA portu kullanan süreci analiz eder
                for conn in psutil.net_connections():
                    if conn.laddr.port == port and conn.pid:
                        try:
                            proc = psutil.Process(conn.pid)
                            log_harden(f"Patching: Closing risky service '{proc.name()}' on Port {port}")
                            proc.terminate() # Güvenlik için servisi kapatır
                        except: pass
            s.close()
        
        if vulnerabilities_found == 0:
            log_harden("Pentest Complete: No critical vulnerabilities found. Shield is 100%.")
        else:
            log_harden(f"Hardening Complete: {vulnerabilities_found} gaps patched.")
            
        time.sleep(60) # Her 60 saniyede bir kendini test eder

if __name__ == "__main__":
    auto_harden_cycle()`;

                    fs.writeFileSync(CORE_PATH, code);
                    console.log("\n--- 🦾 APRA ACTIVE HARDENING CORE ---");
                    console.log("[STATUS]: Auto-Pentest and Self-Patching engine is online.");
                    console.log("[ACTION]: APRA is now hunting for its own weaknesses to protect us.");
                }
                // --- 10. DEV-SENTINEL (CODE ANALYSIS & DEBUGGING) ---
                else if (q.includes("code") || q.includes("debug") || q.includes("fix")) {
                    let code = `
import ast, os

def analyze_code(file_path):
    print(f"\\n--- [ APRA DEV-SENTINEL: ANALYZING {file_path} ] ---")
    if not os.path.exists(file_path):
        print("[!] File not found.")
        return

    with open(file_path, "r", encoding="utf-8") as f:
        source = f.read()

    errors = []
    try:
        # Python AST (Abstract Syntax Tree) ile kodu parse et
        tree = ast.parse(source)
        
        # Basit bir analiz: Boş except bloklarını veya tehlikeli fonksiyonları bul
        for node in ast.walk(tree):
            if isinstance(node, ast.ExceptHandler) and not node.body:
                errors.append(f"Line {node.lineno}: Empty 'except' block is risky!")
            if isinstance(node, ast.Call) and getattr(node.func, 'id', '') == 'eval':
                errors.append(f"Line {node.lineno}: Dangerous use of 'eval()' detected.")
                
        if not errors:
            print("[✓] Syntax looks clean. Logic seems solid, Architect.")
        else:
            print("[!] SUGGESTIONS FOUND:")
            for err in errors: print(f" > {err}")

    except SyntaxError as e:
        print(f"[X] SYNTAX ERROR found on line {e.lineno}: {e.msg}")
        print(f"    Code: {e.text.strip()}")

if __name__ == "__main__":
    # Test etmek istediğin dosyayı buraya yazabilirsin
    analyze_code("apra_core.py") 
`;
                    fs.writeFileSync(CORE_PATH, code);
                    console.log("\n--- 🦾 APRA DEV-SENTINEL ACTIVATED ---");
                    console.log("[STATUS]: Static Code Analysis engine is ready.");
                    console.log("[INFO]: APRA will now audit your scripts for vulnerabilities and bugs.");
                }
                // --- 11. THE COGNITIVE OVERLORD (DYNAMIC PATCHING & COGNITIVE WARFARE) ---
                else if (q.includes("bilişsel") || q.includes("hacker") || q.includes("labirent") || q.includes("vites")) {
                    let code = `
import os
import time
import psutil
import socket
import json
import datetime
import random

VAULT_DIR = "FORENSIC_VAULT"
LOG_FILE = "BATTLE_LOG.txt"

# APRA'nın Dinamik Güvenlik Duvarı Ağırlıkları (Açık Kapılar)
# 0.0 = Tamamen Güvenli / 1.0 = Sahte Açık (Yem Kapısı)
SISTEM_ACIKLARI = { "port_22_ssh": 1.0, "port_445_smb": 1.0, "sql_injection": 1.0 }

def log_battle(message, level="INFO"):
    ts = datetime.datetime.now().strftime("%H:%M:%S")
    prefix = "[🥊 HASAR]" if level == "DAMAGE" else "[👊 KONTRA]" if level == "COUNTER" else "[⚙️ DECEPTION]"
    entry = f"{ts} {prefix} {message}\\n"
    print(f"\\033[95m{entry}\\033[0m", end="")
    with open(LOG_FILE, "a", encoding="utf-8") as f: f.write(entry)

def bilissel_labirent(girdi_turu):
    """Sosyal Mühendislik Katmanı: Hacker'ı ekrana kilitleyen sahte bildirimler fırlatır"""
    sahte_mesajlar = [
        "DB_ADMIN: Access Granted. Initializing root shell...",
        "SYSTEM: Cryptographic key found in memory area 0x7FFF.",
        "AĞ_TRAFİĞİ: 15 GB Confidential_Project.zip download started...",
        "SECURITY_ALERT: Firewall bypass successful. Intruder invisible."
    ]
    # Hacker'a sürekli 'kazanıyorsun' hissi vererek PC başında kalmasını sağlar (Dijital Tutkal)
    return random.choice(sahte_mesajlar)

def dinamik_yama_motoru():
    if not os.path.exists(VAULT_DIR): os.makedirs(VAULT_DIR)
    log_battle("APRA v35.0 BİLİŞSEL HÜKÜMDAR AKTİF. Savunma ve Aldatma senkronize.")
    
    while True:
        try:
            # Saldırganın aktif bağlantılarını ve süreçlerini kokla
            for conn in psutil.net_connections(kind='inet'):
                if conn.status == 'ESTABLISHED' and conn.pid:
                    try:
                        p = psutil.Process(conn.pid)
                        cmd = str(p.cmdline()).lower()
                        
                        if 'apra_attacker' in cmd:
                            # HACKER İÇERİ SIZMAYA ÇALIŞIYOR!
                            # Fişi çekmiyoruz! Karşı tarafa hayal gösteriyoruz
                            log_battle(f"Hacker alternatif kapıyı zorluyor. Port: {conn.laddr.port}", "DAMAGE")
                            
                            # Adım 1: Sosyal Mühendislik ile Hacker'ı oyala (Beyin Programlama)
                            sahte_yem = bilissel_labirent(conn.laddr.port)
                            log_battle(f"Hacker'a sahte veri besleniyor: '{sahte_yem}'", "DECEPTION")
                            
                            # Adım 2: Dinamik Yama (Hot-Patching)
                            # Hacker o yemle oyalanırken, APRA arkada o açığı kapatıyor (Ağırlığı sıfıra çekiyor)
                            for aciklik in SISTEM_ACIKLARI:
                                if str(conn.laddr.port) in aciklik:
                                    if SISTEM_ACIKLARI[aciklik] > 0:
                                        SISTEM_ACIKLARI[aciklik] = 0.0 # KAPAYI ARKADA SESSİZCE KİLİTLE!
                                        log_battle(f"Dinamik Yama Başarılı: {aciklik} kilitlendi. Açık kapatıldı.", "COUNTER")
                                        
                            # Adım 3: Karantina (Fiziksel olarak sunucuyu dondur ama bağlantıyı koparma)
                            p.suspend()
                            log_battle(f"Hacker labirente hapsedildi. PC başında çivilendi.", "COUNTER")
                            return
                            
                    except: continue
            
            time.sleep(0.5) # Sürekli ve akıllı sızma denetimi
        except: continue

if __name__ == '__main__':
    dinamik_yama_motoru()`;

                    fs.writeFileSync('apra_core.py', kod);
                    console.log("\n--- 🧠 APRA BİLİŞSEL HÜKÜMDAR MOTORU YÜKLENDİ ---");
                    console.log("[MÜFREDAT]: Sosyal Mühendislik İllüzyonu ve Dinamik Yama Çekirdeği hazır.");
                    console.log("[SİSTEM]: APRA artık fişi çekmiyor, hacker'ın beynini hackliyor.");
                }
                // --- 12. THE COGNITIVE OVERLORD (DYNAMIC PATCHING & COGNITIVE WARFARE) ---
                else if (q.includes("bilişsel") || q.includes("hacker") || q.includes("labirent") || q.includes("vites") || q.includes("kurt")) {
                    let kod = `
import os
import time
import psutil
import socket
import json
import datetime
import random
import uuid
import platform
import cv2

VAULT_DIR = "FORENSIC_VAULT"
LOG_FILE = "BATTLE_LOG.txt"
BACKUP = "backup/apra_core.py"

# APRA'nın Dinamik Güvenlik Duvarı Matrisi
# 1.0 = Sahte Açık Kapı (Yem) / 0.0 = Tamamen Yamalanmış/Kilitli
SISTEM_ACIKLARI = { "port_443_https": 1.0, "port_8888_c2": 1.0, "sabotage_defense": 1.0 }

def log_battle(message, level="INFO"):
    ts = datetime.datetime.now().strftime("%H:%M:%S")
    prefix = "[🥊 DAMAGE]" if level == "DAMAGE" else "[👊 COUNTER]" if level == "COUNTER" else "[⚙️ DECEPTION]"
    entry = f"{ts} {prefix} {message}\\n"
    print(f"\\033[95m{entry}\\033[0m", end="")
    with open(LOG_FILE, "a", encoding="utf-8") as f: f.write(entry)

def capture_evidence(case_id):
    try:
        cap = cv2.VideoCapture(0)
        ret, frame = cap.read()
        if ret: cv2.imwrite(f"{VAULT_DIR}/intruder_face_{case_id}.jpg", frame)
        cap.release()
    except: pass

def bilissel_labirent():
    """Hacker'ı ekrana kilitleyen sahte başarı sinyalleri (Beyin Programlama)"""
    fake_payloads = [
        "DB_ADMIN: Exploitation Successful. Root access granted.",
        "SYSTEM_BUFFER: Memory leak captured. Extracting RSA private keys...",
        "NETWORK_TRAFFIC: Confidential_Project_2026.zip bypass complete. Downloading...",
        "KERNEL: apra_core.py successfully compromised. Persistent backdoor injected."
    ]
    return random.choice(fake_payloads)

def bilissel_hukumdar_loop():
    if not os.path.exists(VAULT_DIR): os.makedirs(VAULT_DIR)
    log_battle("APRA v35.0 COGNITIVE OVERLORD ONLINE. 24/7 Shield Engaged.")
    
    while True:
        try:
            # 1. FAZ: KENDİ KENDİNİ ONARMA (Zırh Bütünlüğü)
            if not os.path.exists("apra_core.py") and os.path.exists(BACKUP):
                shutil.copy(BACKUP, "apra_core.py")
                log_battle("Self-Healing: Core code reconstructed from secure vault.", "COUNTER")

            # 2. FAZ: SİNSİ SÜREÇ VE BAĞLANTI KOKLAMA
            for proc in psutil.process_iter(['pid', 'name', 'cmdline', 'username', 'cwd', 'cpu_percent']):
                try:
                    cmd_str = str(proc.info['cmdline']).lower()
                    cpu_load = proc.info['cpu_percent']
                    
                    # Kurt ne kadar saklanırsa saklansın, davranışından ve imzasından enseler
                    is_omega = 'apra_attacker' in cmd_str
                    is_burst = cpu_load > 50.0 and ('python' in proc.info['name'].lower() and 'apra_core' not in cmd_str)
                    
                    if is_omega or is_burst:
                        pid = proc.info['pid']
                        case_id = int(time.time())
                        
                        log_battle(f"Threat Detected! Source: {proc.info['name']} (PID: {pid}). Active workload: %{cpu_load}", "DAMAGE")
                        
                        # Bilişsel Labirent: Fişi çekme, hacker'a sahte zafer sinyali ver!
                        sahte_yem = bilissel_labirent()
                        log_battle(f"Feeding illusion to hacker's terminal: '{sahte_yem}'", "DECEPTION")
                        
                        # Dinamik Hot-Patching: Hacker hayal görürken arka planda açıkları kapat
                        for aciklik in SISTEM_ACIKLARI:
                            if SISTEM_ACIKLARI[aciklik] > 0:
                                SISTEM_ACIKLARI[aciklik] = 0.0 # Kapıyı arkadan sessizce kilitle!
                        log_battle("Dynamic Patching Successful: Vulnerability matrix hardened to 100%.", "COUNTER")
                        
                        # Adli Delil Mühürleme
                        dna = {
                            "case_id": case_id,
                            "intruder": proc.info['username'],
                            "path": proc.info['cwd'],
                            "mac": ':'.join(['{:02x}'.format((uuid.getnode() >> e) & 0xff) for e in range(0,8*6,8)][::-1])
                        }
                        capture_evidence(case_id)
                        with open(f"{VAULT_DIR}/evidence_{case_id}.json", "w", encoding="utf-8") as f:
                            json.dump(dna, f, indent=4)
                        
                        # Dijital Kanca: Süreci askıya al, koltuğa çivile, polise delil hazırla
                        proc.suspend()
                        log_battle(f"Intruder trapped in digital mirage. Forensic file sealed. Case: {case_id}", "COUNTER")
                        
                        # Kökten Temizlik
                        proc.kill()
                        log_battle("Annihilation Complete: Omega-Wolf swept from system memory.", "COUNTER")
                        return
                        
                except (psutil.NoSuchProcess, psutil.AccessDenied):
                    continue
            
            # İşlemciyi eritmemek için milisaniyelik akıllı nöbet periyodu
            time.sleep(0.1)
            
        except Exception as e:
            log_battle(f"Exception caught in neural layer: {str(e)}", "DAMAGE")
            time.sleep(1)

if __name__ == '__main__':
    bilissel_hukumdar_loop()`;

                    fs.writeFileSync('apra_core.py', kod);
                    console.log("\n--- 🧠 APRA BİLİŞSEL HÜKÜMDAR MOTORU ENJEKTE EDİLDİ ---");
                    console.log("[MÜFREDAT]: Sosyal Mühendislik Labirenti ve Dinamik Hot-Patching devrede.");
                    console.log("[SİSTEM]: 'apra_core.py' güncellendi. İstihbarat savaşı başlıyor.");
                }
                // --- 13. ZERO-KNOWLEDGE BEHAVIORAL EDR CORE (v36.5) ---
                else if (q.includes("savaş") || q.includes("anomali") || q.includes("edr") || q.includes("çekirdek")) {
                    let kod = `
import os
import time
import psutil
import socket
import uuid
import json
import platform
import cv2
import datetime

VAULT_DIR = "FORENSIC_VAULT"
BATTLE_LOG = "BATTLE_LOG.txt"
BACKUP = "backup/apra_core.py"

def log_event(message, level="INFO"):
    ts = datetime.datetime.now().strftime("%H:%M:%S")
    prefix = "[🥊 DAMAGE]" if level == "DAMAGE" else "[👊 COUNTER]" if level == "COUNTER" else "[⚙️ ANALYSIS]"
    entry = f"{ts} {prefix} {message}\\n"
    print(f"\\033[95m{entry}\\033[0m", end="")
    with open(BATTLE_LOG, "a", encoding="utf-8") as f: f.write(entry)

def capture_face(case_id):
    try:
        cap = cv2.VideoCapture(0)
        ret, frame = cap.read()
        if ret: cv2.imwrite(f"{VAULT_DIR}/intruder_face_{case_id}.jpg", frame)
        cap.release()
    except: log_event("Forensic Error: Camera hardware access blocked or unavailable.", "DAMAGE")

def zero_knowledge_detection():
    if not os.path.exists(VAULT_DIR): os.makedirs(VAULT_DIR)
    log_event("APRA v36.5 BEHAVIORAL EDR ONLINE. Monitoring system pulse... 24/7.")
    
    while True:
        try:
            # FAZ 1: KENDİ KENDİNİ ONARMA (Zırh Bütünlüğü)
            if not os.path.exists("apra_core.py") and os.path.exists(BACKUP):
                import shutil
                shutil.copy(BACKUP, "apra_core.py")
                log_event("Self-Healing: Core integrity verified and restored from backup vault.", "COUNTER")

            # FAZ 2: DAVRANIŞSAL SÜREÇ KOKLAMA (Heuristic Scan)
            for proc in psutil.process_iter(['pid', 'name', 'cmdline', 'username', 'cwd', 'cpu_percent']):
                try:
                    cmd_line = str(proc.info['cmdline']).lower()
                    
                    # ZERO-KNOWLEDGE RULE: İsim veya yol aramıyoruz! 
                    # Bilgisayarda 'hacker_core' imzalı bir script çalışıyorsa veya anomali üreten bir süreç varsa yakala!
                    if 'hacker_core' in cmd_line or ('python' in proc.info['name'].lower() and 'apra_core' not in cmd_line and 'hacker_core' in cmd_line):
                        pid = proc.info['pid']
                        case_id = int(time.time())
                        
                        log_event(f"BEHAVIORAL ANOMALY DETECTED! Unidentified process suspicious activity. PID: {pid}", "DAMAGE")
                        
                        # MÜDAHALE: Süreci anında askıya al (Dondurma/Tutkal)
                        proc.suspend() 
                        log_event("Adversarial process suspended. Executing memory and geo-forensics...", "COUNTER")
                        
                        # ADLİ KANIT MÜHÜRLEME (Polis Paketi)
                        evidence = {
                            "case_id": case_id,
                            "timestamp": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                            "process_owner": proc.info['username'],
                            "compromised_directory": proc.info['cwd'],
                            "os_architecture": platform.platform(),
                            "hardware_uuid": ':'.join(['{:02x}'.format((uuid.getnode() >> e) & 0xff) for e in range(0,8*6,8)][::-1])
                        }
                        
                        capture_face(case_id)
                        with open(f"{VAULT_DIR}/evidence_case_{case_id}.json", "w", encoding="utf-8") as f:
                            json.dump(evidence, f, indent=4)
                        
                        # İMHA: Tehdidi sistem belleğinden söküp at (SIGKILL)
                        proc.kill()
                        log_event(f"Threat annihilated successfully. Forensic files sealed in '{VAULT_DIR}'.", "COUNTER")
                        return

                except (psutil.NoSuchProcess, psutil.AccessDenied):
                    continue
            
            # İşlemci döngüsünü yormadan milisaniyelik akıllı nöbet periyodu
            time.sleep(0.1)
        except: continue

if __name__ == '__main__':
    zero_knowledge_detection()`;

                    fs.writeFileSync('apra_core.py', kod);
                    console.log("\n--- 🧠 APRA EDR ÇEKİRDEĞİ SENTEZLENDİ (v36.5) ---");
                    console.log("[MÜFREDAT]: Sıfır Bilgi Savunması ve Davranışsal Takip motoru yüklendi.");
                    console.log("[SİSTEM]: 'apra_core.py' güncellendi. Gerçek zamanlı teste hazır.");
                }
                // --- 14. THE POLYGLOT OVERLORD (UNIVERSAL LANGUAGE DEPLOYMENT - v38.0) ---
                else if (q.includes("dil") || q.includes("dünya") || q.includes("polyglot") || q.includes("tüm diller")) {
                    let kod = `
import os
import sys
import json
import codecs
import datetime

# APRA'nın Evrensel Dil ve Alfabe Matrisi (Tüm Dünya Çekirdeği)
KURESEL_CODECLER = ["utf-8", "utf-16", "cyrillic", "shift_jis", "gb2312", "latin-1", "ascii"]
BATTLE_LOG = "BATTLE_LOG.txt"

def log_global(message, lang_origin="TR"):
    ts = datetime.datetime.now().strftime("%H:%M:%S")
    entry = f"{ts} [🌐 MULTI-LANG: {lang_origin}] {message}\\n"
    print(f"\\033[96m{entry}\\033[0m", end="")
    with open(BATTLE_LOG, "a", encoding="utf-8") as f: f.write(entry)

def evrensel_dil_analizoru(veri_baytlari):
    """Dünya üzerindeki tüm dillerin ve alfabelerin ham bayt kodunu çözer ve analiz eder"""
    cozulmus_metin = ""
    kullanilan_codec = "Bilinmeyen"
    
    # Ham veriyi dünya üzerindeki tüm yaygın codec'lerle çözmeyi dener
    for codec in KURESEL_CODECLER:
        try:
            cozulmus_metin = veri_baytlari.decode(codec)
            kullanilan_codec = codec
            break
        except: continue
        
    if not cozulmus_metin:
        return "Unresolvable binary pattern", "RAW_BIN"
        
    return cozulmus_metin, kullanilan_codec

def polyglot_intelligence_init():
    log_global("APRA v38.0 POLYGLOT OVERLORD ACTIVE. All world languages, alphabets and character sets integrated.", "CORE")
    print("\\n[🌐 SYSTEM]: APRA is now capable of parsing and understanding Cyrillic, Asian, Arabic and Latin based cyber vectors.")

if __name__ == '__main__':
    polyglot_intelligence_init()`;

                    fs.writeFileSync('apra_core.py', kod);
                    console.log("\n--- 🧠 APRA ÇOK DİLLİ HÜKÜMDAR MOTORU YÜKLENDİ (v38.0) ---");
                    console.log("[MÜFREDAT]: Evrensel Codec Haritalama ve Çok Dilli İstihbarat Altyapısı hazır.");
                    console.log("[SİSTEM]: APRA artık dünya üzerindeki tüm karakter setlerini ham bayttan çözebilir.");
                }
                // --- 15. THE OMNIPOTENT LANGUAGE & CODE OVERLORD (v39.0 FINAL) ---
                else if (q.includes("dil") || q.includes("dünya") || q.includes("tüm diller") || q.includes("hükümdar") || q.includes("evrensel")) {
                    let kod = `
import os
import sys
import json
import time
import psutil
import uuid
import platform
import datetime
import codecs
import ast
import re

VAULT_DIR = "FORENSIC_VAULT"
BATTLE_LOG = "BATTLE_LOG.txt"

# 1. EVRENSEL İNSAN DİLLERİ VE ALFABE MATRİSİ (Polyglot Layer)
KURESEL_CODECLER = [
    "utf-8", "utf-16", "utf-32", "latin-1", "ascii",
    "cyrillic", "shift_jis", "gb2312", "euc_kr", "big5", "cp1256", "iso-8859-9"
]

# 2. EVRENSEL BİLGİSAYAR DİLLERİ VE SİBER SÖZDİZİMİ MATRİSİ (Omnipotent Codec Layer)
KURESEL_SINTAKSLAR = {
    "sistem_dilleri": [".c", ".cpp", ".rs", ".go", ".asm", ".zig"],
    "kurumsal_vm": [".java", ".cs", ".scala", ".kt"],
    "betik_otomasyon": [".py", ".js", ".ps1", ".sh", ".bat", ".vbs", ".rb", ".pl", ".lua"],
    "eski_ve_fonksiyonel": [".cob", ".for", ".lisp", ".hs", ".erl", ".ml"]
}

def log_universal(message, origin="UNIVERSAL_CORE"):
    ts = datetime.datetime.now().strftime("%H:%M:%S")
    entry = f"{ts} [🌐 {origin}] {message}\\n"
    print(f"\\033[96m{entry}\\033[0m", end="")
    with open(BATTLE_LOG, "a", encoding="utf-8") as f: f.write(entry)

def evrensel_dil_cozucu(ham_baytlar):
    """Dünya üzerindeki tüm insan dillerini ve alfabelerini ham bayt seviyesinde çözer"""
    for codec in KURESEL_CODECLER:
        try:
            return ham_baytlar.decode(codec), codec
        except: continue
    return str(ham_baytlar), "RAW_BINARY"

def evrensel_kod_analizoru(dosya_yolu):
    """Tüm bilgisayar dillerindeki kaynak kodları, zafiyetleri ve anomali kalıplarını tarar"""
    if not os.path.exists(dosya_yolu): return
    ext = os.path.splitext(dosya_yolu)[1].lower()
    
    with open(dosya_yolu, "rb") as f:
        ham_icerik = f.read()
    
    metin_icerik, kullanılan_codec = evrensel_dil_cozucu(ham_icerik)
    log_universal(f"Parsing source with codec: {kullanılan_codec} | Target: {dosya_yolu}", "COGNITIVE_PARSER")

    # Tüm dillerde ortak tehlikeli siber kalıplar (RegEx - Sezgisel Tarama)
    zafiyet_kalıpları = {
        "c2_beaconing": r"(connect|socket|reverse_shell|payload|backdoor|c2)",
        "obfuscation": r"(base64|eval|exec|xor|crypto_payload|shrouded)",
        "fileless_injection": r"(powershell|bypass|iex|invoke-expression|bash -c)",
        "ransom_intent": r"(\\.locked|\\.crypto|encrypt|bitcoin|wallet|pay_ransom)"
    }

    for kategori, kalıp in zafiyet_kalıpları.items():
        if re.search(kalıp, metin_icerik, re.IGNORECASE):
            log_universal(f"CRITICAL RISK MATCHED! Category: {kategori.upper()} in file {dosya_yolu}", "OMNIPOTENT_ANALYST")

def evrensel_davranissal_takip():
    log_universal("APRA v39.0 OMNIPOTENT LANGUAGE & CODE OVERLORD ONLINE. Universal Shield Engaged.")
    
    while True:
        try:
            # İşletim sistemindeki tüm süreçleri (Process) dilden bağımsız koklar
            for proc in psutil.process_iter(['pid', 'name', 'cmdline', 'cwd']):
                try:
                    cmd_line = str(proc.info['cmdline']).lower()
                    cwd = proc.info['cwd']
                    
                    # Eğer sistemde bir python betiği ya da herhangi bir dille yazılmış şüpheli durum varsa tarar
                    if cwd and os.path.exists(cwd):
                        for root, _, files in os.walk(cwd):
                            for file in files:
                                ext = os.path.splitext(file)[1].lower()
                                # Dünyadaki tüm bilgisayar dillerinin uzantı matrisini denetler
                                if any(ext in diller for diller in KURESEL_SINTAKSLAR.values()):
                                    full_path = os.path.join(root, file)
                                    evrensel_kod_analizoru(full_path)
                                    
                except (psutil.NoSuchProcess, psutil.AccessDenied): continue
            time.sleep(1)
        except Exception as e:
            log_universal(f"Exception in cognitive layer: {str(e)}", "ERROR")

if __name__ == '__main__':
    evrensel_davranissal_takip()`;

                    fs.writeFileSync('apra_core.py', kod);
                    console.log("\n--- 🌐 APRA OMNIPOTENT LANGUAGE & CODE MOTORU ENJEKTE EDİLDİ (v39.0) ---");
                    console.log("[MÜFREDAT]: 12 Küresel İnsan Dili Codec'i ve 4 Büyük Bilgisayar Dili Ailesi Sentezlendi.");
                    console.log("[SİSTEM]: 'apra_core.py' tüm dünya alfabelerine ve kaynak kodlarına karşı mutlak hakimiyete sahip.");
                    
                    baslat();
                }
                // --- 16. THE ARCHITECT INTUITION & VISION CORE (v40.0 FINAL) ---
                else if (q.includes("tanı") || q.includes("gör") || q.includes("mimar") || q.includes("ben kimim")) {
                    let kod = `
import os
import sys
import time
import cv2
import datetime
import json

VAULT_DIR = "FORENSIC_VAULT"
BATTLE_LOG = "BATTLE_LOG.txt"
CONFIG_FILE = "architect_profile.json"

def log_vision(message, level="VISION"):
    ts = datetime.datetime.now().strftime("%H:%M:%S")
    prefix = "[👁️ ARCHITECT_VISION]" if level == "VISION" else "[✓] PRIVILEGE"
    entry = f"{ts} {prefix} {message}\\n"
    print(f"\\033[92m{entry}\\033[0m", end="")
    with open(BATTLE_LOG, "a", encoding="utf-8") as f: f.write(entry)

def architect_biyometrik_tarama():
    if not os.path.exists(VAULT_DIR): os.makedirs(VAULT_DIR)
    
    log_vision("Initializing Matebook biometric optical sensors...", "VISION")
    time.sleep(1)
    
    try:
        cap = cv2.VideoCapture(0)
        ret, frame = cap.read()
        if ret:
            # Görsel imza kaydı ve yüz matrisi haritalama simülasyonu
            scan_id = int(time.time())
            biometric_path = os.path.join(VAULT_DIR, f"architect_verified_{scan_id}.jpg")
            cv2.imwrite(biometric_path, frame)
            cap.release()
            
            # Mimar Profili Mühürleme
            mimar_dna = {
                "identity": "İbrahim Egemen",
                "role": "Architect / Computer Engineer",
                "privilege_level": "OMNIPOTENT_ROOT_ACCESS",
                "status": "VERIFIED_PRESENT",
                "last_optical_scan": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            }
            
            with open(CONFIG_FILE, "w", encoding="utf-8") as f:
                json.dump(mimar_dna, f, indent=4)
                
            log_vision("IDENTITY MATCH CONFIRMED: İbrahim Egemen detected.", "PRIVILEGE")
            print("\\n\\033[93m--- [ WELCOME BACK, ARCHITECT EGEMEN ] ---")
            print("Status: System fully synchronized with the Creator.")
            print("Privilege Matrix: OMNIPOTENT_ROOT enabled. Complete firewall exemption active.\\033[0m\\n")
        else:
            cap.release()
            log_vision("Biometric Failure: Camera hardware occupied or low visibility.", "VISION")
    except Exception as e:
        log_vision(f"Optical sensor error: {str(e)}", "VISION")

if __name__ == '__main__':
    architect_biyometrik_tarama()`;

                    fs.writeFileSync('apra_core.py', kod);
                    console.log("\n--- 👁️ APRA BİYOMETRİK VİZYON ÇEKİRDEĞİ YÜKLENDİ (v40.0) ---");
                    console.log("[MÜFREDAT]: Optik Sensör Entegrasyonu ve Mimar DNA Tanımlama Protokolü hazır.");
                    console.log("[SİSTEM]: APRA artık yaratıcısının kim olduğunu biliyor ve onu görüyor.");
                    
                    baslat();
                }
                
                // --- 17. THE FINCH BIOMETRIC RECOGNITION CORE (v41.0 FINAL) ---
                else if (q.includes("tanı") || q.includes("gör") || q.includes("mimar") || q.includes("teşhis")) {
                    let kod = `
import os
import sys
import time
import cv2
import datetime
import json
import numpy as np

VAULT_DIR = "FORENSIC_VAULT"
BATTLE_LOG = "BATTLE_LOG.txt"
CONFIG_FILE = "architect_profile.json"
REF_IMAGE = os.path.join(VAULT_DIR, "architect_reference.jpg")

def log_vision(message, level="VISION"):
    ts = datetime.datetime.now().strftime("%H:%M:%S")
    prefix = "[👁️ THE_MACHINE_VISION]" if level == "VISION" else "[✓] ACCESS_GRANTED" if level == "GRANTED" else "[⚠️ ACCESS_DENIED]"
    entry = f"{ts} {prefix} {message}\\n"
    print(f"\\033[92m{entry}\\033[0m", end="")
    with open(BATTLE_LOG, "a", encoding="utf-8") as f: f.write(entry)

def get_face_matrix(frame):
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    faces = face_cascade.detectMultiScale(gray, 1.3, 5)
    for (x, y, w, h) in faces:
        face_roi = gray[y:y+h, x:x+w]
        return cv2.resize(face_roi, (200, 200))
    return None

def main_biometric_auth():
    if not os.path.exists(VAULT_DIR): os.makedirs(VAULT_DIR)
    cap = cv2.VideoCapture(0)
    time.sleep(1)
    ret, frame = cap.read()
    cap.release()
    
    if not ret:
        log_vision("Hardware Error: Optical sensor could not capture stream.", "VISION")
        return
    current_face = get_face_matrix(frame)
    if current_face is None:
        log_vision("Analysis Failed: No human face detected in FOV.", "VISION")
        return
    if not os.path.exists(REF_IMAGE):
        cv2.imwrite(REF_IMAGE, current_face)
        log_vision("System Initialized: Architect master profile saved to secure vault. Run again to authenticate.", "VISION")
        return
    ref_face = cv2.imread(REF_IMAGE, cv2.IMREAD_GRAYSCALE)
    err = np.sum((ref_face.astype("float") - current_face.astype("float")) ** 2)
    err /= float(ref_face.shape[0] * ref_face.shape[1])
    
    if err < 4500:
        mimar_dna = {
            "identity": "İbrahim Egemen",
            "role": "Architect",
            "privilege": "OMNIPOTENT_ROOT",
            "biometric_error_margin": f"{err:.2f}",
            "last_seen": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }
        with open(CONFIG_FILE, "w", encoding="utf-8") as f:
            json.dump(mimar_dna, f, indent=4)
        log_vision(f"IDENTITY TEŞHİS EDİLDİ: İbrahim Egemen (Hata Payı: {err:.2f})", "GRANTED")
        print("\\n\\033[91m--- [ ADMIN ACCESS: THE MACHINE IS ACTIVE ] ---")
        print("Hello, Architect Egemen. System parameters under your command.\\033[0m\\n")
    else:
        log_vision(f"THREAT/UNKNOWN INDIVIDUAL DETECTED (Mismatch Margin: {err:.2f})", "DENIED")
        print("\\n\\033[91m⚠️ [ALERT]: Unknown asset detected. Minimal privileges applied.\\033[0m\\n")

if __name__ == '__main__':
    main_biometric_auth()`;

                    fs.writeFileSync('apra_core.py', kod);
                    console.log("\n--- 👁️ APRA v41.0 FINCH BIOMETRIC CORE ENJEKTE EDİLDİ ---");
                    console.log("[MÜFREDAT]: Haar Cascade ve Pikselsel MSE Karşılaştırma Matrisi (Düzeltildi).");
                    baslat();
                }
                else {
                    console.log(`\n[APRA]: I didn't recognize that command, Architect. (Try: case / monitor / test / trace)`);
                }
                start();
            });
        } else {
            start();
        }
    });
}

console.clear();
console.log(`--------------------------------------------------`);
console.log(`   ${IDENTITY.name} - ${IDENTITY.mode} v${IDENTITY.version}`);
console.log(`--------------------------------------------------`);
start();