from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
import time

def test_start_quiz(driver):
    driver.get("http://127.0.0.1:5500/index.html")
    driver.find_element(By.ID, "name").send_keys("Daksh")
    driver.find_element(By.ID, "age").send_keys("19")
    Select(driver.find_element(By.ID, "gender")).select_by_visible_text("Male")
    Select(driver.find_element(By.ID, "category")).select_by_visible_text("General Knowledge")
    driver.find_element(By.ID, "start-btn").click()
    time.sleep(2)
    question_text = driver.find_element(By.ID, "question-text").text
    assert len(question_text) > 0
    print("✅ Quiz started successfully")

def test_select_answer_and_next(driver):
    driver.get("http://127.0.0.1:5500/index.html")
    driver.find_element(By.ID, "name").send_keys("Daksh")
    driver.find_element(By.ID, "age").send_keys("19")
    Select(driver.find_element(By.ID, "gender")).select_by_visible_text("Male")
    Select(driver.find_element(By.ID, "category")).select_by_visible_text("General Knowledge")
    driver.find_element(By.ID, "start-btn").click()
    time.sleep(2)
    answers = driver.find_elements(By.CLASS_NAME, "answer-btn")
    answers[0].click()
    print("✅ Selected answer")
    driver.find_element(By.ID, "next-btn").click()
    print("✅ Next button works")
