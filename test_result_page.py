from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
import time

def test_quiz_completion(driver):
    driver.get("http://127.0.0.1:5500/index.html")
    driver.find_element(By.ID, "name").send_keys("Daksh")
    driver.find_element(By.ID, "age").send_keys("19")
    Select(driver.find_element(By.ID, "gender")).select_by_visible_text("Male")
    Select(driver.find_element(By.ID, "category")).select_by_visible_text("General Knowledge")
    driver.find_element(By.ID, "start-btn").click()
    time.sleep(2)

    for _ in range(10):
        answers = driver.find_elements(By.CLASS_NAME, "answer-btn")
        answers[0].click()
        driver.find_element(By.ID, "next-btn").click()
        time.sleep(0.5)

    result_text = driver.find_element(By.ID, "result-text").text
    assert "You scored" in result_text
    print("✅ Result page displayed successfully")
