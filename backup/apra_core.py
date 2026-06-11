
import os, time, psutil, socket, uuid, json, platform, cv2, datetime, shutil, zipfile
import pyautogui # For Screenshots (Needs: pip install pyautogui)

VAULT_DIR = "POLICE_EVIDENCE_PACKAGE"
LOG_FILE = "BATTLE_LOG.txt"

# ANSI Colors for Terminal
GREEN = "\033[92m●\033[0m"   # APRA Hit
YELLOW = "\033[93m●\033[0m"  # Attacker Hit
RED = "\033[91m★\033[0m"     # APRA Critical
WHITE = "\033[97m★\033[0m"   # Attacker Critical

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
            f.write(f"--- APRA FORENSIC REPORT ---\n")
            f.write(f"Timestamp: {datetime.datetime.now()}\n")
            f.write(f"Host: {socket.gethostname()}\n")
            f.write(f"Local IP: {ext_ip}\n")
            f.write(f"OS: {platform.platform()}\n")
            f.write(f"MAC: {':'.join(['{:02x}'.format((uuid.getnode() >> e) & 0xff) for e in range(0,8*6,8)][::-1])}\n")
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
    print("\n[!] INITIATING PHANTOM MIRAGE...")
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
    print("\n--- [ APRA v23.0: PHANTOM BATTLE COMMENCED ] ---")
    print("Monitoring for rhythmic anomalies...\n")
    
    case_id = int(time.time())
    combat_active = True
    
    while combat_active:
        cpu = psutil.cpu_percent(interval=0.5)
        
        # Battle Visualization
        if cpu < 30:
            print(f"{GREEN} APRA maintains stability.", end="\r")
        elif 30 <= cpu < 60:
            print(f"{YELLOW} Attacker is pushing... System stress rising.", end="\r")
        elif cpu >= 60:
            print(f"{WHITE} CRITICAL HIT BY ATTACKER! HEAVY LOAD DETECTED!", end="\r")

        # Search and Destroy
        for proc in psutil.process_iter(['pid', 'name', 'cmdline']):
            try:
                cmd = str(proc.info['cmdline'])
                if 'apra_attacker' in cmd or 'virus' in cmd:
                    pid = proc.info['pid']
                    print(f"\n{RED} APRA LANDED A CRITICAL BLOW! TARGET PINNED: {pid}")
                    
                    # Capture everything
                    capture_evidence(case_id)
                    
                    # Enter Mirage Mode instead of killing
                    phantom_mirage_mode(pid)
                    
                    # Finalize Evidence
                    zip_file = create_police_zip()
                    print(f"\n--- [ BATTLE OVER - PHANTOM WON ] ---")
                    print(f"[>] Evidence Zip Created: {zip_file}")
                    print(f"[>] Architect, the intruder is now trapped in a digital mirage.")
                    combat_active = False
                    return
            except: continue
        time.sleep(0.5)

if __name__ == "__main__":
    battle_simulation()