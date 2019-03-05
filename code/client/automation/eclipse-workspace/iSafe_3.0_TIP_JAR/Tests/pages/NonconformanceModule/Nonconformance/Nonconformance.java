package pages.NonconformanceModule.Nonconformance;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;


public class Nonconformance extends ApplicationKeywords {

	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td";
	public static final String drp_nonConformanceCategory = "NonConformance Category Dropdown #xpath=(//div[@id='ncListNav']//div[contains(@*,'QBdropdown')]//select)[1]";
	private static final String yesButton = "Button Yes#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'Yes')]";
	private static final String noButton = "Button No#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'No')]";
	public static final String drp_nonConformanceCategory_SearchOptions = "NonConformance Category Search Options Dropdown #xpath=(//div[@id='ncListNav']//div[contains(@*,'QBdropdownOper')]//select)[1]";
	private static final String checkBox = "Check Box#xpath=//label[normalize-space()='Allow Creation of NC documents']//span[@class='dx-checkbox-icon']";
	private static final String plusButton = "Button Plus#xpath=//button[@class='btn ng-scope' and @title='New']/i";
	private static final String nonConformance_tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid')]";
	private static final String addbutton="NC add button #xpath=//button[@class='btn ng-scope' and @title='New']/i";
	private static final String PopOkbutton="Selecting ok button #xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']";
	private static final String quantitylot="Entering the quantity #xpath=//input[@id='ncLotQty']"; 
	private static final String NC_save="Save button #xpath=//div[@id='ncPageContainer']//div[@class='pull-right']//button[@title='Save']";
	private static final String Nc_confirmation_save="Saving #xpath=//div[@id='tracebility']//button[@title='Save']";
	private static final String dis_process="Id of #xpath=//select[@id='processCode']";
	private static final String defectcode="Id of #xpath=//select[@id='defectCode']";
	private static final String ncnumbertitle="Getting the Nc number #xpath=//div[@title='Status']/preceding-sibling::div[@class='blue-text ng-binding']";
	private static final String listmenu="Clicking on list tab #xpath=//li[@id='ncList']";
	private static final String thirddropdown="Selecitng the third drop down #xpath=//div[@id='queryFind']//input[@type='text']";
	private static final String Nc_summary="Updating summary #xpath=//textarea[@id='ncSummary']";
	private static final String qtylot="Entering the qty #xpath=//input[@id='lineQty']";
	private static final String modalId="checking whether modal box is displayed or not #xpath=//div[@id='tracebility']";
	private static final String PO_number_field_Overflow_in_NonConfirmance= "Overflow button #xpath=//label[text()='PO Number']//parent::div[@class='col-sm-12 has-feedback']//span[@style='pointer-events: auto;cursor:pointer;left: calc(100% - 46px)']//i[@class='fa fa-ellipsis-v']";
	private static final String query="clicking on query #xpath=//div[@id='poNumberQuery']//button[@title='Query']";
	private static final String Firstgridrow="Selecting the first row from the grid #xpath=//tr[contains(@class,'dx-data-row')][1]";
	private static final String queryOkbuton="clicking ok button #xpath=//div[@id='findPoNumberQueryResult']//div[text()='Ok']";
	private static final String sietcode="Getting the value #xpath=//select[@id='siteCode' and @disabled='disabled']";
	private static final String CreateNC_popupOkBtn = "Create NC Ok button#xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']";
	private static final String saveButton = "Button Save#xpath=//button[@title='Save' and @class='btn']";
	public  static final String nc_Popup_Ok_Button = "Ok button#xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']/button[text()='Ok']";
	private static final String droplocation = "Drop location#xpath=//div[@class='tipitem ng-pristine ng-untouched ng-valid ng-isolate-scope ui-sortable ng-not-empty']";
	private static final String Processcode = "Process code#xpath=//div[@class='col-sm-12 has-feedback']/label[text()='Process Code']";
	private static final String Saveconfiguration_btn = "Saveconfiguration_btn#xpath=//button[text()='Save Configuration']";
	private static final String Save_btn = "Save button in pop up#xpath=//div[text()='Yes']//parent::button[@data-dismiss='modal']";
	private static final String location = "location#xpath=//div[@class='tipitem margin-betn-divs ng-pristine ng-untouched ng-valid ng-isolate-scope ui-sortable ng-not-empty'][1]";
	private static final String lockIcon = "lock icon#xpath=//label[text()='PO Number']//parent::div[@class='col-sm-12 has-feedback']//child::div[@class='ng-scope']//child::i[@title='Locked - Locked Parameter']";
	private static final String New_NC_btn = "New button in NonConfirmance#xpath=//i[@class='glyphicon glyphicon-plus noMargin']//parent::button[@class='btn ng-scope']";
	private static final String NC_tytpe = "NC type in NonConfirmance#xpath=//table//tbody//tr//td[text()='VR']";
	private static final String OK_btn = "OK button in NonConfirmance#xpath=//button[@ng-click='vm.ncTypeSelectCancelClick()']//following-sibling::button[text()='Ok']";
	private static final String Releasenumber_txt = "Release number field value in NonConfirmance#xpath=//input[@id='releaseNum']";
	private static final String POnumberField_DotsIcon = "PO number field dots icon in NonConfirmance#xpath=//label[text()='PO Number']//parent::div[@class='col-sm-12 has-feedback']//span[@style='pointer-events: auto;cursor:pointer;left: calc(100% - 46px)']//i[@class='fa fa-ellipsis-v']";
	private static final String Query_btn = "Query button  in NonConfirmance#xpath=//div[@id='poNumberQuery']//button[@title='Query']";
	private static final String Po_number = "PONumber in Find Po Numberpopup#xpath=//table//tbody//tr//td[text()='18551']";
	private static final String OK_btn_FindPO = "OK button  in  Find Po Numberpopup#xpath=//div[@id='poNumberQuery']//button[@title='Ok']";
	private static final String Save_NC_btn = "Save button in NonConfirmance#xpath=//i[@class='glyphicon glyphicon-ok noMargin']//parent::button[@class='btn ng-scope']";
	
	
	String Nc_number;
	String value;
	String Sitecode;

	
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
		
