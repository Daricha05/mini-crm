import time, random, string
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait, Select
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager

URL = "http://localhost:5173"

def random_phone():
    return f"06{random.randint(10_00_00_00, 99_99_99_99)}"

def main():
    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))
    wait = WebDriverWait(driver, 10)
    driver.get(URL)

    # ---------- LOGIN ----------
    wait.until(EC.element_to_be_clickable((By.CSS_SELECTOR, 'input[placeholder="Nom d\'utilisateur"]'))).send_keys("admin")
    driver.find_element(By.CSS_SELECTOR, 'input[placeholder="Mot de passe"]').send_keys("admin")
    driver.find_element(By.XPATH, "//button[contains(.,'Se connecter')]").click()

    # attendre que le formulaire soit visible
    wait.until(EC.visibility_of_element_located((By.XPATH, "//button[contains(.,'Créer le client')]")))

    # ---------- BOUCLE 100 CLIENTS ----------
    for i in range(1, 11):
        nom   = f"Teste {i}"
        email = f"teste{i}@test.com"
        phone = random_phone()
        statut = random.choice(["prospect", "actif"])

        # remplir le formulaire
        driver.find_element(By.CSS_SELECTOR, 'input[placeholder="Nom complet"]').send_keys(nom)
        driver.find_element(By.CSS_SELECTOR, 'input[type="email"]').send_keys(email)
        driver.find_element(By.CSS_SELECTOR, 'input[placeholder="Téléphone"]').send_keys(phone)

        select_el = driver.find_element(By.CSS_SELECTOR, "form select")
        Select(select_el).select_by_value(statut)

        # soumettre
        driver.find_element(By.XPATH, "//button[contains(.,'Créer le client')]").click()

        # attendre que la ligne apparaisse dans le tableau
        wait.until(EC.presence_of_element_located(
            (By.XPATH, f"//*[contains(text(),'{email}')]")
        ))

        # vider les champs pour le prochain tour (le formulaire est reset automatiquement chez toi)
        print(f"{i:03d}  {email}  → OK")

    print("✅ 10 clients créés et visibles")
    driver.quit()

if __name__ == "__main__":
    main()