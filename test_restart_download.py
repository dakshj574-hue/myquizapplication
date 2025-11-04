from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
import time

def test_restart_and_download(driver):
    driver.get("http://127.0.0.1:5500/index.html")
    driver.find_element(By.ID, "name").send_keys("Daksh")
    driver.find_element(By.ID, "age").send_keys("19")
    Select(driver.find_element(By.ID, "gender")).select_by_visible_text("Male")
    Select(driver.find_element(By.ID, "category")).select_by_visible_text("General Knowledge")
    driver.find_element(By.ID, "start-btn").click()
    time.sleep(1)

    for _ in range(10):
        answers = driver.find_elements(By.CLASS_NAME, "answer-btn")
        answers[0].click()
        driver.find_element(By.ID, "next-btn").click()
        time.sleep(0.3)

    download_btn = driver.find_element(By.ID, "download-btn")
    assert download_btn.is_displayed()
    download_btn.click()
    print("✅ Download button works")

    driver.find_element(By.ID, "restart-btn").click()
    assert driver.find_element(By.ID, "welcome-screen").is_displayed()
    print("✅ Restart brings back to welcome screen")
