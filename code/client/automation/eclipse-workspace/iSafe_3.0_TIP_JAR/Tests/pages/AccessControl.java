package pages;

import java.util.ArrayList;
import java.util.List;
import java.text.DateFormat;
import java.text.NumberFormat;
import java.text.SimpleDateFormat;
import java.util.Date;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebElement;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class AccessControl extends ApplicationKeywords {

	private static final String LoginID_lnk = "login Id#xpath=//a[contains(text(),'Login Id')]";
	private static final String btn_access_control = "Access control Button#xpath=//span[contains(text(),'Access Control')]";
	private static final String tbl_accessControlTable = "Access Control Table#xpath=//div[@id='accessControlLoginIdListGridContainer']";
	private static final String tbl_accessControlTableRows = "Access Control Table Rows#xpath=//tr[contains(@class,'dx-row dx-data-row')]";
	private static final String tbl_accessControlTableHeader = "Access Control Table Header#xpath=//td[@role='columnheader']";
	private static final String dropdown_ProjectAccess = "Dropdown Box#xpath=//select[@id='allow-deny']";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String dropdownBottomLinesXpath = "Dropdown Box Bottom Lines#xpath=//div[@id='reporting']";
	private static final String dropdownBottomLinesXpathPara = "Dropdown Box Bottom Lines#xpath=//p";
	private static final String tableaccessControlTable = "Access Control Table#xpath=//div[@id='reporting']";
	private static final String table = "Access Control Table Rows#xpath=//div[@id='loginIdSupplierAccessGridContainer']";
	private static final String table_Security = "Access Control Table Rows#xpath=//div[@id='loginIdSecurityGroupListGridContainer']";
	private static final String tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid-text-content')]";
	private static final String menuItemAccessPopup = "Menu Item Access#xpath=//div[@id='accessControlModule']";
	private static final String dropdown_MenuItemAccess = "Dropdown Box#xpath=//div[@id='tab_identification']//select";
	private static final String table_MenuItemAccess = "table#xpath=//div[@id='tab_identification']";
	private static final String tableHeader__MenuItemAccess = "table header Row#xpath=//tr[@class='dx-row dx-column-lines dx-header-row']//td";
	private static final String LoginIdheader = "Login ID Header#xpath=//div[contains(text(),'Login ID')]";
	private static final String tableSecurityGroup = "Access Control Table#xpath=//div[@id='acSecurityGroupGridContainer']";
	private static final String table_containerID = "Table Rows#xpath=//tipgrid";
	private static final String table_process_FindForm = "Access Control Table#xpath=//div[@id='findSupplierQueryResult']";
	private static final String table_CUBAuditTrail = "Current business unit Table#xpath=//div[@id='currentBusinessUnitAuditTrailListGridContainer']";
	

	public AccessControl(BaseClass obj) {
		super(obj);

	}

	public void ClickAccessControlbtn() {
		clickOn(btn_access_control);
		// clickOn(access_control_page);
	}

	public void ClickLoginIdbtn() {
		clickOn(LoginID_lnk);
		// clickOn(access_control_page);
	}

	/**
	 * Get access control table rows
	 * 
	 * @return
	 */
	public List < WebElement > getAccessControlTableRows() {
		return getTableRows(tbl_accessControlTable, tbl_accessControlTableRows);

	}

	public void verifyButtonisNotDisabled(String fieldLabel, String id) {
		WebElement button = driver
				.findElement(By.xpath("//div[@id='" + id + "']//button[text()='" + fieldLabel + "']"));
		if (button.isEnabled()) {
			testStepPassed(fieldLabel + " button is enable in edit mode");
		} else {
			testStepFailed(fieldLabel + " button is not enable in edit mode");
		}
	}

	public void verifyTabisNotPresent(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='pageContent']//a[@title='" + tabName + "']";
		if (!isElementDisplayed(btn_tabName)) {
			testStepPassed(tabName + " tab is not displayed");
		} else {
			testStepFailed(tabName + " tab is displayed");
		}
	}

	public int getAccessControlTableColumnIndex(String headerName) {
		return getTableColumnIndex(tbl_accessControlTable, tbl_accessControlTableHeader, headerName);
	}

	public int getGridContainingTableColumnIndex(String headerName) {
		return getTableColumnIndex(table, tableHeader, headerName);
	}

	/**
	 * Entering data in field name
	 * 
	 * @param fieldName
	 * @param inputData
	 */
	public void enterQueryDetails(String fieldName, String inputData) {
		try {
			String fieldXpath = "" + fieldName + " Field Name#xpath=//label[normalize-space(text()) ='" + fieldName + "']/following-sibling::input";
			typeIn(fieldXpath, inputData);
		} catch (Exception e) {
			testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}
	}

	public void selectProjectClickOK(String containerID, String fieldName,String partNumber) {
		try {
			String slct_project = " "+partNumber+" Project#xpath=//td[contains(text(),'"+partNumber+"')]";
			String okbutton = "" + fieldName + " button#xpath=//div[@id='" + containerID + "']//div[contains(text(),'"
					+ fieldName + "')]";
			
			clickOnSpecialElement(slct_project);
			clickOn(okbutton);
			
		}catch(Exception e) {
			writeToLogFile("INFO", "Exception :"+e);
		}
	}

	/**
	 * Validating query details in list table
	 * 
	 * @param headerName
	 * @param expectedResult
	 */
	public void validateQueryDetails(String headerName, String expectedResult) {
		try {
			List < WebElement > accessControlTableRows = getAccessControlTableRows();
			if (accessControlTableRows.size() != 0) {
				testStepPassed("[" + accessControlTableRows.size() + "] results displayed for the " + headerName + "");

			} else {
				testStepFailed("No results displayed for the " + headerName + "");
			}

		} catch (Exception e) {
			testStepFailed("Validating Query Details functionality failed. ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	/**
	 * Click on find form in the query details page
	 * 
	 * @param fieldName
	 */
	public void clickOnFormIcon(String fieldName) {
		try {
			String iconXpath = "" + fieldName + " Icon#xpath=//label[contains(text(),'" + fieldName
					+ "')]/..//span[contains(@class,'form-control-feedback')]";
			moveToElement(iconXpath);
			waitTime(5);
			if (isElementDisplayed(iconXpath)) {
				clickOnSpecialElement(iconXpath);
			} else {
				testStepFailed("Icon is not available for the [" + fieldName + "] field");
			}

		} catch (Exception e) {
			testStepFailed("Click on [" + fieldName + "] form icon failed. ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	/**
	 * Fill query form details
	 * 
	 * @param fieldName
	 * @param inputValue
	 */
	public void fillAndValidateQueryForm(String fieldName, int iterationNumber) {
		boolean flag = false;
		String inputValue = null;
		String actualFieldText = null;

		try {
			String textField = "" + fieldName + " Field#xpath=//div[@id='" + getFormID(fieldName)
					+ "']//div[@class='col-sm-3']/label";
			List < WebElement > fieldElements = findWebElements(textField);
			List < String > fieldLables = new ArrayList < > ();
			for (WebElement fieldElement: fieldElements) {
				actualFieldText = fieldElement.getText();
				writeToLogFile("INFO", "Getting form field: " + actualFieldText);
				inputValue = retrieve(iterationNumber, actualFieldText);
				if (!inputValue.isEmpty()) {
					fieldLables.add(fieldElement.getText());
					findWebElementFrom(fieldElement, "#xpath=/../../div[@class='col-sm-9']/input").sendKeys(inputValue);
					testStepPassed("[" + inputValue + "] is entered in [" + actualFieldText + "]");
					flag = true;
				}

			}
			if (flag == false) {
				testStepFailed("[" + inputValue + "] is not entered in [" + actualFieldText + "]");
			}
			waitTime(5);
			clickOnButtonInForm(fieldName, "Query");
			validateFormList(iterationNumber, fieldLables, fieldName);
		} catch (Exception e) {
			testStepFailed("Fill query form functionality failed. ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void validateFormList(int iterationNumber, List < String > fieldLables, String fieldName) {
		for (String actualFieldText: fieldLables) {
			String inputValue = retrieve(iterationNumber, actualFieldText);
			validateFormQueryDetails(fieldName, actualFieldText, inputValue);
		}
	}

	public String getFormID(String fieldName) {
		String fieldID = "";
		switch (fieldName) {
		case "Department Number":
			fieldID = "findDepartmentQuery";
			break;

		case "Supplier":
			fieldID = "findSupplierQuery";
			break;

		case "Security Group":
			fieldID = "findSecurityGroupQuery";
			break;

		case "Country Code":
			fieldID = "findCountryCodeQuery";
			break;

		case "Restrict Access To Customer":
			fieldID = "findCustomerQuery";
			break;

		case "Project":
			fieldID = "findProjectQuery";
			break;

		default:
			break;
		}
		return fieldID;
	}

	/**
	 * Validate form query details
	 * 
	 * @param fieldName
	 * @param headerName
	 * @param expectedResult
	 */
	public void validateFormQueryDetails(String fieldName, String headerName, String expectedResult) {
		boolean flag = false;
		String actualResult = null;
		try {
			String tableXpath = "Query List Table#xpath=//div[@id='" + getFormID(fieldName) + "Result']";
			int headerIndex = getTableColumnIndex(tableXpath, tbl_accessControlTableHeader, headerName);
			List < WebElement > tableRows = getTableRows(tableXpath, tbl_accessControlTableRows);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath(".//td[" + headerIndex + "]")).getText();
					if (actualResult.equals(expectedResult)) {
						testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table ");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present for search query");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + expectedResult
						+ " is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate form query details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	/**
	 * Click on button in form 
	 * 
	 * @param formName
	 * @param buttonName
	 */
	public void clickOnButtonInForm(String formName, String buttonName) {
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='" + getFormID(formName)
					+ "']//button[contains(text(),'" + buttonName + "')]";
			clickOn(buttonXpath);
		} catch (Exception e) {
			testStepFailed("Click on button in query form functionality failed. ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	/**
	 * Click on button in form list
	 * 
	 * @param formName
	 * @param buttonName
	 */
	public void clickOnButtonInFormList(String formName, String buttonName) {
		try {
			waitTime(5);
			String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='" + getFormID(formName)
					+ "Result']//button[@title='" + buttonName + "']";
			clickOn(buttonXpath);
		} catch (Exception e) {
			testStepFailed("Click on button in query form functionality failed. ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyIsAutoFillElementPresent(String elementLabel) {
		String autoFillTextbox = "Auto fill column#xpath=//input[contains(@ng-model,'vm.domain.loginIdQuery."
				+ elementLabel + "') and contains(@class,'ng-not-empty')]";
		if (isElementPresent(autoFillTextbox)) {
			testStepPassed(elementLabel + " textbox is auto filled.");
			clickOnButton("Clear");

		} else {
			testStepFailed(elementLabel + " textbox is not auto filled.");
		}
	}

	public void enterQueryAndVerifyAutoFillElementPresent(String fieldName, String inputData, String elementLabel) {
		enterQueryDetails(fieldName, inputData);
		clickOnButton("Ok");
		clickOnTab("QUERY");
		verifyIsAutoFillElementPresent(elementLabel);
	}

	public void isColumnHeaderPresent(String columnName) {
		String columnHeader = "Column header#xpath=//div[contains(text(),'" + columnName + "')]";

		if (isElementPresent(columnHeader)) {
			testStepPassed(columnName + " column name is present in the login ID list header.");
		} else {
			testStepFailed(columnName + "column name is not present in the login ID list header.");
		}

	}

	public void clickOnCheckbox() {
		String checkbox = "Checkbox#xpath=(//span[@class='dx-checkbox-icon'])[2]";

		clickOn(checkbox);
	}
		public void clickOnCheckboxInNC(String fieldName) {

			String checkBox = "Check Box#xpath=//label[normalize-space()='"+fieldName+"']//span[@class='dx-checkbox-icon']";

			clickOn(checkBox);

	}

	public void validateMassUpdateScreenWindow() {
		String label_showPartCost = "label show part cost#xpath=//label[@title='Show Part Cost']";

		if (isElementDisplayed(label_showPartCost)) {
			testStepPassed("Show part cost label is displayed in mass update screen.");
		} else {
			testStepFailed("Show part cost label is not displayed in mass update screen.");
		}

	}

	public void verifyIfCheckBoxIsDisplayedForOption(String option) {
		String checkbox = "CheckBox#xpath=//label[contains(text(),'" + option + "')]/preceding-sibling::div//div//span";

		if (isElementDisplayed(checkbox)) {
			testStepPassed("Checkbox is displayed for " + checkbox);
		} else {
			testStepFailed("Checkbox is not displayed for " + checkbox);
		}

	}

	public void enterDataInto(String labelName, String inputData) {
		String textbox = "Textbox#xpath=//label[contains(text(),'" + labelName + "')]/../following-sibling::div//input";

		typeIn(textbox, inputData);

	}

	public void enterDataIntoGrid(String inputData) {
		String textbox = "Textbox#xpath=//div[contains(@class,'dx-texteditor-container')]/input[@type='text']";

		typeIn(textbox, inputData);
		clickOn(LoginIdheader);
	}

	public void clickOnOkbuttonForMassUpdate() {
		String btn_clickOk = "Button OK#xpath=(//label[text()='Department Number']/../../../following-sibling::div//button//div[contains(text(),'Ok')])[1]";
		clickOn(btn_clickOk);
	}

	public void clickOnOptions(String labelname) {
		String btn_options = "Button option#xpath=//label[text()='Department Number']/../following-sibling::div//span";

		clickOn(btn_options);

	}

	public void verifyCurrentyBusinessUnitTabFieldLabels(String fieldLabelName) {
		String fieldLabel = "field label locator#xpath=//div[@id='reporting']//label[text()='" + fieldLabelName + "']";

		if (isElementDisplayed(fieldLabel)) {
			testStepPassed(fieldLabelName + " field label is displayed in the current business unit tab");
		} else {
			testStepFailed(fieldLabelName + " field label is not displayed in the current business unit tab");
		}

	}

	public void verifyFieldNameToTheRight(String fieldName, String fieldNameOnTheRight) {
		String fieldLabel = "field label locator#xpath=//label[text()='" + fieldName
				+ "']/../following-sibling::div//label[contains(text(),'" + fieldNameOnTheRight + "')]";

		if (isElementDisplayed(fieldLabel)) {
			testStepPassed(fieldNameOnTheRight + " field label is displayed to the right of " + fieldName);
		} else {
			testStepFailed(fieldNameOnTheRight + " field label is not displayed to the right of " + fieldName);
		}

	}

	public void verifyDefaultPasswordRevalidation(String fieldName) {
		String fieldContent = "field label locator#xpath=//label[contains(text(),'" + fieldName
				+ "')]/../following-sibling::div//input[contains(@class,'ng-not-empty')]";

		if (isElementDisplayed(fieldContent)) {
			testStepPassed("Default password is displayed as zero.");
		} else {
			testStepFailed("Default password is not displayed as zero.");
		}
	}

	public void verifyGridConfigurationFieldLabels(String gridFieldName) {

		String gridcolumnlabel = "field label locator#xpath=//div[@id='reporting']//div[text()='" + gridFieldName
				+ "']";

		if (isElementDisplayed(gridcolumnlabel)) {
			testStepPassed(
					gridFieldName + " Grid Containing column label is displayed in the Grid Configuration Field");
		} else {
			testStepFailed(
					gridFieldName + " Grid Containing column label is not displayed in the Grid Configuration Field");
		}

	}

	public void verifyDefaultBorderedLabel(String fieldName) {

		String borderLabel = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]";

		String borderText = findWebElement(borderLabel).getText().trim();

		if (fieldName.equals(borderText)) {
			testStepPassed(fieldName + "is been defaulting to  border label text");
		} else {
			testStepFailed(fieldName + "is not been defaulting to  border label text");
		}

	}

	public void verifyGridConfigurationFieldLabelsExportLicenseList(String gridFieldName) {

		String gridcolumnlabel = "field label locator#xpath=//div[@id='exportLicenseListGrid']//div[text()='"
				+ gridFieldName + "']";

		if (isElementDisplayed(gridcolumnlabel)) {
			testStepPassed(
					gridFieldName + " Grid Containing column label is displayed in the Grid Configuration Field");
		} else {
			testStepFailed(
					gridFieldName + " Grid Containing column label is not displayed in the Grid Configuration Field");
		}

	}

	public void verifyConfigurationButtonisPresent(String configureButton) {

		String buttonLabel = "field label locator#xpath=//button[text()='" + configureButton + "']";

		if (isElementDisplayed(buttonLabel)) {
			testStepPassed(configureButton + " button is displayed ");
		} else {
			testStepFailed(configureButton + " button is not displayed");
		}

	}

	public void clickonGridAddOrDeleteButton(String buttonName, String id) {

		String buttonXpath = "Button#xpath=//div[@id='" + id + "']//button[@title='" + buttonName + "']";

		clickOn(buttonXpath);

	}

	public void validateDropDownOption(String fieldLabel, String expectedResult) {
		String actualResult = null;
		int index = 1;
		String[] dropDownValue = expectedResult.split(",");
		for (String expectedDropdownValue: dropDownValue) {

			String dropdownElement = "Dropdown Options#xpath=//button[contains(text(),'" + fieldLabel
					+ "')]/..//following-sibling::div//select[contains(@class,'form-control')]";
			WebElement dropdown = findWebElement(dropdownElement);
			List < WebElement > dropdownOptions = dropdown.findElements(By.xpath(".//option"));

			if (!dropdownOptions.isEmpty()) {
				actualResult = driver.findElement(By.xpath("//button[contains(text(),'" + fieldLabel
						+ "')]/..//following-sibling::div//select[contains(@class,'form-control')]//option[" + index
						+ "]")).getText();

				if (expectedDropdownValue.equals(actualResult)) {
					testStepPassed("" + actualResult + " dropdown value is displayed in " + fieldLabel + " dropdown");
				} else {
					testStepFailed(
							"" + actualResult + " dropdown value is not displayed in " + fieldLabel + " dropdown");
				}

			}
			index++;

		}
	}

	public void validateDateRevisedinProcess(String headerName, String PrjectLabel, String id) {
		boolean flag = false;
		String actualResult = null;
		DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy hh");
		Date date = new Date();
		String currentDate = dateFormat.format(date);
		String table = "table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowheaderIndex = getTableRowIndex(PrjectLabel);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow
							.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]['"
									+ rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
							.getText();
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
				testStepFailed("" + headerName + " : " + actualResult
						+ " is not displayed in the list table.Instead of we get" + currentDate + " ");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}
	
	public void validateAuditTrailUpdateChanges(String headerName, String PrjectLabel, String id, String auditTrailId,
			String buttonName, String okButton) {
		String actualResult = null;
		String auditTrailactualResult = null;
		String table = "table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowheaderIndex = getTableRowIndex(PrjectLabel);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow
							.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
									+ rowheaderIndex + "]/td[" + coloumnheaderIndex + "]"))
							.getText().trim();
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}
			clickOnButton(buttonName);
			String auditTrailtable = "table#xpath=//div[@id='"+auditTrailId+"']";
			int auditTrailColoumnheaderIndex = getTableColumnIndex(auditTrailtable, tableHeader, headerName);
			List < WebElement > auditTrailtableRow = getTableRows(auditTrailtable, tableRow);
			if (!tableRows.isEmpty()) {
				int auditTrailRowheaderIndex = getTableRowIndexs(auditTrailId, tableHeader, headerName, actualResult);
				for (WebElement auditTrailtableRows: auditTrailtableRow) {
					auditTrailactualResult = auditTrailtableRows
							.findElement(
									By.xpath("//div[@id='" + auditTrailId + "']//tr[contains(@class,'dx-data-row')]["
											+ auditTrailRowheaderIndex + "]/td[" + auditTrailColoumnheaderIndex + "]"))
							.getText().trim();
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}

				if(actualResult.equals(auditTrailactualResult)) {
					testStepPassed("Audit trail button shall record any changes to the grid");
			} else {
					testStepFailed("Audit trail button shall not record any changes to the grid");
				}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyGridMayNotAllowtoSorting(String headerName) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_MenuItemAccess, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_MenuItemAccess, tableHeader);
			if (!tableRows.isEmpty()) {
				actualResult = "Grid Table#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-header-row')]//td["
						+ coloumnheaderIndex + "]";
				WebElement sorting = findWebElement(actualResult);
				String inputValue = sorting.getAttribute("aria-sort");

				if (inputValue.equals("none")) {
					testStepPassed("Menu Item Access are not allow user to sort the grid data");
				} else {
					testStepFailed("Menu Item Access are  allow user to sort the grid data");
				}
			} else {
				testStepFailed("No data present in the column");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void verifyCurrentBusinessUnitfieldValues(String headerName, String model, String id, String title) {
		String actualResult = null;
		String inputField = "Input field#xpath=//label[text()='" + headerName
				+ "']/parent::div/following-sibling::div//input[@ng-model='" + model + "']";
		String okButton = "Ok button#xpath=//div[@id='" + id + "']//button[@title='" + title
				+ "' and not(contains(@ng-click,'vm.closeModal'))]";
		try {
			String inputFieldText = findWebElement(inputField).getAttribute("value");
			clickOnButton("Audit Trail");
			waitTime(2);
			int coloumnheaderIndex = getTableColumnIndexs(id ,table_CUBAuditTrail, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table_CUBAuditTrail, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='currentBusinessUnitAuditTrailListGridContainer']//tr[contains(@class,'dx-data-row')][1]//td["
									+ coloumnheaderIndex + "]"))
							.getText();
					break;
				}

			}

			clickOn(okButton);
			if (inputFieldText.equals(actualResult)) {
				testStepPassed(
						"" + inputFieldText + " is same as that we expected in Audit trail are " + actualResult + "");
			} else {
				testStepFailed("" + inputFieldText + " is not same as that we expected in Audit trail are "
						+ actualResult + "");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public int getMenuItemAccessTableRowValues(String id, String itemType, String fieldName) {
		String columnData = "Security Group Grid column data box#xpath= //div[@id='" + id + "']//td[contains(text(),'"
				+ itemType + "')]//preceding-sibling::td[contains(text(),'" + fieldName + "')]/..";
		WebElement columnDataValues = findWebElement(columnData);
		int inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

		return inputValue;

	}

	public void verifyCancelButtontoDiscardChanges(String headerName, String expectedResult, String id, String itemType,
			String dropdownvalue) {
		String dropdownColumn = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_MenuItemAccess, tableHeader, headerName);
			int rowheaderIndex = getMenuItemAccessTableRowValues(id, itemType, expectedResult);
			List < WebElement > tableRows = getTableRows(table_MenuItemAccess, tableRow);
			if (!tableRows.isEmpty()) {
				dropdownColumn = "Dropdown Column#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
						+ rowheaderIndex + "]//td[" + coloumnheaderIndex + "]";

				String dropdownColumns = findWebElement(dropdownColumn).getText();

				if (isElementPresent(dropdownColumn)) {
					//JavascriptExecutor js = (JavascriptExecutor) driver;
					WebElement scrollBar = driver
							.findElement(By.xpath("//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
									+ rowheaderIndex + "]//td[" + coloumnheaderIndex + "]"));
					((JavascriptExecutor) driver).executeScript(
							"arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
							scrollBar);

					if (dropdownColumns.equals(dropdownvalue)) {
						testStepPassed("" + dropdownvalue + " is displayed so the changes will discard");
					} else {
						testStepFailed("" + dropdownvalue + " is not displayed so the changes will not discard");
					}
				} else {
					testStepFailed("No Dropdown icon May Present");

				}

			} else {
				testStepFailed("No row may be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void clickOnUIAdministrationCheckboxforDeselect(String fieldName) {
		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName
				+ "')]/parent::div//following-sibling::div//div[@aria-checked]";
		WebElement checkboxs = findWebElement(checkBox);
		String checkboxvalue = checkboxs.getAttribute("aria-checked");
		if (checkboxvalue.equals("true")) {
			clickOn(checkBox);
		} else {
			testStepFailed("Already Checkbox is unselected");
		}

	}

	public void clickOnUIAdministrationCheckboxforselect(String fieldName) {
		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName
				+ "')]/parent::div//following-sibling::div//div";
		WebElement checkboxs = findWebElement(checkBox);
		String checkboxvalue = checkboxs.getAttribute("aria-checked");
		if (checkboxvalue.equals("false")) {
			clickOn(checkBox);
		} else {
			testStepFailed("Already Checkbox is selected");
		}

	}

	public void verifySaveButtontoSaveChanges(String headerName, String expectedResult, String id, String itemType,
			String dropdownvalue) {
		String dropdownColumn = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_MenuItemAccess, tableHeader, headerName);
			int rowheaderIndex = getMenuItemAccessTableRowValues(id, itemType, expectedResult);
			List < WebElement > tableRows = getTableRows(table_MenuItemAccess, tableRow);
			if (!tableRows.isEmpty()) {
				dropdownColumn = "Dropdown Column#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
						+ rowheaderIndex + "]//td[" + coloumnheaderIndex + "]";

				String dropdownColumns = findWebElement(dropdownColumn).getText();

				if (isElementPresent(dropdownColumn)) {
					//JavascriptExecutor js = (JavascriptExecutor) driver;
					WebElement scrollBar = driver
							.findElement(By.xpath("//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
									+ rowheaderIndex + "]//td[" + coloumnheaderIndex + "]"));
					((JavascriptExecutor) driver).executeScript(
							"arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
							scrollBar);

					if (dropdownColumns.equals(dropdownvalue)) {
						testStepPassed("" + dropdownvalue + " is displayed so the changes will saved");
					} else {
						testStepFailed("" + dropdownvalue + " is not displayed so the changes will not saved");
					}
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

	public void validateGridDropDownOption(String headerName, String expectedResult, String dropdownvalues, String id,
			String itemType) {
		String actualResult = null;
		int index = 1;
		String[] dropDownValue = dropdownvalues.split(",");
		int coloumnheaderIndex = getTableColumnIndex(table_MenuItemAccess, tableHeader, headerName);
		int rowheaderIndex = getMenuItemAccessTableRowValues(id, itemType, expectedResult);
		List < WebElement > tableRows = getTableRows(table_MenuItemAccess, tableRow);
		if (!tableRows.isEmpty()) {
			for (String expectedDropdownValue: dropDownValue) {
				String dropdownElement = "Dropdown Options#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
						+ rowheaderIndex + "]//td[" + coloumnheaderIndex + "]";
				WebElement dropdown = findWebElement(dropdownElement);
				List<WebElement> dropdownOptions = driver
						.findElements(By.xpath("//div[@role='option'][" + index + "]"));
				if (!dropdownOptions.isEmpty()) {
					for (WebElement dropdownOption: dropdownOptions) {
						actualResult = dropdownOption.getText().trim();

						if (expectedDropdownValue.equals(actualResult)) {
							testStepPassed("" + actualResult + " dropdown value is displayed in Grid dropdown");
							break;
						} else {
							testStepFailed("" + actualResult + " dropdown value is not displayed in Grid dropdown");
							break;
						}

					}
					index++;

				}

			}
		} else {
			testStepFailed("No Row is present in grid");
		}

	}

	public void deleteExistingGridRow(String id, String buttonName) {
		List < String > fieldList = new ArrayList < String > ();
		try {

			WebElement table = findWebElement(tableaccessControlTable);
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {
				System.out.println(tableRows.size());
				for (WebElement tableRow: tableRows) {
					String fieldText = tableRow.findElement(By.xpath(".//td[1]")).getText();
					fieldList.add(fieldText);
				}

				for (String fields: fieldList) {
					table.findElement(By.xpath("//tr//td[contains(text(),'" + fields + "')]")).click();
					clickonGridAddOrDeleteButton(buttonName, id);
				}
			} else {
				testStepPassed("No any table row is have in grid");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void verifyCurrentBusinessUnitInputBoxRelationship(String fieldLabel) {
		String readonlyTextbox = "Auto fill column#xpath=//label[text()='" + fieldLabel
				+ "']/..//preceding-sibling::div//input[@type='text']";
		if (isElementDisplayed(readonlyTextbox)) {
			testStepPassed("Readonly textbox is displayed");

		} else {
			testStepFailed("Readonly textbox is notx displayed");
		}
	}

	public void clickonSaveConfigurationButton(String id, String titleName, String data, String popupButtons) {

		String buttonXpath = "" + titleName + " Button#xpath=//div[@id='" + id + "']//button[@title='" + titleName
				+ "']";
		String popupButton = "Popup Ok button#xpath=//div[@class='modal-content ng-scope']//div[@class='modal-body ng-binding']/..//button[@title='"
				+ popupButtons + "']";
		clickOn(buttonXpath);
		String actualResult = null;
		try {

			WebElement popup = driver.findElement(
					By.xpath("//div[@class='modal-content ng-scope']//div[@class='modal-body ng-binding']"));
			actualResult = popup.getText().trim();
			if (actualResult.equalsIgnoreCase(data)) {
				clickOn(popupButton);
				testStepPassed("The record is already inserted");
			} else {
				testStepPassed("New Record is inserted");
			}

		} catch (Exception e) {
			testStepFailed("Save option functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	/*
	 * public void validateRowisRemoved(String headerName, String expectedResult) {
	 * 
	 * 
	 * String actualResult = null; try { int columnIndex =
	 * getTableRowIndexs(expectedResult); List<WebElement> tableRows =
	 * getTableRows(table_Security, tableHeader); if(!tableRows.isEmpty()) { for
	 * (WebElement tableRow : tableRows) { actualResult =
	 * tableRow.findElement(By.xpath(
	 * "//div[@id='loginIdSecurityGroupListGridContainer']//tr[contains(@class,'dx-data-row')]["
	 * +columnIndex+"]")).getText(); if (!isElementDisplayed(actualResult)) {
	 * testStepPassed("The security group is removed"); break; } } } else {
	 * testStepFailed("No data present in the column"); }
	 * 
	 * } catch (Exception e) {
	 * testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :"
	 * + e.getClass()); e.printStackTrace(); }
	 * 
	 * }
	 */

	public void enterQueryDetailsofProjectAccess(String fieldName, String inputData) {
		try {
			String fieldXpath = "" + fieldName + " Field Name#xpath=//label[text()='" + fieldName
					+ "']/../following-sibling::div//input[@type='text']";
			typeIn(fieldXpath, inputData);

		} catch (Exception e) {
			testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
		}
	}

	public void clickOnOkButtonForFindProject(String containerID, String fieldName) {
		try {
			String okbutton = "" + fieldName + " button#xpath=//div[@id='" + containerID + "']//div[contains(text(),'"
					+ fieldName + "')]";
		clickOn(okbutton);
		} catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Click On Ok Button For FindProject");
		}

	}

	public void checkElementMayPresentInGrid(String fieldName, String cancelButton, String id) {
		String popupBox = "Duplicate security group dialog box#xpath=//div[@id='" + id
				+ "']//div[contains(text(),'A duplicate Login ID Relation already exists for this module. Please re-enter.')]/..";
		String popupOkButton = "Popup Ok Button#xpath=//div[@id='" + id
				+ "']//div[@class='modal-content']//button[text()='" + fieldName + "']";
		String cancelButtons = "Cancel button#xpath=//div[@id='tab_secGrpToNcType']//button[@title='" + cancelButton
				+ "']";
		String mailpopupBox = "Duplicate security group dialog box#xpath=//div[@id='" + id
				+ "']//div[contains(text(),'The following Login ID(s) do not have a corresponding email address and/or are not setup')]/..";
		String mailpopupOkButton = "Mail Not Contain Id Ok Button#xpath=//div[@id='" + id
				+ "']//div[contains(text(),'The following Login ID(s) do not have a corresponding email address and/or are not setup')]/..//div//button[text()='"
				+ fieldName + "']";
		if (!isElementPresent(popupBox) && !isElementPresent(mailpopupBox)) {
			testStepPassed("This data is added");
		} else if (isElementPresent(popupBox)) {
			clickOn(popupOkButton);
			testStepPassed("This data is aleady exist");
			clickOn(cancelButtons);
		} else if (isElementPresent(mailpopupBox)) {
			clickOn(mailpopupOkButton);
			testStepFailed("This login id doesn't contain mail id");
			clickOn(cancelButtons);
		} else {

			testStepFailed("No data may found");

		}
	}

	public void selectFromSettingsDropDown(String optionName) {

		String dropdownOptions = "Dropdown Options#xpath=//select[@id='allow-deny']//option[text()='" + optionName
				+ "']";
		clickOn(dropdown_ProjectAccess);
		if (isElementDisplayed(dropdownOptions)) {
			testStepPassed(optionName + " Dropdown Option is displayed ");
		} else {
			testStepFailed(optionName + " Dropdown Option is not displayed");
		}

	}

	public void ProjectAccessdropdownvalueAbbrevation(String expansionName) {

		WebElement pageContent = findWebElement(dropdownBottomLinesXpath);
		List < WebElement > dropdownAbbrevationxpath = findWebElementsFrom(pageContent, dropdownBottomLinesXpathPara);
		for (WebElement element: dropdownAbbrevationxpath) {
			String dropdownAbbrevation = element.getText();
			if (dropdownAbbrevation.contains(expansionName)) {

				testStepPassed(expansionName + " is Displayed under Dropdown Box ");

			} else {
				testStepFailed(expansionName + " is not Displayed under Dropdown Box ");
			}

		}
	}

	public void validateColumnDetails(String headerName, String expectedResult) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowheaderIndex = getTableRowIndex(expectedResult);
			List < WebElement > tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-data-row')]['"
									+ rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
							.getText();
					if (actualResult.equals(expectedResult)) {
						testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table ");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + expectedResult
						+ " is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public String verifyRevisedByField(String headerName, String expectedResult) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowheaderIndex = getTableRowIndex(expectedResult);

			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-data-row')]['"
									+ rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
							.getText();
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
		return actualResult;

	}

	public String verifySecurityRevisedByField(String headerName, String expectedResult) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Security, tableHeader, headerName);
			int rowheaderIndex = getTableRowIndex(expectedResult);

			List < WebElement > tableRows = getTableRows(table_Security, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='loginIdSecurityGroupListGridContainer']//tr[contains(@class,'dx-data-row')]['"
									+ rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
							.getText();

				}
			} else {
				testStepFailed("No data present in the column");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
		return actualResult;

	}

	public void validateDateRevised(String headerName, String PrjectLabel) {
		boolean flag = false;
		String actualResult = null;
		DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy");
		Date date = new Date();
		String currentDate = dateFormat.format(date);
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowheaderIndex = getTableRowIndex(PrjectLabel);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-data-row')]['"
									+ rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
							.getText();
					if (actualResult.contains(currentDate)) {
						testStepPassed("" + actualResult + " current date is displayed in the list table");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + actualResult
						+ " is not displayed in the list table.Instead of we get" + currentDate + " ");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}
	/*
	 * public String deleteGridConfiguration(String headerName, String
	 * expectedResult) { String actualResult = null; try { int columnIndex =
	 * getTableRowIndexs(expectedResult); int coloumnheaderIndex =
	 * getTableColumnIndex(table_Security, tableHeader, headerName);
	 * List<WebElement> tableRows = getTableRows(table_Security, tableHeader);
	 * if(!tableRows.isEmpty()) { for (WebElement tableRow : tableRows) {
	 * actualResult = tableRow.findElement(By.xpath(
	 * "//div[@id='loginIdSecurityGroupListGridContainer']//tr[contains(@class,'dx-data-row')]["
	 * +columnIndex+"]//td["+coloumnheaderIndex+"]")).getText(); if
	 * (actualResult.contains(expectedResult)) { clickOn(actualResult); break; } } }
	 * else { testStepFailed("No data present in the column"); }
	 * 
	 * } catch (Exception e) {
	 * testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :"
	 * + e.getClass()); e.printStackTrace(); } return actualResult;
	 * 
	 * }
	 */

	public void verifySecurityGroupColumnValues(String headerName, String expectedResult) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Security, tableHeader, headerName);
			int rowIndex = getTableRowIndex(expectedResult);

			List < WebElement > tableRows = getTableRows(table_Security, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='loginIdSecurityGroupListGridContainer']//tr[contains(@class,'dx-data-row')]["
									+ rowIndex + "]/td[" + coloumnheaderIndex + "]"))
							.getText().trim();
					if (actualResult.equals(expectedResult)) {
						testStepPassed("User select " + actualResult + " and we get same as " + expectedResult + "");
						break;

					} else {
						testStepFailed("User select " + actualResult + " but we get " + expectedResult + "");
						break;

					}
				}
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void validateSecurityDateRevised(String headerName, String PrjectLabel) {
		boolean flag = false;
		String actualResult = null;
		DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy hh");
		Date date = new Date();
		String currentDate = dateFormat.format(date);
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_Security, tableHeader, headerName);
			int rowheaderIndex = getTableRowIndex(PrjectLabel);
			List < WebElement > tableRows = getTableRows(table_Security, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='loginIdSecurityGroupListGridContainer']//tr[contains(@class,'dx-data-row')]['"
									+ rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
							.getText();
					if (actualResult.contains(currentDate)) {
						testStepPassed("" + actualResult + " current date is displayed in the list table");
						flag = true;

						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + actualResult
						+ " is not displayed in the list table.Instead of we get" + currentDate + " ");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void verifyLoginDetailsforRevisebByField(String loginID, String headerName, String expectedResult) {

		String LoginIdinRevisedBy = verifyRevisedByField(headerName, expectedResult);

		if (loginID.equals(LoginIdinRevisedBy)) {

			testStepPassed(loginID + "is Same as in both input by user and in Revised By Field");
		} else {
			testStepFailed(loginID + "is not Same as in both input by user and in Revised By Field");

		}

	}

	public void verifyLoginDetailsforSecurityRevisebByField(String loginID, String headerName, String expectedResult) {

		String LoginIdinRevisedBy = verifySecurityRevisedByField(headerName, expectedResult);

		if (loginID.equals(LoginIdinRevisedBy)) {

			testStepPassed(loginID + " is Same as in both input by user and in Revised By Field");
		} else {
			testStepFailed(loginID + " is not Same as in both input by user and in Revised By Field");

		}

	}

	public void verifyGridConfigurationFieldLabelsMenuItemAccess(String gridFieldName) {
		String gridcolumnlabel = "field label locator#xpath=//div[@id='tab_identification']//div[text()='"
				+ gridFieldName + "']";

		if (isElementDisplayed(gridcolumnlabel)) {
			testStepPassed(
					gridFieldName + " Grid Containing column label is displayed in the Grid Configuration Field");
		} else {
			testStepFailed(
					gridFieldName + " Grid Containing column label is not displayed in the Grid Configuration Field");
		}

	}

	public void verifyDefaultToSecurityGroup(String gridFieldName) {

		String gridcolumnlabel = "field label locator#xpath=//div[@id='tab_identification']//div[text()='"
				+ gridFieldName + "']";

		if (isElementDisplayed(gridcolumnlabel)) {
			testStepPassed("The Menu Item Access screen Should default to the 'Security Group List' tab on page load");
		} else {
			testStepFailed(
					"The Menu Item Access screen Should not be default to the 'Security Group List' tab on page load");
		}

	}

	public void validateGridCheckboxisFalse(String id,String headerName,String fieldHeaderName, String fieldLabel) {
		WebElement actualResult = null;
		try {
			String table ="table#xpath=//div[@id='"+id+"']";
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowheaderIndex = getTableRowIndexs(id, tableHeader, fieldHeaderName, fieldLabel);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow
							.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]['"
									+ rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"));
					if (!actualResult.isSelected()) {
						testStepPassed(""+headerName+" is defaulting to false");
						break;
					}
				}
			} else {
				testStepFailed(""+headerName+" is not defaulting to false");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void validateGridCheckboxisTrue(String id,String headerName,String fieldHeaderName, String fieldLabel) {
		WebElement actualResult = null;
		try {
			String table ="table#xpath=//div[@id='"+id+"']";
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowheaderIndex = getTableRowIndexs(id, tableHeader, fieldHeaderName, fieldLabel);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow
							.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]['"
									+ rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"));
					if (actualResult.isSelected()) {
						testStepPassed(""+headerName+" is defaulting to true");
						break;
					}
				}
			} else {
				testStepFailed(""+headerName+" is not defaulting to true");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyTabPresent(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='pageContent']//a[contains(text(),'" + tabName
				+ "')]";

		if (isElementDisplayed(btn_tabName)) {
			testStepPassed(tabName + " tab is displayed ");
		} else {
			testStepFailed(tabName + " tab is not displayed ");
		}
	}

	public void dropdownvalidateinMenuItemAccess(String fieldName) {

		String dropdownXpath = "Dropdown Box#xpath=//div[@id='pageContent']//label[text()='" + fieldName
				+ "']/../following-sibling::div//select";

		if (isElementDisplayed(dropdownXpath)) {
			testStepPassed(fieldName + " dropdown box is displayed in the Menu Item Access");
		} else {
			testStepFailed(fieldName + " dropdown box is not displayed in the Menu Item Access");
		}
	}

	public void clickOnMenuItemAccessTabss(String fieldName) {
		String fieldNameXpath = "" + fieldName + "Tab#xpath=//div[@id='pageContent']//a[contains(text(),'" + fieldName
				+ "')]";
		clickOn(fieldNameXpath);

	}

	public void verifyMenuItemAccessTabPopup(String popupMessages) {
		String popupMessage = "Popup Message#xpath=//div[contains(text(),'" + popupMessages + "')]";
		WebElement MenuItemAccesspopup = findWebElement(popupMessage);
		String popupMessageMenuItemAccess = MenuItemAccesspopup.getText().trim();
		if (popupMessages.equals(popupMessageMenuItemAccess)) {

			testStepPassed(popupMessages + " is Displayed");

		} else {
			testStepFailed(popupMessages + " is not Displayed");
		}

	}

	public void selectDropdownMenuItemAccessValue(String fieldName) {
		try {
		String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//div[@id='pageContent']//label[text()='Module']/../following-sibling::div//select//option[text()='" + fieldName + "']";
			if(isElementDisplayed(dropdownXpath)) {
		clickOn(dropdownXpath);
				testStepPassed(fieldName+" dropdown value is clicked");
	}
			else {
				testStepFailed(fieldName+" dropdown value is not present in this dropdown options");
			}
		}
		catch (Exception e) {
			testStepFailed(e.getMessage());
		}

	}

	public void clickOnOkButton(String fieldLabel) {

		String okButtonXpath = "Ok Button#xpath=//div[@class='modal-content ng-scope']//button[@title='Ok']//div[text()='"
				+ fieldLabel + "']";
		clickOn(okButtonXpath);

	}

	public void validateDropdownOption(String optionName) {

		String dropdownOptions = "Dropdown Options#xpath=//div[@id='tab_identification']//select//option[text()='"
				+ optionName + "']";
		clickOn(dropdown_MenuItemAccess);
		if (isElementDisplayed(dropdownOptions)) {
			testStepPassed(optionName + " Dropdown Option is displayed ");
		} else {
			testStepFailed(optionName + " Dropdown Option is not displayed");
		}

	}

	public void verifyGridConfigurationFieldLabelsinMenuItemAccess(String gridFieldName) {

		String gridcolumnlabel = "field label locator#xpath=//div[@id='tab_identification']//div[text()='"
				+ gridFieldName + "']";

		if (isElementDisplayed(gridcolumnlabel)) {
			testStepPassed(
					gridFieldName + " Grid Containing column label is displayed in the Grid Configuration Field");
		} else {
			testStepFailed(
					gridFieldName + " Grid Containing column label is not displayed in the Grid Configuration Field");
		}

	}

	public void buttonIsDisabled(String fieldName) {

		String fieldNames = "button#xpath=//div[@id='tab_identification']//button[text()='" + fieldName + "']";

		WebElement tableXpath = findWebElement(fieldNames);

		if (!tableXpath.isEnabled()) {
			testStepPassed(fieldName + " button is Disabled");
		} else {
			testStepFailed(fieldName + " button is not Disabled");
		}

	}

	public void validateGridRowHeader(String columnField) {
		boolean flag = false;
		String actualResult = null;
		try {
			int headerIndex = getTableColumnIndex(table_MenuItemAccess, tableHeader__MenuItemAccess, columnField);
			List < WebElement > tableRows = getTableRows(table_MenuItemAccess, tableHeader__MenuItemAccess);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='tab_identification']//tr[@class='dx-row dx-column-lines dx-header-row']//td[@role='columnheader']["
									+ headerIndex + "]//div[text()='" + columnField + "']"))
							.getText();
					if (actualResult.equals(columnField)) {
						testStepPassed("" + columnField + " is displayed and present in order no " + headerIndex
								+ " in list table ");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + columnField + " is not displayed in the list table, Instead we get [" + actualResult
						+ "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void validateDropdownFields(String fieldName) {

		String dropdownXpath = "Dropdown Box value " + fieldName
				+ "#xpath=//div[@id='pageContent']//label[text()='Module']/../following-sibling::div//select//option[text()='"
				+ fieldName + "']";
		if (isElementDisplayed(dropdownXpath)) {
			testStepPassed(fieldName + " dropdown option is present");
		} else {
			testStepFailed(fieldName + " dropdown option is not present");
		}
	}

	public void verifyDefaultDropdownOption(String dropdownValue) {
		String dropdown = "Dropdown#xpath=//div[@id='tab_identification']//select//option[@selected]";
		WebElement MenuItemAccessXpath = findWebElement(dropdown);
		String dropdownName = MenuItemAccessXpath.getText().trim();
		if (dropdownName.equals(dropdownValue)) {

			testStepPassed(dropdownValue + " is Default dropdown Value");

		} else {
			testStepFailed(dropdownValue + " is not Default dropdown Value");
		}

	}

	/*
	 * public void validateColumnDetailsMenuItemAccess(String headerName, String
	 * columnField1, String columnField2, String columnField3) { boolean flag =
	 * false; String actualResult = null; String[]columnField =
	 * {columnField1,columnField2,columnField3}; try { for(String columnFields :
	 * columnField) { int columnIndex = getTableColumnIndex(table_MenuItemAccess,
	 * tableHeader__MenuItemAccess, headerName); int rowIndex =
	 * getTableRowIndex(table_MenuItemAccess,
	 * tableColumn__MenuItemAccess,columnFields ); List<WebElement> tableRows =
	 * getTableRows(table_MenuItemAccess, tableHeader__MenuItemAccess);
	 * if(!tableRows.isEmpty()) { for (WebElement tableRow : tableRows) {
	 * actualResult =
	 * tableRow.findElement(By.xpath("//div[@id='tab_identification']//tr["+rowIndex
	 * +"]//td["+columnIndex+"]")).getText().trim(); if
	 * (actualResult.equals(columnFields)) { testStepPassed("" + headerName + " : "
	 * + actualResult + " is displayed in the list table.Table data is present ");
	 * flag = true; break; } }
	 * 
	 * } else { testStepFailed("No data present in the column"); } } if (!flag) {
	 * testStepFailed("" + headerName + " : " + columnField +
	 * " is not displayed in the list table, Instead we get [" + actualResult +
	 * "]"); }
	 * 
	 * } catch (Exception e) {
	 * testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :"
	 * + e.getClass()); e.printStackTrace(); }
	 * 
	 * }
	 */

	public void validateColumnDetailsMenuItemAccess(String rowField) {
		String actualResult = null;
		int index = 0;
		String[] rowFields = rowField.split("-");
		try {
			for (int rowIndex = 1; rowIndex <= rowFields.length; rowIndex++) {
				int columnIndexValue = 0;
				String[] columnField = rowFields[index].split(",");
				for (int columnIndex = 1; columnIndex <= columnField.length; columnIndex++) {
					int rowIndexvalue = getTableRowIndex(columnField[0]);
					List < WebElement > tableRows = getTableRows(table_MenuItemAccess, tableRow);
					if (!tableRows.isEmpty()) {
						for (WebElement tableRowvalue: tableRows) {
							String menuItemAccessTableRow = "" + columnField[columnIndexValue]
									+ " table row#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
									+ rowIndexvalue + "]//td[" + columnIndex + "]";
							moveToElement(menuItemAccessTableRow);
							actualResult = tableRowvalue.findElement(
									By.xpath("//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
											+ rowIndexvalue + "]//td[" + columnIndex + "]"))
									.getText().trim();
							if (actualResult.equals(columnField[columnIndexValue])) {
								testStepPassed(
										"'" + actualResult + "' is displayed in the list table.Table data is present ");
								break;
							} 
							
							else if(actualResult.equals("")) {
								
								
							}
							else {
								testStepFailed("'" + columnField[columnIndexValue]
										+ "' is not displayed in the list table, Instead we get [" + actualResult
										+ "]");
								break;

							}
						}

					} else {
						testStepFailed("No data present in the column");
					}
					columnIndexValue++;
				}
				index++;
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyMenuItemAccessTabModulefieldHeader(String popupMessages) {
		String popupMessage = "Popup Message#xpath=//label[contains(text(),'" + popupMessages + "')]";
	
		WebElement MenuItemAccessXpath = findWebElement(menuItemAccessPopup);
		 
		List < WebElement > tabsXpath = findWebElementsFrom(MenuItemAccessXpath, popupMessage);
		for (WebElement element: tabsXpath) {
			String popupMessageMenuItemAccess = element.getText().trim();
			if (popupMessageMenuItemAccess.equals(popupMessages)) {

				testStepPassed(popupMessages + " is Displayed in popup ");

			} else {
				testStepFailed(popupMessages + " is not Displayed in popup");
			}

		}
	}

	public void verifyAccessControlSetupFormisDisplayed(String fieldLabel) {
		String popup = "popup#xpath=//h5[contains(text(),'" + fieldLabel + "')] | //h3[contains(text(),'" + fieldLabel + "')]";
		if (isElementDisplayed(popup)) {
			testStepPassed(fieldLabel + " form is displayed");
		} else {
			testStepFailed(fieldLabel + " form is not displayed");
		}
	}

	public void verifyRadioButton(String fieldName) {

		String fieldNameXpath = "//label[contains(text(),'" + fieldName + "')]";
		if (isElementDisplayed(fieldNameXpath)) {
			testStepPassed(fieldName + " radio button is present");
		} else {
			testStepFailed(fieldName + " radio button is not present");
		}

	}

	public void clickOnButtonAccessControl(String fieldLabel) {

		String Button = "Ok Button#xpath=//div[@id='accessControlModule']//button[text()='" + fieldLabel + "']";
		clickOn(Button);

	}

	public void verifyFullAccessRadioisEnabled(String className, String fieldName) {

		String radioButtonXpath = "button#xpath=//div[@id='accessControlModule']//div[@class='" + className
				+ "']//input";

		WebElement radioButtonChecking = findWebElement(radioButtonXpath);

		if (radioButtonChecking.isSelected()) {
			testStepPassed(fieldName + " Radio button is Default Selected");
		} else {
			testStepFailed(fieldName + " Radio button is not Default Selected");
		}

	}

	public void verifyFullAccessCheckboxisEnabled(String className, String fieldName) {

		String classNames = "button#xpath=//div[@id='accessControlModule']//div[@class='" + className + "']";

		WebElement checkboxXpath = findWebElement(classNames);

		if (!checkboxXpath.isSelected()) {
			testStepPassed(fieldName + "Checkbox is not Default Selected");
		} else {
			testStepFailed(fieldName + "Checkbox is Default Selected");
		}

	}

	public void clickOnRadioButton(String className1, String className2, String fieldName) {

		String radioButton1 = "button#xpath=//div[@id='accessControlModule']//div[@class='" + className1 + "']//input";
		String radioButton2 = "button#xpath=//div[@id='accessControlModule']//div[@class='" + className2 + "']//input";

		WebElement radioButtonChecking1 = findWebElement(radioButton1);
		//WebElement radioButtonChecking2 = findWebElement(radioButton2);

		if (radioButtonChecking1.isSelected()) {
			clickOnSpecialElement(radioButton2);
			testStepPassed(fieldName + "Radio button is unchecked");

		} else {
			clickOnSpecialElement(radioButton1);
			testStepPassed(fieldName + "Radio button is checked");

		}

		}

	public void verifyOkButtonSaveChanges(String className) {

		String radioButtonXpath = "button#xpath=//div[@id='accessControlModule']//div[@class='" + className
				+ "']//input";

		WebElement radioButtonChecking = findWebElement(radioButtonXpath);

		if (radioButtonChecking.isSelected()) {
			testStepPassed("Access Control Setup Can allow to save changes");
		} else {
			testStepFailed("Access Control Setup Can't allow to save changes");
		}
	}

	public void verifyCancelButtontoRestoreChanges(String className) {

		String radioButtonXpath = "button#xpath=//div[@id='accessControlModule']//div[@class='" + className
				+ "']//input";

		WebElement radioButtonChecking = findWebElement(radioButtonXpath);

		if (!radioButtonChecking.isSelected()) {
			testStepPassed("Access Control Setup Can allow to Cancel Changes");
		} else {
			testStepFailed("Access Control Setup Can't allow to Cancel changes");
		}
	}

	public void verifyModalWindowIsDisplayed() {
		String modalWindow = "ModalWindow#xpath=//div[contains(@class,'modal-dialog')]";

		if (isElementDisplayed(modalWindow)) {
			testStepPassed("Modal window is displayed");
		} else {
			testStepFailed("Modal window is not displayed");
		}
	}

	public void verifyModalWindowText(String modalText) {
		String modalWindow = "ModalWindow#xpath=//div[contains(@class,'modal-dialog')]//div[contains(@class,'modal-body') and contains(text(), '"
				+ modalText + "')]";

		if (isElementDisplayed(modalWindow)) {
			testStepPassed("Correct message is displayed in the modal window");
		} else {
			testStepFailed("Correct message could not be found in the modal window");
		}
	}

	public void buttonIsEnabled(String id, String fieldName) {
		String fieldNames = "button#xpath=//div[@id='" + id + "']//button[@title='" + fieldName + "']";

		WebElement tableXpath = findWebElement(fieldNames);

		if (tableXpath.isEnabled()) {
			testStepPassed(fieldName + " button is Enabled");
		} else {
			testStepFailed(fieldName + " button is not Enabled");
		}

	}

	public void isInsertMultipleButtonPresent(String id) {
		String insertMultipleButton = "Insert Multiple Button#xpath=//div[@id='" + id
				+ "']//button[contains(text(),'Insert Multiple')]";

		if (isElementPresent(insertMultipleButton)) {
			testStepPassed("Insert Multiple button is present.");
		} else {
			testStepFailed("Insert Multiple button is not present.");
		}

	}

	public int getTableRowValues(String fieldName, String id) {
		String columnData ="Grid Table#xpath= //div[@id='"+id+"']//td[text()='"+fieldName+"']/..";

		int inputValue =1;
		int index = 0;
		WebElement table=findWebElement(table_MenuItemAccess);
		List<WebElement> tableRows =table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]//td[1]"));
		if(!tableRows.isEmpty()) {
			for (WebElement tableRow : tableRows) {
				String rowtext = tableRow.getText().trim();
				if(rowtext.equals("")) {
			JavascriptExecutor js = (JavascriptExecutor) driver;
					WebElement scrollBar = driver.findElement(By
							.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + inputValue + "]"));
					((JavascriptExecutor) driver).executeScript(
							"arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
							scrollBar);
			rowtext = tableRow.getText().trim();
			if(rowtext.equals(fieldName)) {
				WebElement columnDataValues=findWebElement(columnData);
				inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));
				break;
					} else {
					inputValue++;
				}

				} else {
			if(rowtext.equals(fieldName)) {
			WebElement columnDataValues=findWebElement(columnData);
			inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));
			break;
					} else {
				inputValue++;
			}
		}
		}
		} else {
			testStepFailed("No table row may present");
		}

		return inputValue;

	}

	 public void clickOnExistingGridColumn(String headerName, String expectedResult, String id) {
			String ColumnField = null;
			String actualResult = null;
			String table = "Table#xpath=//div[@id='"+id+"']";
			try {
				int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
				int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
				List<WebElement> tableRows = getTableRows(table, tableRow);
				if(!tableRows.isEmpty()) {
					for (WebElement tableRow : tableRows) {
					ColumnField = " Column#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
							+ rowindex + "]//td[" + coloumnheaderIndex + "]";
					actualResult = tableRow
							.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
									+ rowindex + "]//td[" + coloumnheaderIndex + "]"))
							.getText();
						if(!actualResult.contains(" ")) 		 {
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
	
	public void verifyLoginIdInputFieldType(String fieldName, String type) {
		String fieldPath = "Label input#xpath=//label[@title='" + fieldName
				+ "']/parent::div/following-sibling::div//input";
		String fieldType = findWebElement(fieldPath).getAttribute("type");

		if (fieldType.equals(type)) {
			testStepPassed(fieldName + " field is correctly set to type: " + type);
		} else {
			testStepFailed(fieldName + " field is incorrectly not set to type: " + type);
		}
	}

	public void verifycheckboxDisabled(String fieldName) {

		String fieldPath = "Label input#xpath=//label[contains(text(),'" + fieldName
				+ "')]/preceding-sibling::input[@type='checkbox']";

		String fieldDisabled = findWebElement(fieldPath).getAttribute("disabled");

		if (fieldDisabled.equals("disabled") || fieldDisabled.equals("true")) {
			testStepPassed(fieldName + " field is disabled.");
		} else {
			testStepFailed(fieldName + " field is not disabled.");
		}

	}

	public void verifySecurityGroupScreenHeader(String headerName, String fieldClassName) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(tableSecurityGroup, tableHeader, headerName);
			String inputBox = "Security Group input box#xpath=//div[@class='" + fieldClassName
					+ "']//input[@type='text']";
			WebElement ApprovalGroupInputBox = findWebElement(inputBox);
			String inputText = ApprovalGroupInputBox.getAttribute("value");
			List < WebElement > tableRows = getTableRows(tableSecurityGroup, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='acSecurityGroupGridContainer']//div[@class='dx-scrollable-wrapper']//tr[1]//td["
									+ coloumnheaderIndex + "]"))
							.getText();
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
	public void clickOnButton1(String buttonName, String id) {
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='"+id+"']//button[text()='"+buttonName+"']";
			moveToElement(buttonXpath);
			if (isElementDisplayed(buttonXpath)) {
				clickOn(buttonXpath);
			} else {
				testStepFailed("[" + buttonName + "] button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Click on button [" + buttonName);
					
		}
	}

	

	
	
	
	public void VerifyCheckboxstatus(String checkboxValue) {
		//String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/..//div[@role='checkbox']";
		String checkbox = "Checkbox#xpath=//h3[text()='Audit Management Setup']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
		//WebElement acCheckbox = findWebElement(checkbox);

		String check = findWebElement(checkbox).getAttribute("aria-checked");
		if(check.equalsIgnoreCase("true")) {
			testStepPassed(checkboxValue+" checkbox is default to true");
			clickOn(checkbox);
			testStepInfo(checkboxValue+"successfully unchecked");
		}
		else {
			testStepFailed(checkboxValue+" checkbox is not default to true");
		}
		

	}
	

	public void VerifyCheckboxstatus1(String checkboxValue,String moduleid) {
		
		//String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/..//div[@role='checkbox']";
		String checkbox = "Checkbox#xpath=//h3[text()='"+moduleid+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
		//WebElement acCheckbox = findWebElement(checkbox);

		String check = findWebElement(checkbox).getAttribute("aria-checked");
		if(check.equalsIgnoreCase("true")) {
			testStepPassed(checkboxValue+" checkbox is default to true");
			clickOn(checkbox);
			testStepInfo(checkboxValue+"successfully unchecked");
		}
		else {
			testStepFailed(checkboxValue+" checkbox is not default to true");
		}
		

	}

	public void Selectcheckbox(String checkboxValue) {
		String checkbox = "Checkbox#xpath=//h3[text()='Audit Management Setup']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";

		WebElement acCheckbox = findWebElement(checkbox);

		clickOn(checkbox);
		testStepPassed("selected the checkbox");

	}
	public void Selectcheckbox1(String popupheader,String checkboxValue) {
		String checkbox = "Checkbox#xpath=//h3[text()='"+popupheader+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";

		WebElement acCheckbox = findWebElement(checkbox);

		clickOn(checkbox);
		testStepPassed("selected the checkbox");

	}
	
	public void verifyCheckboxDefaultingtoTrue(String fieldName) {

		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/..//div[@role='checkbox']";

		WebElement acCheckbox = findWebElement(checkBox);

		if (acCheckbox.isSelected()) {
			testStepPassed(fieldName + " checkbox is been defaulting to True");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to True");
		}

	}

	public void clickonRightScopeIconinInputBox(String fieldLabel) {
		String rightScope = null;
		try {

			rightScope = "Right Scope#xpath=//label[text()='" + fieldLabel
					+ "']/..//following-sibling::div//input//following-sibling::span[contains(@class,'form-control-feedback')]";
			if (isElementPresent(rightScope)) {
				WebElement rightScopeIcon = findWebElement(rightScope);
				rightScopeIcon.click();
				testStepPassed("Dropdown icon is clicked");
			} else {
				testStepFailed("The field is already contains some data");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void enterQueryDetailsofBusinessUnit(String id, String fieldName, String inputData) {

		try {
			String fieldXpath = "" + fieldName + " Field Name#xpath=//div[@id='" + id + "']//label[text()='" + fieldName
					+ "']/../following-sibling::div//input[@type='text']";
			typeIn(fieldXpath, inputData);

		} catch (Exception e) {
			testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void clickOnButtonForQuery(String containerID, String fieldName) {
		String button = "" + fieldName + " button#xpath=//div[@id='" + containerID + "']//button[contains(text(),'"
				+ fieldName + "')]";

		clickOn(button);

	}

	public void verifyModuleAreNotShownCBUuncheckedValue(String fieldName) {
		List < String > module = new ArrayList < String > ();
		String pageID = "Page#xpath=//div[@id='pageContent']";
		try {

			WebElement pageElement = findWebElement(dropdownBottomLinesXpath);
			List<WebElement> checkBox = pageElement
					.findElements(By.xpath("//label[text()='" + fieldName + "']/..//div[@class='row']//label"));
			for (WebElement checkBoxs: checkBox) {
				String checkBoxText = checkBoxs.getText();
				String checkboxValue = checkBoxs.findElement(By.xpath("./preceding-sibling::div"))
						.getAttribute("aria-checked");
				if (checkboxValue.equals("false")) {
					module.add(checkBoxText);
				}
			}

			clickOnSideTab("Access Control");
			clickOnTab("Menu Item Access");

			WebElement page = findWebElement(pageID);
			List < WebElement > dropDown = page.findElements(By.xpath(".//select//option"));
			int modulesize = module.size();
			if (modulesize == 0) {
				testStepPassed("None of the values be false. All are true");

			} else {
				for (WebElement dropdowns: dropDown) {
					String dropdownText = dropdowns.getText();
					for (String moduleValue: module) {

						if (!moduleValue.equals(dropdownText)) {
							testStepPassed("" + dropdownText + " only in this module dropdown value." + moduleValue
									+ " doesn't contain");
						} else {
							testStepFailed("" + moduleValue + " does contain in this module dropdown value");
						}
					}
				}
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void verifyCheckboxDefaultingtoFalse(String fieldName) {

		String checkbox = "Checkbox#xpath=//*[text()='Audit Management Setup']/parent::div/..//label[normalize-space()='"+fieldName+"']/div[@role='checkbox']";

		String checkboxs = findWebElement(checkbox).getAttribute("aria-checked");

		if (checkboxs.equals("false")) {
			testStepPassed(fieldName + " checkbox is been defaulting to False");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to false");
		}

	}

	public void verifytextBoxdata(String inputFieldLabels, String model, String expectedResult) {

		try {
			String inputFieldvalues = driver
					.findElement(By.xpath("//label[text()='" + inputFieldLabels
							+ "']/parent::div//following-sibling::div//input[@ng-model='" + model + "']"))
					.getAttribute("value");

			if (expectedResult.equalsIgnoreCase(inputFieldvalues)) {
				testStepPassed("" + inputFieldvalues + " is displayed in " + inputFieldLabels + "");
			} else {
				testStepFailed("" + inputFieldvalues + " is not displayed in " + inputFieldLabels + "");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public int getMenuItemAccessTableRowValues(String fieldName, String id) {
		String columnData = "Security Group Grid column data box#xpath= //div[@id='" + id + "']//td[contains(text(),'"
				+ fieldName + "')]/..";
		WebElement columnDataValues = findWebElement(columnData);
		int inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

		return inputValue;

	}

	public void verifyGridContainingCheckboxisDefaultValue(String Suppiler, String headerName, String value) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(tableaccessControlTable, tableHeader, headerName);
			int rowValues = getMenuItemAccessTableRowValues(Suppiler, "loginIdSupplierAccessGridContainer");
			List < WebElement > tableRows = getTableRows(tableaccessControlTable, tableRow);
			if (!tableRows.isEmpty()) {
				actualResult = "CheckBox Value Status#xpath=//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-data-row')]["
						+ rowValues + "]//td[" + coloumnheaderIndex + "]//div[@aria-checked='" + value + "']";
				if (isElementDisplayed(actualResult)) {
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

	public void clickOnProcessExistingGridColumn(String headerName, String expectedResult, String id) {
		String ColumnField = null;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table_process_FindForm, tableHeader, headerName);
			int rowindex = getMenuItemAccessTableRowValues(expectedResult, id);
			List < WebElement > tableRows = getTableRows(table_process_FindForm, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					ColumnField = " Column#xpath=//div[@id='findSupplierQueryResult']//tr[contains(@class,'dx-data-row')]["
							+ rowindex + "]//td[" + coloumnheaderIndex + "]";
					actualResult = tableRow.findElement(
							By.xpath("//div[@id='findSupplierQueryResult']//tr[contains(@class,'dx-data-row')]["
									+ rowindex + "]//td[" + coloumnheaderIndex + "]"))
							.getText();
					if (!actualResult.equals(" ")) {
						clickOn(ColumnField);
						break;
					} else {
						//JavascriptExecutor js = (JavascriptExecutor) driver;
						WebElement scrollBar = driver.findElement(
								By.xpath("//div[@id='findSupplierQueryResult']//tr[contains(@class,'dx-data-row')]["
										+ rowindex + "]//td[" + coloumnheaderIndex + "]"));
						((JavascriptExecutor) driver).executeScript(
								"arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
								scrollBar);
					}
				}
			} else {
				testStepFailed("No row may be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void deleteSuppilerExistingGridRow(String id, String buttonName) {
		List < String > fieldList = new ArrayList < String > ();
		try {

			WebElement table = findWebElement(tableaccessControlTable);
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {
				System.out.println(tableRows.size());
				for (WebElement tableRow: tableRows) {
					String fieldText = tableRow.findElement(By.xpath(".//td[1]")).getText();
					fieldList.add(fieldText);
				}

				for (String fields: fieldList) {
					table.findElement(By.xpath("//tr[" + tableRows.size() + "]//td")).click();
					clickonGridAddOrDeleteButton(buttonName, id);
				}
			} else {
				testStepPassed("No any table row may have in grid");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void verifyUIAdministratorCheckboxDefaultingtoFalse(String fieldName) {

		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName
				+ "')]/..//following-sibling::div//div[@role='checkbox']";

		WebElement acCheckbox = findWebElement(checkBox);
		if (!acCheckbox.isSelected()) {
			testStepPassed(fieldName + " checkbox is been defaulting to False for New record");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to False for New record");
		}

	}

	public void verifyCheckboxDefaultingtoFalseInMenuItemAccess(String modelName, String fieldName) {

		String checkBox = "Checkbox#xpath=//div[@ng-model='" + modelName + "']";

		WebElement acCheckbox = findWebElement(checkBox);
		if (!acCheckbox.isSelected()) {
			testStepPassed(fieldName + " checkbox is been defaulting to False");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to false");
		}

	}

	public void verifyCheckboxDefaultingtoTrueInMenuItemAccess(String modelName, String fieldName) {

		String checkBox = "Checkbox#xpath=//div[@ng-model='" + modelName + "']";

		WebElement acCheckbox = findWebElement(checkBox);
		if (acCheckbox.isSelected()) {
			testStepPassed(fieldName + " checkbox is been defaulting to True");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to True");
		}
	}

	public void verifyMenuItemAccessTabPopupGroupName(String popupMessages) {
		try
		{
		String popupMessage = "Popup Message#xpath=//div/label[contains(text(),'" + popupMessages + "')]";
		WebElement MenuItemAccesspopup = findWebElement(popupMessage);
		String popupMessageMenuItemAccess = MenuItemAccesspopup.getText().trim();
		if (popupMessages.equals(popupMessageMenuItemAccess)) {

			testStepPassed(popupMessages + " is Displayed");
		} else {
			testStepFailed(popupMessages + " is not Displayed");
		}
	}
	catch (Exception e)
	{
		testStepFailed("Validate Add button functionality failed.ERROR :" +e.getClass());
		e.printStackTrace();
		}
	}

	

	public void verifyButtonisDisabled(String fieldLabel, String id) {
		WebElement button = driver.findElement(By.xpath("//div[@id='" + id + "']//button[@title='" + fieldLabel + "']"));
		
		if (!button.isEnabled()) {
			testStepPassed(fieldLabel + " button is disabled. Application shall allow a user to view only");
		} else {
			testStepFailed(fieldLabel + " button is not disabled. Application shall allow to edit");
		}
	}

	public void verifyRadioButtonDefaultingtoTrueInMenuItemAccess(String popUpHeaderName, String groupHeaderName, String fieldName ) {
		String radioButton = "RadioButton#xpath=//*[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+groupHeaderName+"']/..//child::div//label[text()='"+fieldName+"']//input[@type='radio']";

		WebElement radiobuttons = findWebElement(radioButton);

		if (radiobuttons.isSelected()) {
			testStepPassed(fieldName+" radio button is been defaulting to True");
		} else {
			testStepFailed(fieldName+" radio button is not been defaulting to True");
		}

	}

	public void verifyRadioButtonsPresent(String popUpHeaderName,String buttonName) {
		String[] buttonLabel = buttonName.split(",");
		
		try {
			for(String buttonTitle : buttonLabel) {
				String buttonNames = "Button Title Name#xpath=//*[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+buttonTitle+"']//input[@type='radio']";
				WebElement button= findWebElement(buttonNames);
				//String buttons = button.getText();
				
						if(isElementDisplayed(buttonNames)) {
							testStepPassed(""+buttonTitle+" radio button is displayed");
				} else {

							testStepFailed(""+buttonTitle+" radio button is not displayed");

						}
			}
		}
		
	 catch (Exception e) {
		testStepFailed("Validate radio button functionality failed.ERROR :" + e.getClass());
		e.printStackTrace();

				}

}
	
public void verifyGridFieldValues(String id, String siteCode, String suppilerNumber, String suppilerName) {
	int rowindex =0;
	String tableRowInformation = null;

	try {
	 String tables = "table#xpath=//div[@id='"+id+"']";
		WebElement table  = findWebElement(tables);
		List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
		if(!tableRows.isEmpty()) {
			int tableRowsize = tableRows.size();
			List<String>tableRowData = new ArrayList<String>();
			for( rowindex=1; rowindex<=tableRowsize;rowindex++) {
					List<WebElement> tablecolumn = table
							.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td"));

				int tablecolumnsize = tablecolumn.size();

				for(WebElement tablecolumns : tablecolumn) {
					for(int columnindex=1; columnindex<=tablecolumnsize;columnindex++) {

							tableRowInformation = tablecolumns.findElement(By.xpath(
									"//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[" + columnindex + "]"))
									.getText();
					tableRowData.add(tableRowInformation);
					
				}
					break;
						}
					if (tableRowData.contains(siteCode) && tableRowData.contains(suppilerNumber)
							&& tableRowData.contains(suppilerName)) {
					testStepPassed("SiteCode:"+siteCode+" is displayed");
					testStepPassed("Suppiler Number:"+suppilerNumber+" is displayed");
					testStepPassed("Suppiler Name:"+suppilerName+" is displayed");
					} else if (rowindex == tableRowsize) {
						if (tableRowData.contains(siteCode) && tableRowData.contains(suppilerNumber)
								&& tableRowData.contains(suppilerName)) {
						testStepPassed("SiteCode:"+siteCode+" is displayed");
						testStepPassed("Suppiler Number:"+suppilerNumber+" is displayed");
						testStepPassed("Suppiler Name:"+suppilerName+" is displayed");
						} else {
							testStepFailed("The expected value SiteCode:" + siteCode + ", Suppiler Number:"
									+ suppilerNumber + ", Suppiler Name:" + suppilerName + " is not displayed");
					}
					
				}
		
				}
			} else {
			testStepFailed("No row may present in the table");
		}

		} catch (Exception e) {
		e.printStackTrace();
	}
	
}

//TODO REQUIREMENT No WR-V-35484-0002.26 and WR-V-35484-0002.27
public void enterDateinInputBox(String fieldName, String inputValues,String model) {

	String[] date = inputValues.split("/");

	for (int index = 0; index < date.length; index++) {
		//typeIn(fieldLabel, date[index]);
			WebElement dateField = driver.findElement(By.xpath("//label[text()='" + fieldName
					+ "']/parent::div/following-sibling::div//input[@ng-model='" + model + "']"));
		dateField.sendKeys(date[index]);
		dateField.sendKeys(Keys.ENTER);
	}

}

public void verifyDateFieldisDisplayed(String fieldName) {

		String dateField = "Date Field#xpath=//label[text()='" + fieldName
				+ "']/..//following-sibling::div//input[@type='date']";
		if(isElementDisplayed(dateField)) {
			testStepPassed("Date field is Displayed");
		
		} else {
			testStepFailed("Date field is not Displayed");
		
	}

	}


	public void verifyButtonisDisabledInSM(String fieldLabel, String id) { 
	try
	{
	String buttonPath ="Label input#xpath=//span[@class='glyphicon glyphicon-plus']";

	String buttonDisabled = findWebElement(buttonPath).getAttribute("disabled");
		if(buttonDisabled.equalsIgnoreCase("disabled")||buttonDisabled.equals("true"))
		{
		testStepPassed(buttonPath + " button is disabled.");
	} else {
		testStepFailed(buttonPath + " button is not disabled.");
		testStepInfo(buttonDisabled + " button is disabled.");
	}
}
	catch (Exception e)
	{
		testStepFailed("Validate Add button functionality failed.ERROR :" + e.getClass());
		e.printStackTrace();
	}
	}


public void verifyButtonisDisabledInSM() {
		try {
	String buttonPath ="Label input#xpath=//button[@ng-click='vm.insertRow()']";

	String buttonDisabled = findWebElement(buttonPath).getAttribute("disabled");
	String buttonDisabled1 = findWebElement(buttonPath).getAttribute("disabled");
	testStepInfo("buttonDisabled1 value"+buttonDisabled1);
	if (buttonDisabled.equalsIgnoreCase("disabled")||buttonDisabled.equals("true")) {
		testStepPassed(buttonPath + " button is disabled.");
	} else {
		testStepFailed(buttonPath + " button is not disabled.");
		testStepInfo(buttonDisabled + " button is disabled.");
	}
		} catch (Exception e) {
		testStepFailed("Validate Add button functionality failed.ERROR :" + e.getClass());
		e.printStackTrace();
	}
}

public void verifyDataIsAlreadyExist(String headerName, String expectedResult, String id, String button) {
	String actualResult = null;
	try {
		String table = "Table#xpath=//div[@id='"+id+"']";
		int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
		WebElement tables = findWebElement(table);
		List < WebElement > tableRows = tables.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
		if (!tableRows.isEmpty()) {
			int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
			for (WebElement tableRow: tableRows) {
					actualResult = tableRow
							.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
									+ rowindex + "]/td[" + coloumnheaderIndex + "]"))
							.getText();
				if (actualResult.contains(expectedResult)) {
					clickOnExistingGridColumn(headerName, expectedResult, id);
					clickOnConfigurationButton(button,id);
						testStepPassed("" + actualResult
								+ " is deleted in the list table. So user is allowed to add new Row ");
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

public void verifyCheckboxStatusTrueInMenuItemAccess( String fieldName) {
		try {
			String checkBox = "Checkbox#xpath=//label[normalize-space()='Nonconformance Tab Sheet Located in Process Menu Item']/../div/div/label[normalize-space()='"
					+ fieldName + "']/div";
			String checkBox1 = "Check Box#xpath=//label[normalize-space()='" + fieldName
					+ "']//span[@class='dx-checkbox-icon']";
		
		String checkboxs = findWebElement(checkBox).getAttribute("aria-checked");
		
		if (checkboxs.equals("true")) {
			testStepPassed(fieldName + " checkbox is been defaulting to True");
			
		} else {
			clickOn(checkBox1);
			JavascriptExecutor js = (JavascriptExecutor) driver;
			WebElement scrollBar = driver
					.findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
			js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
			scrollBar.click();
			
		}
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
		
		js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
		scrollBar.click();

		} catch (Exception e) {
	testStepFailed("Validate checkbox functionality failed.ERROR :" + e.getClass());
	e.printStackTrace();
}
}


public void verifyCheckboxStatusFalseInMenuItemAccess(String fieldName) {
		try {
			String checkBox = "Checkbox#xpath=//label[normalize-space()='Nonconformance Tab Sheet Located in Process Menu Item']/../div/div/label[normalize-space()='"
					+ fieldName + "']/div";
			String checkBox1 = "Check Box#xpath=//label[normalize-space()='" + fieldName
					+ "']//span[@class='dx-checkbox-icon']";
		String checkboxs = findWebElement(checkBox).getAttribute("aria-checked");
		if (checkboxs.equals("false")) {
			testStepPassed(fieldName + " checkbox is been defaulting to false");
			
		} else {
		
			clickOn(checkBox1);
			JavascriptExecutor js = (JavascriptExecutor) driver;
			WebElement scrollBar = driver
					.findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
			js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
			scrollBar.click();
			
		}
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
		
		js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
		scrollBar.click();

		} catch (Exception e) {
			testStepFailed("Validate checkbox functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
	}
	}
	
	public void VerifyPage(String text) {
		try {
			String xpath = "Page Title#xpath=//div[@class='modal-header']//h3[contains(text(),'"+text+"')]";
			if (isElementPresent(xpath)) {
				testStepPassed(text +" is successfully launched");
			} else {
				testStepFailed(text+" is not launched");

			}
			
		} catch (Exception e) {
			testStepFailed(text +" is not found");
			
		}

	}
	
	public void verifyPageSubTitle(String title) {
		try {
			String xpath = "Sub Title#xpath=//div[@class='modal-body module-setup']//legend[contains(text(),'"+title+"')]";
			if (isElementPresent(xpath)) {
				testStepPassed(title +" is successfully launched");
				
			} else {
				testStepFailed(title+" is not launched");

			}
			
		} catch (Exception e) {
			testStepFailed(title +" is not found");
		}

	}
	
	public void verifyCheckboxDefault() {
		try {
			String checkbox = "Checkbox Xpath#xpath=";
			if(isElementPresent(checkbox)) {
				testStepPassed("Checkbox is present");
				if(isCheckBoxSelected(checkbox)) {
					testStepPassed("Checkbox default is checked");
					
				}else {
					testStepFailed("Chechbox default value is unchecked");
				}
			}
			else {
				testStepFailed("Checkbox is not present");
			}
		} catch (Exception e) {
			// TODO: handle exception
		}

	}
	
	public void verifyCheckboxDefaultValueisTrue(String popUpHeaderName, String checkboxValue) {
		String checkbox = "Checkbox#xpath=//*[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
	try {
		String check = findWebElement(checkbox).getAttribute("aria-checked");
		if(check.equalsIgnoreCase("true")) {
			testStepPassed(checkboxValue+" checkbox is default to true");
		}
		else {
			testStepFailed(checkboxValue+" checkbox is not default to true");
		}
	}
catch (Exception e) {
		testStepFailed(e.getMessage());
	}
	}
	
	public void verifyCheckboxDefaultValueisFalse(String popUpHeaderName, String checkboxValue) {
		String checkbox = "Checkbox#xpath=//*[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
	try {
		String check = findWebElement(checkbox).getAttribute("aria-checked");
		if(check.equalsIgnoreCase("false")) {
			testStepPassed(checkboxValue+" checkbox is default to false");
		}
		else {
			testStepFailed(checkboxValue+" checkbox is not default to false");
		}
	}
	catch (Exception e) {
		testStepFailed(e.getMessage());
	}
	}
	
	public void moduleSetUpSingleCheckBoxCheckDM(String popUpHeaderName, String checkboxValue, String action) {
		try {
			
			String checkbox ="Checking the checkbox #xpath=//h3[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
			testStepInfo(checkbox);
			
			if (isCheckBoxSelected(checkbox)) {
				testStepInfo("Checkbox is already selected");
			

			} else {

				testStepInfo("CheckBox is not selected upto this step");
				clickOn(checkbox);
			}
			
			JavascriptExecutor js = (JavascriptExecutor) driver;
			WebElement scrollBar = driver
					.findElement(By.xpath("//div[@id='documentManagementModule']//button[text()='"+action+"']"));
			js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
			scrollBar.click();

		} catch (Exception e) {
	e.printStackTrace();
}




}

	public void moduleSetUpSingleCheckBoxUnCheckDM(String popUpHeaderName, String checkboxValue, String action) {
		try {

			String checkbox ="Checking the checkbox #xpath=//h3[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
			testStepInfo(checkbox);
			
			if (isCheckBoxSelected(checkbox)) {
				
				clickOn(checkbox);

			} else {

				testStepInfo("Checkbox is already unchecked");
				
			}
			
			JavascriptExecutor js = (JavascriptExecutor) driver;
			WebElement scrollBar = driver
					.findElement(By.xpath("//div[@id='documentManagementModule']//button[text()='"+action+"']"));
			js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
			scrollBar.click();
			
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
	
	public void verifyCheckboxSelected(String popUpHeaderName, String checkboxValue) {
		try {
			String checkbox ="Checking the checkbox #xpath=//h3[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
			if (isCheckBoxSelected(checkbox)) {
				testStepPassed("Checkbox is selected");
				testStepPassed("No changes happened");

			} else {
				testStepFailed("Checkbox is not selected");
				testStepFailed("Changes reflected");
			}
		} catch (Exception e) {
			testStepPassed("Checkbox is not available");
		}
	}
		
	public void verifyCheckboxUnSelected(String popUpHeaderName, String checkboxValue) {
		try {
				String checkbox ="Checking the checkbox #xpath=//h3[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
				if (isCheckBoxSelected(checkbox)) {
					testStepFailed("Checkbox is selected");
					testStepFailed("No changes happened");
					
				} else {
					testStepPassed("Checkbox is not selected");
					testStepPassed("Changes reflected");
				}
				
			} catch (Exception e) {
				testStepPassed("Checkbox is not available");
			}
	}
	
 public void verifyAccessControlSetupFormisDisplayedInIP(String fieldLabel) {
		try
		{
			String popup = "popup#xpath=//h3[contains(text(),'" + fieldLabel + "')]";
			if (isElementDisplayed(popup)) {
			testStepPassed(fieldLabel + " form is displayed");
			} else {
			testStepFailed(fieldLabel + " form is not displayed");
			}
		}
		catch (Exception e) {
			testStepPassed("Failed to display the form name");
		}
 }

	public void verifyMenuItemAccessTabPopupGroupNames(String popupMessages) {
		try
		{
			String popupMessage = "Popup Message#xpath=//legend[text()='" + popupMessages + "']";
			WebElement MenuItemAccesspopup = findWebElement(popupMessage);
			String popupMessageMenuItemAccess = MenuItemAccesspopup.getText().trim();
			if (popupMessages.equals(popupMessageMenuItemAccess)) {
			testStepPassed(popupMessages + " is Displayed");
			} else {
			testStepFailed(popupMessages + " is not Displayed");
			}
		}
		catch (Exception e) {
			testStepPassed("Failed to display the form name");
		}

		}
			
	public void clickOnCheckbox(String popUpHeaderName, String checkboxValue, String option) {
		try
		{
			String checkBox = "Checkbox#xpath=//*[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@aria-checked='"+option+"']";
			if (isElementPresent(checkBox)) {
			clickOn(checkBox);
			} else {
			testStepFailed("Already Checkbox is selected");
			}
		}
			catch (Exception e) {
				testStepFailed("Failed to check the checkbox");
				}
			}
	
public void moduleSetUpSingleCheckBox(String contents, String action, String id) {
	try {
		
		String checkbox ="Checking the checkbox #xpath=//label[normalize-space()='"+contents+"']//span[@class='dx-checkbox-icon']";
		testStepInfo(checkbox);
		
		if (isCheckBoxSelected(checkbox)) {
			testStepInfo("Checkbox is already selected");
			

}
	else {

			testStepInfo("CheckBox is not selected upto this step");
			clickOn(checkbox);
		}
		
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//div[@id='"+id+"']//button[text()='"+action+"']"));
		js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
		scrollBar.click();

		
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}

public void moduleSetUpSingleCheckBoxUnCheck(String contents, String action, String id) {
	try {
		
		String checkbox ="Checking the checkbox #xpath=//label[normalize-space()='"+contents+"']//span[@class='dx-checkbox-icon']";
		testStepInfo(checkbox);
		
		if (isCheckBoxSelected(checkbox)) {
			
			clickOn(checkbox);

		} else {

			testStepInfo("Checkbox is not selected upto this");
			clickOn(checkbox);

			
		}
		
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//div[@id='"+id+"']//button[text()='"+action+"']"));
		js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
		scrollBar.click();

		
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}


public void verifyPage(String pageTitle) {
	try {
		String pageDisplay="Checking the page content #xpath=//div[@class='modal-header']//h3[text()='"+pageTitle+"']";
		
		
		if (isElementDisplayed(pageDisplay)) {
			testStepInfo("Page is correct ");
			testStepPassed("The pop up is opened");
			
		} else {
			testStepInfo("Page is incorrect");
			testStepFailed("No such title exists");

		}
		
	
		
	} catch (Exception e) {
		e.printStackTrace();
		testStepFailed("Verify Page method failed");
	}
	
}

public void verifyPageTitles(String pageTitle, String id, String action) {
	try {
		String pageDisplay="Checking the page content #xpath=//div[@class='modal-header']//h5[@class='modal-title text-center']//b[normalize-space()='"+pageTitle+"']";
		
		
		if (isElementDisplayed(pageDisplay)) {
			testStepInfo("Page name is as expected ");
			testStepPassed("The form up is opened");
			
		} else {
			testStepInfo("Page is incorrect");
			testStepFailed("No form opened");

		}
		
		
		
	} catch (Exception e) {
		e.printStackTrace();
		testStepFailed("Verify Page method failed");
	}
	
}

public void verifymoduleSetUpSingleCheckBoxUnChecked(String contents, String action) {
	try {
		String checkbox ="Checking the checkbox #xpath=//div[@id='correctiveActionModule']//label[normalize-space()='"+contents+"']//span[@class='dx-checkbox-icon']";
		testStepInfo(checkbox);
		
		if (isCheckBoxSelected(checkbox)) {
			testStepInfo("Checkbox is unselected");
			testStepPassed("Checkbox is unselected");
			
		} else {
			testStepFailed("Checkbox is selected already");
			

		}
		
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//div[@id='correctiveActionModule']//button[text()='"+action+"']"));
		js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
		scrollBar.click();

		
	} catch (Exception e) {
		e.printStackTrace();
	}
}

public void innerText(String values) {
	try {
		
		
		
		String titles="All titles in the page #xpath=//legend[text()='"+values+"']";
		if (isElementDisplayed(titles)) {
			testStepInfo("Page contains this title ");
			testStepPassed("The page contains this title");
			
		} else {
			testStepInfo("Page doesnt contains this title ");
			testStepFailed("Page doesnt contains this title");

		}
		
		
	} catch (Exception e) {
	e.printStackTrace();
	}
}

public void contentTitle(String values1) {
	try {
		
		String title=" title #xpath=//b[normalize-space()='"+values1+"']";
		
		if (isElementDisplayed(title)) {
			testStepInfo("Page contains this title ");
			testStepPassed("The page contains this title");
			
		} else {
			testStepInfo("Page doesnt contains this title ");
			testStepFailed("Page doesnt contains this title");

		}
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}

public void personalMasterOptions(String option1, String option2 , String option3) {
	try {
		
		List<WebElement> options= driver.findElements(By.xpath("//div[@id='trainingManagementModule']//div[@class='col-sm-4']//label"));
		
		int count = options.size();
		System.out.println(count);
		
		
		for(int index=1;index<=count;index++) {
			String lists ="#xpath=(//div[@id='trainingManagementModule']//div[@class='col-sm-4']//label)["+index+"]";
			
			
			
			System.out.println(lists);
			String list=getText(lists);
		
		
			
			if (list.equals(option1) || list.equals(option2) || list.equals(option3)) {
				testStepInfo("The option and radio button is present");
				testStepPassed("Option and radio button is present");
				
			}
			
			else {
				testStepFailed("No such radio button and option is available");
			}
			
		
		}
		
		
		
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}

public void defaultCheckBox(String value2) {
try {

String checkbox="checking the default one #xpath=//div[@id='trainingManagementModule']//div[@class='col-sm-4']//label";

String checkbox1="Default radio button is been selected #xpath=//div[@id='trainingManagementModule']//div[@class='col-sm-4']//input[@class='ng-valid ng-touched ng-dirty ng-not-empty']";

if (isElementDisplayed(checkbox)) {
String value= getText(checkbox);
System.out.println(value);

if(checkbox1.equals(value2)) {
System.out.println(checkbox);
testStepPassed("Default value is been checked");
}

else {
testStepFailed("Default value is some other value");
}

} else {

testStepFailed("No checkbox is been selected");

}
} catch (Exception e) {
e.printStackTrace();
}
}
public void checkBoxOptions(String checkbox1) {
	try {
		
		String options ="Options #xpath=//h5/child::b[normalize-space()='Training Management Setup']/../parent::div/..//label[normalize-space()='"+checkbox1+"']/div";
		
		if (!isCheckBoxSelected(options)) {
			
			testStepPassed("Check box is not selected");
			
			
		} else {
			
			testStepFailed("Checkbox is selected");

		}
	} catch (Exception e) {
		e.printStackTrace();
		testStepFailed("checkBoxOptions method failed");
	}
}

public void okAndCancelButton(String id, String action) {
	try {
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//div[@id='"+id+"']//button[text()='"+action+"']"));
		js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
		scrollBar.click();
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}

public void verifyMenuItemAccessTabPopupGroupheaderName(String popupMessages) {
	try
	{
	String popupMessage = "Popup Message#xpath=//legend[contains(text(),'" + popupMessages + "')] | //h5[text()='"+popupMessages+"']";
	WebElement MenuItemAccesspopup = findWebElement(popupMessage);
	String popupMessageMenuItemAccess = MenuItemAccesspopup.getText().trim();
	if (popupMessages.equals(popupMessageMenuItemAccess)) {

		testStepPassed(popupMessages + " is Displayed");
	} else {
		testStepFailed(popupMessages + " is not Displayed");
	}
}
catch (Exception e)
{
	testStepFailed("Validate Add button functionality failed.ERROR :" +e.getClass());
	e.printStackTrace();
	}
}

public void verifyMenuItemAccessTabModulefieldHeaderForAuditManagementSetup(String popupMessages) {
try {
int textIter=0;
String popupMessage = "Header title#xpath=//div[@id='auditManagementModule']//legend[contains(text(),'" + popupMessages + "')]";
//	WebElement MenuItemAccessXpath = findWebElement(menuItemAccessPopup);

List < WebElement > tabsXpath = findWebElements(popupMessage);
for (textIter=0;textIter<tabsXpath.size();textIter++) {
String popupMessageMenuItemAccess = tabsXpath.get(textIter).getText().trim();
if (popupMessageMenuItemAccess.equals(popupMessages)) {

testStepPassed(popupMessages + " is Displayed in popup ");
break;

} else {
if(textIter==(tabsXpath.size()-1)) {
testStepFailed(popupMessages + " is not Displayed in popup");
}
}

}
}
catch (Exception e) {
// TODO: handle exception
testStepFailed(e.getMessage());
}
}

}