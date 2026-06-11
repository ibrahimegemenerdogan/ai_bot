
import ast
import os
import sys

def secure_code_audit(file_path):
    print(f"\n--- [ APRA SECURE CODE AUDITOR: AUDITING {file_path} ] ---")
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