		waitTime(8);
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
		try {
		String btn_tabName = "" + textName + " Tab name#xpath=//select[@id='defectCode']//option[@label='" + textName
				+ "']";
		clickOn(btn_tabName);
	}catch(Exception e) {
		testStepFailed("Click on button["+ textName +"]");

	}
		}

	public void clickOnDispositiomDrop(String textName) {
		try {
		String btn_tabName = "" + textName + " Tab name#xpath=//select[@id='disposition']//option[@label='" + textName
				+ "']";
		clickOn(btn_tabName);
	
	}catch(Exception e) {
		testStepFailed("Click on button["+ textName +"]");

	}
	}
	
	public void clickOnProcessCodeDrop(String textName) {
		try {
		String btn_tabName = "" + textName + " Tab name#xpath=//select[@id='processCode']//option[@label='" + textName
				+ "']";
		clickOn(btn_tabName);
	
	}catch(Exception e) {
		testStepFailed("Click on button["+ textName +"]");

	}
	}
	
	public void clickOnPlusInNc() {

		String buttonXpath = " Button#xpath=//div[@id='NCDiscrepancyParentId']//button[@ng-click='vm.clickAdd()']";
		if(isElementDisplayed(buttonXpath))
		{
			clickOn(buttonXpath);
			testStepPassed("button is clicked");
		}
		else {
			testStepFailed(" button is not clicked");
		}

	}
	
	public void LetterGetText(String id) {
		try {
		String txt=driver.findElement(By.xpath("//input[@id='"+id+"']")).getText();
		testStepInfo(txt);
		//waitTime(1);
		}catch (Exception e) {

			e.printStackTrace();
		}

	}
	public void letterDropdown(String id,String text) {
		try {
		String letterDropdown="Letter Dropdown#xpath=//div[@id='"+id+"']//select[contains(@class,'form-control')]/option[text()='"+text+"']";
		
		if (isElementPresent(letterDropdown)) {
			testStepPassed("Dropdown is present");
			clickOn(letterDropdown);
			
		} else {
			testStepFailed("Dropdown is not present");

		}
		}catch (Exception e) {
			testStepFailed(e.getMessage());

		}

	}
	
	
	
	public void clickOnSelectLetterDropdown(String option) {
		try {
			String txt = "Dropdown Box#xpath=//option[@label='"+option+"'] is present";
			testStepInfo(txt);
		}
		catch(Exception e) {
			e.printStackTrace();
		}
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

	public void clickOnRIconInDraw(String buttonName) {
		try {
			String buttonXpath = "" + buttonName + " RadioButton#xpath=(//i[@title='Required - Required Parameter'])[6]";
			if (isElementDisplayed(buttonXpath)) {
				clickOn(buttonXpath);
			} else {
				testStepFailed("[" + buttonName + "]  button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Click on button [" + buttonName + "]");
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
		String fieldXpath = "#xpath=//div[@id='NCIdentificationParentId']//label[contains(text(),'"+fieldName+"')]/parent::div/span[@class='required']";
		String field = "#xpath=//div[@id='NCIdentificationParentId']//label[contains(text(),'"+fieldName+"')]";
	try {
		
		if(isElementPresent(fieldXpath)) {
			testStepInfo("The "+fieldName+" field is mandatory");
		}
		else if(isElementPresent(field)) {
			testStepInfo("The "+fieldName+" field is optional");
		}
		else if(!isElementPresent(fieldXpath) && !isElementPresent(field)) {
			
			testStepFailed("No "+fieldName+" field may visible");
		}
	}
	catch(Exception e) {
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
			WebElement scrollBar = driver
					.findElement(By.xpath("//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']"));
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
			WebElement scrollBar = driver
					.findElement(By.xpath("//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']"));
			js.executeScript("arguments[0].scrollIntoView;", scrollBar);
			clickOn(CreateNC_popupOkBtn);
			checkFieldMandatory("NC Summary");
			
			
			
			
			
			
		} catch (Exception e) {
			// TODO: handle exception
		}
		

	}
	
	
	//IconName = Eye
		//Label Name = SupplierName
		//Table  = Quantity
		public void setLabelVerifications(String table,String labelName,String iconName)
		{
			String statusOfIcon = "inactive";
			boolean labelconfirmation = false;
			boolean labelMandatoryConfiramation = false;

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
			if(labelconfirmation = true)
			{                                                       																																				//eye                       		//active
				String labelMandatoryCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/div/i[contains(@class,'"+iconName+"') and contains (@class,'fa fa-"+iconName+" ng-scope "+statusOfIcon+"')]";
				if(isElementPresent(labelMandatoryCheck))
				{
					labelMandatoryConfiramation = true;
				}
				else {
					testStepFailed("Mandatory Icon is not Present");
				}
				if(labelMandatoryConfiramation = false)
				{
					clickOn(labelMandatoryCheck);
				}

			}
		}


	
		//Example
		//IconName = Eye
		//Label Name = SupplierName
		//Table  = Quantity
		public void CheckLabelMandatoryandVerifications(String table,String labelName,String iconName)
		{
			String statusOfIcon = "inactive";
			boolean labelconfirmation = false;
			boolean labelMandatoryConfiramation = false;
			try {

			String labelCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']";

			if(isElementPresent(labelCheck))
			{
				testStepPassed(""+labelName+ " is Present");
				labelconfirmation = true;
			}
			else
			{
				testStepFailed("Label is missing");
			}
			if(labelconfirmation = true)
			{                                                       																																				//eye                       		//active
				String labelMandatoryCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/div/i[contains(@class,'"+iconName+"') and contains (@class,'fa fa-"+iconName+" ng-scope "+statusOfIcon+"')]";
				if(isElementPresent(labelMandatoryCheck))
				{
					labelMandatoryConfiramation = true;
					clickOn(labelMandatoryCheck);
					testStepPassed("Succesfully clicked the Mandatory Icon");
				}
				else {
					testStepFailed("Mandatory Icon is not Present");
				}
				if(labelMandatoryConfiramation = false)
				{
					clickOn(labelMandatoryCheck);
					testStepPassed("Succesfully clicked the Mandatory Icon");
				}
			}
			}
			catch (Exception e) {
			testStepFailed("Failed to Check the Mandatory Label Icons");
			}
		}
		
		public void clickOnSubTab(String tabTitle) {
			try {
				String btn_tabName = "" + tabTitle + " Tab name#xpath=//a[@title='" + tabTitle + "']";
				if(isElementPresent(btn_tabName)) {
					clickOn(btn_tabName);
				}
				else {
					testStepFailed("\""+tabTitle+"\" menu failed to display");
				}
			}
			catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			
		}
		
		public void clickOnCheckBoxCodeUsage(String checkboxText) {
			try {
					String btn_tabName = "Tab name#xpath=//div[@class='col-md-12 col-sm-12']//label[text()='"+ checkboxText+"']//..//input";
					if(!isCheckBoxSelected(btn_tabName)) {
						
					clickOn(btn_tabName);
					
					}else {
						
						testStepInfo("Checkbox is already selected");
					}
			
		}catch(Exception e) {
			e.getMessage();
			
		}
			
			
		}
		
		public void clickOnTestPlanningCheckBox(String checkboxText) {
			try {
					String btn_tabName = "Tab name #xpath= //input[@id='activateTaskPlanningDis']";
					if(!isCheckBoxSelected(btn_tabName)) {
						
					clickOn(btn_tabName);
					
					}else {
						
						testStepInfo("Checkbox is already selected");
					}
			
		}catch(Exception e) {
			e.getMessage();
			
		}
			
			
		}
		
		public void clickOnSpecialButton(String btnName) {
			String saveButton = "Button Save#xpath=//button[@title='"+btnName+"' and @class='btn']";
			if (isElementPresent(saveButton)) {
				
				clickOn(saveButton);
				
			} else {
				
				testStepInfo(btnName +" button not present");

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
			//clickOn(CreateNC_popupOkBtn);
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
			}catch (Exception e) {
				e.getMessage();
			}
		}

public void clickOnDropdownBox(String id) {
	try {
		String dropdownXpath = "Dropdown Box#xpath=//select[@id='"+id+"']";
		clickOn(dropdownXpath);
	}
	catch(Exception e) {
		e.printStackTrace();
	}

}
public void selectDropdownValueinNonconformance(String id, String fieldName) {

	try {
		String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//select[@id='"+id+"']/option[text()='"+fieldName+"']";
		clickOn(dropdownXpath);
	}
	catch(Exception e) {
		e.printStackTrace();
	}

}
public void clickOnDropdownBoxInNC(String option) {
	try {
		String dropdownXpath = "Dropdown Box#xpath=//option[@label='"+option+"'] is present";
		clickOn(dropdownXpath);
	}
	catch(Exception e) {
		e.printStackTrace();
	}
}

public void isButtonDisabled(String btn) {
	try {
	
	
		String status="true";
		WebElement plus = findWebElement(btn);
		String plsBtn = plus.getAttribute("disabled");
		if(plsBtn!=null || plsBtn.equals(status) ) {
			testStepPassed("Button is disabled");
			
		}
			else {
				testStepFailed("Button is not disabled");
			}
	}catch (Exception e) {
		e.printStackTrace();
	}	

		}


public void addQueryPersonDetails(String fieldName,String loginId) {
	try {
		String radioButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//label[@title='Person']/input";
		String btn_ok = "OkButton#xpath=//div[@id='findAssigneeQueryResult']/div/div/button[@title='Ok']";
		String fieldXpath = "" + fieldName + " Field Name#xpath=//label[normalize-space(text()) ='LogIn Id']/../following::div/input[@ng-model='vm.assigneeFindForm.loginId']";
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

public void verifyDataAddedNotInGrid1(String headerName, String expectedResult, String id) {
	//String columnField = null;
	String actualResult = null;
	//int rowindex=1;
	String table = "Table#xpath=//div[@id='"+id+"']";
	try {
		int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
		int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
		List<WebElement> tableRows = getTableRows(table, tableRow);
		if(!tableRows.isEmpty()) {
			for (WebElement tableRow : tableRows) {
				//columnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
				actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
				if(actualResult.equals("")) {
					
					testStepPassed("Cancelled data not present in grid containing table");
				}
				else {
					testStepFailed("Canceled data present in grid containing table");
				}
					
			}
		}
	}
	catch(Exception e) {
		e.printStackTrace();
	}
}

public void verifyDataAddedNotInGrid(String headerName, String expectedResult, String id) {
	//String columnField = null;
	String actualResult = null;
	String table = "Table#xpath=//div[@id='"+id+"']";
	try {
		int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
		int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
		List<WebElement> tableRows = getTableRows(table, tableRow);
		if(!tableRows.isEmpty()) {
			for (WebElement tableRow : tableRows) {
				//columnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
				actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
				if(actualResult.equals("")) {
					
					testStepPassed("Cancelled data not present in grid containing table");
				}
				else {
					testStepFailed("Canceled data present in grid containing table");
				}
					
			}
		}
	}
	catch(Exception e) {
		e.printStackTrace();
	}
}


public void verifyPopUp(String popupButtons, String data)
{
	 
	 
		 String popupButton = "Popup Ok button#xpath=//div[@id='infoMess']/div/div/div[@class='modal-body ng-binding']/following::button[@title='" + popupButtons + "']";
			
			String actualResult = null;
			try {

				WebElement popup = driver.findElement(By.xpath("//div[@id='infoMess']/div/div/div[@class='modal-body ng-binding']"));
				actualResult = popup.getText().trim();
				if (actualResult.equalsIgnoreCase(data)) {
					clickOn(popupButton);
					testStepPassed("Popup displayed when user select Mark not Applicable button in Approvals Tab ");
				} else {
					testStepPassed("Popup not displayed when user select Mark not Applicable button in Approvals Tab");
				} 
	 }
	 catch(Exception e)
	 {
		 System.out.println(e);
		 
	 }
}


public void nCAddtionCheckWithLogin(String headerName, String expectedResult , String id ) {
	
	try {
		
		waitTime(6);
		clickOn(addbutton);
		waitTime(3);
		clickOnNonconformanceExistingRow(headerName, expectedResult, id);
	//	clickOn(PopOkbutton);
	
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}


public void clickOnFindSuplierOkButton(String buttonName) {
	try {
		String buttonXpath = "" + buttonName + " (//button[@title='"+buttonName+"'])[4]";
		if (isElementDisplayed(buttonXpath)) {
			clickOn(buttonXpath);
		} else {
			testStepFailed("[" + buttonName + "] button is not available");
		}
	} catch (Exception e) {
		testStepFailed("Click on button [" + buttonName + "]");
	}

}


public void clickOnNCSetupOkButton(String buttonName) {
	try {
		String buttonXpath = "" + buttonName + "(//button[text()='"+buttonName+"'])[5]";
		if (isElementDisplayed(buttonXpath)) {
			clickOn(buttonXpath);
		} else {
			testStepFailed("[" + buttonName + "] button is not available");
		}
	} catch (Exception e) {
		testStepFailed("Click on button [" + buttonName + "]");
	}

}



public void identification() {
	
	try {
		waitTime(3);

		
		typeIn(quantitylot, "1");
		clickOn(NC_save);

		waitTime(10);
		if (isElementDisplayed(modalId)) {
			
			System.out.println("Modal box is present and saved");
			testStepPassed("Modal box is present");
			clickOn(Nc_confirmation_save);
			
		} else {

			System.out.println("No modalbox present");
			testStepFailed("No modal box present");
		}
		
		
/*		if(isElementDisplayed("#xpath=//label[@title='Not Traceable']")) 
		{
			if(driver.findElement(By.xpath("//div[@class='modal-content']//div[@class='col-sm-12 '][3]/input")).isSelected()) {*/
				
/*			}
			
			else
			{
				driver.findElement(By.xpath("//div[@class='modal-content']//div[@class='col-sm-12 '][3]/input")).click();
				clickOn(Nc_confirmation_save);
			}
			
		
		}*/
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}


public void disperency() {
	
	try {
		
		waitTime(3);

		
		String processcode="id of #xpath=//select[@id='processCode']/option[text()='NO AM - ']";
		clickOn(processcode);

		
		
		String defectcode="id of #xpath=//select[@id='defectCode']/option[text()='SN - ']";
		clickOn(defectcode);

		typeIn(qtylot, "1");
		clickOn(NC_save);
		Nc_number=getText(ncnumbertitle);
		System.out.println(Nc_number);
		clickOn(listmenu);
		
		
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}


public void updationAndVerification(String loginId ) {
	try {
		
		waitTime(3);

		typeIn(Nc_summary, "test12");
		
		String  author= "#xpath=//input[@id='ncInspector' and @readonly='readonly']";
		String a=getAttributeValue(author, "value");
		System.out.println(a);
		
		if (a.equals(loginId)) {
			
			System.out.println("Both are same id");
			testStepPassed("Login id are same");
			
		} else {

			System.out.println("Login id isnt matched");
			testStepFailed("Login id isnt matched");
		}
		
		clickOn(NC_save);

	} catch (Exception e) {
		e.printStackTrace();
	}
}

public void thirddropdown() {
	try {
		waitTime(3);

		
		typeIn(thirddropdown, Nc_number);
		
	} catch (Exception e) {
		
	}
}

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


public void clickOnNcTypeOkButton(String buttonName) {
	try {
		String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/parent::div/div[@class='modal-footer']/button[text()='"+buttonName+"']";
		if (isElementDisplayed(buttonXpath)) {
			clickOn(buttonXpath);
		} else {
			testStepFailed("[" + buttonName + "] button is not available");
		}
	} catch (Exception e) {
		testStepFailed("Click on button [" + buttonName + "]");
	}

}

public void clickOnNcCheck(String buttonName) {
	try {
		String buttonXpath = "" + buttonName + " Button#xpath=(//button[normalize-space(text())='" + buttonName + "'])[20]";
		if (isElementDisplayed(buttonXpath)) {
			clickOn(buttonXpath);
		} else {
			testStepFailed("[" + buttonName + "] button is not available");
		}
	} catch (Exception e) {
		testStepFailed("Click on button [" + buttonName + "]");
	}

}

public void prompt_Check() {
	try {
		
		if(driver.findElement(By.xpath("//input[@id='promptForTraceability']")).isEnabled()) {
			System.out.println("Checkbox is selected");
			testStepPassed("Already selected");
			
		}
		
		else
		{
			System.out.println("checkBox is not selected");
			testStepFailed("Checkbox is not selected");
		}
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}

public void TypeInt_CheckBox() {
	try {
		
		if(driver.findElement(By.xpath("//input[@id='appliesToPs']")).isEnabled()) {
			System.out.println("Checkbox is selected");
			testStepPassed("Already selected");
			
		}
		
		else
		{
			System.out.println("checkBox is not selected");
			testStepFailed("Checkbox is not selected");
			String click="#xpath=//input[@id='appliesToPs']";
			clickOn(click);
		}
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}

public void promptdisable_Check() {
	try {
		
		if(driver.findElement(By.xpath("//input[@id='promptForTraceability']")).isEnabled()) {
			driver.findElement(By.xpath("//input[@id='promptForTraceability']")).click();
			testStepPassed("not  selected");
			String f= "Save #xpath=//div[@id='pageContent']//div[@class='pull-right']//button[@title='Save']";
			clickOn(f);
		}
		
		else
		{
			System.out.println("checkBox is  selected");
			testStepFailed("Checkbox is  selected");
		}
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}



public void nc_Creation() {
	
	try {
		waitTime(3);

		
		typeIn(quantitylot, "1");
		clickOn(NC_save);
		
		if (!isElementDisplayed(modalId)) { 
			 
			System.out.println("Modal box is not present");
			testStepPassed("Modal box is not present");
			
			
		} else {

			System.out.println(" modalbox present");
			testStepFailed(" modal box present");
		}
		
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}


public void poNumber(String loginid) {
	try {
		
		clickOn(PO_number_field_Overflow_in_NonConfirmance);
		clickOn(query);
		
		 List<WebElement> rowcount =driver.findElements(By.xpath("//table[@class='dx-datagrid-table dx-datagrid-table-fixed']//tr[contains(@class,'dx-data-row')]"));
		 int countrows = rowcount.size();
		 
		 if(countrows>0) {
			 clickOn(Firstgridrow);
			 clickOn(queryOkbuton);
		 }
		 
		 else
		 {
			 testStepFailed("No data to select");
		 }
		 
		
				Sitecode= getAttributeValue(sietcode, "value");
				System.out.println(Sitecode.substring(Sitecode.length()-(Sitecode.length()-7), Sitecode.length()));
				
				if (Sitecode.substring(Sitecode.length()-(Sitecode.length()-7), Sitecode.length()).equals(value)) {
					System.out.println("Site code is non editable");
					testStepPassed("The loggged in user is same and site code is non editable");
					
				} else {

					System.out.println("Site code is editable");
					testStepFailed("Site code is editable");
				}
				
		
		
		String number="Getting value #xpath=//input[@id='ncLn']"; 
		String Po_Line_number= getAttributeValue(number, "value");
		System.out.println(Po_Line_number);
		testStepInfo("Po Line number is fetched");
		
		
		String R_number="Getting value #xpath=//input[@id='releaseNum']"; 
		String release_Number= getAttributeValue(R_number, "value");
		System.out.println(release_Number);
		testStepInfo("Release Number is fetched");
		
		typeIn(R_number, "34");
		typeIn(quantitylot, "1");
		System.out.println(release_Number);
	
	
		
		clickOn(NC_save);
		waitTime(10);
		if (isElementDisplayed(modalId)) {
			
			System.out.println("Modal box is present and saved");
			testStepPassed("Modal box is present");
			clickOn(Nc_confirmation_save);
			
		} else {

			System.out.println("No modalbox present");
			testStepFailed("No modal box present");
		}
		
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}

public void supplierValue() {
	
	try {
		
		 List<WebElement> rowcount =driver.findElements(By.xpath("//table[@class='dx-datagrid-table dx-datagrid-table-fixed']//tr[contains(@class,'dx-data-row')]"));
		 int countrows = rowcount.size();
		 
		 if (countrows>0) {
			 String first_Selection ="Selecting the row #xpath=//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-data-row')]/td[text()='SANTA CLARA-ERS']";
			value= getText(first_Selection);
			System.out.println(value);
			
		} else {
			testStepFailed("There is no data in the grid");
			
		}
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}

public void	CreateNewNC_VerifyNCType(String ExpectedNCType){
	try {
		
		if(isElementPresent(New_NC_btn)){
			clickOn(New_NC_btn);
			testStepPassed("Click on New NC button is  performed");
			waitForElement(NC_tytpe);
			clickOn(NC_tytpe);
			String NCType = getText(NC_tytpe);
			
			if(NCType.equals(ExpectedNCType)) {
				 testStepPassed("Sucessfully verified the NCType "+NCType);
			 }
			 else {
				 testStepFailed("Expected NCType is not displayed "+NCType);
			 }
			
			clickOnSpecialElement(OK_btn);
		}
		
			else {
				testStepFailed("Click on New NC button is Failed");
			}
		}catch (Exception e) {
			e.printStackTrace();
		}

}

public void typeInSummaryBox(String id, String fieldValue){
	String summaryBox = "Summary textBox#xpath=//textarea[@id='"+id+"']";
	try {
		typeIn(summaryBox, fieldValue);
	}
	catch(Exception e) {
		e.printStackTrace();
	}
	
}

public void clickOnNcPopupOkButton(){
	
	try {
		clickOn(nc_Popup_Ok_Button);
	}
	catch(Exception e) {
		e.printStackTrace();
	}
	
}

public void insertOrDeleteButton(String action) {
	try {
		String btn_deleteYes = "Delete Yes#xpath=//span[text()='Yes']";
		String addDeleteButton = "Add Button#xpath=//span[@class='glyphicon glyphicon-"+action+"']";
		clickOn(addDeleteButton);
		if(action.equalsIgnoreCase("minus")) {
			clickOn(btn_deleteYes);
		}else {
			writeToLogFile("INFO", "Inserted Row");
		}
	}
	catch (Exception e) {
		e.printStackTrace();
	}		
}

public void NC_clickonTabs(String tab) {
	try {
	
		String tabname="Tab Text#xpath=//a[@title='"+tab+"']";
			if(isElementPresent(tabname)) {
		clickOnSpecialElement(tabname);
		testStepPassed(tabname+"tab is present");
	}
		else {
			testStepFailed(tabname+"tab is not present");
		}
	}catch (Exception e) {
		e.printStackTrace();
	}
}

public void DragandDrop() {
	try {
	
	
	if(isElementPresent(Processcode)) {
		dragAndDrop(Processcode, droplocation);
		testStepPassed("Drag and drop performed");
	}
		else {
			testStepFailed("Drag and drop not performed");
		}
	}catch (Exception e) {
		e.printStackTrace();
	}
}

public void SaveConfigurationButton() {
	try {
	
	
	if(isElementPresent(Saveconfiguration_btn)) {
		clickOnSpecialElement(Saveconfiguration_btn);
		//clickOn(Saveconfiguration_btn);
		testStepPassed("Button is present");
	}
		else {
			testStepFailed("Button is not present");
		}
	}catch (Exception e) {
		e.printStackTrace();
	}

}

public void VerifyElement() {
	 try {
		 if(isElementPresent(Processcode)) {
			 testStepFailed("Verification Sucessfull");
		 }
		 else {
			 testStepFailed("Verification Un-Sucessfull");
		 }
	 }
	 catch(Exception e) {
		e.printStackTrace();
	 }
		
	}
public void clickOnCheckBoxTypeIn(String tabName, String checkBox) {
	try {
		String btn_tabName = "" + checkBox + " Tab name#xpath=//input[@id='"+tabName+"']";
		if(isElementPresent(btn_tabName)) {
			clickOn(btn_tabName);
		}
		else {
			testStepFailed("\""+checkBox+"\" menu failed to display");
		}
	}
	catch (Exception e) {
		// TODO: handle exception
		e.printStackTrace();
	}
	
}

public void clickOnNCPopupSaveBtn(){
	
	try {
		if(isElementPresent(Save_btn)) {
		clickOn(Save_btn);
		testStepPassed("Sucessfully clicked on save btn in pop up");
	}
		else {
			testStepFailed("Faile dto click on save button in pop up");
		}
	}
	
	catch(Exception e) {
		e.printStackTrace();
	}
	
}


public void DragandDropRevert() {
	try {
	
	
	if(isElementPresent(Processcode)) {
		dragAndDrop(Processcode, location);
		testStepPassed("Drag and drop performed");
	}
		else {
			testStepFailed("Drag and drop not performed");
		}
	}catch (Exception e) {
		e.printStackTrace();
	}
}

public void LockIconstatus() {
	//	getAttributeValue(lockIcon,class);
		String LockIcon_status=getAttributeValue(lockIcon,"class");
		if(LockIcon_status.contains("inactive")) {
			testStepInfo("PO Number field Lock icon status is Inactive");
		}
		else {
			clickOn(lockIcon);
			SaveConfigurationButton();
		}
	}

public void CreateNewNC() {

	try {
		if(isElementPresent(New_NC_btn)){
			clickOn(New_NC_btn);
			testStepPassed("Click on New NC button is  performed");
			waitForElement(NC_tytpe);
			clickOn(NC_tytpe);
			clickOnSpecialElement(OK_btn);
		}
			else {
				testStepFailed("Click on New NC button is Failed");
			}
		}catch (Exception e) {
			e.printStackTrace();
		}
	
}

public void SelectPONumber() {
	clickOn(POnumberField_DotsIcon);
	clickOn(Query_btn);
	clickOn(Po_number);
	clickOn(OK_btn_FindPO);
//	clickOn(Save_NC_btn);
	
	
}

public void ReleaseNumberValidation() {
	try {
		

	String releasenumber =getAttributeValue(Releasenumber_txt, "value");
	int Releasenum=Integer.parseInt(releasenumber);
	 if(Releasenum==0) {
	    testStepPassed("The Default value in release number field is "+Releasenum);
	 }
	 else {
		testStepFailed("The Default value in release number field is "+Releasenum);
	 }
}
	catch(Exception e) {
     e.printStackTrace();
}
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
				ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
				actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
				if(!actualResult.contains(" ")) 		 {
					clickOn(ColumnField);
					clickOn(ColumnField);
					testStepPassed("new data with field "+headerName+"is dispalyed");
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
public void clickOnCheckBoxTypeInt(String checkboxText) {
	try {
			String btn_tabName = "Tab name#xpath=//label[text()='"+checkboxText+"']//..";
			if(!isCheckBoxSelected(btn_tabName)) {
				
				clickOn(btn_tabName);
			
			}else {
				
				testStepInfo("Checkbox is selected already");
			}
	
}catch(Exception e) {
	e.getMessage();
	
}
}
public void LockPoNumberField() {
	//	getAttributeValue(lockIcon,class);
		String LockIcon_status=getAttributeValue(lockIcon,"class");
		if(LockIcon_status.contains("inactive")) {
			clickOn(lockIcon);
			
			testStepInfo("PO Number field is locked");
		}
		else if(LockIcon_status.contains("active")) {
			
			
			testStepInfo("PO Number field is locked");
		}
		else {
			testStepFailed("Test Step Failed:: Po Number field is not there");
			
		}
	}



}



