package pages.NonconformanceModule.Nonconformance;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class Nonconformance extends ApplicationKeywords {
	
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td";
	public static final String drp_nonConformanceCategory="NonConformance Category Dropdown #xpath=(//div[@id='ncListNav']//div[contains(@*,'QBdropdown')]//select)[1]";
	private static final String yesButton = "Button Yes#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'Yes')]";
	private static final String noButton = "Button No#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'No')]";
	public static final String drp_nonConformanceCategory_SearchOptions="NonConformance Category Search Options Dropdown #xpath=(//div[@id='ncListNav']//div[contains(@*,'QBdropdownOper')]//select)[1]";
	private static final String checkBox = "Check Box#xpath=//label[normalize-space()='Allow Creation of NC documents']//span[@class='dx-checkbox-icon']";
	private static final String plusButton = "Button Plus#xpath=//button[@title='New' and @class='btn ng-scope']";
	private static final String nonConformance_tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid')]";
	
	public Nonconformance(BaseClass obj) {

		super(obj);
	}
	public void verifyButtonisDisabled(String fieldLabel, String id) {
		WebElement button = driver.findElement(By.xpath("//div[@id='" + id + "']//button[normalize-space()='"+fieldLabel+"']"));
		if (!button.isEnabled()) {
			testStepPassed(fieldLabel + " button is disabled. Application shall allow a user to view only");
		} else {
			testStepFailed(fieldLabel + " button is not disabled. Application shall allow to edit");
		}
	}

	
	public void clickOnNonconformanceExistingRow(String headerName, String expectedResult, String id) {
		String ColumnField = null;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='" + id + "']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					ColumnField = " Column#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
							+ rowindex + "]//td[" + coloumnheaderIndex + "]";
					actualResult = tableRow
							.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
									+ rowindex + "]//td[" + coloumnheaderIndex + "]"))
							.getText();
					if (!actualResult.equals("")) {
						clickOn(ColumnField);
						clickOn(ColumnField);
						
						break;
					} else {
						JavascriptExecutor js = (JavascriptExecutor) driver;
						WebElement scrollBar = driver
								.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
										+ rowindex + "]//td[" + coloumnheaderIndex + "]"));
						js.executeScript("arguments[0].scrollIntoView();", scrollBar);
					}
				}
			} else {
				testStepFailed("No row may be present in grid containing table");
			}
		}

		catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}
	
	public void isButtonPresent(String btn) {
		try {
		
		
		if(isElementPresent(btn)) {
			testStepPassed("Button is present");
		}
			else {
				testStepFailed("Button is not present");
			}
		}catch (Exception e) {
			e.printStackTrace();
		}
	
	}
	public void GetText(String headerName, String id, String expectedResult) {
		boolean flag = false;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id,table, tableHeader, headerName);
			int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowIndex+"]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(expectedResult)) {
						testStepPassed("" + actualResult + " is displayed");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + expectedResult + "is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
	
	public void promptCheck() {
		try {
			String popUpText = "Pop Up Text#xpath=//div[@id='infoMess']//div[@class='modal-body ng-binding']";
		
			if(isElementDisplayed(popUpText) && isElementDisplayed(yesButton) && isElementDisplayed(noButton)) {
				testStepPassed("Text and Buttons are present");
			}else {
				testStepFailed("Text and Buttons are not present");
			}
			
			
			
		} catch (Exception e) {
			e.printStackTrace();
		}
	}


	public void selectNonConformanceCategory(String nonConformanceCategory) 
	{
		try {
			selectFromDropdown(drp_nonConformanceCategory, nonConformanceCategory);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void selectNonConformanceCategorySearchOptions(String nonConformanceCategorySearchOptions) 
	{
		try {
			selectFromDropdown(drp_nonConformanceCategory_SearchOptions, nonConformanceCategorySearchOptions);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	
	public void verifyCreateNCDisabled() {
		try {
			WebElement checkBox1 = driver.findElement(By.xpath("//label[normalize-space()='Allow Creation of NC documents']//input"));
			
			String getCheckBox = checkBox1.getAttribute("value");
			testStepInfo(getCheckBox);
			if(getCheckBox.contains("true")) {
				testStepInfo("Check Box is already selected");
				clickOn(checkBox);
				testStepInfo("Check box is selected");
				JavascriptExecutor js = (JavascriptExecutor) driver;
				WebElement scrollBar = driver
						.findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
				js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
				scrollBar.click();
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab("Nonconformance");
				WebElement plus = findWebElement(plusButton);
				String plsBtn = plus.getAttribute("disabled");
				if(plsBtn.contains("true")) {
					testStepPassed("Button is disabled");
					
				}
					else {
						testStepFailed("Button is enabled");
					}
				
				
			}else {
				clickOn(checkBox);
				JavascriptExecutor js = (JavascriptExecutor) driver;
				WebElement scrollBar = driver
						.findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
				js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
				scrollBar.click();
				
				
			}
		} catch (Exception e) {
			// TODO: handle exception
		}
	}
	
	public void verifyFieldsDisabled(String id) {
		try {
			String fieldXpath = "Field#xpath=//input[@id='"+id+"']";
			String getAttributeField = getAttributeValue(fieldXpath, "readonly");
			
			
			if(getAttributeField.equals("true")||getAttributeField.equals("readonly")) {
				testStepPassed("The field is disabled");
			}else
				testStepFailed("The field is not disabled");
			
		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
	}
	
	public void verifySelectFieldsDisabled(String id) {
		try {
			String fieldXpath = "Field#xpath=//select[@id='"+id+"']";
			String getAttributeDropdown = getAttributeValue(fieldXpath, "disabled");
			
			
			if(getAttributeDropdown.equals("true")||getAttributeDropdown.equals("readonly")) {
				testStepPassed("The field is disabled");
			}else
				testStepFailed("The field is not disabled");
			
		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
	}
	
	public void verifyTextareaFieldsDisabled(String id) {
		try {
			String fieldXpath = "Field#xpath=//textarea[@id='"+id+"']";
			String getAttributeField = getAttributeValue(fieldXpath, "readonly");
			testStepInfo(getAttributeField);
			
			if(getAttributeField.equals("true")||getAttributeField.equals("readonly"))
			 {
				testStepPassed("The field is disabled");
			}else
				testStepFailed("The field is not disabled");
			
		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
	}
	
	public void verifyMarkAsApprovePrompt() {
		
		try {
			String popUpText = "Pop Up Text#xpath=//div[@id='markAsApproval']//div[@class='modal-body ng-binding']";
		
			if(isElementDisplayed(popUpText)) {
				testStepPassed("Text are present");
			}else {
				testStepFailed("Text are not present");
			}
			
			
			
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

public void addQueryDetails() {
	try {
		String radioButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//input[@value='apprGroup']";
		
		clickOn(radioButtonXpath);
		
		clickOnButton("Query");
		clickOnNonconformanceExistingRow("Appr Grp", "MENG", "findAssigneeQueryResult");
		String okButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//div[@id='findAssigneeModel']//div[@class='fixed-length ng-binding'][contains(text(),'Ok')]";
		clickOn(okButtonXpath);
		testStepPassed("Add requirement to the Approval tab successfully");
	} catch (Exception e) {
		testStepFailed("Add requirement to the Approval tab is failed:" + e.getMessage());
		e.printStackTrace();
	}
}

public void verifyDataAddedInGrid(String headerName, String expectedResult, String id) {
	String actualResult = null;
	int index = 1;
	String table = "Table#xpath=//div[@id='"+id+"']";
	try {
		int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
		List<WebElement> tableRows = getTableRows(table, tableRow);
		if(!tableRows.isEmpty()) {
			for (WebElement tableRow : tableRows) {
				actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+index+"]//td["+coloumnheaderIndex+"]")).getText();
				if(actualResult.equals("")) {
					JavascriptExecutor js = (JavascriptExecutor) driver;
					WebElement scrollBar = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+index+"]//td["+coloumnheaderIndex+"]"));
					js.executeScript("arguments[0].scrollIntoView();", scrollBar);
				}
				else if(actualResult.equals(expectedResult)){
					testStepPassed("Data added to the grid successfully");
					break;
				}
				else
				{
					index++;
				}
			}
		}
		else {
			testStepFailed("No row may be present in grid containing table");
		}
	}
	catch(Exception e) {
		e.printStackTrace();
	}
}

public int retrieveColumnPositionInNonConformanceTable(String columnName) {
	int columnIndex=0;
	int iterColumnName=0;
	try {
		List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='ncListGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
		if(listColumnName.size()==0) {
			testStepFailed("No column names exist in Supplier table");
		}
		for(iterColumnName=0;iterColumnName<listColumnName.size();iterColumnName++) {
			//					testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
			if(columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
				columnIndex=iterColumnName+1;
				testStepInfo("\""+columnName+"\" present in Supplier table");
				break;
			}
			else {
				if(iterColumnName==(listColumnName.size()-1)) {
					testStepFailed("\""+columnName+"\" failed to display in Supplier table");
				}
			}
		}
	}
	catch (Exception e) {
		// TODO: handle exception
		e.printStackTrace();
	}
	return columnIndex;
} 

public void enterText(String fieldName, String value) {
	try {
		String textEnter = "" + fieldName + " Tab name#xpath=//label[text()='"+fieldName+"']/parent::div/input";
		clickOn(textEnter);
		typeIn(textEnter, value);
		String txt_value =  driver.findElement(By.xpath("//label[text()='"+fieldName+"']/parent::div/input")).getAttribute("value");
		if(txt_value.equalsIgnoreCase(value)) {
			testStepPassed("Successfully text entered in '"+fieldName+"' ");

		}else
		{
			testStepFailed("Not entered data in '"+fieldName+"' field");
		}
	}
	catch (Exception e) {
		e.printStackTrace();
	}

}

public void clickOnSaveButton(String buttonName) {
	try {
		String buttonXpath = "" + buttonName + " Button#xpath=(//button[@title='" + buttonName +"'])[2]";
		if (isElementDisplayed(buttonXpath)) {
			clickOn(buttonXpath);
		} else {
			testStepFailed("[" + buttonName + "] button is not available");
		}
	} catch (Exception e) {
		testStepFailed("Click on button [" + buttonName + "]");
	}

}
	
public void clickOnDropDown(String textName) {
	String btn_tabName = "" + textName + " Tab name#xpath=//select[@id='defectCode']//option[@label='"+textName+"']";
	clickOn(btn_tabName);
}

public void selectDropdownMenu(String fieldName) {

	String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//div[@id='pageContent']//select//option[text()='" + fieldName + "']";
	clickOn(dropdownXpath);
}

public void clickOnNonConformanceExistingRow(String headerName, String expectedResult, String id) {
	String ColumnField = null;
	String actualResult = null;
	String table = "Table#xpath=//div[@id='"+id+"']";
	try {
		int coloumnheaderIndex = getTableColumnIndexs(id, table, nonConformance_tableHeader, headerName);
		int rowindex = getTableRowIndexs(id, nonConformance_tableHeader, headerName,expectedResult);
		List<WebElement> tableRows = getTableRows(table, tableRow);
		if(!tableRows.isEmpty()) {
			for (WebElement tableRow : tableRows) {
				ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
				actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
				if(actualResult.equals(expectedResult)) 		 {
					clickOn(ColumnField);
					clickOn(ColumnField);
					//wait(5);
					/*Actions action = new Actions(driver);
					WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
					action.doubleClick(ele).build().perform();*/
					break;
				}
				else
				{
					JavascriptExecutor js = (JavascriptExecutor) driver;
					WebElement scrollBar = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
					js.executeScript("arguments[0].scrollIntoView();", scrollBar);
				}
			}
		}
		else {
			testStepFailed("No row may be present in grid containing table");
		}
	}

	catch (Exception e) {
		testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
		e.printStackTrace();
	}

}

public void isReadOnly(String id,String field)
{
	try {
		WebElement e=driver.findElementByXPath("//input[@id='"+id+"']");
		if(e.getAttribute("readOnly").contains("true"))
		//if(!e.isEnabled())
			testStepPassed(field+" field is read only ");	
	else
			testStepFailed(field+" field is not read only ");

	}catch(Exception e) {

		e.printStackTrace();
	}


}

public int retrieveColumnPositionInNonConformanceNCTypeSetup(String columnName) {
	int columnIndex=0;
	int iterColumnName=0;
	try {
		List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='ncTypeListGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
		if(listColumnName.size()==0) {
			testStepFailed("No column names exist in Supplier table");
		}
		for(iterColumnName=0;iterColumnName<listColumnName.size();iterColumnName++) {
			//					testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
			if(columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
				columnIndex=iterColumnName+1;
				testStepInfo("\""+columnName+"\" present in Supplier table");
				break;
			}
			else {
				if(iterColumnName==(listColumnName.size()-1)) {
					testStepFailed("\""+columnName+"\" failed to display in Supplier table");
				}
			}
		}
	}
	catch (Exception e) {
		// TODO: handle exception
		e.printStackTrace();
	}
	return columnIndex;
}

public void isButtonPresent() {
	try {
	String btn = "Export #xpath=//div[@id='ncApprovalsGridContainer']//i[@class='dx-icon dx-icon-export-to']";
	
	if(isElementPresent(btn)) {
		testStepPassed("Button is present");
	}
		else {
			testStepFailed("Button is not present");
		}
	}catch (Exception e) {
		e.printStackTrace();
	}

}



}
