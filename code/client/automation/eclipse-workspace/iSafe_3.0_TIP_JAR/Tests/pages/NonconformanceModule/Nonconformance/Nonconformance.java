package pages.NonconformanceModule.Nonconformance;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;

public class Nonconformance extends ApplicationKeywords {
	
	BaseClass obj;
	AccessControl accessControl;

	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td";
	private static final String drp_nonConformanceCategory = "NonConformance Category Dropdown #xpath=(//div[@id='ncListNav']//div[contains(@*,'QBdropdown')]//select)[1]";
	private static final String yesButton = "Button Yes#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'Yes')]";
	private static final String noButton = "Button No#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'No')]";
	private static final String drp_nonConformanceCategory_SearchOptions = "NonConformance Category Search Options Dropdown #xpath=(//div[@id='ncListNav']//div[contains(@*,'QBdropdownOper')]//select)[1]";
	private static final String checkBox = "Check Box#xpath=//label[normalize-space()='Allow Creation of NC documents']//span[@class='dx-checkbox-icon']";
	private static final String plusButton = "Button Plus#xpath=//button[@class='btn ng-scope' and @title='New']/i";
	private static final String nonConformance_tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid')]";
	private static final String CreateNC_popupOkBtn = "Create NC Ok button#xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']";
	private static final String saveButton = "Button Save#xpath=//button[@title='Save' and @class='btn']";
	private static final String Nc_confirmation_save = "Saving #xpath=//div[@id='tracebility']//button[@title='Save']";
	private static final String acLoginrowDelete = "Saving #xpath=//div[@class='col-sm-12 col-md-12 text-center']//button[@title='Delete']";
	private static final String addBtn = "Add button #xpath=//div[@class='col-sm-12 col-md-12 text-center']//button[@title='New']";
	private static final String queryOkBtn = "Ok button #xpath=//div[@class='pull-right']//button[@title='Ok']";
	private static final String field = "Field #xpath=//div[@class='dx-popup-content']//input[@class='dx-texteditor-input']";
	private static final String filterOkButton="Selecting ok button #xpath=//span[text()='OK']";
	private static final String table = "Table#xpath=//div[@id='loginIdSupplierAccessGridContainer']";
	private static final String siteCode = "Site Code Xpath#xpath=//select[@id='siteCode']";
	private static final String popupAcLogin = "Ac login Pop up Xpath#xpath=//div[contains(text(),'A duplicate Supplier')]";
	private static final String popupOkAcLogin = "Ac login Pop up Ok button Xpath#xpath=//button[@class='btn btn-primary ng-scope ng-isolate-scope']";
	
	public Nonconformance(BaseClass obj) {

		super(obj);
	}

