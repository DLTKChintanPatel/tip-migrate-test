package iSAFE;

import java.util.ArrayList;
import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;


import automationFramework.APIKeywords;
import baseClass.BaseClass;

public class ApplicationKeywords extends APIKeywords {

	public ApplicationKeywords(BaseClass obj) {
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
			waitTime(1);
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
	
	
	public int getTableRowIndexs(String id, String tableHeader, String headerName,String expectedResult) {
		int index = 1;
		try { 
			String table = "Table#xpath=//div[@id='"+id+"']";
			int columnIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			WebElement tableXpath=findWebElement(table);
			String rowvalue = "Rows#xpath=//tr[contains(@class,'dx-data-row')]//td["+columnIndex+"]";
			List<WebElement> tableHeadersXpath = findWebElementsFrom(tableXpath, rowvalue);
	       
	        for (WebElement element : tableHeadersXpath) {
				String rowData = element.getText().trim();
				if(rowData.equals("")) {
					scrolltoElement(id, index, columnIndex);
						rowData = element.getText().trim();
				        if (rowData.equals(expectedResult)) {
				        	/*WebElement scrolltoBegining = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
							((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrolltoBegining);
							*/break;
						} else {
							index++;
						}
				}
				else {
					if (rowData.equals(expectedResult)) {
						/*WebElement scrolltoBegining = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
						((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrolltoBegining);
						*/break;
					} else {
						index++;
					}
				}
				

			}

		} catch (Exception e) {
			testStepFailed("Retrieving table header index functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}
		return index;
	}
	
	
	public int getTableColumnIndexs(String id, String table, String tableHeader, String headerName) {
		int index = 1;
		try { 
			
			WebElement tableXpath=findWebElement(table);
			List<WebElement> tableHeadersXpath = findWebElementsFrom(tableXpath, tableHeader);
	       
	        for (WebElement element : tableHeadersXpath) {
				String textColumnHeader = element.getText().trim();
				
				if(textColumnHeader.equals("")) {
					String element1 = ""+headerName+" field#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]//td["+index+"]";
					moveToElement(element1);
				        textColumnHeader = element.getText().trim();
				        if (textColumnHeader.contains(headerName)) {
				        	
							break;
						} else {
							index++;
						}
				}
				else {
					if (textColumnHeader.contains(headerName)) {
						break;
					} else {
						index++;
					}
				}
				

			}

		} catch (Exception e) {
			testStepFailed("Retrieving table header index functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}
		return index;
	}
//TODO add id	
 public int getTableRowIndex(String fieldName) {
		 String columnData ="Grid Row#xpath= //tipgrid//td[contains(text(),'"+fieldName+"')]/..";
		 int inputValue = 0;
		 if(isElementPresent(columnData)) {
			WebElement columnDataValues=findWebElement(columnData);
			inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

		 }
		 else{
			 
			 testStepFailed(fieldName+" row may not present in grid");
		 }
		 
			return inputValue;
	
	 }

	
	/**
	 * Click on button
	 * 
	 * @param buttonName
	 */
	public void clickOnButton(String buttonName) {
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=//button[normalize-space(text())='" + buttonName + "']";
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

	public void clickOnAccessControlTab(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='megaMenu']//a[contains(text(),'" + tabName + "')]";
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
	
	public void scrolltoElement(String id, int rowIndex, int columnIndex) {
		
		try {
			WebElement scrolltoElement = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + rowIndex + "]//td[" + columnIndex + "]"));
			((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrolltoElement);
				}
		catch(Exception e) {
			e.printStackTrace();
		}
		
	}
	
	public void clickOnConfigurationButton(String titleName,String id) {

		String buttonXpath = ""+titleName+" Button#xpath=//div[@id='"+id+"']//button[@title='"+titleName+"']";
		if(isElementDisplayed(buttonXpath))
		{
			clickOn(buttonXpath);
			testStepPassed(""+titleName+" button is clicked");
		}
		else {
			testStepFailed(""+titleName+" button is not clicked");
		}

	}
	
	public void clickOnAccessControlButton(String fieldLabel, String id) {

		String okButtonXpath = ""+fieldLabel+" Button#xpath=//div[@id='"+id+"']//button[text()='"+fieldLabel+"']";
		clickOn(okButtonXpath);

	}
	
	public void verifyRecordIsInserted(String headerName, String expectedResult, String gridId) {
		String actualResult = null;
		try {
			String table = "Grid Table#xpath=//div[@id='"+gridId+"']";
			int coloumnheaderIndex = getTableColumnIndex(table,GOR.tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table,GOR.tableHeader);
			if (!tableRows.isEmpty()) {
				int rowIndex = getTableRowIndexs(gridId, GOR.tableHeader, headerName, expectedResult);

				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+gridId+"']//tr[contains(@class,'dx-data-row')][" + rowIndex + "]/td[" + coloumnheaderIndex + "]")).getText().trim();
					if (actualResult.equals(expectedResult)) {
						testStepPassed("User can  insert "+expectedResult+" new record.");
						break;

					} else {
						testStepFailed("User can't allow to insert new record.");
						break;

					}
				}
			}


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
	
	public void verifyRecordIsDeleted(String headerName, String expectedResult, String gridId) {
		String actualResult = null;
		try {
			String table = "Grid Table#xpath=//div[@id='"+gridId+"']";
			int coloumnheaderIndex = getTableColumnIndex(table,GOR.tableHeader, headerName);
			int rowIndex = getTableRowIndex(expectedResult);
			List < WebElement > tableRows = getTableRows(table,GOR.tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+gridId+"']//tr[contains(@class,'dx-data-row')][" + rowIndex + "]/td[" + coloumnheaderIndex + "]")).getText().trim();
					if (!isElementPresent(actualResult)) {
						testStepPassed("User can allow to delete existing record.");
						break;

					} else {
						testStepFailed("User can't allow to delete existing record.");
						break;

					}
				}
			}
		} catch (Exception e ) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
}