from selenium.webdriver.common.by import By
import time

def test_homepage_load(driver):
    driver.get("http://127.0.0.1:5500/index.html")
    time.sleep(2)
    title = driver.title
    assert "Quiz" in title
    print("✅ Homepage loaded successfully")

def test_form_elements_exist(driver):
    driver.get("http://127.0.0.1:5500/index.html")
    assert driver.find_element(By.ID, "name")
    assert driver.find_element(By.ID, "age")
    assert driver.find_element(By.ID, "gender")
    assert driver.find_element(By.ID, "category")
    assert driver.find_element(By.ID, "start-btn")
    print("✅ All input elements found")
