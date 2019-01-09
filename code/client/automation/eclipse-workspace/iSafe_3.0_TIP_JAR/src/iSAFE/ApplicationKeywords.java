package iSAFE;

import java.util.ArrayList;
import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;

import automationFramework.APIKeywords;
import baseClass.BaseClass;

public class ApplicationKeywords extends APIKeywords {

	public ApplicationKeywords(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
	}

	public ApplicationKeywords() {

	}

	/**
	 * Retrieving table rows
	 * 
	 * @param tableObject
	 * @param tableRowObject
	 * @return
	 */
	public List<WebElement> getTableRows(String tableObject, String tableRowObject) {
		List<WebElement> tableRows = new ArrayList<WebElement>();
		try {
			WebElement tableXpath = findWebElement(tableObject);
			tableRows = findWebElementsFrom(tableXpath, tableRowObject);
		} catch (Exception e) {
			testStepFailed("Retrieving table rows functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}
		return tableRows;

	}
	
	

	/**
	 * Retrieving table header index
	 * 
	 * @param countOfButtons
	 * @param countOfButtons2
	 * @param headerName
	 * @return
	 */
	public int getTableColumnIndex(String table, String tableHeader, String headerName) {
		int index = 1;
		try { 
			
			WebElement tableXpath=findWebElement(table);
			List<WebElement> tableHeadersXpath = findWebElementsFrom(tableXpath, tableHeader);
			for (WebElement element : tableHeadersXpath) {
				String textColumnHeader = element.getText().trim();
				
				if (textColumnHeader.equals(headerName)) {
					break;
				} else {
					index++;
				}

			}

		} catch (Exception e) {
			testStepFailed("Retrieving table header index functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}
		return index;
	}
	
	
	public int getTableColumnIndexs(String table, String tableHeader, String headerName) {
		int index = 1;
		try { 
			
			WebElement tableXpath=findWebElement(table);
			List<WebElement> tableHeadersXpath = findWebElementsFrom(tableXpath, tableHeader);
	        JavascriptExecutor js = (JavascriptExecutor) driver;
	        WebElement scrollBar = driver.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td[12]"));
	        ((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",scrollBar);
	        for (WebElement element : tableHeadersXpath) {
				String textColumnHeader = element.getText().trim();
				
				if (textColumnHeader.contains(headerName)) {
					break;
				} else {
					index++;
				}

			}

		} catch (Exception e) {
			testStepFailed("Retrieving table header index functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}
		return index;
	}
	
	
	
	public int getTableRowIndex(String table, String tableHeader, String headerName) {
		int index = 0;
		try { 
			
			WebElement tableXpath=findWebElement(table);
			List<WebElement> tableHeadersXpath = findWebElementsFrom(tableXpath, tableHeader);
			for (WebElement element : tableHeadersXpath) {
				String textColumnHeader = element.getText().trim();
				if (textColumnHeader.contains(headerName)) {
					break;
				} else {
					index++;
				}

			}

		} catch (Exception e) {
			testStepFailed("Retrieving table header index functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}
		return index;
	}
	
/*	public int getTableRowIndexs(String table, String tableHeader, String headerName) {
		int index = 0;
		try { 
			
			WebElement tableXpath=findWebElement(table);
			List<WebElement> tableHeadersXpath = findWebElementsFrom(tableXpath, tableHeader);
			for (WebElement element : tableHeadersXpath) {
				String textColumnHeader = element.getText().trim();
				if (textColumnHeader.contains(headerName)) {
					break;
				} else {
					index++;
				}

			}

		} catch (Exception e) {
			testStepFailed("Retrieving table header index functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}
		return index;
	}*/
	
	

	
	 public int getTableRowIndexs(String fieldName) {
		 String columnData ="Security Group Grid column data box#xpath= //div[@id='loginIdSecurityGroupListGridContainer']//td[text()='"+fieldName+"']/..";
			WebElement columnDataValues=findWebElement(columnData);
			int inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

				return inputValue;

			
	 }

	
	/**
	 * Click on button
	 * 
	 * @param buttonName
	 */
	public void clickOnButton(String buttonName) {
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=//button[contains(text(),'" + buttonName + "')]";
			if (isElementDisplayed(buttonXpath)) {
				clickOn(buttonXpath);
			} else {
				testStepFailed("[" + buttonName + "] button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Click on button [" + buttonName + "]");
		}

	}
	
	public void clickOnRadioButton(String buttonName) {
		try {
			String buttonXpath = "" + buttonName + " RadioButton#xpath=//label[contains(text(),'" + buttonName + "')]//input[@type='radio']";
			if (isElementDisplayed(buttonXpath)) {
				clickOn(buttonXpath);
			} else {
				testStepFailed("[" + buttonName + "] radio button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Click on radio button [" + buttonName + "]");
		}

	}

	/**
	 * Select from settings drop down
	 * 
	 * @param optionName
	 */
	public void selectFromSettingsDropDown(String optionName) {
		boolean flag = true;
		try {
			clickOn(GOR.btn_settings);
			List<WebElement> optionElements = findWebElements(GOR.ele_options);
			for (WebElement element : optionElements) {
				String optionText = element.getText();
				if (optionText.equalsIgnoreCase(optionName)) {
					String optionXpath = "" + optionName
							+ " Option#xpath=//ul[@class='dropdown-menu dropdown-menu-default multi-level']//li//a[contains(text(),'"
							+ optionText + "')]";
					clickOn(optionXpath);
					flag=true;
					break;
				} else {
					flag = false;
				}
				
			}
			if (flag) {
				testStepPassed("[" + optionName + "] is selected from the options");
			} else {
				testStepFailed("[" + optionName + "] option is not available");
			}
		} catch (Exception e) {
			testStepFailed("Selecting from list options failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}
	}

	public void clickOnTab(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//a[contains(text(),'" + tabName + "')]";
		clickOn(btn_tabName);
	}

	public void clickOnSideTab(String tabName) {
		String lnk_sideTab = "Side tab#xpath=//span[contains(text(),'" + tabName + "')]";
		clickOn(lnk_sideTab);
		testStepPassed("Click on side tab "+tabName);
	}
	
	public void moveToElement(String objectLocator) {
		try {
			Actions hover = new Actions(driver);
			hover.moveToElement(findWebElement(objectLocator)).build().perform();
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}

}