	public void verifyButtonisDisabled(String fieldLabel, String id) {
		WebElement button = driver
				.findElement(By.xpath("//div[@id='" + id + "']//button[normalize-space()='" + fieldLabel + "']"));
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
			waitTime(5);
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

			if (isElementPresent(btn)) {
				testStepPassed("Button is present");
			} else {
				testStepFailed("Button is not present");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void GetText(String headerName, String id, String expectedResult) {
		boolean flag = false;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='" + id + "']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow
							.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
									+ rowIndex + "]//td[" + coloumnheaderIndex + "]"))
							.getText();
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
				testStepFailed("" + expectedResult + "is not displayed in the list table, Instead we get ["
						+ actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void promptCheck() {
		try {
			String popUpText = "Pop Up Text#xpath=//div[@id='infoMess']//div[@class='modal-body ng-binding']";

			if (isElementDisplayed(popUpText) && isElementDisplayed(yesButton) && isElementDisplayed(noButton)) {
				testStepPassed("Text and Buttons are present");
			} else {
				testStepFailed("Text and Buttons are not present");
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void selectNonConformanceCategory(String nonConformanceCategory) {
		try {
			selectFromDropdown(drp_nonConformanceCategory, nonConformanceCategory);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void selectNonConformanceCategorySearchOptions(String nonConformanceCategorySearchOptions) {
		try {
			selectFromDropdown(drp_nonConformanceCategory_SearchOptions, nonConformanceCategorySearchOptions);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void verifyCreateNCDisabled() {
		try {
			WebElement checkBox1 = driver
					.findElement(By.xpath("//label[normalize-space()='Allow Creation of NC documents']//input"));

			String getCheckBox = checkBox1.getAttribute("value");
			testStepInfo(getCheckBox);
			if (getCheckBox.contains("true")) {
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
				if (plsBtn.contains("true")) {
					testStepPassed("Button is disabled");

				} else {
					testStepFailed("Button is enabled");
				}

			} else {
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
			String fieldXpath = "Field#xpath=//input[@id='" + id + "']";
			String getAttributeField = getAttributeValue(fieldXpath, "readonly");

			if (getAttributeField.equals("true") || getAttributeField.equals("readonly")) {
				testStepPassed("The field is disabled");
			} else
				testStepFailed("The field is not disabled");

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
	}

	public void verifySelectFieldsDisabled(String id) {
		try {
			String fieldXpath = "Field#xpath=//select[@id='" + id + "']";
			String getAttributeDropdown = getAttributeValue(fieldXpath, "disabled");

			if (getAttributeDropdown.equals("true") || getAttributeDropdown.equals("readonly")) {
				testStepPassed("The field is disabled");
			} else
				testStepFailed("The field is not disabled");

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
	}

	public void verifyTextareaFieldsDisabled(String id) {
		try {
			String fieldXpath = "Field#xpath=//textarea[@id='" + id + "']";
			String getAttributeField = getAttributeValue(fieldXpath, "readonly");
			testStepInfo(getAttributeField);

			if (getAttributeField.equals("true") || getAttributeField.equals("readonly")) {
				testStepPassed("The field is disabled");
			} else
				testStepFailed("The field is not disabled");

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
	}

	public void verifyMarkAsApprovePrompt() {

		try {
			String popUpText = "Pop Up Text#xpath=//div[@id='markAsApproval']//div[@class='modal-body ng-binding']";

			if (isElementDisplayed(popUpText)) {
				testStepPassed("Text are present");
			} else {
				testStepFailed("Text are not present");
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void addQueryDetails() {
		try {
			String approvalButtonXpath = "Approval Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//input[@value='apprGroup']";

			clickOn(approvalButtonXpath);

			clickOnButton("Query");
			clickOnNonconformanceExistingRow("Appr Grp", "MENG", "findAssigneeQueryResult");
			String okButtonXpath = "Ok Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//div[@id='findAssigneeModel']//div[@class='fixed-length ng-binding'][contains(text(),'Ok')]";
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
		String table = "Table#xpath=//div[@id='" + id + "']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id
							+ "']//tr[contains(@class,'dx-data-row')][" + index + "]//td[" + coloumnheaderIndex + "]"))
							.getText();
					if (actualResult.equals("")) {
						JavascriptExecutor js = (JavascriptExecutor) driver;
						WebElement scrollBar = driver
								.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
										+ index + "]//td[" + coloumnheaderIndex + "]"));
						js.executeScript("arguments[0].scrollIntoView();", scrollBar);
					} else if (actualResult.equals(expectedResult)) {
						testStepPassed("Data added to the grid successfully");
						break;
					} else {
						index++;
					}
				}
			} else {
				testStepFailed("No row may be present in grid containing table");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public int retrieveColumnPositionInNonConformanceTable(String columnName) {
		int columnIndex = 0;
		int iterColumnName = 0;
		try {
			List<WebElement> listColumnName = driver.findElementsByXPath(
					"//div[@id='ncListGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
			if (listColumnName.size() == 0) {
				testStepFailed("No column names exist in Supplier table");
			}
			for (iterColumnName = 0; iterColumnName < listColumnName.size(); iterColumnName++) {
				// testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
				if (columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
					columnIndex = iterColumnName + 1;
					testStepInfo("\"" + columnName + "\" present in Supplier table");
					break;
				} else {
					if (iterColumnName == (listColumnName.size() - 1)) {
						testStepFailed("\"" + columnName + "\" failed to display in Supplier table");
					}
				}
			}
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return columnIndex;
	}

	public void enterText(String fieldName, String value) {
		try {
			String textEnter = "" + fieldName + " Tab name#xpath=//label[text()='" + fieldName + "']/parent::div/input";
			clickOn(textEnter);
			typeIn(textEnter, value);
			String txt_value = driver.findElement(By.xpath("//label[text()='" + fieldName + "']/parent::div/input"))
					.getAttribute("value");
			if (txt_value.equalsIgnoreCase(value)) {
				testStepPassed("Successfully text entered in '" + fieldName + "' ");

			} else {
				testStepFailed("Not entered data in '" + fieldName + "' field");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void clickOnSaveButton(String buttonName) {
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=(//button[@title='" + buttonName + "'])[2]";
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
		String btn_tabName = "" + textName + " Tab name#xpath=//select[@id='defectCode']//option[@label='" + textName
				+ "']";
		clickOn(btn_tabName);
	}

	public void selectDropdownMenu(String fieldName) {

		String dropdownXpath = "Dropdown Box value " + fieldName
				+ "#xpath=//div[@id='pageContent']//select//option[text()='" + fieldName + "']";
		clickOn(dropdownXpath);
	}

	public void clickOnNonConformanceExistingRow(String headerName, String expectedResult, String id) {
		String ColumnField = null;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='" + id + "']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, nonConformance_tableHeader, headerName);
			int rowindex = getTableRowIndexs(id, nonConformance_tableHeader, headerName, expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					ColumnField = " Column#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
							+ rowindex + "]//td[" + coloumnheaderIndex + "]";
					actualResult = tableRow
							.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
									+ rowindex + "]//td[" + coloumnheaderIndex + "]"))
							.getText();
					if (actualResult.equals(expectedResult)) {
						clickOn(ColumnField);
						clickOn(ColumnField);
						// wait(5);
						/*
						 * Actions action = new Actions(driver); WebElement ele =
						 * driver.findElement(By.xpath("//div[@id='"+id+
						 * "']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+
						 * coloumnheaderIndex+"]")); action.doubleClick(ele).build().perform();
						 */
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

	public void isReadOnly(String id, String field) {
		try {
			WebElement e = driver.findElementByXPath("//input[@id='" + id + "']");
			if (e.getAttribute("readOnly").contains("true"))
				// if(!e.isEnabled())
				testStepPassed(field + " field is read only ");
			else
				testStepFailed(field + " field is not read only ");

		} catch (Exception e) {

			e.printStackTrace();
		}

	}

	public int retrieveColumnPositionInNonConformanceNCTypeSetup(String columnName) {
		int columnIndex = 0;
		int iterColumnName = 0;
		try {
			List<WebElement> listColumnName = driver.findElementsByXPath(
					"//div[@id='ncTypeListGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
			if (listColumnName.size() == 0) {
				testStepFailed("No column names exist in Supplier table");
			}
			for (iterColumnName = 0; iterColumnName < listColumnName.size(); iterColumnName++) {
				// testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
				if (columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
					columnIndex = iterColumnName + 1;
					testStepInfo("\"" + columnName + "\" present in Supplier table");
					break;
				} else {
					if (iterColumnName == (listColumnName.size() - 1)) {
						testStepFailed("\"" + columnName + "\" failed to display in Supplier table");
					}
				}
			}
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return columnIndex;
	}

	public void isButtonPresent() {
		try {
			String btn = "Export #xpath=//div[@id='ncApprovalsGridContainer']//i[@class='dx-icon dx-icon-export-to']";

			if (isElementPresent(btn)) {
				testStepPassed("Button is present");
			} else {
				testStepFailed("Button is not present");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void isButtonEnabled(String btn) {
		String status = null;
		try {
			WebElement plus = findWebElement(btn);
			String plsBtn = plus.getAttribute("disabled");
			if (plsBtn == null) {
				testStepPassed("Button is Enabled");

			} else {
				testStepFailed("Button is not Enabled");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void verifyAddRequirementModelDisplayed() {
		try {
			String popUpText = "PopUp#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//h5[text()='View Person/Approval Group']";

			if (isElementDisplayed(popUpText)) {
				testStepPassed("Add Requirement Model pop up present");
			} else {
				testStepFailed("Add Requirement Model pop not present");
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Add requirement model pop up is not displayed");
		}
	}

	public void cancelQueryDetails(String fieldName, String loginId) {
		try {
			String radioButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//label[@title='Person']";
			String fieldXpath = "" + fieldName
					+ " Field Name#xpath=//label[normalize-space(text()) ='LogIn Id']/../following::div/input[@ng-model='vm.assigneeFindForm.loginId']";
			String btn_cancel = "Cancel Button#xpath=//div[@id='findAssigneeQueryResult']/div/div/button[@title='Cancel']";
			clickOn(radioButtonXpath);
			clickOn(fieldXpath);
			typeIn(fieldXpath, loginId);
			clickOnButton("Query");
			clickOn(btn_cancel);
			testStepPassed("Able to cancel the requirement via login id successfully");
		} catch (Exception e) {
			testStepFailed("Cancel requirement functionality failed:" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void clickOnNCApprovalsExistingRow(String headerName, String expectedResult, String id) {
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
						Actions action = new Actions(driver);
						WebElement ele = driver
								.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
										+ rowindex + "]//td[" + coloumnheaderIndex + "]"));
						action.doubleClick(ele).build().perform();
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
		} catch (Exception e) {
			System.out.println(e);

		}
	}

	public void verifyCommentModelDisplayed() {
		try {
			String popUpText = "CommentPopUp#xpath=//div[@id='approvalCommentsModel']//div[text()='Approval Comments']";

			if (isElementDisplayed(popUpText)) {
				testStepPassed("Comment Model pop up present");
			} else {
				testStepFailed("Comment Model pop not present");
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Comment model pop up is not displayed");
		}
	}

	public void checkFieldMandatory(String fieldName) {
		String fieldXpath = "#xpath=//div[@id='NCIdentificationParentId']//label[contains(text(),'" + fieldName
				+ "')]/parent::div/span[@class='required']";
		String field = "#xpath=//div[@id='NCIdentificationParentId']//label[contains(text(),'" + fieldName + "')]";
		try {

			if (isElementPresent(fieldXpath)) {
				testStepInfo("The " + fieldName + " field is mandatory");
			} else if (isElementPresent(field)) {
				testStepInfo("The " + fieldName + " field is optional");
			} else if (!isElementPresent(fieldXpath) && !isElementPresent(field)) {

				testStepFailed("No " + fieldName + " field may visible");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void fieldDisabled() {
		try {
			setLabelVerifications("CriticalView", "NC Summary", "registered");
			clickOnButton("Save Configuration");
			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab("Nonconformance");
			clickOn(plusButton);
			JavascriptExecutor js = (JavascriptExecutor) driver;
			WebElement scrollBar = driver.findElement(By.xpath(
					"//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']"));
			js.executeScript("arguments[0].scrollIntoView;", scrollBar);
			clickOn(CreateNC_popupOkBtn);
			checkFieldMandatory("NC Summary");

		} catch (Exception e) {
			// TODO: handle exception
		}

	}

	public void clickFieldDisabled() {
		try {
			CheckLabelMandatoryandVerifications("CriticalView", "NC Summary", "registered");
			clickOnButton("Save Configuration");
			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab("Nonconformance");
			clickOn(plusButton);
			JavascriptExecutor js = (JavascriptExecutor) driver;
			WebElement scrollBar = driver.findElement(By.xpath(
					"//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']"));
			js.executeScript("arguments[0].scrollIntoView;", scrollBar);
			clickOn(CreateNC_popupOkBtn);
			checkFieldMandatory("NC Summary");

		} catch (Exception e) {
			// TODO: handle exception
		}

	}

	// IconName = Eye
	// Label Name = SupplierName
	// Table = Quantity
	public void setLabelVerifications(String table, String labelName, String iconName) {
		String statusOfIcon = "inactive";
		boolean labelconfirmation = false;
		boolean labelMandatoryConfiramation = false;

		String labelCheck = "" + labelName + "+ check #xpath=//div[@ui-sortable='vm.sortableOptions" + table
				+ "']//following-sibling::label[text()='" + labelName + "']";

		if (isElementPresent(labelCheck)) {
			testStepPassed("" + labelName + " is Present");
			labelconfirmation = true;
		} else {
			testStepFailed("Label is missing");
		}
		if (labelconfirmation = true) { // eye //active
			String labelMandatoryCheck = "" + labelName + "+ check #xpath=//div[@ui-sortable='vm.sortableOptions"
					+ table + "']//following-sibling::label[text()='" + labelName
					+ "']/parent::div/div/i[contains(@class,'" + iconName + "') and contains (@class,'fa fa-" + iconName
					+ " ng-scope " + statusOfIcon + "')]";
			if (isElementPresent(labelMandatoryCheck)) {
				labelMandatoryConfiramation = true;
			} else {
				testStepFailed("Mandatory Icon is not Present");
			}
			if (labelMandatoryConfiramation = false) {
				clickOn(labelMandatoryCheck);
			}

		}
	}

	// Example
	// IconName = Eye
	// Label Name = SupplierName
	// Table = Quantity
	public void CheckLabelMandatoryandVerifications(String table, String labelName, String iconName) {
		String statusOfIcon = "inactive";
		boolean labelconfirmation = false;
		boolean labelMandatoryConfiramation = false;
		try {

			String labelCheck = "" + labelName + "+ check #xpath=//div[@ui-sortable='vm.sortableOptions" + table
					+ "']//following-sibling::label[text()='" + labelName + "']";

			if (isElementPresent(labelCheck)) {
				testStepPassed("" + labelName + " is Present");
				labelconfirmation = true;
			} else {
				testStepFailed("Label is missing");
			}
			if (labelconfirmation = true) { // eye //active
				String labelMandatoryCheck = "" + labelName + "+ check #xpath=//div[@ui-sortable='vm.sortableOptions"
						+ table + "']//following-sibling::label[text()='" + labelName
						+ "']/parent::div/div/i[contains(@class,'" + iconName + "') and contains (@class,'fa fa-"
						+ iconName + " ng-scope " + statusOfIcon + "')]";
				if (isElementPresent(labelMandatoryCheck)) {
					labelMandatoryConfiramation = true;
					clickOn(labelMandatoryCheck);
					testStepPassed("Succesfully clicked the Mandatory Icon");
				} else {
					testStepFailed("Mandatory Icon is not Present");
				}
				if (labelMandatoryConfiramation = false) {
					clickOn(labelMandatoryCheck);
					testStepPassed("Succesfully clicked the Mandatory Icon");
				}
			}
		} catch (Exception e) {
			testStepFailed("Failed to Check the Mandatory Label Icons");
		}
	}

	public void clickOnSubTab(String tabTitle) {
		try {
			String btn_tabName = "" + tabTitle + " Tab name#xpath=//a[@title='" + tabTitle + "']";
			if (isElementPresent(btn_tabName)) {
				clickOn(btn_tabName);
			} else {
				testStepFailed("\"" + tabTitle + "\" menu failed to display");
			}
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}

	}

	public void clickOnCheckBoxCodeUsage(String checkboxText) {
		try {
			String btn_tabName = "Tab name#xpath=//div[@class='col-md-12 col-sm-12']//label[text()='" + checkboxText
					+ "']//..//input";
			if (!isCheckBoxSelected(btn_tabName)) {

				clickOn(btn_tabName);

			} else {

				testStepInfo("Checkbox is already selected");
			}

		} catch (Exception e) {
			e.getMessage();

		}

	}

	public void clickOnSpecialButton(String btnName) {
		String saveButton = "Button Save#xpath=//button[@title='" + btnName + "' and @class='btn']";
		if (isElementPresent(saveButton)) {

			clickOn(saveButton);

		} else {

			testStepInfo(btnName + " button not present");

		}

	}

	public void createNC() {
		try {
			String fieldNCSum = "#xpath=//textarea[@id='ncSummary']";
			String fieldLot = "#xpath=//input[@id='ncLotQty']";
			String save = "#xpath=//button[@title='Save' and @class='btn ng-scope']";
			String fieldNcdesc = "#xpath=//textarea[@name='ncDesc']";
			waitTime(15);
			clickOn(plusButton);
			waitTime(4);
			clickOnNonconformanceExistingRow("NC Type", "NU", "NcTypeSelect");
			// clickOn(CreateNC_popupOkBtn);
			typeIn(fieldNCSum, "Test");
			String value1 = getAttributeValue(fieldNCSum, "value");
			typeIn(fieldLot, "1");
			clickOn(save);
			waitTime(5);
			clickOn(Nc_confirmation_save);
			String value2 = getAttributeValue(fieldNcdesc, "value");

			if (value1.equals(value2)) {

				testStepPassed("NC summary and NC description has same value");

			} else {

				testStepFailed("NC summary and NC description has same different");

			}
		} catch (Exception e) {
			e.getMessage();
		}
	}

	public void clickOnDropdownBox(String id) {
		try {
			String dropdownXpath = "Dropdown Box#xpath=//select[@id='" + id + "']";
			clickOn(dropdownXpath);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void selectDropdownValueinNonconformance(String id, String fieldName) {

		try {
			String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//select[@id='" + id
					+ "']/option[text()='" + fieldName + "']";
			clickOn(dropdownXpath);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void clickOnDropdownBoxInNC(String option) {
		try {
			String dropdownXpath = "Dropdown Box#xpath=//option[@label='" + option + "']";
			clickOn(dropdownXpath);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void isButtonDisabled(String btn) {
		try {

			String status = "true";
			WebElement plus = findWebElement(btn);
			String plsBtn = plus.getAttribute("disabled");
			if (plsBtn != null || plsBtn.equals(status)) {
				testStepPassed("Button is disabled");

			} else {
				testStepFailed("Button is not disabled");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void addQueryPersonDetails(String fieldName, String loginId) {
		try {
			String radioButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//label[@title='Person']/input";
			String btn_ok = "OkButton#xpath=//div[@id='findAssigneeQueryResult']/div/div/button[@title='Ok']";
			String fieldXpath = "" + fieldName
					+ " Field Name#xpath=//label[normalize-space(text()) ='LogIn Id']/../following::div/input[@ng-model='vm.assigneeFindForm.loginId']";
			clickOn(radioButtonXpath);
			clickOn(fieldXpath);
			typeIn(fieldXpath, loginId);
			clickOnButton("Query");
			clickOn(btn_ok);
			testStepPassed("Add requirement to the Approval tab successfully");
		} catch (Exception e) {
			testStepFailed("Add requirement to the Approval tab is failed:" + e.getMessage());
			e.printStackTrace();
		}
	}

	public void verifyDataAddedNotInGrid(String headerName, String expectedResult, String id) {
		// String columnField = null;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='" + id + "']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					// columnField = "
					// Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
					actualResult = tableRow
							.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
									+ rowindex + "]//td[" + coloumnheaderIndex + "]"))
							.getText();
					if (actualResult.equals("")) {

						testStepPassed("Canceled data not present in grid containing table successfully");
					} else {
						testStepFailed("Canceled data present in grid containing table");
					}

				}
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void verifyPopUp(String popupButtons, String data) {

		String popupButton = "Popup Ok button#xpath=//div[@id='infoMess']/div/div/div[@class='modal-body ng-binding']/following::button[@title='"
				+ popupButtons + "']";

		String actualResult = null;
		try {

			WebElement popup = driver
					.findElement(By.xpath("//div[@id='infoMess']/div/div/div[@class='modal-body ng-binding']"));
			actualResult = popup.getText().trim();
			if (actualResult.equalsIgnoreCase(data)) {
				clickOn(popupButton);
				testStepPassed("Popup displayed when user select Mark not Applicable button in Approvals Tab ");
			} else {
				testStepPassed("Popup not displayed when user select Mark not Applicable button in Approvals Tab");
			}
		} catch (Exception e) {
			System.out.println(e);

		}
	}
	
	public void clickOnFilter(String filtername) {
		try {
		String filterBtn = "Filter Button #xpath=//div[@class='dx-datagrid-headers']//tbody/tr/td/div[text()='"+filtername+"']/preceding-sibling::div[2]/span[2]";
		if(isElementPresent(filterBtn)) {
			clickOn(filterBtn);
		}else {
			testStepInfo("Filter button is not present");
		}
		}catch (Exception e) {
			// TODO: handle exception
			e.getMessage();
		}

	}
	
	public void actionsOnFilterPopUpWindow(String filterName,String isSelectBoolean) {
		try {
			String xpathFilterValue=filterName+" #xpath=//div[text()='"+filterName+"']/preceding-sibling::div//input[@value='"+isSelectBoolean+"']";
			if(isElementPresent(xpathFilterValue)) {
				clickOnSpecialElement(xpathFilterValue);
			}
			else {
				if(isSelectBoolean=="true") {
					testStepInfo(filterName+ " checkbox is already unchecked");
				}
				else if(isSelectBoolean=="false") {
					testStepInfo(filterName+ " checkbox is already checked");
				}
				else {
					testStepFailed(filterName+" fail to display");
				}
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void enterQueryDetails(String fieldName, String inputData) {
		try {
			String fieldXpath = "" + fieldName + " Field Name#xpath=//label[normalize-space(text()) ='" + fieldName + "']/following-sibling::input";
			typeIn(fieldXpath, inputData);
		} catch (Exception e) {
			testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}
	}
	
	public void filterRevert(String expected, String loginIdFieldName, String loginId) {
		try {
			logout();
			login("ex12", "ex12");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");
			enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			clickOnTab("Supplier Access");
			clickOnFilter("Site Code");
			actionsOnFilterPopUpWindow("Select All", "");
			clickOn(filterOkButton);
			clickOnNonconformanceExistingRow("Site Code", expected, "reporting");
			clickOn(acLoginrowDelete);
			clickOn(saveButton);
			
		} catch (Exception e) {
			// TODO: handle exception
		}

	}
	
	
	public void acLogin(String expected, String loginIdFieldName, String loginId) {
		

		

		try {
		
		clickOn(addBtn);
		clickOnButton("Query");
		clickOnNonconformanceExistingRow("Site Code", expected, "supplierQuery");
		clickOn(queryOkBtn);
		if(isElementPresent(popupAcLogin)) {
			clickOn(popupOkAcLogin);
		}else {
			System.out.println("No dup found");
		}
		clickOnFilter("Site Code");
		actionsOnFilterPopUpWindow("Select All", "true");
		typeIn(field, expected);
		actionsOnFilterPopUpWindow(expected, "false");
		clickOn(filterOkButton);
		int index = getTableColumnIndexs("loginIdSupplierAccessGridContainer", table, tableHeader, "Default");
		String clickDefault = "Default chechbox#xpath=//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-row dx-data')]//td["+index+"]";
		clickOn(clickDefault);
		clickOnSpecialButton("Save");
		logout();
		login("presup1", "presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		waitTime(15);
		clickOn(plusButton);
		waitTime(4);
		clickOnNonconformanceExistingRow("NC Type", "VR", "NcTypeSelect");
		String value = getAttributeValue(siteCode, "disabled");
		
		if (value.contains("true")) {
			testStepPassed("The field is readonly");
			
		} else {
			testStepFailed("As per the requirement the field should be readonly but the field is editable");

		}
		}catch (Exception e) {
			e.getMessage();
		}
		finally {
			
		filterRevert(expected, loginIdFieldName, loginId);
			
		}
		
	}
	
	public void SelectLabelUIConfigurationMIcons(String table,String labelName,String iconName)
	{
		try {
		boolean labelconfirmation = false;
		boolean labelMandatoryStatus = false;
		String labelCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']";
		if(isElementPresent(labelCheck))
		{
			testStepPassed(""+labelName+" is Present");
			labelconfirmation = true;
		}
		else
		{
			testStepFailed("Label is missing");
		}
		if(labelconfirmation == true)
		{ //eye //active
			String labelMandatoryUnCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/div/i[contains(@class,'"+iconName+"') and contains (@class,'fa fa-"+iconName+" ng-scope inactive')]";
			String labelMandatoryCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/div/i[contains(@class,'"+iconName+"') and contains (@class,'fa fa-"+iconName+" ng-scope active')]";
			if(isElementPresent(labelMandatoryUnCheck))
			{
				labelMandatoryStatus = true;
			}
			else if(isElementPresent(labelMandatoryCheck)) {
				testStepInfo("Label Mandatory is Already Clicked");
			}
			else {
				testStepFailed("Label Icon is not Present");
			}
			if(labelMandatoryStatus == true)
			{
				clickOn(labelMandatoryUnCheck);
			}
		}
		}
		catch (Exception e) {
			testStepFailed("Failed in Selecting Mandatory Label Icon");
		}
	}
	
	public void deSelectLabelUIConfigurationMIcons(String table,String labelName,String iconName)
	{
		try {
		boolean labelconfirmation = false;
		boolean labelMandatoryStatusCheck = false;
		String labelCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']";
		if(isElementPresent(labelCheck))
		{
			testStepPassed(""+labelName+" is Present");
			labelconfirmation = true;
		}
		else
		{
			testStepFailed("Label is missing");
		}
		if(labelconfirmation == true)
		{ //eye //active
			String labelMandatoryUnCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/div/i[contains(@class,'"+iconName+"') and contains (@class,'fa fa-"+iconName+" ng-scope inactive')]";
			String labelMandatoryCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/div/i[contains(@class,'"+iconName+"') and contains (@class,'fa fa-"+iconName+" ng-scope active')]";
			if(isElementPresent(labelMandatoryUnCheck))
			{
				testStepInfo("Label Mandatory is Already UnClicked");
			}
			else if(isElementPresent(labelMandatoryCheck)) {
				labelMandatoryStatusCheck = true;
			}			else {
				testStepFailed("Label Icon is not Present");
			}
			if(labelMandatoryStatusCheck == true)
			{
				clickOn(labelMandatoryCheck);
			}
		}
		}
		catch (Exception e) {
			testStepFailed("Failed in UnSelecting Mandatory Label Icon");
		}
	}
	
	public void ncActionButtons(String buttonName) {
		try {
		 String actionButton = "Button Plus#xpath=//button[@class='btn ng-scope' and @title='"+buttonName+"']/i";
		 
		 if (isElementPresent(actionButton)) {
			 clickOn(actionButton);
			
		} else {
			testStepInfo(buttonName +" button not present");

		}
		}catch (Exception e) {
			e.getMessage();
		}
		 

	}
	

	public void createNcTypeIn(String id,String value) {
		String fieldLot = "#xpath=//input[@id='"+id+"']";
		try {
			if (isElementPresent(fieldLot)) {
				
				typeIn(fieldLot, value);
				
			} else {

			}
	
		} catch (Exception e) {
			e.getMessage();
		}

	}
	
	public void clickOnPopupSave() {
		try {
		if(isElementPresent(Nc_confirmation_save)) {
			clickOn(Nc_confirmation_save);
		}
		else {
			testStepInfo("Button not present");
		}
			
		}catch (Exception e) {
			e.getMessage();
		}

	}
	
	public void getTextNc(String title) {
		String value = "Xpath#xpath=//div[text()='"+title+"']";
		if (isElementPresent(value)) {
			testStepInfo(getText(value));
			
		} else {

		}

	}
	
	public void checkFieldMandatoryDiscrepency(String fieldName) {
		String fieldXpath = "#xpath=//div[@id='NCDiscrepancyParentId']//label[contains(text(),'" + fieldName
				+ "')]/parent::div/span[@class='required']";
		String field = "#xpath=//div[@id='NCIdentificationParentId']//label[contains(text(),'" + fieldName + "')]";
		try {

			if (isElementPresent(fieldXpath)) {
				testStepInfo("The " + fieldName + " field is mandatory");
			} else if (isElementPresent(field)) {
				testStepInfo("The " + fieldName + " field is optional");
			} else if (!isElementPresent(fieldXpath) && !isElementPresent(field)) {

				testStepFailed("No " + fieldName + " field may visible");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}

	}
	
	public void isEditable(String id, String field) {
		try {
			WebElement e = driver.findElementByXPath("//input[@id='" + id + "']");
			if (!e.getAttribute("readOnly").contains("true"))
				// if(!e.isEnabled())
				testStepPassed(field + " field is editable  ");
			else
				testStepFailed(field + " field is not editable  ");

		} catch (Exception e) {

			e.printStackTrace();
		}

	}
	
	
	public void promptDrawingNumberNc() {
		try {
			String nc_Drawingpromt="Checking prompt is available #xpath=//div[@id='warningMessNcIdent']//div[@class='modal-content']";
			if (isElementDisplayed(nc_Drawingpromt)) {
				testStepInfo("prompt is available");
				testStepFailed("prompt is available when the drawing number is disabled");
				
			} else {
				
				testStepInfo("No prompt is available");
				testStepPassed("No prompt is available");

			}
		} catch (Exception e) {
			// TODO: handle exception
		}
	}
	
	public void scrolldown() {
		try {
			JavascriptExecutor js = (JavascriptExecutor) driver;
			WebElement scrollBar = driver.findElement(By.xpath("//input[@id='ncDrawNum']"));
			js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
			
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

}
