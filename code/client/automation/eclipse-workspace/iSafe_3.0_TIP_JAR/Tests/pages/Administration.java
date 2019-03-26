package pages;

import java.nio.charset.Charset;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Random;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class Administration extends ApplicationKeywords {

	private static final String table = "Table Rows#xpath=//div[@id='acSecurityGroupGridContainer']";
	private static final String table_containerID = "Table Rows#xpath=//tipgrid";
	private static final String table_Approvalgroup = "Table Rows#xpath=//div[@id='findLoginIdQueryResult']";
	private static final String table_LoginId = "Administration Table Rows#xpath=//div[@id='loginIdListGridContainer']";
	private static final String table_Approvalgrid = "Approval Table Rows#xpath=//div[@id='tab_secGrpToNcType']";
	private static final String table_Approval = "Approval Group Table Rows#xpath=//div[@id='tab_identification']";
	private static final String table_Exportgrid = "Export License Table Rows#xpath=//div[@id='loginIdExportRelListGridContainer']";
	private static final String table_formGrid = "Export License form Table Rows#xpath=//div[@id='loginIdQuery']";
	private static final String table_AuditTrail = "Export License form Table Rows#xpath=//div[@id='auditExportLicenseGridContainer']";
	private static final String table_List = "List Table#xpath=//div[@id='gridListContainer']";
	private static final String menuItemAccesstable_List = "List Table#xpath=//div[@id='menuItemAccessListGridContainer']";
	private static final String table_Audit = "Audit Table#xpath=//div[@id='auditExportLicense']";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td";
	private static final String tableBussinessUnitHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//td";

	private static final String tableColumnData = "Table Column Data#xpath=//div[@class='dx-scrollable-wrapper']//tr//td";
	private static final String SecurityGroup = "Security Group Page#xpath=//div[@id='pageContent']";
	private static final String dropdown_SecurityGroup = "Security Group dropdown field#xpath=//select[contains(@class,'form-control input-sm ng-pristine')]";
	private static final String dropdownBottomLinesXpathPara = "Security Group dropdown value explanation#xpath=//div[@id='tab_secGrpToCaType']//div[contains(@class,'col-md-9 col-xs-12')]";
	private static final String dropdownOptionsValues = "Dropdown Options#xpath=//select[contains(@class,'form-control input-sm')]//option[@selected='selected']";
	private static final String businessUnittable_List = "List Table#xpath=//div[@id='businessUnitSetupListGridContainer']";
	private static final String table_ChangeBusinessUnit = "Change Business form Table Rows#xpath=//div[@id='gridContainerBU']";
	public Administration(BaseClass obj) {

		super(obj);

	}

/*	public void clickOnTab(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='megaMenu']//a[contains(text(),'" + tabName + "')]";
		clickOn(btn_tabName);
	}*/
/*	public void clickOnSecurityGroupTabs(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//a[contains(text(),'" + tabName + "')]";
		clickOn(btn_tabName);
	}*/

	public void clickonGridButton(String id, String buttonName) {

		String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='" + id + "']//button[text()='" + buttonName + "']";
		clickOn(buttonXpath);

	}
	public void clickonGridAddOrDeleteButton(String class2) {

		String buttonXpath = "Button#xpath=//button[@class='btn btn-sm']/i[contains(@class,'" + class2 + "')]";

		clickOn(buttonXpath);

	}
	public void verifyTabMayPresent(String tabName) {
		String fieldName = "tab name#xpath=//a[contains(text(),'" + tabName + "')]";
		if (isElementDisplayed(fieldName)) {
			testStepPassed(tabName + "tab is present");
		} else {
			testStepFailed(tabName + "tab is not present");
		}
	}


	public void verifyCodeMaintainanceTabMayPresent(String tabName, String id) {
		String fieldName = "tab name#xpath=//div[@id='" + id + "']//a[contains(text(),'" + tabName + "')]";
		if (isElementDisplayed(fieldName)) {
			testStepPassed(tabName + "tab is present");
		} else {
			testStepFailed(tabName + "tab is not present");
		}
	}
	public void verifyGridMayPresent(String id) {
		String fieldName = "tab name#xpath=//div[@id='" + id + "']";
		if (isElementDisplayed(fieldName)) {
			testStepPassed("Grid is displayed in this tab");
		} else {
			testStepFailed("Grid is not displayed in this tab");
		}
	}
	public void verifyQueryTabByDefault(String tabName, String fieldName) {
		String FieldLabelTextBox = "Input Box#xpath=//div[@class=' white-bk']//label[text()='" + fieldName + "']/following-sibling::input[@type='text']";
		if (isElementDisplayed(FieldLabelTextBox)) {
			testStepPassed(tabName + "tab is been default");
		} else {
			testStepFailed(tabName + "tab is not been default");
		}
	}
	public void clickOnfindFormCheckBox(String checkBox) {
		String checkboxs = "overall header Checkbox#xpath=//div[@id='loginIdListGridContainer']//div[@class='dx-datagrid-headers']//tr//td[@aria-label='" + checkBox + "']";
		try {
			if(isElementPresent(checkboxs)) {
				waitTime(3);
				clickOn(checkboxs);


			}
			else {
				WebElement scrollBar = driver.findElement(By.xpath("//div[@id='loginIdListGridContainer']//div[@class='dx-datagrid-headers']//tr//td[1]"));
				((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrollBar);
				clickOn(checkboxs);

			}
		}
		catch (Exception e) {
			e.printStackTrace();
		}
		
	}



	public void clickOnActiveCheckbox(String fieldName) {
try {
	

		String checkBox = "Active Checkbox#xpath=//label[normalize-space(text()) ='"+fieldName+"']/..//div[@class='ng-pristine ng-untouched ng-valid dx-checkbox dx-checkbox-checked dx-widget ng-not-empty']";
		String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

		if (activeCheckbox.equals("true")) {
			clickOn(checkBox);
		}


}
catch(Exception e) {
	String checkBox = " Checkbox#xpath=//label[normalize-space(text()) ='"+fieldName+"']/..//div[@class='ng-valid dx-checkbox dx-widget ng-not-empty ng-dirty ng-valid-parse ng-touched']";
	String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

	if (activeCheckbox.equals("false")) {
		testStepInfo("Already Checkbox is unchecked");
	}

}



	}

	public void clickOnInActiveCheckbox(String fieldName) {

		try {
			

			String checkBox = "Inactive Checkbox#xpath=//label[normalize-space() ='Active']/..//div[@role='checkbox']";
			String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

			if (activeCheckbox.equals("false")) {
				clickOn(checkBox);
				testStepPassed(""+fieldName+" checkbox is clicked");
			}
			else {
				testStepFailed(""+fieldName+" checkbox is not clicked");
			}


	}
	catch(Exception e) {
		testStepFailed("No any "+fieldName+" checkbox is present");
	}
		}

	public void clickOnExistingColumn(String id,String headerName, String expectedResult) {
		String ColumnField = null;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
			List < WebElement > tableRows = getTableRows(table_List, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					ColumnField = " Column#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowIndex + "]//td[" + coloumnheaderIndex + "]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(expectedResult)) {
						clickOn(ColumnField);
						break;
					} else {
						testStepFailed("The field is be contains no any value");
					}
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}


	public void verifyActiveCheckboxisActive(String fieldName) {

		String checkBox = "Checkbox#xpath=//label[text()='" + fieldName + "']/preceding-sibling::div/..//input[@value='true']";

		String activeCheckbox = findWebElement(checkBox).getAttribute("value");

		if (activeCheckbox.equalsIgnoreCase("true")) {
			testStepPassed(fieldName + "checkbox is been defaultly Checked");
		} else {
			testStepFailed(fieldName + "checkbox is not been defaultly Checked");
		}

	}


	public void enterDatainInputBox(String fieldName, String inputValues) {
		String fieldLabel = "Text Box#xpath=//div[contains(@class,'white-bk')]//label[text()='" + fieldName + "']/../input[@type='text']";
		typeIn(fieldLabel, inputValues);
	}

	public void verifyQueryDataisSameasinListTab(String headerName, String expectedResult, String id) {
		boolean flag = false;
		String actualResult = null;
		try {
			String table = "Table#xpath=//div[@id='"+id+"']";
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//div[@class='dx-scrollable-wrapper']//tr[" + rowIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(expectedResult)) {
						testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table. so the record is inserted in grid format ");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + expectedResult + " is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyQueryDataisSameasinListTabinApproval(String headerName, String expectedResult) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Approval, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_Approval, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='approvalGroupListGridContainer']//div[@class='dx-scrollable-wrapper']//tr[1]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(expectedResult)) {
						testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table. so the record is inserted in grid format ");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + expectedResult + " is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void createNewInput(String fieldName, String inputValues, String id)
	{
		String fieldLabel = "Text Box#xpath=//div[@id='" + id + "']//label[text()='" + fieldName + "']/parent::div/input[@type='text']";
		  byte[] array = new byte[7]; 
		    new Random().nextBytes(array);
		    String generatedString = new String(array, Charset.forName("UTF-8"));
		    String inputDataGeneteated = inputValues+"_"+generatedString;
			typeIn(fieldLabel, inputDataGeneteated);

	}
	public void enterDatainInputBox(String fieldName, String inputValues, String id) {
		String fieldLabel = "Text Box#xpath=//div[@id='" + id + "']//label[text()='" + fieldName + "']/parent::div/input[@type='text']";
		typeIn(fieldLabel, inputValues);

	}

	public void enterQueryDetailsfindForm(String fieldName, String inputData) {

		try {
			String fieldXpath = "" + fieldName + " Field Name#xpath=//label[text()='" + fieldName + "']/../following-sibling::div//input[@type='text']";
			typeIn(fieldXpath, inputData);

		} catch (Exception e) {
			testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}
	}


	public void enterDatainCommentInputBox(String fieldName, String inputValues) {
		String fieldLabel = "Text Box#xpath=//label[text()='" + fieldName + "']/../..//textarea";
		typeIn(fieldLabel, inputValues);
	}

	public void verifyListRecords(String fieldName, String id) {

		String gridRow = "grid data is present#xpath=//div[@id='" + id + "']//div[@class='dx-scrollable-content']//tr[@role='row']";
		if (isElementDisplayed(gridRow)) {
			testStepPassed(fieldName + " allow user to query records");

		} else {
			testStepFailed(fieldName + " shall not allow user to query records");
			
		}
	}
	public void verifySecurityGroupListColumnHeader(String headerName) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='acSecurityGroupGridContainer']//div[@class='dx-datagrid-headers']//tr//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(headerName)) {
						testStepPassed("" + headerName + " is displayed in the column Header");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + "is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifySecurityGroupColumnHeader(String headerName) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_List, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-header-row')]//td[" + coloumnheaderIndex + "]//div[contains(@class,'dx-datagrid-text-content')]")).getText();
					if (actualResult.equals(headerName)) {
						testStepPassed("" + headerName + " is displayed in the column Header");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + "is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyCheckboxHeaderLabel(String fieldLabel) {
		String fieldNames = "Field labels#xpath=//legend[text()='" + fieldLabel + "']";
		if (isElementDisplayed(fieldNames)) {
			testStepPassed(fieldLabel + " Label is displayed");
		} else {
			testStepFailed(fieldLabel + " Label is not displayed");
		}
	}

	public void verifyCheckboxisIntermediate(String fieldLabel, String optionValues) {

		String checkboxStatus = "CheckBox Value Status#xpath=//label[normalize-space(text()) ='" + fieldLabel + "']/preceding-sibling::div[@aria-checked='" + optionValues + "'] | //label[contains(text(),'" + fieldLabel + "')]/preceding-sibling::div[@aria-checked='" + optionValues + "'] ";

		if (isElementDisplayed(checkboxStatus)) {
			testStepPassed(fieldLabel + " checkbox is defaulting to intermediate option");
		} else {
			testStepFailed(fieldLabel + " checkbox is not defaulting to intermediate option");
		}

	}



	public void verifyProcessCheckboxisIntermediate(String fieldLabel, String optionValues) {

		String checkboxStatus = "CheckBox Value Status#xpath=//label[normalize-space(text()) ='" + fieldLabel + "']/../..//following-sibling::div//div[@aria-checked='" + optionValues + "']";

		if (isElementDisplayed(checkboxStatus)) {
			testStepPassed(fieldLabel + " checkbox is defaulting to intermediate option");
		} else {
			testStepFailed(fieldLabel + " checkbox is not defaulting to intermediate option");
		}

	}

	public void verifyListTabisDisplayed(String id, String fieldName) {

		String fieldLabel = "List Tab#xpath=//div[@id='" + id + "']//div[text() = '" + fieldName + "']";
		if (isElementDisplayed(fieldLabel)) {
			testStepPassed(" List Tab is displayed when query tab is executed");
		} else {
			testStepFailed(" List Tab is not displayed when query tab is executed");
		}


	}


	public void verifyScreenHeaderData(String fieldClassName, String inputFields) {
		String inputBox = "Security Group input box#xpath=//div[@class='" + fieldClassName + "']//input[@type='text']";
		WebElement securityGroupInputBox = findWebElement(inputBox);
		String inputText = securityGroupInputBox.getAttribute("value");
		
		try {
			if (inputText.equalsIgnoreCase(inputFields)) {

				testStepPassed(inputFields + " is Displayed in header field");


			} else {
				testStepFailed(inputFields + " is not Displayed in header field. Instead of we get "+inputText+"");
			}
			}
		catch (Exception e) {
			e.printStackTrace();
		}
		


	}
	
	
	public void verifyCheckboxDefaultingtoTrue(String fieldName) {

		String checkBox = "Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName + "']/preceding-sibling::input[@type='checkbox']";

		WebElement acCheckbox = findWebElement(checkBox);
		if (acCheckbox.isSelected()) {
			testStepPassed(fieldName + " checkbox is been defaulting to True for New record");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to True for New record");
		}

	}


	public void verifyCheckboxDefaultingtoFalse(String fieldName) {

		String checkBox = "Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName + "']/preceding-sibling::input[@type='checkbox']";
		WebElement acCheckbox = findWebElement(checkBox);

		if (!acCheckbox.isSelected()) {
			testStepPassed(fieldName + " checkbox is been defaulting to False for New record");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to True for New record");
		}

	}

	public void verifyUserMayAllowtoChangeCheckboxOption(String fieldName) {
		String checkBox = "Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName + "']/preceding-sibling::input[@type='checkbox']";
		WebElement checkboxs = findWebElement(checkBox);
		if (checkboxs.isSelected()) {

			if (checkboxs.isSelected()) {
				clickOn(checkBox);
				testStepPassed("User is allow to deselect " + fieldName + " Checkbox");
			} else {
				testStepFailed("User is not allow to deselect " + fieldName + " Checkbox");
			}
		} else {
			if (!checkboxs.isSelected()) {
				clickOn(checkBox);
				testStepPassed("User is allow to select " + fieldName + " Checkbox");
			} else {
				testStepFailed("User is not allow to select " + fieldName + " Checkbox");
			}
		}



	}





	public void verifyUserMayAllowtoChangeCheckboxOptionProcess(String fieldName) {
		String checkBox = "Checkbox#xpath=//label[text()='" + fieldName + "']/../../..//input[@type='checkbox']";
		WebElement checkboxs = findWebElement(checkBox);
		if (checkboxs.isSelected()) {

			if (checkboxs.isSelected()) {
				clickOn(checkBox);
				testStepPassed("User is allow to deselect " + fieldName + " Checkbox");
			} else {
				testStepFailed("User is not allow to deselect " + fieldName + " Checkbox");
			}
		} else {
			if (!checkboxs.isSelected()) {
				clickOn(checkBox);
				testStepPassed("User is allow to select " + fieldName + " Checkbox");
			} else {
				testStepFailed("User is not allow to select " + fieldName + " Checkbox");
			}
		}



	}

	public void verifyCheckboxDefaultingtoFalseProcess(String fieldName) {

		String checkBox = "Checkbox#xpath=//label[text()='" + fieldName + "']/../../..//input[@type='checkbox']";

		WebElement checkboxs = findWebElement(checkBox);

		if (!checkboxs.isSelected()) {
			testStepPassed(fieldName + " checkbox is been defaulting to False for New record");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to False for New record");
		}

	}

	public void verifyCheckboxLocatedBelow(String fieldName) {
		String checkBox = "Checkbox#xpath=//label[text()='" + fieldName + "']/../../..//input[@type='checkbox']";

		if (isElementDisplayed(checkBox)) {
			testStepPassed("Checkbox Shall display below the " + fieldName + "");
		} else {
			testStepFailed("Checkbox Shall not display below the " + fieldName + "");
		}
	}

	/*  Created below method patterned off of a similar one for the LoginIDListTab, but I no longer see that one, so I'm using the generic verifySecurityGroupColumnHeader method instead.
	 * 	 public void verifySecurityGroupApprovalGroupRelationColumnHeader(String headerName) {
 		boolean flag = false;
 		String actualResult = null;
 		try {
 			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader_List, headerName);
 			List<WebElement> tableRows = getTableRows(table_List, tableHeader_List);
 			if(!tableRows.isEmpty()) {
 				for (WebElement tableRow : tableRows) {
 					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-header-row')]//td["+coloumnheaderIndex+"]//div[contains(@class,'dx-datagrid-text-content')]")).getText();
 					if (actualResult.equals(headerName)) {
 						testStepPassed(""+ headerName +" is displayed in the column Header");
 						flag = true;
 						break;
 					} 
 				}
 			}
 			else {
 				testStepFailed("No data present in the column");
 			}
 			if (!flag) {
 				testStepFailed("" + headerName +"is not displayed in the list table, Instead we get [" + actualResult + "]");
 			}

 		} catch (Exception e) {
 			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
 			e.printStackTrace();
 		}

  }*/

	public void verifyGridContainingCheckboxDefaultValue(String headerName, String value) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_List, tableRow);
			if (!tableRows.isEmpty()) {
				actualResult = "CheckBox Value#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td[" + coloumnheaderIndex + "]//div[@aria-checked='" + value + "']";
				if (isElementPresent(actualResult)) {
					testStepPassed(headerName + " checkbox is defaulting to false");
				} else {
					testStepFailed(headerName + " checkbox is not defaulting to false");
				}

			} else {
				testStepFailed("No row is be present in grid containing table");
			}


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}


	}

	public void verifySecurityGroupGridConfigurationButton(String title) {

		String button = "Checkbox#xpath=//div[@role='tabpanel']//button[@title='" + title + "']";

		if (isElementDisplayed(button)) {
			testStepPassed("'" + title + "' Security Group grid configuration button is displayed.");
		} else {
			testStepFailed("'" + title + "' Security Group grid configuration button is not displayed.");
		}
	}
	public void verifyUserMaytoChangeGridCheckboxValue(String headerName) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_List, tableRow);
			if (!tableRows.isEmpty()) {
				actualResult = "CheckBox Value Status#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td[" + coloumnheaderIndex + "]//div[@role='checkbox']";
				WebElement checkboxs = findWebElement(actualResult);

				if (checkboxs.isSelected()) {

					if (checkboxs.isSelected()) {
						clickOn(actualResult);
						testStepPassed("User is allow to deselect " + headerName + " Checkbox");
					} else {
						testStepFailed("User is not allow to deselect " + headerName + " Checkbox");
					}
				} else {
					if (!checkboxs.isSelected()) {
						clickOn(actualResult);
						testStepPassed("User is allow to select " + headerName + " Checkbox");
					} else {
						testStepFailed("User is not allow to select " + headerName + " Checkbox");
					}
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}


	}

	public void verifyNewRowMayInserted(String headerName) {

		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_List, tableRow);
			if (!tableRows.isEmpty()) {
				int rowSize = tableRows.size();
				for (WebElement tableRow: tableRows) {

					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(" ")) {
						testStepPassed("New row is inserted in grid containing table");
						break;
					} else {
						testStepFailed("New row is not inserted in grid containing table");
					}
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void clickonColumn(String headerName) {
		String dropdownColumn = null;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_List, tableRow);
			if (!tableRows.isEmpty()) {
				int rowSize = tableRows.size();
				for (WebElement tableRow: tableRows) {
					dropdownColumn = "Dropdown Column#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[" + coloumnheaderIndex + "]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(" ")) {
						clickOn(dropdownColumn);
						break;
					} else {
						testStepFailed("The field is already contains some data");
					}
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	
	public void clickonDropdownIcon(String headerName) {
		String dropdownColumn = null;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_List, tableRow);
			if (!tableRows.isEmpty()) {
				int rowSize = tableRows.size();
				for (WebElement tableRow: tableRows) {
					dropdownColumn = "Dropdown Column#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[" + coloumnheaderIndex + "]//div[@class='dx-dropdowneditor-icon']";
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains("")) {
						WebElement dropdownIcon = findWebElement(dropdownColumn);
						dropdownIcon.click();
						testStepPassed("Dropdown icon is clicked");

						break;
					} else {
						testStepFailed("The field is already contains some data");
					}
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}


	public int getMenuItemAccessTableRowValues(String fieldName, String id) {
		String columnData = "Security Group Grid column data box#xpath= //div[@id='" + id + "']//td[contains(text(),'" + fieldName + "')]/..";
		WebElement columnDataValues = findWebElement(columnData);
		int inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

		return inputValue;
	}

	public void scrollUpMenuItemAccess() {
		try {
			WebElement element = driver.findElement(By.xpath("//div[@id='pageContent']//label[text()='Module']"));
			((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
			Thread.sleep(500);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public int getMenuItemAccessTableRowValues(String id, String itemType, String fieldName) {
		String columnData = "Security Group Grid column data box#xpath= //div[@id='" + id + "']//td[contains(text(),'" + itemType + "')]//preceding-sibling::td[contains(text(),'" + fieldName + "')]/..";
		WebElement columnDataValues = findWebElement(columnData);
		int inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

		return inputValue;


	}



	public void clickonMenuItemAccessDropdownIcon(String headerName, String expectedResult, String id, String itemType) {
		String dropdownColumn = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Approval, tableHeader, headerName);
			int rowheaderIndex = getMenuItemAccessTableRowValues(id, itemType, expectedResult);
			List < WebElement > tableRows = getTableRows(table_Approval, tableRow);
			if (!tableRows.isEmpty()) {
				dropdownColumn = "Dropdown Column#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')][" + rowheaderIndex + "]//td[" + coloumnheaderIndex + "]";

				WebElement dropdownColumns = findWebElement(dropdownColumn);

				if (isElementPresent(dropdownColumn)) {
					//JavascriptExecutor js = (JavascriptExecutor) driver;
					WebElement scrollBar = driver.findElement(By.xpath("//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')][" + rowheaderIndex + "]//td[" + coloumnheaderIndex + "]"));
					((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrollBar);
					dropdownColumns.click();
					waitTime(2);
					Actions action = new Actions(driver);
					WebElement element = driver.findElement(By.xpath("//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')][" + rowheaderIndex + "]//td[" + coloumnheaderIndex + "]"));
					action.click(element).build().perform();
				} else {
					testStepFailed("No Dropdown icon is Present");

				}


			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}


	public void clickonDropdownOption(String headerName, String dropdownValue) {
		String actualResult = null;
		int index = 1;
		try {
			String list = "#xpath=(//div[@role='option']//div[contains(@class,'dx-item-content')])";
			List < WebElement > tableRows = findWebElements(list);
			if (!tableRows.isEmpty()) {
				for(WebElement tableRow : tableRows) {

				String dropdownOptions = "DropdownOptions#xpath=(//div[@role='option']//div[contains(@class,'dx-item-content')])["+index+"]";
				actualResult = findWebElement(dropdownOptions).getText().trim();
				
				if (actualResult.equals(dropdownValue)) {
					waitTime(2);
					clickOn(dropdownOptions);
					testStepPassed(dropdownValue + " isDropdown Option is clicked");
				} else if(actualResult.equals("")){
					WebElement scrollBar = driver.findElement(By.xpath("(//div[@role='option']//div[contains(@class,'dx-item-content')])["+index+"]"));
					((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrollBar);
					clickonDropdownIcon("NC Type");
					actualResult = findWebElement(dropdownOptions).getText().trim();
					if (actualResult.equals(dropdownValue)) {
						clickOn(actualResult);
						testStepPassed(dropdownValue + " isDropdown Option is clicked");
					}
					else {
						index++;
					}
				
				}
				else {
						index++;
				}
			}			}
			else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void clickonMenuItemAccessDropdownOption(String headerName, String dropdownValue) {
		String actualResult = null;
		try {
			List < WebElement > tableRows = getTableRows(menuItemAccesstable_List, tableRow);
			if (!tableRows.isEmpty()) {
				actualResult = "Dropdown Value#xpath=//div[@role='option']//div[text()='" + dropdownValue + "']";
				if (isElementDisplayed(actualResult)) {
					clickOn(actualResult);
					testStepPassed(dropdownValue + " isDropdown Option is clicked");
				} else {
					testStepFailed("The field is already contains some data");
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void validateDropdownValues(String optionName) {

		String dropdownOptions = "Dropdown Options#xpath=//select[contains(@class,'form-control input-sm ng-pristine')]//option[text()='" + optionName + "']";
		clickOn(dropdown_SecurityGroup);
		if (isElementDisplayed(dropdownOptions)) {
			testStepPassed(optionName + " Dropdown Option is displayed ");
		} else {
			testStepFailed(optionName + " Dropdown Option is not displayed");
		}

	}
	public void selectTypeAccessDropdownValue(String optionName) {

		String dropdownoption = "Dropdown Box value " + optionName + "#xpath=//select[contains(@class,'form-control input-sm')]//option[text()='" + optionName + "']";
		try {
			clickOn(dropdownoption);

		} catch (Exception e) {
			testStepFailed("Could not click on Type Access dropdown option due to error: " + e.getClass());
			e.printStackTrace();
		}
	}

	public void validateDropdownDefaultValue(String optionName) {


		WebElement pageContent = findWebElement(SecurityGroup);
		List < WebElement > dropdownAbbrevationxpath = findWebElementsFrom(pageContent, dropdownOptionsValues);
		for (WebElement element: dropdownAbbrevationxpath) {
			String dropdownvalue = element.getText();
			if (dropdownvalue.equalsIgnoreCase(optionName)) {

				testStepPassed(optionName + " is Displayed as an default value");


			} else {
				testStepFailed(optionName + " is not Displayed as an default value");
			}

		}
	}

	
	public void validateDropdownOptionNotPresent(String headerName, String dropdownValue) {
		String actualResult = null;
		try {
			List < WebElement > tableRows = getTableRows(table_List, tableRow);
			if (!tableRows.isEmpty()) {
				actualResult = "Dropdown Value#xpath=//div[@role='option']//div[text()='" + dropdownValue + "']";
				if (!isElementPresent(actualResult)) {
					testStepPassed("As expected, the dropdown did not contain the given option.");
				} else {
					testStepFailed(dropdownValue + " was present, but should not be.");
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	/*public void SecurityGroupdropdownvalueAbbrevation(String expansionName, String id) {

		WebElement pageContent = findWebElement(SecurityGroup);
		String dropdownAbbrevation = "Dropdown Abbrevation#xpath==//div[@id='"+id+"']//div[contains(@class,'col-md-9 col-xs-12')]";
		List < WebElement > dropdownAbbrevationxpath = findWebElements(pageContent, dropdownAbbrevation);
		for (WebElement element: dropdownAbbrevationxpath) {
			String dropdownAbbrevations = element.getText();
			if (dropdownAbbrevations.contains(expansionName)) {

				testStepPassed(expansionName + " is Displayed under Dropdown Box ");


			} else {
				testStepFailed(expansionName + " is not Displayed under Dropdown Box ");
			}

		}
	}*/
	
	public void SecurityGroupdropdownvalueAbbrevation(String expansionName, String id) {
		String dropdownAbbrevation = "Dropdown Abbrevation#xpath=//div[@id='"+id+"']//div[contains(@class,'col-md-9 col-xs-12')]";
		 WebElement dropdownAbbrevationxpath = findWebElement(dropdownAbbrevation);
			String dropdownAbbrevations = dropdownAbbrevationxpath.getText();
			if (dropdownAbbrevations.contains(expansionName)) {

				testStepPassed(expansionName + " is Displayed under Dropdown Box ");


			} else {
				testStepFailed(expansionName + " is not Displayed under Dropdown Box ");
			}
	}

	public void clickonFindFormIcon(String headerName) {
		String findFormColumn = null;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_List, tableRow);
			if (!tableRows.isEmpty()) {
				int rowSize = tableRows.size();
				for (WebElement tableRow: tableRows) {
					findFormColumn = "Find Form Column#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[" + coloumnheaderIndex + "]//i[contains(@class, 'fa-ellipsis-v')]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains("")) {
						clickOn(findFormColumn);
						break;
					} else {
						testStepFailed("The field is already contain some data");
					}
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}


	public void verifyApprovalGroupData(String headerName, String expectedResult) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int coloumnDataIndex = getTableColumnIndex(table, tableColumnData, expectedResult);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='tab_secGrpToApproval']//div[@class='dx-scrollable-wrapper']//tr[" + coloumnDataIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(expectedResult)) {
						testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table. so the record is inserted in grid format ");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + expectedResult + " is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyFindFormData(String findFormId, String headerName, String expectedResult) {
		boolean flag = false;
		String actualResult = null;
		String tablepath = "Table#xpath=//div[@id='" + findFormId + "'] ";
		try {
			int coloumnheaderIndex = getTableColumnIndex(tablepath, tableHeader, headerName);
			int rowIndex = getTableRowIndex(expectedResult);
			List < WebElement > tableRows = getTableRows(tablepath, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + findFormId + "']//div[@class='dx-scrollable-wrapper']//tr[" + rowIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(expectedResult)) {
						testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table. so the record is inserted in grid format ");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + expectedResult + " is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}


	public void selectApprovalGroupFromFindFormList(String headerName) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_List, tableRow);
			if (!tableRows.isEmpty()) {
				actualResult = "CheckBox Value Status#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td[" + coloumnheaderIndex + "]//div[@role='checkbox']";
				WebElement checkboxs = findWebElement(actualResult);

				if (checkboxs.isSelected()) {

					if (checkboxs.isSelected()) {
						clickOn(actualResult);
						testStepPassed("User is allow to deselect " + headerName + " Checkbox");
					} else {
						testStepFailed("User is not allow to deselect " + headerName + " Checkbox");
					}
				} else {
					if (!checkboxs.isSelected()) {
						clickOn(actualResult);
						testStepPassed("User is allow to select " + headerName + " Checkbox");
					} else {
						testStepFailed("User is not allow to select " + headerName + " Checkbox");
					}
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}


	}

	public void clickonDeletePopupButton(String popupText, String value) {

		String button1 = "" + value + " button#xpath=//div[contains(text(),'" + popupText + "')]/..//button[text()='" + value + "']";
		String button2 = "" + value + " button#xpath=//div[contains(text(),'" + popupText + "')]/..//button/div[text()='" + value + "']";

		if (isElementPresent(button1)) {
			clickOn(button1);
			testStepPassed("Record has been sucessfully deleted");
		}
		else if(isElementPresent(button2)) {
			clickOn(button2);
			testStepPassed("Record has been sucessfully deleted");
		}
		else {
			testStepFailed("Record has not yet been deleted");

		}
	}

	public void verifyApprovalGroupListColumnHeader(String headerName, String id) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Approval, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_Approval, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//div[@class='dx-datagrid-headers']//tr//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(headerName)) {
						testStepPassed("" + headerName + " is displayed in the column Header");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + "is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}


	public void verifyBussinessUnitScreenHeader(String headerName, String fieldClassName) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Approval, tableHeader, headerName);
			String inputBox = "Approval Group input box#xpath=//div[@class='" + fieldClassName + "']//input[@type='text']";
			WebElement ApprovalGroupInputBox = findWebElement(inputBox);
			String inputText = ApprovalGroupInputBox.getAttribute("value");
			List < WebElement > tableRows = getTableRows(table_Approval, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='tab_identification']//div[@class='dx-scrollable-wrapper']//tr[1]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(inputText)) {
						testStepPassed(actualResult + " is Displayed in header field");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed(actualResult + " is Displayed in header field");
			}

		} catch (Exception e) {
			testStepFailed("Validate header field functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}


	public void verifyApprovalGroupHeader(String expectedValue, String fieldClassName) {

		String inputBox = "Approval Group input box#xpath=//div[@class='" + fieldClassName + "']//input[@type='text']";
		WebElement ApprovalGroupInputBox = findWebElement(inputBox);
		String inputText = ApprovalGroupInputBox.getAttribute("value");

		if (inputText.equals(expectedValue)) {
			testStepPassed(expectedValue + " is Displayed in header field");
		} else {
			testStepFailed("" + expectedValue + "is not present in header.Instead of we get " + inputText + "");
		}


	}



	public void verifyApprovalGroupBussinessHeader(String fieldClassname1, String fieldClassname2) {

		String inputBox1 = "Approval Group Header input box#xpath=//div[@class='" + fieldClassname1 + "']//input[@type='text']";
		String inputBox2 = "Approval Group  input box#xpath=//div[@class='" + fieldClassname2 + "']//input[@type='text']";
		WebElement ApprovalGroupInputBox1 = findWebElement(inputBox1);
		String inputText1 = ApprovalGroupInputBox1.getAttribute("value");
		WebElement ApprovalGroupInputBox2 = findWebElement(inputBox2);
		String inputText2 = ApprovalGroupInputBox2.getAttribute("value");
		if (inputText1.equals(inputText2)) {
			testStepPassed(inputText2 + " is Displayed in header field");
		} else {
			testStepFailed("" + inputText2 + "is not present in header.Instead of we get " + inputText1 + "");
		}


	}


	public void verifyACTabMayNotPresent(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='megaMenu']//a[contains(text(),'" + tabName + "')]";
		if (!isElementPresent(btn_tabName)) {
			testStepPassed("The " + tabName + " is not present in this list");
		} else {
			testStepFailed("The " + tabName + " is present in this list");

		}
	}

	public void verifyACTabMayPresent(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='megaMenu']//a[contains(text(),'" + tabName + "')]";
		if (isElementPresent(btn_tabName)) {
			testStepPassed("The " + tabName + " should display in this list");
		} else {
			testStepFailed("The " + tabName + " should not display present in this list");

		}
	}

	public void verifyInputFieldisDisplayed(String fieldName) {
		String fieldPath = "Input field#xpath=//label[text()='" + fieldName + "']/..//input[@type='text']";

		if (isElementDisplayed(fieldPath)) {
			testStepFailed("" + fieldName + " is enabled");
		} else {
			testStepPassed("" + fieldName + " is not enabled");
		}
	}

	public void verifyuserMayCreateRecord(String id, String expectedResult, String headerName) {
		String table = "Table#xpath=//div[@id='" + id + "']";
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id,table, tableHeader, headerName);
			int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
			List < WebElement > tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + rowIndex + "]//td[" + coloumnheaderIndex + "]")).getText().trim();
					if (actualResult.equals(expectedResult)) {
						testStepPassed(expectedResult + " is displayed so user is allow to create record");
					} else {
						testStepFailed(expectedResult + " is not displayed so user is not allow to create record");
					}
				}

		}
			else {
				testStepFailed("No row is be present in grid containing table");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
		
	}
	public void clickOnApprovalGroupTab(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//li[@id='caList']//a[contains(text(),'" + tabName + "')]";
		clickOn(btn_tabName);
	}


	public void clickonRightScopeIcon(String headerName) {
		String rightScope = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_List, tableRow);
			if (!tableRows.isEmpty()) {
				int rowSize = tableRows.size();
				rightScope = "Right Scope#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[" + coloumnheaderIndex + "]//i[contains(@class,'pull-right')]";
				if (isElementDisplayed(rightScope)) {
					WebElement rightScopeIcon = findWebElement(rightScope);
					rightScopeIcon.click();
					testStepPassed("Dropdown icon is clicked");
				} else {
					testStepFailed("The field is already contains some data");
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}


	public void verifyElipseIcon(String headerName, String style) {
		String elipseIcon = null;

		int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
		elipseIcon = "Right Scope#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-header-row')]//td[" + coloumnheaderIndex + "]//div[contains(@style,'" + style + "')]";
		if (isElementDisplayed(elipseIcon)) {
			testStepPassed("Elipse(Spyglass) are displayed at " + style + " of " + headerName + "");
		} else {
			testStepFailed("Elipse(Spyglass) are not displayed at " + style + " of " + headerName + "");
		}
	}

	public String verifyApprovedGroupGridData(String headerName, String expectedResult) {
		String actualResult = null;
		int index = 1;
		String[] loginID = expectedResult.split(",");
		
		try {
			for (String cells: loginID) {

				int coloumnheaderIndex = getTableColumnIndex(table_Approvalgrid, tableHeader, headerName);
				WebElement table = findWebElement(table_Approvalgrid);
				List < WebElement > tableRows = table.findElements(By.xpath(".//tr"));
				if (!tableRows.isEmpty()) {
					for (WebElement tableRow: tableRows) {
						actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + index + "]//td[" + coloumnheaderIndex + "]")).getText();

						if (expectedResult.contains(actualResult)) {
							testStepPassed("" + cells + " login Id is displayed in Login ID field");
							break;
						} else {

							testStepFailed("" + cells + " login Id is not  displayed in Login ID field.Insead of we get " + actualResult + "");
							break;

						}
					}

				} else {
					testStepFailed("No data present in the column");
				}
				index++;

			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
		return actualResult;

	}


	public void verifyFindFormPresent(String findFormName) {
		String findForm = "find form name#xpath=//div[@id='" + findFormName + "']";
		if (isElementDisplayed(findForm)) {
			testStepPassed(findFormName + " find form is present");
		} else {
			testStepFailed(findFormName + " find form is not present");
		}
	}

	public void clickOnApprovalGroupFindFormRadioButton(String radioButtonName) {
		String radioButton = "" + radioButtonName + " Radio Button name#xpath=//div[@id='findAssigneeModel']//input[contains(text(),'" + radioButtonName + "')]";
		clickOn(radioButton);
	}

	public void clickOnRow(String headerName, String desiredCell) {
		String desiredColumn = null;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_List, tableRow);
			if (!tableRows.isEmpty()) {
				int rowSize = tableRows.size();
				for (WebElement tableRow: tableRows) {
					desiredColumn = "Desired Column#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[" + coloumnheaderIndex + "]//div[contains(@text,'" + desiredCell + "')]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(desiredCell)) {
						WebElement cell = findWebElement(desiredColumn);
						cell.click();
						testStepPassed("" + desiredCell + " clicked");

						break;
					} else {
						testStepFailed("The desired cell is not be present");
					}
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyButtonisDisplayed(String buttonName) {

		String buttonNameXpath = "" + buttonName + " Button#xpath=//button[contains(text(),'" + buttonName + "')]";
		String buttonTitleXpath = "" + buttonName + " Button#xpath=//button[contains(@title,'" + buttonName + "')]";
		if (isElementDisplayed(buttonNameXpath) || isElementDisplayed(buttonTitleXpath)) {
			testStepPassed("[" + buttonName + "] button is available");
		} else {
			testStepFailed("[" + buttonName + "] button is not available");
		}

	}

	public void verifyButtonIsNotDisplayed(String elementXpath, String buttonName) {
		String buttonNameXpath = "" + buttonName + " Button#xpath=" + elementXpath + "//button[contains(text(),'" + buttonName + "')]";
		String buttonTitleXpath = "" + buttonName + " Button#xpath=" + elementXpath + "//button[contains(@title,'" + buttonName + "')]";
		if (isElementDisplayed(buttonNameXpath) || isElementDisplayed(buttonTitleXpath)) {
			testStepFailed("[" + buttonName + "] button is available");
		} else {
			testStepPassed("[" + buttonName + "] button is not available");
		}
	}


	public int getTableRowValues(String fieldName) {

		String row = "Rows#xpath=//div[@id='loginIdListGridContainer']//tr//td[text()='" + fieldName + "']/..";

		WebElement rowIndex = findWebElement(row);

		int inputValue = new Integer(rowIndex.getAttribute("aria-rowindex"));
		return inputValue;



	}


	public int getformTableRowValues(String id, String fieldName) {

		String row = "Rows#xpath=//div[@id='" + id + "']//tr//td[contains(text(),'" + fieldName + "')]/..";

		WebElement rowIndex = findWebElement(row);

		int inputValue = new Integer(rowIndex.getAttribute("aria-rowindex"));
		return inputValue;



	}


	public void validateColumnDetailsinElipse(String headerName1, String firstName1, String firstName2) {
		boolean flag = false;
		String actualResult = null;
		String[] firstName = {
				firstName1,
				firstName2
		};
		try {
			for (String firstNames: firstName) {
				int columnIndex = getTableColumnIndex(table_LoginId, tableHeader, headerName1);

				int rowIndex = getTableRowValues(firstNames);
				List < WebElement > tableRows = getTableRows(table_LoginId, tableHeader);

				String checkBox = "Checkbox#xpath=//div[@id='loginIdListGridContainer']//tr[@aria-rowindex='" + rowIndex + "']//td[1]";
				if (!tableRows.isEmpty()) {
					for (WebElement tableRow: tableRows) {
						actualResult = tableRow.findElement(By.xpath("//div[@id='loginIdListGridContainer']//tr[@aria-rowindex='" + rowIndex + "']//td[" + columnIndex + "]")).getText().trim();
						if (actualResult.equals(firstNames)) {
							clickOn(checkBox);
							flag = true;
							break;
						}

					}

				} else {
					testStepFailed("No data present in the column");
				}
			}
			if (!flag) {
				testStepFailed("" + headerName1 + " : " + firstName1 + " is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void clickOnOkButton(String fieldName, String id) {

		String okButton = "" + fieldName + " button#xpath=//div[@id='" + id + "']//button[contains(@title,'" + fieldName + "')]";
		clickOn(okButton);


	}

	public void verifyApprovalRevisedByField(String headerName, String expectedResult) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			int rowheaderIndex = getTableColumnIndex(table_List, tableHeader, expectedResult);

			List < WebElement > tableRows = getTableRows(table_List, tableHeader);
			if (!tableRows.isEmpty()) {

				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]['" + rowheaderIndex + "']/td[" + coloumnheaderIndex + "]")).getText();


					if (actualResult.equals(expectedResult)) {

						testStepPassed(actualResult + " is Same as in both input by user and in Revised By Field");
						break;
					} else {
						testStepFailed(actualResult + " is not Same as in both input by user and in Revised By Field");
						break;

					}
				}
			} else {
				testStepFailed("No data present in the column");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}


	public void clickOnelipseIcon(String headerName, String style) {
		String elipseIcon = null;

		int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
		elipseIcon = "Elipse Icon#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-header-row')]//td[" + coloumnheaderIndex + "]//div[contains(@style,'" + style + "')]";
		if (isElementDisplayed(elipseIcon)) {
			clickOn(elipseIcon);
		} else {
			testStepFailed("No element is present");
		}
	}


	public void verifyDataMayPresentinElipse(String headerName, String expectedResult) {
		try {
			String expectedResults = null;
			String elipseXpath = "Elipse #xpath=//div[@class='dx-popup-content']";
			String elipseData = "Elipse Rows#xpath=//div[@class='dx-item-content dx-list-item-content']";
			expectedResults = expectedResult;
			List < WebElement > elipseRows = getTableRows(elipseXpath, elipseData);
			if (!elipseRows.isEmpty()) {

				for (WebElement elipseRow: elipseRows) {
					String actualResult = elipseRow.getText().trim();
					if (actualResult.equals(expectedResults)) {

						testStepPassed(actualResult + " is displayed in field label");
						break;
					} else {
						testStepFailed(actualResult + " is displayed not in field label");
						break;

					}
				}
			} else {
				testStepFailed("No data present in the column");
			}

		} catch (Exception e) {
			testStepFailed("Validate elipse failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void clickonElipseOkButton(String fieldName) {
		String elipseOkButton = "Elipse Ok button#xpath=//div[@class='dx-button-content']//span[text()='" + fieldName + "']";
		clickOn(elipseOkButton);

	}

	public void validateColumnDetailsinLoginId(String headerName1, String firstName1, String firstName2) {
		boolean flag = false;
		String actualResult = null;
		String[] firstName = {
				firstName1,
				firstName2
		};
		try {
			for (String firstNames: firstName) {
				int columnIndex = getTableColumnIndex(table_LoginId, tableHeader, headerName1);

				int rowIndex = getTableRowValues(firstNames);
				List < WebElement > tableRows = getTableRows(table_LoginId, tableHeader);

				String checkBox = "Checkbox#xpath=//div[@id='loginIdListGridContainer']//tr[@aria-rowindex='" + rowIndex + "']//td[1]";
				if (!tableRows.isEmpty()) {
					for (WebElement tableRow: tableRows) {
						actualResult = tableRow.findElement(By.xpath("//div[@id='loginIdListGridContainer']//tr[@aria-rowindex='" + rowIndex + "']//td[" + columnIndex + "]")).getText().trim();
						if (actualResult.equals(firstNames)) {
							clickOn(checkBox);
							flag = true;
							break;
						}

					}

				} else {
					testStepFailed("No data present in the column");
				}
			}
			if (!flag) {
				testStepFailed("" + headerName1 + " : " + firstName1 + " is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public int getExportTableRowIndexs(String fieldName) {
		String columnData = "Security Group Grid column data box#xpath= //div[@id='gridListContainer']//td[text()='" + fieldName + "']/..";
		WebElement columnDataValues = findWebElement(columnData);
		int inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

		return inputValue;


	}

	public void verifyeExportLicenseColumnData(String headerName, String expectedResult) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			int columnIndex = getExportTableRowIndexs(expectedResult);

			List < WebElement > tableRows = getTableRows(table_List, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + columnIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(expectedResult)) {
						testStepPassed(actualResult + " is same as displayed in list tab that we are entered in query tab");
						break;

					} else {
						testStepFailed(actualResult + " is not same as displayed in list tab that we are entered in query tab");
					}
				}
			}


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}


	public void verifyeExportLicenseColumnDatas(String headerName, String expectedResult) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			int columnIndex = getExportTableRowIndexs(expectedResult);

			List < WebElement > tableRows = getTableRows(table_List, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + columnIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(expectedResult)) {
						testStepPassed(actualResult + "is same as that we are entered in query tab");
						break;

					} else {
						testStepFailed(actualResult + "is not same as that we are entered in query tab");
					}
				}
			}


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
	
	public void clickOnFileInsertToDownload(String fileName) {

		String fileSource = "" + fileName + " file#xpath=//button[contains(@title,'" + fileName + "')]";
		if (isElementPresent(fileSource)) {
			clickOn(fileSource);
		} else {
			testStepFailed(fileName + " file fail to display");

		}
	}
	
	public void verifyFileInsertIsDelete(String fileName) {

		String fileSource = "" + fileName + " file#xpath=//button[contains(@title,'" + fileName + "')]";
		if (!(isElementPresent(fileSource))) {
			testStepPassed(fileName + " file delete successfully");
		} else {
			testStepFailed(fileName + " file fail to delete");

		}
	}
	
	public void verifyeExportLicenseMBUColumnData(String id,String headerName, String expectedResult) {
		String actualResult = null;
		try {

			int coloumnheaderIndex = getTableColumnIndexs(id,table_List, tableHeader, headerName);
			int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);

			List < WebElement > tableRows = getTableRows(table_List, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(expectedResult)) {
						testStepPassed(actualResult + "is same as that we are entered in query tab");
						break;

					} else {
						testStepFailed(actualResult + "is not same as that we are entered in query tab");
					}
				}
			}


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
	public void clickOnExportLicenseTabs(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//a[contains(text(),'" + tabName + "')]";
		clickOn(btn_tabName);
	}

	public void enterDateinInputBox(String fieldName, String inputValues, String id, String dateID) {

		String[] date = inputValues.split("/");

		for (int index = 0; index < date.length; index++) {
			//typeIn(fieldLabel, date[index]);
			WebElement dateField = driver.findElement(By.xpath("//div[@id='" + id + "']//label[text()='" + fieldName + "']/..//following-sibling::div//input[@id='" + dateID + "']"));
			dateField.sendKeys(date[index]);
			dateField.sendKeys(Keys.ENTER);
		}


	}

	public void verifyGridDataMayPresent(String queryingDetails, String fieldLabel) {
		try {

			WebElement table = findWebElement(table_List);
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr"));
			if (!tableRows.isEmpty()) {
				testStepPassed("Query tab is allow user to query using " + queryingDetails + " for " + fieldLabel + "");
			} else {
				testStepFailed("Query tab is not allow user to query using " + queryingDetails + " for " + fieldLabel + "");

			}


		} catch (Exception e) {

		}
	}


	public void verifyRadioButtonisDefaultlySelected(String LegendText, String fieldName) {
		String radioButton = " Radio Button#xpath=//legend[text()='" + LegendText + "']/..//input[@type='radio']/..//label[text()='" + fieldName + "']";
		WebElement radioButtons = findWebElement(radioButton);

		if (radioButtons.isSelected()) {
			testStepPassed("" + fieldName + " radio button is Defaultly Selected");
		} else {
			testStepFailed("" + fieldName + " radio button is not Defaultly Selected");
		}
	}
	public void verifyHeaderButton(String fieldName) {

		String headerButton = "Header button#xpath=//button[@title='" + fieldName + "']";

		String headerButtons = findWebElement(headerButton).getAttribute("disabled");

		if (headerButtons.equals("true")) {
			testStepPassed(fieldName + " button is been defaultly inactive");
		} else {
			testStepFailed(fieldName + " button is not been defaultly inactive");
		}

	}

	public void verifyExportLicenseScreenHeaderData(String modelName, String inputFields, String data) {
		String inputBox = "Security Group input box#xpath=//label[text()='" + inputFields + "']/../following-sibling::div//input[@ng-model='vm.domain.currentSelectedRecord." + modelName + "']";
		WebElement securityGroupInputBox = findWebElement(inputBox);
		String inputText = securityGroupInputBox.getAttribute("value");

		if (inputText.equalsIgnoreCase(data)) {

			testStepPassed(data + " is Displayed in header field");


		} else {
			testStepFailed(data + " is not Displayed in header field");
		}


	}


	/*public void verifyExportLicenseheaderisDisabled(String modelName1, String inputFields1,String modelName2, String inputFields2) {

	String[]firstName = {firstName1,firstName2};

	String inputBox ="Security Group input box#xpath=//label[text()='"+inputFields+"']/../following-sibling::div//input[@ng-model='vm.domain.currentSelectedRecord."+modelName+"']";
	WebElement securityGroupInputBox=findWebElement(inputBox);

	if (!securityGroupInputBox.isEnabled()) {

		testStepPassed("In "+inputFields+" we cant be change any data");


	}
	else
	{
		testStepFailed("In "+inputFields+" we can be change any data");
	}


}


String[]firstName = {firstName1,firstName2};
try {
	for(String firstNames : firstName) {
	int columnIndex = getTableColumnIndex(table_LoginId, tableHeader, headerName1);

	int rowIndex = getTableRowValues(firstNames );	
	List<WebElement> tableRows = getTableRows(table_LoginId, tableHeader);

	String checkBox = "Checkbox#xpath=//div[@id='loginIdListGridContainer']//tr[@aria-rowindex='"+rowIndex+"']//td[1]";
	if(!tableRows.isEmpty()) {
		for (WebElement tableRow : tableRows) {
			actualResult = tableRow.findElement(By.xpath("//div[@id='loginIdListGridContainer']//tr[@aria-rowindex='"+rowIndex+"']//td["+columnIndex+"]")).getText().trim();
			if (actualResult.equals(firstNames)) {
				clickOn(checkBox);
				flag = true;
				break;
			} 

}*/



	public void verifyExportlicenseListColumnHeader(String id,String headerName) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id,table_List, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_List, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//div[@class='dx-datagrid-headers']//tr//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(headerName)) {
						testStepPassed("" + headerName + " is displayed in the column Header");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + "is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void scrollUp(String fieldName) {
		try {
			WebElement element = driver.findElement(By.xpath("//button[@title='" + fieldName + "']"));
			((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
			Thread.sleep(500);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}


	public void scrollDown(String fieldName) {
		try {
			WebElement element = driver.findElement(By.xpath("//button[text()='" + fieldName + "']"));
			((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
			Thread.sleep(500);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}


	public void scrollSide(String headerName) {

		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_List, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//div[@class='dx-datagrid-headers']//tr//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(headerName)) {
						WebElement element = driver.findElement(By.xpath("//div[@id='gridListContainer']//div[@class='dx-datagrid-headers']//tr//td[" + coloumnheaderIndex + "]"));
						((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
						Thread.sleep(500);
						break;
					} else {
						testStepFailed("Not Scroll on left or right");
					}
				}
			}

		} catch (Exception e) {
			e.printStackTrace();
		}


	}



	public void doubleClickOnElement(String headerName, String expectedResult) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			int columnIndex = getExportTableRowIndexs(expectedResult);

			List < WebElement > tableRows = getTableRows(table_List, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + columnIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(expectedResult)) {
						Actions action = new Actions(driver);
						WebElement element = driver.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + columnIndex + "]//td[" + coloumnheaderIndex + "]"));
						action.doubleClick(element).build().perform();
						break;
					} else {
						testStepFailed(actualResult + " is not same as displayed in list tab that we are entered in query tab");
					}
				}
			}


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public String getListElement(String id, String headerName) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);

			if (coloumnheaderIndex >= 13) {
				//JavascriptExecutor js = (JavascriptExecutor) driver;
				WebElement scrollBar = driver.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td[12]"));
				((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrollBar);
				coloumnheaderIndex = getTableColumnIndexs(id, table_List, tableHeader, headerName);
				List < WebElement > tableRows = getTableRows(table_List, tableHeader);
				if (!tableRows.isEmpty()) {
					for (WebElement tableRow: tableRows) {
						actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td[" + coloumnheaderIndex + "]")).getText();

					}
				}
			} else {
				List < WebElement > tableRows = getTableRows(table_List, tableHeader);
				if (!tableRows.isEmpty()) {
					for (WebElement tableRow: tableRows) {
						actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td[" + coloumnheaderIndex + "]")).getText();


					}
				}
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
		return actualResult;
	}



	public void verifyExportLicenseTabisDisplayed(String id, String fieldName) {

		String fieldLabel = "Export License Tab#xpath=//div[@id='" + id + "']//label[text() = '" + fieldName + "']";
		if (isElementDisplayed(fieldLabel)) {
			testStepPassed(" Export License is displayed when list tab is executed or Modifying the data");
		} else {
			testStepFailed(" Export License tab is not displayed when list tab is executed or modifying the dara");
		}



	}
	public void clickOnTabs(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//a[contains(text(),'" + tabName + "')]";
		clickOn(btn_tabName);
	}

	public void verifyTextboxFieldData(String id,String fieldNames) {

		try {
			String listData = null;
			clickOnTabs("List");

			listData = getListElement(id ,fieldNames);
			if (!listData.equals("")) {

				clickOnTabs("Export License");
				String fieldLabel = driver.findElement(By.xpath("//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='text']")).getAttribute("value");

				if (listData.equals(fieldLabel)) {
					testStepPassed("" + fieldLabel + " is same as that we are entered");
				} else {
					testStepFailed("" + fieldLabel + " is not same as that we are entered");
				}

			} else {
				listData = getListElement(id ,fieldNames);

				clickOnTabs("Export License");
				String fieldLabel = driver.findElement(By.xpath("//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='text']")).getAttribute("value");

				if (listData.equals(fieldLabel)) {
					testStepPassed("" + fieldLabel + " is same as that we are entered");
				} else {
					testStepFailed("" + fieldLabel + " is not same as that we are entered");
				}

			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}


	public void verifyDateTextboxFieldLabels(String id ,String fieldNames) {

		try {
			String listData = null;
			clickOnTabs("List");

			listData = getListElement(id ,fieldNames);
			if (!listData.equals("")) {

				clickOnTabs("Export License");
				String fieldLabel = driver.findElement(By.xpath("//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='date']")).getAttribute("value");


				String[] dateParts = fieldLabel.split("-");
				String day = dateParts[2];
				String month = dateParts[1];
				String year = dateParts[0];

				String date = month + "/" + day + "/" + year;

				if (listData.equals(date)) {
					testStepPassed("" + fieldLabel + " is same as that we are entered");
				} else {
					testStepFailed("" + fieldLabel + " is not same as that we are entered");
				}

			} else {
				listData = getListElement(id ,fieldNames);

				clickOnTabs("Export License");
				String fieldLabel = driver.findElement(By.xpath("//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='date']")).getAttribute("value");

				if (listData.equals(fieldLabel)) {
					testStepPassed("" + fieldLabel + " is same as that we are entered");
				} else {
					testStepFailed("" + fieldLabel + " is not same as that we are entered");
				}

			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}


	public void clickOnpopupOkButton(String fieldName, String id) {

		String okButton = "" + fieldName + " button#xpath=//div[@id='" + id + "']//button[@title='" + fieldName + "']";
		clickOn(okButton);

	}


	public void verifyqueryMayAlreadyExist(String fieldLabel, String popupText, String pageID, String titleName, String securityGroup, String securityFieldValue, String tabname) {
		String duplicateQuery = "Duplicate Query dialog box#xpath=//div[contains(text(),'" + popupText + "')]/..";
		if (!isElementPresent(duplicateQuery)) {
			testStepPassed("New Query is created");

		} else {
			clickonPopupButton(popupText, fieldLabel);
			clickOnConfigurationButton(titleName, pageID);
			clickOnTabs(tabname);
			enterDatainInputBox(securityFieldValue, securityGroup);
			clickOnButton(fieldLabel);
		}

	}



	public void verifyLicenseTypeRadioGroup(String radioButton) {
		String radioButtonLabel = null;

		radioButtonLabel = driver.findElement(By.xpath("//legend[text()='License Type']/..//input[@type='radio']/..//label[text()='" + radioButton + "']")).getText();
		if (radioButtonLabel.equals(radioButton)) {
			testStepPassed("" + radioButtonLabel + " is diplayed in license type tab");

		} else {
			testStepFailed("" + radioButtonLabel + " is not diplayed in license type tab");

		}
	}

	public void verifyModifyData(String fieldNames, String processType, String fieldValue) {


		String fieldLabel = driver.findElement(By.xpath("//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='text']")).getAttribute("value");

		if (fieldValue.equals(fieldLabel)) {
			testStepPassed("" + fieldLabel + " is modify based on " + processType + "");
		} else {
			testStepFailed("" + fieldLabel + " is not modify based on " + processType + "");
		}

	}

	public void verifyExportLicenseTabMayPresent(String textLabel) {
		String Textlabel = "Text field#xpath=//div[@id='reporting']//input[@type='text']/..//label[text()='" + textLabel + "']";

		if (isElementDisplayed(Textlabel)) {
			testStepPassed("Export License tab is displayed when we are been click edit");

		} else {
			testStepFailed("Export License tab is not displayed when we are been click edit");

		}
	}
	public int verifyRevisionNoInLoginIdRelationTab(String headerName, String expectedResult, String gridId) {

		String gridActualResult = null;
		int revisionNo = 0;
		try {
			int gridColoumnheaderIndex = getTableColumnIndex(table_Exportgrid, tableHeader, headerName);
			int gridRowIndex = getExportTableRowValues(expectedResult, gridId);
			List < WebElement > gridtableRows = getTableRows(table_formGrid, tableRow);
			if (!gridtableRows.isEmpty()) {
				for (WebElement gridtableRow: gridtableRows) {
					gridActualResult = gridtableRow.findElement(By.xpath("//div[@id='loginIdExportRelListGridContainer']//tr[contains(@class,'dx-data-row')][" + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]")).getText();
					revisionNo = new Integer(gridActualResult);
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

		return revisionNo;
	}
	public void verifyRevisionIncrement(int beforeApply, int afterApply) {
		try {
			if (afterApply == beforeApply + 1) {
				testStepPassed("Revision incremented after save the record");
			} else {
				testStepFailed("Revision not modified");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();

		}
	}

	public void verifyBeforeStatus(String headerName, String titleName, String id, String expectedResult, String okButton, String OkButtonId, String AuditTrailButton) {
		String actualResult = null;
		String buttonXpath = "" + titleName + " Button#xpath=//div[@id='" + id + "']//button[@title='" + titleName + "']";
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Audit, tableHeader, headerName);

			List < WebElement > tableRows = getTableRows(table_Audit, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='auditExportLicense']//tr[contains(@class,'dx-data-row')][1]/td[" + coloumnheaderIndex + "]")).getText();
					break;
				}
			}

			for (int index = 0; index < 1; index++) {
				clickOnpopupOkButton(okButton, OkButtonId);
				enterDatainInputBox(headerName, "SAMPLE", "reporting");
				clickOn(buttonXpath);
			}
			clickOnButton(AuditTrailButton);

			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='auditExportLicense']//tr[contains(@class,'dx-data-row')][2]/td[" + coloumnheaderIndex + "]")).getText();
					break;
				}
			}

			if (actualResult.equals(expectedResult)) {
				testStepPassed(" Export License Audit Trail Export License tab shall display the 'before status' for each field on the Export License tab");

			} else {
				testStepFailed(" Export License Audit Trail Export License tab shall not display the 'before status' for each field on the Export License tab");

			}
			clickOnpopupOkButton(okButton, OkButtonId);


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
	public void verifyBeforeStatusInPartNumber(String headerName, String titleName, String id, String expectedResult, String okButton, String OkButtonId, String AuditTrailButton) {
		String actualResult = null;
		//String buttonXpath = "" + titleName + " Button#xpath=//div[@id='" + id + "']//button[@title='" + titleName + "']";
		try {
			clickOnTab("Part Number Relation");
			int coloumnheaderIndex = getTableColumnIndex(table_Audit, tableHeader, headerName);

			List < WebElement > tableRows = getTableRows(table_Audit, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='auditExportLicense']//tr[contains(@class,'dx-data-row')][1]/td[" + coloumnheaderIndex + "]")).getText();
					break;
				}
			}
			clickOn(okButton);
			clickOnTab("Part Number Relation");
			clickonGridButton("pageContent", "Insert Multiple");
			clickOnButton("Query");
			selectMultipleFindFormdata("findPartNumberQueryResult", "Part Number", "WM233", "findPartNumberQueryResult");
			clickOnButton("OK");
			clickOnTab("Export License");
			clickOnButton(AuditTrailButton);

			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='auditExportLicense']//tr[contains(@class,'dx-data-row')][2]/td[" + coloumnheaderIndex + "]")).getText();
					break;
				}
			}

			if (actualResult.equals(expectedResult)) {
				testStepPassed(" Export License Audit Trail Export License tab shall display the 'before status' for each field on the Export License tab");

			} else {
				testStepFailed(" Export License Audit Trail Export License tab shall not display the 'before status' for each field on the Export License tab");

			}
			clickOnpopupOkButton(okButton, OkButtonId);


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void verifyBeforeStatusInCountryCode(String headerName, String titleName, String id, String expectedResult, String okButton, String OkButtonId, String AuditTrailButton) {
		String actualResult = null;
		String buttonXpath = "" + titleName + " Button#xpath=//div[@id='" + id + "']//button[@title='" + titleName + "']";
		try {
			clickOnTab("Part Number Relation");
			int coloumnheaderIndex = getTableColumnIndex(table_Audit, tableHeader, headerName);

			List < WebElement > tableRows = getTableRows(table_Audit, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='auditExportLicense']//tr[contains(@class,'dx-data-row')][1]/td[" + coloumnheaderIndex + "]")).getText();
					break;
				}
			}
			clickOn(okButton);
			clickOnTab("Country Code relation");
			clickonGridButton("pageContent", "Insert Multiple");
			clickOnButton("Query");
			selectMultipleFindFormdata("findCountryCodeQueryResult", "Country Code", "UK", "findCountryCodeQueryResult");
			clickOnButton("OK");
			clickOnTab("Export License");
			clickOnButton(AuditTrailButton);

			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='auditExportLicense']//tr[contains(@class,'dx-data-row')][2]/td[" + coloumnheaderIndex + "]")).getText();
					break;
				}
			}

			if (actualResult.equals(expectedResult)) {
				testStepPassed(" Export License Audit Trail Export License tab shall display the 'before status' for each field on the Export License tab");

			} else {
				testStepFailed(" Export License Audit Trail Export License tab shall not display the 'before status' for each field on the Export License tab");

			}
			clickOnpopupOkButton(okButton, OkButtonId);


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
	public void verifyRevisionNo(String headerName, String titleName, String id, String okButton, String OkButtonId, String AuditTrailButton, String exportLicense) {
		String actualResult = null;
		String buttonXpath = "" + titleName + " Button#xpath=//div[@id='" + id + "']//button[@title='" + titleName + "']";
		int revisionNo = 0;
		int revisionNoModify = 0;
		try {
			clickOnButton(AuditTrailButton);

			int coloumnheaderIndex = getTableColumnIndex(table_Audit, tableHeader, headerName);

			List < WebElement > tableRows = getTableRows(table_Audit, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='auditExportLicense']//tr[contains(@class,'dx-data-row')][1]/td[" + coloumnheaderIndex + "]")).getText();

					revisionNo = new Integer(actualResult);
					break;
				}
			}

			for (int index = 0; index < 1; index++) {
				clickOnpopupOkButton(okButton, OkButtonId);
				enterDatainInputBox(headerName, exportLicense, "reporting");
				clickOn(buttonXpath);
			}
			clickOnButton("Audit Trail");

			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='auditExportLicense']//tr[contains(@class,'dx-data-row')][1]/td[" + coloumnheaderIndex + "]")).getText();

					revisionNoModify = new Integer(actualResult);
				}
			}

			if (revisionNoModify == revisionNo + 1) {
				testStepPassed(headerName + " shall increment the Audit Trail when the user selects the Apply button");

			} else {
				testStepFailed(headerName + " shall not increment the Audit Trail when the user selects the Apply button");

			}
			clickOnpopupOkButton(okButton, OkButtonId);


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void verifyHeaderButtoninEditMode(String fieldName) {

		String headerButton = "Header button#xpath=//button[@title='" + fieldName + "']";


		WebElement headerButtons = findWebElement(headerButton);
		if (headerButtons.isEnabled()) {
			testStepPassed(fieldName + " button is been active in edit mode");
		} else {
			testStepFailed(fieldName + " button is been not active in edit mode");
		}

	}

	public void verifyCommentBox(String id, String expectedResult) {


		String actualResult = driver.findElement(By.xpath("//div[@id='" + id + "']//textarea")).getAttribute("value");

		if (actualResult.equals(expectedResult)) {
			testStepPassed(actualResult + "is same as that we entered in comment box");
		} else {
			testStepFailed(actualResult + "is not same as that we entered in comment box");

		}


	}

	public void uploadimage(String imageButton) {
		String uploadImageButton = "Upload image button#xpath=//button[text()='" + imageButton + "']";

		try {
			clickOn(uploadImageButton);

			String currentDirectory = System.getProperty("user.dir");
			Process p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " " + currentDirectory + "\\ToUpload\\client_logo.jpg");
			p.waitFor();
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void uploadAttachment(String option, String fieldValue, String warningPopup) {
		String radioButton = "" + option + " radio Button name#xpath=//div[@id='pageContent']//div[@class='btn-group dropdown open']//label[normalize-space(text()) ='" + option + "']/preceding-sibling::input[@type='radio']";
		String okButton = "" + fieldValue + " button#xpath=//div[@class='btn-group dropdown open']//fieldset//button[contains(text(),'" + fieldValue + "')]";
		String yesButton = "" + warningPopup + " button#xpath=//button[contains(text(),'" + warningPopup + "')]";
		String configButton = " Configuration button#xpath=//div[@id='homeScreenComments']/parent::fieldset//button[@id='attachment-management' and @title='Maintain Attachments']";

		try {
			clickOn(configButton);
			clickOn(radioButton);
			clickOn(okButton);
			String currentDirectory = System.getProperty("user.dir");
			Process p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " " + currentDirectory + "\\ToUpload\\Automation Test.txt");
			p.waitFor();
			//clickOn(yesButton);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}
	public void verifyFileMayInsert(String fileName) {

		String fileSource = "" + fileName + " file#xpath=//button[contains(@title,'" + fileName + "')]";
		if (isElementPresent(fileSource)) {
			testStepPassed(fileName + " file is inserted");
		} else {
			testStepFailed(fileName + " file is not inserted");

		}
	}


	public void verifyFileInsert(String id,String fileName) {
		try
		{

		String fileSource = "" + fileName + " file#xpath=//div[@id='"+id+"']//button[@title='"+fileName+"']";
		if (isElementPresent(fileSource)) {
			testStepPassed(fileName + " file is inserted");
		} else {
			testStepFailed(fileName + " file is not inserted");

		}
	
	} catch (Exception e) {
		e.printStackTrace();
	}

}

	public void deleteAttachment(String option, String fieldValue, String warningPopup) {
		String radioButton = "" + option + " radio Button name#xpath=//div[@id='pageContent']//div[@class='btn-group dropdown open']//label[normalize-space(text()) ='" + option + "']/preceding-sibling::input[@type='radio']";
		String okButton = "" + fieldValue + " button#xpath=//div[@class='btn-group dropdown open']//fieldset//button[contains(text(),'" + fieldValue + "')]";
		String deleteOkButton = "" + fieldValue + " button#xpath=//div[@class='btn-group dropdown open']//div//button[contains(text(),'" + fieldValue + "')]";
		String configButton = " Configuration button#xpath=//div[@id='print-view-container']//div[@class='slimAttachmentBar col-md-12 col-sm-12']//button[@title='Maintain Attachments']";

		try {
			clickOn(configButton);
			clickOn(radioButton);
			clickOn(okButton);
			clickOn(deleteOkButton);


		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void verifyFileMayDelete(String fileName) {

		String fileSource = "" + fileName + " file#xpath=//button[contains(@title,'" + fileName + "')]";
		if (!isElementPresent(fileSource)) {
			testStepPassed(fileName + " file is deleted");
		} else {
			testStepFailed(fileName + " file is not deleted");

		}
	}

	public void clickOnCancel(String buttonName, String id) {

		String cancelButton = "" + buttonName + " file#xpath=//div[@id='" + id + "']//button[contains(@title,'" + buttonName + "')]";
		clickOn(cancelButton);

	}


	public void selectMultipleFindFormdata(String divId, String columnHeader, String multipleLoginId, String id) {
		boolean flag = false;
		String actualResult = null;
		int index =1;
		String[] loginID = multipleLoginId.split(",");
		try {
			for (String cells: loginID) {
				int columnIndex = getTableColumnIndex(table_LoginId, tableHeader, columnHeader);

				//int rowIndex = getTableRowIndexs(divId, tableHeader, columnHeader, cells);
				List < WebElement > tableRows = getTableRows(table_LoginId, tableHeader);

				String checkBox = ""+cells+" Checkbox#xpath=//div[@id='" + divId + "']//tr[@aria-rowindex='" + index + "']//td[contains(@class,'dx-command-select')]";
				if (!tableRows.isEmpty()) {
					for (WebElement tableRow: tableRows) {
						actualResult = tableRow.findElement(By.xpath("//div[@id='" + divId + "']//tr[contains(@class,'dx-data-row')]["+index+"]//td[" + columnIndex + "]")).getText().trim();
						if (actualResult.equals(cells)) {
							waitTime(2);
							WebElement scrollBar = driver.findElement(By.xpath("//div[@id='" + divId + "']//tr[@aria-rowindex='" + index + "']//td[1]"));
							((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrollBar);
							
							clickOnSpecialElement(checkBox);
							//clickOn(checkBox);
							flag = true;
							break;
						} else if (actualResult.equals("")) {
							WebElement scrollBar = driver.findElement(By.xpath("//div[@id='" + divId + "']//tr[@aria-rowindex='" + index + "']//td[1]"));
							((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrollBar);
							actualResult = tableRow.findElement(By.xpath("//div[@id='" + divId + "']//tr[@aria-rowindex='" + index + "']//td[" + columnIndex + "]")).getText().trim();
							if (actualResult.equals(cells)) {
								waitTime(2);
								clickOn(checkBox);
								flag = true;
								break;
							}
							else {
								index++;
							}

						}
						else {
							index++;
						}


					}

				} else {
					testStepFailed("No data present in the column");
				}
			}
			if (!flag) {
				testStepFailed("" + multipleLoginId + " is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}
	public void verifyFindFormDataNotPresent() {

		WebElement table = findWebElement(table_LoginId);
		List < WebElement > tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
		if (tableRows.isEmpty()) {

			testStepPassed("As expected, the table does not contain the data.");
		} else {
			testStepFailed("Data is displayed in the list table, so it can be shown inactive login id.");

		}


	}

	public void verifyUserCanEditExistingRow(String headerName, String expectedResult, String id) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Approvalgrid, tableHeader, headerName);
			WebElement table = findWebElement(table_Approvalgrid);
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {
				int rowindex = tableRows.size();
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]['" + rowindex + "']/td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(expectedResult)) {
						testStepPassed("" + actualResult + " is displayed in the list table. So user is allowed to edit existing column ");
						flag = true;
						break;
					} else {
						testStepFailed("" + actualResult + " is not displayed in the list table. So user is not allowed to edit existing column ");
						break;

					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + expectedResult + " is not displayed in the list table.Instead of we get" + actualResult + " ");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}


	}



	/*private boolean isAttributePresent(WebElement element, String attribute) {
    Boolean result = false;
    try {
        String value = element.getAttribute(attribute);
        if (value != null){
            result = true;
        }
    } catch (Exception e) {}

    return result;
}*/



	public void validateDateRevisedWithTime(String headerName, String PrjectLabel) {
		boolean flag = false;
		String actualResult = null;
		int value = 12;
		DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy");
		Date date = new Date();
		int hours = date.getHours();
		DateFormat timeMarker = new SimpleDateFormat("a");
		int finalHours = 0;
		String currentDate = dateFormat.format(date);
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Approvalgrid, tableHeader, headerName);
			int rowheaderIndex = getTableColumnIndex(table_Approvalgrid, tableHeader, PrjectLabel);
			List < WebElement > tableRows = getTableRows(table_Approvalgrid, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='tab_secGrpToNcType']//tr[contains(@class,'dx-data-row')]['" + rowheaderIndex + "']/td[" + coloumnheaderIndex + "]")).getText();
					String marker = timeMarker.toString();
					if (hours == 12 && marker.equalsIgnoreCase("AM")) {
						finalHours = hours - value;
						DateFormat dateFormats = new SimpleDateFormat("MM/dd/yyyy " + finalHours);
						String currentDates = dateFormats.format(date);
						String midTime = currentDates.toString();
						if (actualResult.contains(midTime)) {
							testStepPassed("" + actualResult + " current date is displayed in the list table");
							flag = true;
							break;
						} else {
							testStepFailed("" + actualResult + " current date is not displayed in the list table");
							break;
						}
					} else {
						if (actualResult.contains(currentDate)) {
							testStepPassed("" + actualResult + " current date is displayed in the list table");
							flag = true;
							break;
						} else {
							testStepFailed("" + actualResult + " current date is not displayed in the list table");
							break;

						}
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + actualResult + " is not displayed in the list table.Instead of we get" + currentDate + " ");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}



	public void verifyEmailIdMayNotHave(String fieldName, String cancelButton, String id) {

		String mailpopupBox = "Duplicate security group dialog box#xpath=//div[@id='" + id + "']//div[contains(text(),'The following Login ID(s) do not have a corresponding email address and/or are not setup')]/..";
		String mailpopupOkButton = "Mail Not Contain Id Ok Button#xpath=//div[@id='" + id + "']//div[contains(text(),'The following Login ID(s) do not have a corresponding email address and/or are not setup')]/..//div//button[text()='" + fieldName + "']";
		String cancelButtons = ""+fieldName+" Cancel button#xpath=//div[@id='tab_secGrpToNcType']//button[@title='" + cancelButton + "']";

		if (isElementPresent(mailpopupBox)) {
			clickOn(mailpopupOkButton);
			testStepPassed("This login id doesn't contain mail id");
			clickOn(cancelButtons);
		} else {
			testStepFailed("This login id contain mail id");

		}
	}



	public void deleteExistingGridRow(String headerName, String id, String deleteFieldName, String popup, String popupButton) {
		List < String > loginIdList = new ArrayList < String > ();
		try {
			String tableID = "Grid Table#xpath=//div[@id='"+id+"']";
			WebElement table = findWebElement(tableID);
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			
			if (!tableRows.isEmpty()) {
				System.out.println(tableRows.size());
				for (WebElement tableRow: tableRows) {
					String loginIdText = tableRow.findElement(By.xpath(".//td[1]")).getText();
					loginIdList.add(loginIdText);
				}

				for (String loginId: loginIdList) {
					table.findElement(By.xpath("//tr//td[contains(text(),'" + loginId + "')]")).click();
					clickonGridAddOrDeleteButton("glyphicon glyphicon-minus");
					clickonDeletePopupButton(popup,popupButton);
				}
			} else {
				testStepPassed("No any table row is have in grid");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}


	public int validateColumnIndex(String id,String loginIDheaderName, String LoginId) {
		String loginIDs = null;
		int rowindex = 0;
		int index = 1;
		String tables = "Table#xpath=//div[@id='"+id+"']";
		try {
			int loginIDcoloumnheaderIndex = getTableColumnIndex(tables, tableHeader, loginIDheaderName);
			WebElement table = findWebElement(tables);
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr"));
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					loginIDs = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + index + "]//td[" + loginIDcoloumnheaderIndex + "]")).getText();
					if (!loginIDs.equals("")) {
						if (loginIDs.equals(LoginId)) {

							rowindex = index;
							break;
						} else {

							index++;

						}
					} else {
						WebElement element = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + index + "]//td[1]"));
						((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
						Thread.sleep(500);
					}

				}

			} else {
				testStepFailed("No data present in the column");
			}


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
		return rowindex;

	}


	public void verifyApprovedGroupRelationGridData(String id,String loginIDheaderName, String loginIdLabel, String headerName, String expectedResult) {
		String loginIDs = null;
		String actualResult = null;
		String tables = "Table#xpath=//div[@id='"+id+"']";
		try {
			int loginIdIndex = validateColumnIndex(id,loginIDheaderName, loginIdLabel);
			int coloumnheaderIndex = getTableColumnIndex(tables, tableHeader, headerName);
			int loginIDColumnIndex = getTableColumnIndex(tables, tableHeader, loginIDheaderName);
			WebElement table = findWebElement(tables);
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr"));
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					loginIDs = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + loginIdIndex + "]//td[" + loginIDColumnIndex + "]")).getText();
					if (!loginIDs.equals("") && coloumnheaderIndex <= 13) {
						actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + loginIdIndex + "]//td[" + coloumnheaderIndex + "]")).getText();

						if (!actualResult.equals("")) {
							if (loginIDs.equals(loginIdLabel) && actualResult.equals(expectedResult)) {

								testStepPassed("" + expectedResult + " is displayed in " + headerName + "");
								break;
							}


						} else {
							WebElement element = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + loginIdIndex + "]//td[" + coloumnheaderIndex + "]"));
							((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
							Thread.sleep(500);
							coloumnheaderIndex = getTableColumnIndex(tables, tableHeader, headerName);
							actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + loginIdIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
							if (loginIDs.equals(loginIdLabel) && actualResult.equals(expectedResult)) {

								testStepPassed("" + expectedResult + " is displayed in " + headerName + "");
								WebElement elementactual = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
								((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", elementactual);
								Thread.sleep(500);
								break;
							}
							else {
								testStepFailed("Expected "+expectedResult+" is not displayed in grid table");
								break;
							}

						}
					} else {
						int columnsize = coloumnheaderIndex - 1;
						WebElement element = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + loginIdIndex + "]//td[" + columnsize + "]"));
						((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
						Thread.sleep(500);
						coloumnheaderIndex = getTableColumnIndex(tables, tableHeader, headerName);
						actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + loginIdIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
						if (loginIDs.equals(loginIdLabel) && actualResult.equals(expectedResult)) {

							testStepPassed("" + expectedResult + " is displayed in " + headerName + "");
							WebElement elementLogin = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
							((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", elementLogin);
							Thread.sleep(500);
							break;
						}
						else {
							testStepFailed("Expected "+expectedResult+" is not displayed in grid table");
							WebElement elementLogin = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
							((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", elementLogin);
							Thread.sleep(500);
							break;
						}
					}

				}

			} else {
				testStepFailed("No data present in the column");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}








	public void verifyGridContainingCheckbox(String id, String headerName) {
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Approvalgrid, tableHeader, headerName);

			if (coloumnheaderIndex >= 14) {
				WebElement scrollBar = driver.findElement(By.xpath("//div[@id='tab_secGrpToNcType']//tr[contains(@class,'dx-data-row')][1]//td[13]"));
				((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrollBar);
				coloumnheaderIndex = getTableColumnIndexs(id, table_containerID, tableHeader, headerName);
				List < WebElement > tableRows = getTableRows(table_containerID, tableHeader);
				if (!tableRows.isEmpty()) {
					String checkbox = "Grid containing checkbox#xpath=//tipgrid//tr[contains(@class,'dx-data-row')][1]//td[" + coloumnheaderIndex + "]//div[@role='checkbox']";
					if (isElementDisplayed(checkbox)) {
						testStepPassed("" + headerName + " is contains a checkboxes");
					} else {
						testStepFailed("" + headerName + " is not contains a checkboxes");

					}

				}
			} else {
				List < WebElement > tableRows = getTableRows(table_List, tableHeader);
				if (!tableRows.isEmpty()) {
					String checkbox = "Grid containing checkbox#xpath=//div[@id='tab_secGrpToNcType']//tr[contains(@class,'dx-data-row')][1]//td[" + coloumnheaderIndex + "]//div[@role='checkbox']";
					if (isElementDisplayed(checkbox)) {
						testStepPassed("" + headerName + " is contains a checkboxes");
					} else {
						testStepFailed("" + headerName + " is not contains a checkboxes");

					}

				}
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void validateInputFieldDisplayed(String fieldName) {

		String inputField = "Input field#xpath=//label[text()='" + fieldName + "']/following-sibling::input";

		if (isElementDisplayed(inputField)) {
			testStepPassed(fieldName + " is displayed.");
		} else {
			testStepFailed(fieldName + " is not displayed.");
		}

	}

	public void validateLabelDisplayed(String labelName) {

		String label = "Input field#xpath=//label[normalize-space(text()) ='" + labelName + "']";

		if (isElementDisplayed(label)) {
			testStepPassed(labelName + " is displayed.");
		} else {
			testStepFailed(labelName + " is not displayed.");
		}

	}

	public void validateDivCheckboxDisplayed(String fieldName) {
		String checkBox = "Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='"+fieldName+"']/../parent::div/input";

		if (isElementDisplayed(checkBox)) {
			testStepPassed(fieldName + " is displayed.");
		} else {
			testStepFailed(fieldName + " is not displayed.");
		}

	}


	public void verifyDivCheckboxDisabled(String fieldName) {

		String fieldPath = "Checkbox#xpath=//div[contains(class(), 'dx-checkbox')]//span[@class='dx-checkbox-text'][text()='" + fieldName + "']/parent::div[@class='dx-checkbox-container']/sibling::input[@value='true']";

		String fieldDisabled = findWebElement(fieldPath).getAttribute("disabled");
		Boolean fieldReadOnly = false;
		if (findWebElement(fieldPath).getAttribute("readonly") != null) {
			fieldReadOnly = true;
		}

		if (fieldDisabled.equals("disabled") || fieldDisabled.equals("true") || fieldReadOnly == true) {
			testStepPassed(fieldName + " checkbox is disabled.");
		} else {
			testStepFailed(fieldName + " checkbox is not disabled.");
		}

	}

	public void verifyDivCheckboxEnabled(String fieldName) {

		String fieldPath = "Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName + "']/parent::div/div[@aria-checked]";

		String fieldDisabled = findWebElement(fieldPath).getAttribute("disabled");
		Boolean fieldReadOnly = false;
		if (findWebElement(fieldPath).getAttribute("readonly") != null) {
			fieldReadOnly = true;
		}

		if (fieldDisabled.equals("disabled") || fieldDisabled.equals("true") || fieldReadOnly == true) {
			testStepFailed(fieldName + " checkbox is disabled.");
		} else {
			testStepPassed(fieldName + " checkbox is enabled.");
		}

	}

	public void verifyDivCheckboxisActive(String fieldName) {
		String checkBox = "Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='"+fieldName+"']/../parent::div/input";

		String activeCheckbox = findWebElement(checkBox).getAttribute("value");

		if (activeCheckbox.equalsIgnoreCase("true")) {
			testStepPassed(fieldName + "checkbox is been defaultly Checked");
		} else {
			testStepFailed(fieldName + "checkbox is not been defaultly Checked");
		}

	}

	public void verifyDivCheckboxState(String fieldName, String checkedState) {
		String checkboxStatus = "CheckBox Value Status#xpath=//span[@class='dx-checkbox-text'][text()='"+fieldName+"']/../parent::div[@aria-checked='"+checkedState+"']";

		if (isElementDisplayed(checkboxStatus)) {
			testStepPassed(fieldName + " checkbox status is " + checkedState + " as expected.");
		} else {
			testStepFailed(fieldName + " checkbox status was expected to be " + checkedState + " but is not.");
		}
	}

	public String getDivCheckboxState(String fieldName) {
		String checkboxXpath = "CheckBox Value Status#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName + "']/parent::div[contains(class(), 'dx-checkbox')]";
		WebElement checkbox = findWebElement(checkboxXpath);
		return checkbox.getAttribute("aria-checked");
	}

	public void verifyDivCheckboxisIntermediate(String fieldLabel) {
		String checkboxStatus = "CheckBox Value Status#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldLabel + "']/parent::div[contains(class(), 'dx-checkbox')][@aria-checked='mixed']";

		if (isElementDisplayed(checkboxStatus)) {
			testStepPassed(fieldLabel + " checkbox is defaulting to intermediate option");
		} else {
			testStepFailed(fieldLabel + " checkbox is not defaulting to intermediate option");
		}

	}

	public void clickOnDivCheckbox(String fieldName) {
		String checkBox = "Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='"+fieldName+"']/parent::div/span[@class='dx-checkbox-icon']";
		clickOn(checkBox);
	}

	public void clickOnExistingRow(String headerName, String expectedResult, String id) {
		boolean flag = false;
		String actualResult = null;
		String desiredCell = null;
		try {
			String tablexpath = "table path#xpath=//div[@id='" + id + "']";
			int coloumnheaderIndex = getTableColumnIndex(tablexpath, tableHeader, headerName);
			WebElement table = findWebElement(tablexpath);
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {
				//int rowindex = tableRows.size();
				int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]/td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(expectedResult)) {
						desiredCell = "Cell#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]/td[2]";
						clickOn(desiredCell);
						testStepPassed("" + actualResult + " is displayed in the list table. So user is allowed to edit existing column ");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("Unable to click on " + headerName + " : " + expectedResult + " because it is not displayed in the table.");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}


	public void verifyTableContains(String headerName, String expectedResult, String id) {
		boolean flag = false;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
			List < WebElement > tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//div[@class='dx-scrollable-wrapper']//tr[" + rowIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(expectedResult)) {
						testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table.");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + expectedResult + " is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}



	public void verifyTableDoesNotContain(String headerName, String expectedResult, String id) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex("Table#xpath=//div[@id='" + id + "']", tableHeader, headerName);
			int coloumnDataIndex = getTableColumnIndex("Table#xpath=//div[@id='" + id + "']", tableColumnData, expectedResult);
			List < WebElement > tableRows = getTableRows("Table#xpath=//div[@id='" + id + "']", tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//div[@class='dx-scrollable-wrapper']//tr[" + coloumnDataIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(expectedResult)) {
						testStepFailed("" + headerName + " : " + expectedResult + " is displayed in the list table.");
						flag = false;
						break;
					}
				}
			} else {
				testStepPassed("No data present in the column.");
			}
			if (flag) {
				testStepPassed("" + headerName + " : " + expectedResult + " is not displayed in the list table.");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Does Not Cointain details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyColumnHeader(String headerName, String id) {
		boolean flag = false;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows("Table#xpath=//div[@id='" + id + "']", tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//div[@class='dx-datagrid-headers']//tr//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(headerName)) {
						testStepPassed("" + headerName + " is displayed in the column Header");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + "is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyCurrentTab(String tabName) {
		String tabClass = driver.findElement(By.xpath("//a[contains(text(),'" + tabName + "')]/parent::li")).getAttribute("class");

		if (tabClass.equalsIgnoreCase("active")) {
			testStepPassed("" + tabName + " is the currently selected tab.");
		} else {
			testStepFailed("" + tabName + " is not the currently selected tab.");
		}
	}

	public void verifyInputFieldDisabled(String fieldName) {

		String fieldPath = "Input field#xpath=//label[text()='" + fieldName + "']/sibling::input";

		String fieldDisabled = findWebElement(fieldPath).getAttribute("disabled");
		Boolean fieldReadOnly = false;
		if (findWebElement(fieldPath).getAttribute("readonly") != null) {
			fieldReadOnly = true;
		}

		if (fieldDisabled.equals("disabled") || fieldDisabled.equals("true") || fieldReadOnly == true) {
			testStepPassed(fieldName + " field is disabled.");
		} else {
			testStepFailed(fieldName + " field is not disabled.");
		}

	}

	public void verifyInputFieldEnabled(String fieldName) {
		String fieldPath = "Input field#xpath=//label[text()='" + fieldName + "']/following-sibling::input";

		String fieldDisabled = findWebElement(fieldPath).getAttribute("disabled");
		Boolean fieldReadOnly = false;
		if (findWebElement(fieldPath).getAttribute("readonly") != null) {
			fieldReadOnly = true;
		}
		if (fieldDisabled.equals("disabled") || fieldDisabled.equals("false") || fieldReadOnly == true) {
			testStepFailed(fieldName + " field is disabled.");
		} else {
			testStepPassed(fieldName + " field is enabled.");
		}
	}

	public void validateInputFieldContains(String fieldName, String fieldValue) {
		String inputField = "Input field#xpath=//label[text()='" + fieldName + "']/sibling::input";
		String value = findWebElement(inputField).getText().trim();

		if (value == fieldValue) {
			testStepPassed(fieldName + " correctly contains: " + value + "");
		} else {
			testStepFailed(fieldName + " incorrectly contains: " + value + "");
		}

	}

	public void verifyButtonDisabled(String fieldName) {

		String fieldPath = "Button#xpath=//button[text()='" + fieldName + "']";

		String fieldDisabled = findWebElement(fieldPath).getAttribute("disabled");
		Boolean fieldReadOnly = false;
		if (findWebElement(fieldPath).getAttribute("readonly") != null) {
			fieldReadOnly = true;
		}

		if (fieldDisabled.equals("disabled") || fieldDisabled.equals("true") || fieldReadOnly == true) {
			testStepPassed(fieldName + " field is disabled.");
		} else {
			testStepFailed(fieldName + " field is not disabled.");
		}

	}

	public void clickonPopupButton(String popupText, String value) {

		String button = "" + value + " button#xpath=//div[contains(text(),'" + popupText + "')]/..//button[@title='" + value + "']";
		//div[contains(text(),'Do you want to Delete the Record?')]/..//button[@title='Yes']
		if (isElementDisplayed(button)) {
			clickOnSpecialElement(button);
			testStepPassed("Pop up with desired text and button found and clicked on the " + value + " button.");
		} else {
			testStepFailed("Pop up with desired text and button could not be found.");
		}
	}

	public int getExportTableRowValues(String fieldName, String id) {

		String row = "Rows#xpath=//div[@id='" + id + "']//tr//td[contains(text(),'" + fieldName + "')]/..";

		WebElement rowIndex = findWebElement(row);

		int inputValue = new Integer(rowIndex.getAttribute("aria-rowindex"));
		return inputValue;



	}


	public void verifyExportLicenseGridContainingData(String headerName, String formHeaderName, String expectedResult, String gridId, String formId) {
		String gridActualResult = null;
		String formActualResult = null;

		try {
			clickonGridButton("pageContent", "Insert Multiple");
			enterQueryDetailsfindForm(headerName, expectedResult);
			clickOnButton("Query");
			int formColoumnheaderIndex = getTableColumnIndex(table_formGrid, tableHeader, formHeaderName);
			int formRowIndex = getExportTableRowValues(expectedResult, formId);
			List < WebElement > formtableRows = getTableRows(table_formGrid, tableRow);
			if (!formtableRows.isEmpty()) {
				for (WebElement formtableRow: formtableRows) {
					formActualResult = formtableRow.findElement(By.xpath("//div[@id='loginIdQuery']//tr[contains(@class,'dx-data-row')][" + formRowIndex + "]/td[" + formColoumnheaderIndex + "]")).getText();
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}
			clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
			int gridColoumnheaderIndex = getTableColumnIndex(table_Exportgrid, tableHeader, headerName);
			int gridRowIndex = getExportTableRowValues(expectedResult, gridId);


			List < WebElement > gridtableRows = getTableRows(table_formGrid, tableRow);
			if (!gridtableRows.isEmpty()) {
				for (WebElement gridtableRow: gridtableRows) {
					gridActualResult = gridtableRow.findElement(By.xpath("//div[@id='loginIdExportRelListGridContainer']//tr[contains(@class,'dx-data-row')][" + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]")).getText();
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}

			if (formActualResult.equals(gridActualResult)) {
				testStepPassed(headerName + " can contain the user declare loginId that are " + gridActualResult + "");
			} else {
				testStepFailed(headerName + " can't contain the user declare loginId that are " + gridActualResult + "");
			}


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}




	public void verifyExportLicenseGridContainDataWithLoginIdRelation(String headerName, String formHeaderName, String expectedResult, String gridId, String formId) {
		String gridActualResult = null;
		String formActualResult = null;
		try {

			int gridColoumnheaderIndex = getTableColumnIndex(table_Exportgrid, tableHeader, headerName);
			int gridRowIndex = getExportTableRowValues(expectedResult, gridId);


			List < WebElement > gridtableRows = getTableRows(table_formGrid, tableRow);
			if (!gridtableRows.isEmpty()) {
				for (WebElement gridtableRow: gridtableRows) {
					gridActualResult = gridtableRow.findElement(By.xpath("//div[@id='loginIdExportRelListGridContainer']//tr[contains(@class,'dx-data-row')][" + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]")).getText();
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}


			clickOnTab("Export License");
			clickOnButton("Audit Trail");
			int formColoumnheaderIndex = getTableColumnIndex(table_AuditTrail, tableHeader, formHeaderName);
			int formRowIndex = getExportTableRowValues(expectedResult, formId);

			if (formColoumnheaderIndex > 13) {
				WebElement scrollBar = driver.findElement(By.xpath("//div[@id='auditExportLicenseGridContainer']//tr[contains(@class,'dx-data-row')][1]//td[12]"));
				((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrollBar);
				formColoumnheaderIndex = getTableColumnIndexs(formId,table_List, tableHeader, headerName);
				List < WebElement > tableRows = getTableRows(table_List, tableHeader);
				if (!tableRows.isEmpty()) {
					for (WebElement tableRow: tableRows) {
						formActualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td[" + formColoumnheaderIndex + "]")).getText();

					}

				} else {
					testStepFailed("No data present in the column");
				}
			} else {
				List < WebElement > formtableRows = getTableRows(table_AuditTrail, tableRow);
				if (!formtableRows.isEmpty()) {
					for (WebElement formtableRow: formtableRows) {
						formActualResult = formtableRow.findElement(By.xpath("//div[@id='auditExportLicenseGridContainer']//tr[contains(@class,'dx-data-row')][" + formRowIndex + "]/td[" + formColoumnheaderIndex + "]")).getText();
						break;
					}
				} else {
					testStepFailed("No data present in the column");
				}
			}

			if (formActualResult.equals(gridActualResult)) {
				testStepPassed(headerName + " can contain the user declare loginId that are " + gridActualResult + "");
			} else {
				testStepFailed(headerName + " can't contain the user declare loginId that are " + gridActualResult + "");
			}


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}
	
	public void verifyScreenHeader(String model, String inputFields,String headerName) {
		String inputBox = "Security Group input box#xpath=//input[@ng-model='"+model+"']";
		WebElement inputBoxs = findWebElement(inputBox);
		String inputText = inputBoxs.getAttribute("value");

		if (inputText.equalsIgnoreCase(inputFields)) {

			testStepPassed(inputText + " is Displayed in "+headerName+" header field");


		} else {
			testStepFailed(inputText + " is not Displayed in "+headerName+" header field. Instead of we get "+inputFields+"");
		}


	}
	
	public void verifyExportLicenseGridContainDataWithCountryCodeRelation(String headerName, String formHeaderName, String expectedResult, String gridId, String formId) {
		String gridActualResult = null;
		String formActualResult = null;
		try {

			int gridColoumnheaderIndex = getTableColumnIndex(table_Exportgrid, tableHeader, headerName);
			int gridRowIndex = getExportTableRowValues(expectedResult, gridId);


			List < WebElement > gridtableRows = getTableRows(table_formGrid, tableRow);
			if (!gridtableRows.isEmpty()) {
				for (WebElement gridtableRow: gridtableRows) {
					gridActualResult = gridtableRow.findElement(By.xpath("//div[@id='loginIdExportRelListGridContainer']//tr[contains(@class,'dx-data-row')][" + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]")).getText();
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}
			

			clickOn("Export License");
			clickOnButton("Audit Trail");
			int formColoumnheaderIndex = getTableColumnIndex(table_formGrid, tableHeader, formHeaderName);
			int formRowIndex = getExportTableRowValues(expectedResult, formId);
			List < WebElement > formtableRows = getTableRows(table_formGrid, tableRow);
			if (!formtableRows.isEmpty()) {
				for (WebElement formtableRow: formtableRows) {
					formActualResult = formtableRow.findElement(By.xpath("//div[@id='loginIdQuery']//tr[contains(@class,'dx-data-row')][" + formRowIndex + "]/td[" + formColoumnheaderIndex + "]")).getText();
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}

			if (formActualResult.equals(gridActualResult)) {
				testStepPassed(headerName + " can contain the user declare loginId that are " + gridActualResult + "");
			} else {
				testStepFailed(headerName + " can't contain the user declare loginId that are " + gridActualResult + "");
			}


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}


	public void isInsertMultipleButtonPresentinGridHeader(String id) {
		String insertMultipleButton = "Insert Multiple Button#xpath=//div[@id='" + id + "']/..//preceding-sibling::div//button[contains(text(),'Insert Multiple')]";

		if (isElementPresent(insertMultipleButton)) {
			testStepPassed("Insert Multiple button is present.");
		} else {
			testStepFailed("Insert Multiple button is not present.");
		}

	}


	public void verifyExportLicenseGridContainingCheckboxisDefaultValue(String headerName, String value, String loginId, String id) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Exportgrid, tableHeader, headerName);
			int rowIndex = getExportTableRowValues(loginId, id);
			List < WebElement > tableRows = getTableRows(table_Exportgrid, tableRow);
			if (!tableRows.isEmpty()) {
				actualResult = "CheckBox Value Status#xpath=//div[@id='loginIdExportRelListGridContainer']//tr[contains(@class,'dx-data-row')][" + rowIndex + "]//td[" + coloumnheaderIndex + "]//div[@aria-checked='" + value + "']";
				if (isElementDisplayed(actualResult)) {
					testStepPassed(headerName + " checkbox is defaulting to " + value + "");
				} else {
					testStepFailed(headerName + " checkbox is not defaulting to " + value + "");
				}

			} else {
				testStepFailed("No row is be present in grid containing table");
			}


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}


	}

	public void verifyTableIsEmpty(String id) {
		String tableXpath = "Table#xpath=//div[@id='" + id + "']";
		String noDataSpan = "NoData#xpath=//span[@class='dx-datagrid-nodata']";
		WebElement table = findWebElement(tableXpath);
		List < WebElement > tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
		WebElement noData = findWebElement(noDataSpan);
		if (tableRows.isEmpty() && noData.isDisplayed()) {
			testStepPassed("As expected, the table does not contain any data.");
		} else {
			testStepFailed("Table should be empty, but is displaying data.");
		}
	}

	public void verifyRowIsSelected(String id, String headerName, String expectedResult) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex("//div[@id='" + id + "']", tableHeader, headerName);
			WebElement table = findWebElement("//div[@id='" + id + "']");
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {
				int rowindex = tableRows.size();
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][@aria-selected='true']['" + rowindex + "']/td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(expectedResult)) {
						testStepPassed(headerName + " : " + actualResult + " is currently selected in the table.");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed(headerName + " : " + expectedResult + " is not currently selected.");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void selectRowCheckboxInGrid(String id, String headerName, String expectedResult) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex("//div[@id='" + id + "']", tableHeader, headerName);
			WebElement table = findWebElement("//div[@id='" + id + "']");
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {
				int rowIndex = tableRows.size();
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]['" + rowIndex + "']//td[" + coloumnheaderIndex + "]")).getText().trim();
					String checkBox = "Checkbox#xpath=//div[@id='" + id + "']//tr[@aria-rowindex='" + rowIndex + "']//td[contains(@class,'dx-command-select')]";
					if (actualResult.contains(expectedResult)) {
						WebElement selectedCheckBox = tableRow.findElement(By.xpath(checkBox + "//div[@aria-checked='true']"));
						if (selectedCheckBox.isDisplayed()) {
							testStepPassed("" + actualResult + " is already selected in the table.");
							flag = true;
							break;
						} else {
							clickOn(checkBox);
							testStepPassed("" + actualResult + " was clicked on and selected in the table.");
							flag = true;
							break;
						}
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("Unable to click on " + headerName + " : " + expectedResult + " because it is not displayed in the table.");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void changeSelectAllCheckboxInGrid(String id, String value) {
		boolean flag = false;
		String selection = null;
		try {
			String selectAllPath = "SelectAll#xpath=//div[@id='" + id + "']//td[contains(@class, 'dx-command-select')][@aria-label='Select all']";
			WebElement selectAllCheckBox = driver.findElement(By.xpath(selectAllPath));
			selection = selectAllCheckBox.getAttribute("aria-selected");

			if (selection == value) {
				flag = true;
				testStepPassed("The select all checkbox for this grid was already in a state of: " + value);
			} else if (value == "false") {
				if (selection == "true") {
					clickOn(selectAllPath);
					flag = true;
					testStepPassed("Clicked the select all checkbox for this grid to change its selection state to: " + value);
				} else if (selection == "mixed") {
					clickOn(selectAllPath);
					clickOn(selectAllPath);
					flag = true;
					testStepPassed("Clicked the select all checkbox for this grid twice to change its selection state to: " + value);
				}
			} else if (value == "true") {
				//If the Select All check box is in a "false" or "mixed" state, one click will change it to "true"
				clickOn(selectAllPath);
				flag = true;
				testStepPassed("Clicked the select all checkbox for this grid to change its selection state to: " + value);
			}
			if (!flag) {
				testStepFailed("Unable to click on Select All check box because it is not displayed in the table.");
			}
		} catch (Exception e) {
			testStepFailed("Click on Select All check box in grid functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}


	public String getFieldValue(String fieldName) {
		String inputField = "Input field#xpath=//label[text()='" + fieldName + "']/sibling::input";
		String value = findWebElement(inputField).getText().trim();

		return value;
	}

	public void validateDateRevisedFormatInTable(String id, String headerName) {
		boolean flag = false;
		String actualResult = null;
		DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy hh");
		Date date = new Date();
		String currentDate = dateFormat.format(date);
		try {
			int coloumnheaderIndex = getTableColumnIndex("//div[@id='" + id + "']", tableHeader, headerName);
			int rowheaderIndex = getTableColumnIndex("/div[@id='" + id + "']", tableHeader, headerName);
			List < WebElement > tableRows = getTableRows("//div[@id='" + id + "']", tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]['" + rowheaderIndex + "']/td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(currentDate)) {
						testStepPassed("" + actualResult + " current date is displayed in the list table");
						flag = true;
						break;
					} else {
						testStepFailed("" + actualResult + " current date is not displayed in the list table");
						break;

					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + actualResult + " is not displayed in the list table.Instead of we get" + currentDate + " ");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyInnerBorderedLabel(String headerFieldName, String fieldLabel) {
		String fieldNames = "Field labels#xpath=//legend[text()='" + headerFieldName + "']/..//legend[text()='" + fieldLabel + "']";
		if (isElementDisplayed(fieldNames)) {
			testStepPassed(fieldLabel + " Label is displayed");
		} else {
			testStepFailed(fieldLabel + " Label is not displayed");
		}
	}

	public void verifyButtonIsEnabled(String id, String titleName) {

		String buttonXpath = "" + titleName + " Button#xpath=//div[@id='" + id + "']//button[@title='" + titleName + "']";

		WebElement fieldValue = findWebElement(buttonXpath);
		if (fieldValue.isEnabled()) {

			testStepPassed(titleName + " field is enabled. User can be editable.");

		} else {
			testStepFailed(titleName + " field is disabled.User can't be editable.");
		}

	}

	public void verifyHeaderButtonisInactive(String fieldName) {

		String headerButton = "Header button#xpath=//button[contains(text(),'" + fieldName + "')]";

		String headerButtons = findWebElement(headerButton).getAttribute("disabled");

		if (headerButtons.equals("true")) {
			testStepPassed(fieldName + "button is been defaultly inactive");
		} else {
			testStepFailed(fieldName + "button is not been defaultly inactive");
		}


	}
	public void clickonApprovalGridAddOrDeleteButton(String id, String title) {

		String buttonXpath = "Button#xpath=//div[@id='" + id + "']//button[@title='" + title + "']";

		clickOn(buttonXpath);

	}
	public void deleteApprovalGroupExistingGridRow(String headerName, String id, String deleteFieldName, String popup, String popupOkbutton) {
		List < String > loginIdList = new ArrayList < String > ();
		try {

			WebElement table = findWebElement(table_List);
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {
				System.out.println(tableRows.size());
				for (WebElement tableRow: tableRows) {
					String loginIdText = tableRow.findElement(By.xpath(".//td[1]")).getText();
					loginIdList.add(loginIdText);
				}

				for (String loginId: loginIdList) {
					waitTime(2);
					table.findElement(By.xpath("//tr//td[contains(text(),'" + loginId + "')]")).click();
					clickonApprovalGridAddOrDeleteButton(id, deleteFieldName);
					clickonDeletePopupButtoninApprovalGroup(popup, popupOkbutton);
				}
			} else {
				testStepPassed("No any table row is have in grid");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void verifyGridContainingApprovalCheckboxisDefaultValue(String loginID3, String headerName, String value) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
			int rowValues = getMenuItemAccessTableRowValues(loginID3, "gridListContainer");
			List < WebElement > tableRows = getTableRows(table_List, tableRow);
			if (!tableRows.isEmpty()) {
				actualResult = "CheckBox Value Status#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowValues + "]//td[" + coloumnheaderIndex + "]//div[@aria-checked='" + value + "']";
				if (isElementDisplayed(actualResult)) {
					testStepPassed(headerName + " checkbox is defaulting to false");
				} else {
					testStepFailed(headerName + " checkbox is not defaulting to intermediate false");
				}

			} else {
				testStepFailed("No row is be present in grid containing table");
			}


		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}


	}

	public void clickOnExistingBusinessUnitRow(String headerName, String fieldLabel, String id) {
		String ColumnField = null;
		String actualResult = null;
		String Buttonxpath = "Grid button#xpath=//button[@id='" + id + "']//div[contains(text(),'" + fieldLabel + "')]";
		try {
			List < WebElement > tableRows = getTableRows(table_ChangeBusinessUnit, tableRow);
			if (!tableRows.isEmpty()) {
				int rowSize = tableRows.size();
				for (WebElement tableRow: tableRows) {
					ColumnField = " Column#xpath=//div[@id='gridContainerBU']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[2]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridContainerBU']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[2]")).getText();
					if (!actualResult.contains(" ")) {
						waitTime(10);
						clickOn(ColumnField);
						clickOn(Buttonxpath);
						break;
					} else {
						testStepFailed("The field is be contains no any value");
					}
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyCheckboxDefaultingtoFalsedorBusinessunit(String fieldName) {

		String checkBox = "Checkbox#xpath=//label[text()='" + fieldName + "']/../..//div";

		WebElement acCheckboxs = findWebElement(checkBox);

		if (!acCheckboxs.isSelected()) {
			testStepPassed(fieldName + " checkbox is been defaulting to False");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to False");
		}

	}
	
	public void clickonLeftMostSideButton(String id,String headerName, String fieldValues) {
		String actualResult = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		int rowIndex = getTableRowIndexs(id, tableBussinessUnitHeader, headerName, fieldValues);
		List < WebElement > tableRows = getTableRows(table, tableRow);
		if (!tableRows.isEmpty()) {
			actualResult = "Button Value Status#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + rowIndex + "]//td[1]//div[contains(@class,'dx-datagrid-group-closed')]";
		}
		if (isElementDisplayed(actualResult)) {
			clickOn(actualResult);
		} else {
			testStepFailed("No left mose side button may have");

		}


	}
	
	 public int getMBUTableRowIndex(String id,String fieldName) {
		 String columnData ="Grid Row#xpath= //div[@id='"+id+"']//td[contains(text(),'"+fieldName+"')]/..";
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
	 
	public void clickOnExistingERP(String gridID, String headerName, String fieldLabel, String id, String buttonLabel) {
		String ColumnField = null;
		String actualResult = null;
		String Buttonxpath = "Grid button#xpath=//button[@id='" + id + "']//div[contains(text(),'" + buttonLabel + "')]";
		try {
			List < WebElement > tableRows = getTableRows(table_ChangeBusinessUnit, tableRow);
			if (!tableRows.isEmpty()) {
				int rowindex = getMBUTableRowIndex(gridID,fieldLabel);
				for (WebElement tableRow: tableRows) {
					ColumnField = " Column#xpath=//div[@id='"+gridID+"']//td//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[2]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+gridID+"']//td//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[2]")).getText();
					if (!actualResult.contains(" ")) {
						clickOn(ColumnField);
						clickOn(Buttonxpath);
						break;
					} else {
						testStepFailed("The field is be contains no any value");
					}
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}
	public void verifyTextValue(String inputFields) {
		String inputBox = "//input[@type='password' and @ng-model='vm.modifyPassword.password']";
		WebElement securityGroupInputBox = findWebElement(inputBox);
		String inputText = securityGroupInputBox.getAttribute("value");

		if (inputText.equals(inputFields)) {

			testStepPassed(inputFields + " is entered in the Enter your Password field");


		} else {
			testStepFailed(inputFields + " is not entered in the Enter your Password field");
		}

	}
	public void verifyModelBox(String modelName) {
		String PasswordChangeRequiredModelBox = "Password Change Model#xpath=//h5[contains(@title'" + modelName + "')]";

		if (isElementPresent(PasswordChangeRequiredModelBox)) {
			testStepPassed("Password Change Required Model Box is displayed");
		} else {
			testStepFailed("Password Change Required Model Box is notdisplayed");
		}

	}
	public void clickOnButtonInCountryCodeGroup(String groupName, String buttonName) {

		String buttonXpath = "Button#xpath=//label[@title='" + groupName + "']/../div//button[@title='" + buttonName + "']";

		clickOn(buttonXpath);

	}
	public void verifyAuditButtonInCountryCodeGroup(String buttonName) {

		String buttonNameXpath = "" + buttonName + " Button#xpath=//label[normalize-space(text()) ='Country Code']/../div/div/div/button[contains(text(),'" + buttonName + "')]";
		String buttonTitleXpath = "" + buttonName + " Button#xpath=//label[normalize-space(text()) ='Country Code']/../div/div/div/button[contains(@title,'" + buttonName + "')]";
		if (isElementDisplayed(buttonNameXpath) || isElementDisplayed(buttonTitleXpath)) {
			testStepPassed("[" + buttonName + "] button is available");
		} else {
			testStepFailed("[" + buttonName + "] button is not available");
		}
	}
	public void getReadOnlyText(String model) {
		String inputBox = "lastLoggedIn Value#xpath=//input[@ng-model='" + model + "']";
		String inputBoxValue = findWebElement(inputBox).getAttribute("value");
		testStepPassed(inputBoxValue + "is displayed");
	}
	public void verifyGroupOfElementsDisplayedInBorder() {
		String groupElements = "GroupElements#xpath=//div/label[text()='User Signature Image']/../div[@class='row equal-margin']//button[@id='attachment-management']/../following::div/button[@id='attachment-list']";
		if (isElementDisplayed(groupElements))

		{
			testStepPassed("User Signature" + groupElements + "is available");
		} else {
			testStepFailed("User Signature" + groupElements + "is not available");
		}
	}

	public void validateTypeAccessDropDownOption(String fieldLabel, String expectedResult) {
		String actualResult = null;
		int index = 1;
		int dropdownOptionSize = 0;
		String[] dropDownValue = expectedResult.split(",");
		for (String expectedDropdownValue: dropDownValue) {

			String dropdownElement = "Dropdown Options#xpath=//select[contains(@class,'form-control input-sm')]";
			WebElement dropdown = findWebElement(dropdownElement);
			List < WebElement > dropdownOptions = dropdown.findElements(By.xpath(".//option"));
			dropdownOptionSize = dropdownOptions.size();
			if (!dropdownOptions.isEmpty()) {
				actualResult = driver.findElement(By.xpath("//select[contains(@class,'form-control input-sm')]//option[" + index + "]")).getText();

				if (expectedDropdownValue.equals(actualResult)) {
					testStepPassed("" + actualResult + " dropdown value is displayed in " + fieldLabel + " dropdown");
				} else {
					testStepFailed("" + actualResult + " dropdown value is not displayed in " + fieldLabel + " dropdown");
				}

			}
			index++;

		}
		if (index - 1 == dropdownOptionSize) {
			testStepPassed("User can select either A or D.");

		} else {
			testStepFailed("User can select More than A or D.");
		}
	}

	public void clickonDeletePopupButtoninApprovalGroup(String popupText, String value) {

		String button = "" + value + " button#xpath=//div[contains(text(),'" + popupText + "')]/parent::div//following-sibling::div/button[text()='" + value + "']";

		if (isElementDisplayed(button)) {
			clickOn(button);
			testStepPassed("Record has been sucessfully deleted");
		} else {
			testStepFailed("Record has not yet been deleted");

		}
	}


	public void clickOnApprovalGroupExistingRow(String headerName, String expectedResult, String id) {
		boolean flag = false;
		String actualResult = null;
		String desiredCell = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Approvalgroup, tableHeader, headerName);
			WebElement table = findWebElement(table_Approvalgroup);
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {
				int rowindex = tableRows.size();
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]/td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(expectedResult)) {
						desiredCell = "Cell#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]/td[" + coloumnheaderIndex + "]";
						clickOn(desiredCell);
						testStepPassed("" + actualResult + " is displayed in the list table. So user is allowed to edit existing column ");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("Unable to click on " + headerName + " : " + expectedResult + " because it is not displayed in the table.");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
	
public void verifyDataIsAlreadyExist(String headerName, String expectedResult, String id, String button,String popupText,String popupButton) {
	String actualResult = null;
	try {
		String table = "Table#xpath=//div[@id='"+id+"']";
		int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
		WebElement tables = findWebElement(table);
		List < WebElement > tableRows = tables.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
		if (!tableRows.isEmpty()) {
			int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
			for (WebElement tableRow: tableRows) {
				actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]/td[" + coloumnheaderIndex + "]")).getText();
				if (actualResult.contains(expectedResult)) {
					clickOnExistingRow(headerName, expectedResult, id);
					clickOnConfigurationButton(button,id);
					clickonDeletePopupButton(popupText,popupButton);
					testStepPassed("" + actualResult + " is deleted in the list table. So user is allowed to add new Row ");
					break;
				}
			}
		} else {
			testStepPassed("No "+expectedResult+" row may have. We can insert new row.");
		}

	} catch (Exception e) {
		testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
		e.printStackTrace();
	}
}

public void verifyCheckboxFieldValue(String id,String UniqueValueHeaderName, String UniqueLabel, String headerName) {
	String loginIDs = null;
	String checkbox = null;
	String checkBoxs =null;
	String tables = "Table#xpath=//div[@id='"+id+"']";
	try {
		int loginIdIndex = validateColumnIndex(id,UniqueValueHeaderName, UniqueLabel);
		int coloumnheaderIndex = getTableColumnIndexs(id, tables, tableHeader, headerName);
		int loginIDColumnIndex =getTableColumnIndexs(id, tables, tableHeader, UniqueValueHeaderName);
		WebElement table = findWebElement(tables);
		List < WebElement > tableRows = table.findElements(By.xpath(".//tr"));
		if (!tableRows.isEmpty()) {
			for (WebElement tableRow: tableRows) {
				loginIDs = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + loginIdIndex + "]//td[" + loginIDColumnIndex + "]")).getText();
				if (!loginIDs.equals("") && coloumnheaderIndex <= 13) {
					WebElement element = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + loginIdIndex + "]//td[" + coloumnheaderIndex + "]"));
					((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
					checkbox = "Grid containing checkbox#xpath=//tipgrid//tr[contains(@class,'dx-data-row')][" + loginIdIndex +"]//td[" + coloumnheaderIndex + "]//div[@role='checkbox']";
					  checkBoxs = findWebElement(checkbox).getAttribute("aria-checked");
					if (checkBoxs.equals("true")) {
						testStepPassed("" + headerName + " checkbox is Selected");
						WebElement elementScroll = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
						((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", elementScroll);
						break;
						}
					else {
						WebElement elements = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + loginIdIndex + "]//td[" + coloumnheaderIndex + "]"));
						((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", elements);
						Thread.sleep(500);
						coloumnheaderIndex = getTableColumnIndex(tables, tableHeader, headerName);
						 checkbox = "Grid containing checkbox#xpath=//tipgrid//tr[contains(@class,'dx-data-row')][" + loginIdIndex + "]//td[" + coloumnheaderIndex + "]//div[@role='checkbox']";
						  checkBoxs = findWebElement(checkbox).getAttribute("aria-checked");
							if (checkBoxs.equals("true")) {
							testStepPassed("" + headerName + " checkbox is Selected");
							WebElement elementLogin = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
							((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", elementLogin);
							break;
						} else {
							testStepFailed("" + headerName + " checkbox is not Selected");
							WebElement elementLogin = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
							((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", elementLogin);
							break;
						}
					}
				} else {
					int columnsize = coloumnheaderIndex - 1;
					WebElement element = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + loginIdIndex + "]//td[" + columnsize + "]"));
					((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
					Thread.sleep(500);
					coloumnheaderIndex = getTableColumnIndex(tables, tableHeader, headerName);
					 checkbox = "Grid containing checkbox#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + loginIdIndex + "]//td[" + coloumnheaderIndex + "]//div[@role='checkbox']";
					  checkBoxs = findWebElement(checkbox).getAttribute("aria-checked");
					if (checkBoxs.equals("true")) {
						testStepPassed("" + headerName + " checkbox is Selected");
						WebElement elementLogin = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
						((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", elementLogin);
						break;
					} else {
						testStepFailed("" + headerName + " checkbox is not Selected");
						WebElement elementLogin = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
						((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", elementLogin);
						break;
					}
				}

			}

		} else {
			testStepFailed("No data present in the column");
		}
	} catch (Exception e) {
		e.printStackTrace();
	}
}

public void verifySecurityGroupAssociationWithLoginID(String headerName, String expectedResult, String id) {
	boolean flag = false;
	String actualResult = null;
	try {
		int index = 1;
		String table = "Table#xpath=//div[@id='"+id+"']";
		String tableColumnXpath = "Table Column#xpath=//tr[contains(@class,'dx-data-row')]//td[1]";
		int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
		//int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
		List < WebElement > tableColumns = getTableRows(table, tableColumnXpath);
		if (!tableColumns.isEmpty()) {
			for (WebElement tableColumn: tableColumns) {
				int rowsize = tableColumns.size();
				actualResult = tableColumn.findElement(By.xpath("//div[@id='"+id+"']//div[@class='dx-scrollable-wrapper']//tr["+index+"]//td[" + coloumnheaderIndex + "]")).getText();
				if (actualResult.equals("Sam")) {
					testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table. so the record is inserted in grid format ");
					flag = true;
					break;
				}
				else if(actualResult.equals("")) {
					WebElement scrollBar = driver.findElement(By.xpath("//div[@id='" + id + "']//tr[@aria-rowindex='"+index+"']//td[1]"));
					((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrollBar);		
				}
				else {
					index++;
				}
			}
		} else {
			testStepFailed("No data present in the column");
		}
		if (!flag) {
			testStepFailed(""+actualResult+" is not displayed in the list table");
		}

	} catch (Exception e) {
		testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
		e.printStackTrace();
	}

}

public void verifySideTabNotPresent(String tabName) {
	try
	{
		String lnk_sideTab = "Side tab#xpath=//span[contains(text(),'" + tabName + "')]";
		if (!isElementPresent(lnk_sideTab)) {
			testStepPassed("The " + tabName + " is not present");
		} else {
			testStepFailed("The " + tabName + " is present");

		}
	}
	
	catch (Exception e) {
		// TODO: handle exception
		e.printStackTrace();
	}
	
}
public void clickonAttachmentButton(String id) {
try
{
	String removeAttachmentButton = "button#xpath=//div[@id='approvalCommentsModel']//button[@id='"+id+"']";

	if (isElementDisplayed(removeAttachmentButton)) {
		clickOn(removeAttachmentButton);
		
		testStepPassed("pop up displayed");
	} else {
		testStepFailed("pop up not displayed");

	}
}
catch (Exception e) {
	// TODO: handle exception
	e.printStackTrace();
}

}
	

public void clickOnAddOrRemoveAttachmentRadioButton(String buttonName, String value) {
try
{
	String attachmentButton = "button#xpath=//label[contains(text(),'"+buttonName+"')]/..//input[@value='"+value+"']";

	if (isElementDisplayed(attachmentButton)) {
		clickOn(attachmentButton);
		
		testStepPassed("pop up displayed");
	} else {
		testStepFailed("pop up not displayed");

	}
}
catch (Exception e) {
	// TODO: handle exception
	e.printStackTrace();
}

}

public void moveToFirstApprovalGroup(String buttonTitle) {
	
	try {
		String navigationButton = ""+buttonTitle+" button#xpath=//div[@id='pageContent']//button[@title='"+buttonTitle+"']";
		String navigationButtons = findWebElement(navigationButton).getAttribute("disabled");

		if(navigationButtons.equals("true") || navigationButtons.equals("disabled")) {
		
			testStepPassed("Already data is in First Row");
		}
		else {
			clickOn(navigationButton);
			testStepPassed("Click on "+buttonTitle+" button");
			testStepPassed("We can moved to first row of Approval Group");
			
		}
	}
	catch(Exception e) {
		testStepFailed(e.getMessage());
	}
}


public void moveToNextApprovalGroup(String buttonTitle) {
	
	try {
		String navigationButton = ""+buttonTitle+" button#xpath=//div[@id='pageContent']//button[@title='"+buttonTitle+"']";
		String navigationButtons = findWebElement(navigationButton).getAttribute("disabled");
		WebElement navigation = driver.findElement(By.xpath("//div[@id='pageContent']//button[@title='"+buttonTitle+"']"));
		//navigationButtons.equals("true") || navigationButtons.equals("disabled") || 
		if(!navigation.isEnabled() ) {
		
			testStepPassed("Only one row will be present.");
		}
		else {
			clickOn(navigationButton);
			testStepPassed("Click on "+buttonTitle+" button");
			testStepPassed("We can moved to Next row of Approval Group");
			
		}
	}
	catch(Exception e) {
		testStepFailed(e.getMessage());
	}
}

public void verifyApprovalGroupLabel(String fieldValue) {
	String inputBox = "Security Group input box#xpath=//label[text()='"+fieldValue+"']/following-sibling::input[@type='text']";
	if (isElementDisplayed(inputBox)) {

		testStepPassed(fieldValue + " input field is Displayed in header field");


	} else {
		testStepFailed(fieldValue + " input field is not Displayed in header field");
	}


}
}




