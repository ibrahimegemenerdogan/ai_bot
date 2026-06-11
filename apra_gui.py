import customtkinter as ctk
import os, time, threading
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler

# --- APRA GHOST MAZE ENGINE ---
class HoneypotHandler(FileSystemEventHandler):
    def __init__(self, log_callback):
        self.log_callback = log_callback

    def on_modified(self, event):
        if not event.is_directory:
            self.log_callback(f"[!!!] GHOST MAZE TRIGGERED: {event.src_path}")

# --- GUI APP ---
class ApraApp(ctk.CTk):
    def __init__(self):
        super().__init__()
        self.title("APRA - Global Sentinel v32.0")
        self.geometry("600x450")
        ctk.set_appearance_mode("dark")

        # UI Elements
        self.label = ctk.CTkLabel(self, text="A P R A", font=("Orbitron", 30))
        self.label.pack(pady=20)

        self.status_btn = ctk.CTkButton(self, text="SENTINEL: STANDBY", fg_color="gray")
        self.status_btn.pack(pady=10)

        self.maze_btn = ctk.CTkButton(self, text="DEPLOY GHOST MAZE", command=self.toggle_maze)
        self.maze_btn.pack(pady=10)

        self.log_box = ctk.CTkTextbox(self, width=500, height=150)
        self.log_box.pack(pady=20)
        self.log_box.insert("0.0", "System Initialized. Ready, Architect.\n")

        self.is_maze_active = False

    def log(self, message):
        self.log_box.insert("end", f"[{time.strftime('%H:%M:%S')}] {message}\n")
        self.log_box.see("end")

    def toggle_maze(self):
        if not self.is_maze_active:
            desktop = os.path.join(os.path.expanduser("~"), "Desktop")
            trap_file = os.path.join(desktop, "Banka_Sifreleri_Guncel.txt")
            with open(trap_file, "w") as f:
                f.write("BU BIR TUZAKTIR. APRA SENI IZLIYOR.")
            
            self.log("Ghost Maze Deployed on Desktop.")
            self.maze_btn.configure(text="MAZE ACTIVE", fg_color="green")
            self.status_btn.configure(text="SENTINEL: HUNTING", fg_color="red")
            
            self.observer = Observer()
            self.observer.schedule(HoneypotHandler(self.log), desktop, recursive=False)
            self.observer.start()
            self.is_maze_active = True
        else:
            self.log("Maze Neutralized.")
            self.maze_btn.configure(text="DEPLOY GHOST MAZE", fg_color="#1f538d")
            self.status_btn.configure(text="SENTINEL: STANDBY", fg_color="gray")
            self.observer.stop()
            self.is_maze_active = False

if __name__ == "__main__":
    app = ApraApp()
    app.mainloop()