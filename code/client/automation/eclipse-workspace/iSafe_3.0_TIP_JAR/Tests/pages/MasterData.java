package pages;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.Select;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class MasterData extends ApplicationKeywords {

	//[Start]: Field names
	public static final String actionCodeField = "Action Code";
	public static final String descriptionField = "Description";
	public static final String binLocationCodeField = "Bin Location Code";
	public static final String causeCodeField = "Cause Code";
	public static final String commodityCodeField = "Commodity Code";
	public static final String complaintCodeField = "Complaint Code";
	public static final String correctiveActionCodeField = "Corrective Action Code";
	public static final String classificationCodeField = "Classification Code";
	public static final String criteriaStatusField = "Criteria Status";
	public static final String defectCodeField = "Defect Code";
	public static final String defectLocationField = "Defect Location";
	public static final String designAuthorityField = "Design Authority";
	public static final String factoryCodeField = "Factory Code";
	public static final String findingCodeField = "Finding Code";
	public static final String fracasIdentifierField = "FRACAS Identifier";
	public static final String locationCodeField = "Location Code";
	public static final String machineField = "Machine";
	public static final String approvalTypeField = "Approval Type";
	public static final String partCriticalityCodeField = "Part Criticality Code";
	public static final String partGroupField = "Part Group";
	public static final String processCodeField = "Process Code";
	public static final String productGroupField = "Product Group";
	public static final String productSubgroupField = "Product Subgroup";
	public static final String programCodeField = "Program Code";
	public static final String planningTypeField = "Planning Type";
	//[End]: Field names

	//[Start]: Button names
	public static final String newButton = "New";
	public static final String saveButton = "Save";
	public static final String deleteButton = "Delete";
	public static final String yesButton = "Yes";
	public static final String okButton = "Ok";
	public static final String clearButton = "Clear";
	public static final String reactivateButton = "Reactivate";
	//[End]: Button names

	//[Start]: Tab names
	public static final String queryTab = "Query";
	public static final String listTab = "List";
	public static final String actionTab = "Action";
	public static final String binLocationTab = "Bin Location";
	public static final String causeCodeTab = "Cause Code";
	public static final String formViewTab = "Form View";
	public static final String complaintCodeTab = "Complaint Code";
	public static final String correctiveActionCodeTab = "Corrective Action Code";
	public static final String criteriaStatusTab = "Criteria Status";
	public static final String defectCodeTab = "Defect Code";
	public static final String defectLocationTab = "Defect Location";
	public static final String designAuthorityTab = "Design Authority";
	public static final String findingCodeTab = "Finding Code";
	public static final String fracasIdentifierTab = "FRACAS Identifier";
	public static final String locationCodeTab = "Location Code";
	public static final String approvalTypeTab = "Approval Type";
	public static final String partCriticalityCodeTab = "Part Criticality Code";
	public static final String partGroupTab = "Part Group";
	public static final String processCodeTab = "Process Code";
	public static final String productGroupTab = "Product Group";
	public static final String productSubgroupTab = "Product Subgroup";
	public static final String programCodeTab = "Program Code";
	public static final String planningTypeTab = "Planning Type";
	//[End]: Tab names

	//[Start]: Grid Column names
	public static final String actionCodeColumn = "Action Code";
	public static final String descriptionColumn = "Description";
	public static final String binLocationColumn = "Bin Location";
	public static final String causeCodeColumn = "Cause Code";
	public static final String commodityCodeColumn = "Commodity Code";
	public static final String complaintCodeColumn = "Complaint Code";
	public static final String correctiveActionCodeColumn = "Corrective Action Code";
	public static final String classificationCodeColumn = "Classification Code";
	public static final String criteriaStatusColumn = "Criteria Status";
	public static final String defectCodeColumn = "Defect Code";
	public static final String defectLocationColumn = "Defect Location";
	public static final String designAuthorityColumn = "Design Authority";
	public static final String factoryCodeColumn = "Factory Code";
	public static final String findingCodeColumn = "Finding Code";
	public static final String fracasIdentifierColumn = "FRACAS Identifier";
	public static final String locationCodeColumn = "Location Code";
	public static final String machineColumn = "Machine";
	public static final String approvalTypeColumn = "Approval Type";
	public static final String partCriticalityColumn = "Part Criticality";
	public static final String partGroupColumn = "Part Group";
	public static final String processCodeColumn = "Process Code";
	public static final String productGroupColumn = "Product Group";
	public static final String productSubgroupColumn = "Product Subgroup";
	public static final String programCodeColumn = "Program Code";
	public static final String planningTypeColumn = "Planning Type";
	//[End]: Grid Column names

	//[Start]: Checkbox names
	public static final String activeCheckbox = "Active";
	//[End]: Checkbox names

	//[Start]: Pop up text
	public static final String deleteRecordPopup = "Delete Record?";
	public static final String reactivatePopup = "This code is currently inactive. Would you like to reactivate?";
	public static final String areYouSureDeletePopup = "Are you sure you wish to delete the selected record?";
	//[End]: Pop up text

	private static final String table = "Table#xpath=//tipgrid";
	private static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-treelist-headers']//tr//td";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String tableColumnData = "Table Column Data#xpath=//div[@class='dx-scrollable-wrapper']//tr//td";
	private static final String Plus_icon = "Plus icon in processcode page#xpath=//button[@title='New']//i[@class='glyphicon glyphicon-plus noMargin']";
	private static final String deleteIcon = "Delete icon in Master Data Page#xpath=//button[@title='Delete']//i[@class='glyphicon glyphicon-minus noMargin']";
	private static final String Save_icon = "Save icon in processcode page#xpath=//button[@title='Save']//i[@class='glyphicon glyphicon-ok noMargin']";
	private static final String ModuleDropdown = "Module dropdown#xpath=//label[normalize-space()='Module']/../following-sibling::div//select[@class='form-control ng-pristine ng-untouched ng-valid ng-empty']";
	private static final String DefaultAllDropdown = "DefaultAll dropdown#xpath=//button[normalize-space()='Default All']/../following-sibling::div//select";
	private static final String warehouseTableHeader = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td[@role='columnheader']";
	private static final String Part_Number_Field = "Query page Part Number field#xpath=//input[@ng-model='vm.itemmasterdomain.queryObj.partNumber']";
	private static final String TraceBy_CheckBox = "Query page checkbox#xpath=//div[@id='itemMasterPartNumber']//input[@ng-model='vm.itemMasterRecord.traceBy";
	private static final String itemCountFromTable = "Count the items from table#xpath=//div[@id='mdDefectCodeToDefectRelationGridListContainer']//div[@class='dx-datagrid-content']/table/tbody/tr";
	private static final String defectCodeFieldLocator = "Defect Code field#xpath=//div[@id='mdDefectCodeToDefectRelationGridListContainer']//div[@class='dx-datagrid-content']/table/tbody/tr/td/i/..";
	private static final String defectCodeTextInputField = "Defect Code Input field#xpath=//div[@id='mdDefectCodeToDefectRelationGridListContainer']//div[@class='dx-datagrid-content']//input";
	private static final String processCodeQueryInputField = "Defect Code Input field#xpath=//input[@ng-model='vm.queryData.processCode']";
	private static final String itemCountFromPrecessCodeTable = "Count the items from table#xpath=//div[@id='gridListContainer']//div[@class='dx-datagrid-content']/table/tbody/tr";
	private static final String processDefectCodeField = "Defect Code field#xpath=//div[@id='gridListContainer']//div[@class='dx-datagrid-content']/table/tbody/tr/td/i/..";
	private static final String processDefectCodeTextInputField = "Defect Code Input field#xpath=//div[@id='gridListContainer']//div[@class='dx-datagrid-content']//input";
	public static final String divIDmdDefectCodeToDefectRelationGridListContainer = "mdDefectCodeToDefectRelationGridListContainer";
	public static final String divIDgridListContainer = "gridListContainer";
	public static final String divIDdefectCodeListGridContainer = "defectCodeListGridContainer";
	public static final String divIDitemMasterListGridContainer = "itemMasterListGridContainer";
	public static final String divIDcommodityCodeListGridContainer = "commodityCodeListGridContainer";
	public static final String divIDpartGroupListGridContainer = "partGroupListGridContainer";
	public static final String pageContentDivId = "pageContent";
	public static final String actionGridContainerDivId = "actionGridContainer";
	public static final String gridListContainerDivId = "gridListContainer";
	public static final String cmWarningDeleteDivId = "cmWarningDelete";
	public static final String commodityCodeListGridContainerDivId = "commodityCodeListGridContainer";
	public static final String printviewcontainerDivId = "print-view-container";
	public static final String criteriaClassificationGridContainerDivId = "criteriaClassificationGridContainer";
	public static final String riCriteriaStatusGridContainerDivId = "riCriteriaStatusGridContainer";
	public static final String factoryCodeListGridContainerDivId = "factoryCodeListGridContainer";
	public static final String findingCodeGridContainerDivId = "findingCodeGridContainer";
	public static final String machineCodeGridContainerDivId = "machineCodeGridContainer";
	public static final String planningApprovalTypeGridContainerGridDivId = "planningApprovalTypeGridContainer";
	public static final String partCriticalityCodeGridContainerDivId = "partCriticalityCodeGridContainer";
	public static final String partGroupListGridContainerDivId = "partGroupListGridContainer";
	public static final String planningTypeGridContainerDivId = "planningTypeGridContainer";
	String processCode1;
	public MasterData(BaseClass obj) {
		super(obj);

	}

	public int getTableRowValues(String fieldName) {
		int inputValue = 0;

		String row = "rows#xpath=" + table + "//tr//td//div[text()='" + fieldName + "']/../..";

		try {
			if (isElementPresent(row)) {
				inputValue = new Integer(getAttributeValue(row, "aria-rowindex"));
			} else {
				List < WebElement > tableRows = getTableRows(table, tableRow);
				int rowSize = tableRows.size();
				WebElement scrollBar = driver.findElement(By.xpath(table + "//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[1]"));
				((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrollBar);
				inputValue = new Integer(getAttributeValue(row, "aria-rowindex"));
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return inputValue;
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
	public void clickOnExistingColumn(String headerName, String fieldValues) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowIndex = getTableRowValues(fieldValues);
			List < WebElement > tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath(table + "//tr[contains(@class,'dx-data-row')][" + rowIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
					String ColumnField = "Table Row#xpath=" + table + "//tr[contains(@class,'dx-data-row')][" + rowIndex + "]//td[" + coloumnheaderIndex + "]";

					if (actualResult.equals(fieldValues)) {
						clickOn(ColumnField);
						break;
					} else {
						testStepFailed("The field may be contains no any value");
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


	public void clickOnElipse(String headerName) {
		String elipseXpath = "Elipse#xpath=//div[text()='" + headerName + "']/..//div[@class='dx-column-indicators']";
		String actualResult = null;
		try {
			int columnIndex = getTableColumnIndex(table, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath(table + "//div[@class='dx-treelist-headers']//tr//td[" + columnIndex + "]")).getText().trim();
					if (actualResult.equals(headerName)) {
						clickOn(elipseXpath);
						break;
					}

				}
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void verifyElipseData(String data, String headerName, String okButton) {

		String actualResult = null;
		String elipseOkButton = "Ok button#xpath=//div[@class='dx-button-content']//span[text()='" + okButton + "']";
		List < WebElement > elipseData = driver.findElements(By.xpath("//div[@class='dx-scrollable-wrapper']//div[@class='dx-scrollview-content']//div[contains(@class,'dx-list-item-content')]"));

		if (!elipseData.isEmpty()) {
			for (WebElement elipseDatas: elipseData) {
				actualResult = elipseDatas.findElement(By.xpath("//div[@class='dx-scrollable-wrapper']//div[@class='dx-scrollview-content']//div[contains(@class,'dx-list-item-content')]")).getText().trim();
				if (actualResult.equals(data)) {
					testStepPassed("" + headerName + " contains the " + data + " value");

				} else {
					testStepFailed("" + headerName + " is not contains the " + data + " value");

				}
				clickOn(elipseOkButton);
			}

		}
	}

	public void validatePartNumberRelationInputFieldDisplayed(String fieldName) {

		String inputField = "Input field#xpath=//label[text()='" + fieldName + "']/parent::div[@class='row']//input";

		if (isElementDisplayed(inputField)) {
			testStepPassed(fieldName + " is displayed.");
		} else {
			testStepFailed(fieldName + " is not displayed.");
		}

	}

	public void verifyCheckboxDefaultingtoFalse(String fieldName) {

		String checkBox = "Checkbox#xpath=//span[text()='"+fieldName+"']/../parent::div[@role='checkbox']";

		WebElement Checkboxs = findWebElement(checkBox);

		if (!Checkboxs.isSelected()) {
			testStepPassed(fieldName + " checkbox is been defaulting to False");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to False");
		}

	}

	public void enterDataInPartNumberRelationInputField(String fieldName, String filter) {
		String inputField = "Input field#xpath=//label[text()='" + fieldName + "']/parent::div[@class='row']//input";
		typeIn(inputField, filter);
	}

	public void verifyItemTypeRadioGroup(String radioButton) {
		String radioButtonLabel = null;

		radioButtonLabel = driver.findElement(By.xpath("//label[text()='Item Type']/..//input[@type='radio']/..//label[text()='" + radioButton + "']")).getText();
		if (radioButtonLabel.equals(radioButton)) {
			testStepPassed("" + radioButtonLabel + " is diplayed in Part Number Relation tab");

		} else {
			testStepFailed("" + radioButtonLabel + " is not diplayed in Part Number Relation tab");

		}
	}

	public void verifyItemTypeRadioSelected(String radioButton) {
		String radioButtonSelected = null;
		radioButtonSelected = driver.findElement(By.xpath("//label[text()='Item Type']/..//input[@type='radio']/..//label[text()='" + radioButton + "']")).getAttribute("checked");
		if (radioButtonSelected.equalsIgnoreCase("true")) {
			testStepPassed("" + radioButton + " is selected as expected.");

		} else {
			testStepFailed("" + radioButton + " is not selected.");

		}
	}

	public void verifyWarehouseQueryResults(String headerName, String expectedResult) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int coloumnDataIndex = getTableColumnIndex(table, tableColumnData, expectedResult);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='masterDataWarehouseListGridData']//div[@class='dx-scrollable-wrapper']//tr[" + coloumnDataIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(expectedResult)) {
						testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table. so the record may inserted in grid format ");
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

	public void verifyWarehouseListColumnHeader(String headerName) {
		boolean flag = false;
		String actualResult = null;
		String tableId = tableIDGetter();
		String table = "Table#xpath=//div[@id='"+tableId+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(tableId, table, warehouseTableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table, warehouseTableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+tableId+"']//div[@class='dx-datagrid-headers']//tr//td[" + coloumnheaderIndex + "]")).getText().trim();
					String columnHeader = headerName+" header#xpath=//div[@id='"+tableId+"']//div[@class='dx-datagrid-headers']//tr//td[" + coloumnheaderIndex +"]";
					scrolltoGivenData(columnHeader);
					if (actualResult.equalsIgnoreCase(headerName)) {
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
		finally {
			String firstRow = headerName+" header#xpath=//div[@id='"+tableId+"']//div[@class='dx-datagrid-headers']//tr//td[1]";
			scrolltoGivenData(firstRow);
		}

	}



	public void verifyWarehousePartNumberRelationColumnHeader(String headerName) {
		boolean flag = false;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='wareHousePartNumberRelationGridContainer']//div[@class='dx-datagrid-headers']//tr//td[" + coloumnheaderIndex + "]")).getText();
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

	public void clickOnWarehouseElipseIcon(String fieldName) {
		String elipseIcon = null;
		try {
			elipseIcon = "ElipseIcon#xpath=//label[contains(text(),'" + fieldName + "')]/following-sibling::span//i[contains(@class, 'fa-ellipsis-v')]";
			scrolltoGivenData(elipseIcon);
			if (isElementDisplayed(elipseIcon)) {
				clickOn(elipseIcon);
			} else {
				testStepFailed("No elipse icon element is present for the " + fieldName + " field.");
			}
		} catch (Exception e) {
			testStepFailed(fieldName+" is not present.");
		}

	}

	public void clickOnCheckbox(String fieldName) {
		String checkBox = "Checkbox#xpath=//span[text()='"+fieldName+"']/ancestor::div[@role='checkbox']";
		WebElement checkboxs = findWebElement(checkBox);
		if (!checkboxs.isSelected()) {
			clickOn(checkBox);
		} else {
			testStepFailed("Already Checkbox is selected");
		}


	}
	public void deselectCheckbox(String fieldName) {
		String checkBox = "Checkbox#xpath=//span[normalize-space(text())='"+fieldName+"']/ancestor::div[@role='checkbox']";
		WebElement checkboxs = findWebElement(checkBox);
		if (checkboxs.isSelected()) {
			clickOn(checkBox);
		} else {
			testStepFailed("Already Checkbox is not selected");
		}


	}

	public void verifyQueryTabDisplaySameData(String fieldName, String expectedResult) {
		String textBox = null;
		textBox = "Text Box#xpath=//label[text()='"+fieldName+"']/parent::div/input[@type='text']";
		String textBoxvalue = findWebElement(textBox).getAttribute("value");
		if (textBoxvalue.equals(expectedResult)) {
			testStepPassed(""+textBox+" value is displayed. It should remain populated as before user moved to different TAB");
		} else {
			testStepFailed(""+textBox+" value is not displayed. It should not remain populated as before user moved to different TAB");
		}

	}



	public void verifyDropdownValues(String optionDescriptionValue, String optionFieldValue, String className)
	{
		try {
			if(isElementPresent("Dropdown#xpath=//div[@class='"+className+"']//select"))
			{
				String dropdownOption = "Dropdown #xpath=//div[@class='"+className+"']/select/option[@label='"+optionDescriptionValue+"']";
				Select labeldropdown=new Select(driver.findElement(By.xpath("//div[@class='"+className+"']/select")));
				labeldropdown.selectByValue("string:"+optionFieldValue);
				String dropdownValue = findWebElement(dropdownOption).getText().trim();
				if(dropdownValue.equalsIgnoreCase(optionDescriptionValue))
					testStepPassed("Select "+optionDescriptionValue+" Description for SR Category");
			}
			else {
				testStepFailed("Description for MRP Status "+optionDescriptionValue+" fail to display");
			}
		}catch(Exception e) {
			e.printStackTrace();
		}
	}


	public void EnterValIntextbox(String title,String txt_val) {
		try {
			final String val="textbox#xpath=//label[@title='"+title+"']//following-sibling::input[@type='text']";
			typeIn(val, txt_val);
			testStepPassed("Sucessfully entered data in "+title+" text field");
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to enter data in "+title+" text field");
		}
	}
	public void SelectDropDown(String  dropdownname,String dropdownval) {
		try {
			final String val ="Select from drop down#xpath=//label[@title='"+dropdownname+"']/..//select";
			moveToElement(val);
			selectFromDropdown(val, dropdownval);
			testStepPassed("Succesfully  selected the "+dropdownname+"dropdown");
		} catch (Exception e) {

			e.printStackTrace();
			testStepFailed("Failed to select the "+dropdownname+"dropdown");
		}
	}

	public void VerifyDefaultAllDropdown(String dropdownvalue,String dropdownvalue1) {
		try {
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			selectFromDropdown(ModuleDropdown, dropdownvalue);
			clickOnTab("Menu Item Access");
			selectFromDropdown(DefaultAllDropdown, dropdownvalue1);
			testStepPassed("Succesfully selected the DefaulytAll dropdown as "+dropdownvalue1);

		}
		catch(Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to select the value from dropdown");
		}
	}
	public void verifyDefaultDropdownOption(String dropdownValue) {
		String dropdown = "Dropdown#xpath=//label[normalize-space()='Module']/../following-sibling::div//select[@class='form-control ng-valid ng-not-empty ng-dirty ng-valid-parse ng-touched']//option[@selected='selected']";
		WebElement MenuItemAccessXpath = findWebElement(dropdown);
		String dropdownName = MenuItemAccessXpath.getText().trim();
		if (dropdownName.equals(dropdownValue)) {

			testStepPassed(dropdownValue + " is Default dropdown Value");

		} else {
			selectFromDropdown(dropdown, dropdownValue);
			testStepPassed(dropdownValue + " is Default dropdown Value");
		}

	}
	public void selectCheckbox(String checkboxName) {
		try {
			final String checkboxLocator = "Check box in master page#xpath=//label[normalize-space()='" + checkboxName + "']//following-sibling::input";
			String classvalue = getAttributeValue(checkboxLocator, "class");
			if (classvalue.contains("ng-empty")) {
				clickOn(checkboxLocator);
				testStepPassed(checkboxName + " check box is checked successfully");
			} else {
				testStepInfo(checkboxName + " checkbox is already checked");
			}
		} catch (Exception e) {
			testStepFailed("Failed to check "+checkboxName+" checkbox");
		}
	}
	public void checkboxSelection() {
		int index=1;
		try {

			List<WebElement> numberofCheckBox= driver.findElements(By.xpath("(//label[@class='ng-binding']//following-sibling::input)"));
			int count =numberofCheckBox.size();
			System.out.println(count);

			for (WebElement test : numberofCheckBox) {
				String checkbox="Selecting the checkbox #xpath=(//label[@class='ng-binding']//following-sibling::input)["+index+"]";

				String classvalue= getAttributeValue(checkbox, "class");
				if(classvalue.contains("ng-empty")) {
					clickOn(checkbox);

					testStepPassed("Check box selected succesfully");
				}
				else {
					testStepInfo("Check Box already selected");
				}

				index++;

			}

		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("checkboxSelection method failed");
		}
	}
	public String CreateProcesscode(/*String processCode */) {
		String processcode="";
		try {
			clickOnSideTab("Master Data");
			clickOnAccessControlTab("Process Code");
			clickOn(Plus_icon);
			DateFormat dateFormat = new SimpleDateFormat("yyyy/MM/dd HH:mm:ss");
			Date date = new Date();
			processCode1= processcode.concat(dateFormat.format(date));
			EnterValIntextbox("Process Code",dateFormat.format(date));
			EnterValIntextbox("Description","Indium");
			//moveToElement(objectLocator);
			SelectDropDown("Customer Approval Required","Yes");
			/*selectCheckbox("Applies To AM");
			selectCheckbox("Applies To CA");
			selectCheckbox("Applies To IP");
			selectCheckbox("Applies To NC Create / Predisposition Tab");
			selectCheckbox("Applies To NC Identification Tab");
			selectCheckbox("Applies To SR");*/
			checkboxSelection();
			clickOnSpecialElement(Save_icon);
			testStepPassed("Succesfully created processcode");
		} catch (Exception e) {

			e.printStackTrace();
			testStepFailed("Failed to create Process code");
		}
		return processCode1;
	}

	public void verifyButtonisDisplayed(String buttonName) {

		try {
			String buttonTitleXpath = "" + buttonName + " Button#xpath=//button[contains(@class,'btn-primary')][text()='"+buttonName+"']";
			moveToElement(buttonTitleXpath);
			if (isElementDisplayed(buttonTitleXpath)) {
				testStepPassed("[" + buttonName + "] button is available");
			} else {
				testStepFailed("[" + buttonName + "] button is not available");
			}

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
	}


	public void clickOnActiveCheckboxtoMakeInactive(String fieldName) {
		String checkBox = " Checkbox#xpath=//span[normalize-space(text()) ='" + fieldName+ "']/ancestor::div[@role='checkbox']";
		try {
			String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");
			explicitWait(checkBox);
			if (activeCheckbox.equals("true")) {
				clickOn(checkBox);
				testStepPassed(fieldName+" checkbox is clicked to make inactive");

			}

			else {
				testStepInfo("Already Checkbox is unchecked");
			}
		} catch (Exception e) {
			String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

			if (activeCheckbox.equals("false")) {
				testStepInfo("Already Checkbox is unchecked");
			}

		}

	}

	public void clickOnInActiveCheckboxtoMakeActive(String fieldName) {
		String checkBox = " Checkbox#xpath=//span[normalize-space(text()) ='" + fieldName+ "']/ancestor::div[@role='checkbox']";
		try {
			String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");
			if (activeCheckbox.equals("false")) {
				clickOn(checkBox);
				testStepPassed(fieldName+" checkbox is clicked to make active");
			}else{
				testStepInfo("Already Checkbox is checked");
			}

		} catch (Exception e) {

			String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");
			if (activeCheckbox.equals("true")) {
				testStepInfo("Already Checkbox is checked");
			}

		}
	}
	public void clickOnButton(String buttonName) {

		try {
			String button = "" + buttonName + " Button#xpath=//button[contains(@class,'btn-primary')][text()='"+buttonName+"']";
			moveToElement(button);
			if (isElementDisplayed(button)) {
				clickOnSpecialElement(button);
				testStepPassed("[" + buttonName + "] button is clicked");
			} else {
				testStepFailed("[" + buttonName + "] button is not clicked");
			}

		} catch (Exception e) {
			testStepFailed("[" + buttonName + "] button is not availabe."+e.getMessage());
		}
	}
	public void clickonPopupButton(String popupText, String buttonName) {
		try {
			String button = "" + buttonName + " button#xpath=//div[contains(text(),'" + popupText + "')]/..//button[text()='"+ buttonName + "']";
			explicitWait(button);
			if (isElementDisplayed(button)) {
				clickOnSpecialElement(button);
				testStepPassed("Pop up " + buttonName + " button is clicked.");
			} else {
				testStepFailed("Pop up " + buttonName + " button is not displayed.");
			}
		} catch (Exception e) {
			testStepFailed("Pop up with desired text and button could not be found.");
		}
	}

	public boolean veriftTableisNotEmpty(String headerName, String expectedResult) {
		String tableID = tableIDGetter();
		String table = "Table#xpath=//div[@id='"+tableID+"']";
		String actualResult = null;
		List<WebElement> tableRows =null;

		boolean flag = false;
		try {
			int coloumnheaderIndex = getTableColumnIndexs(tableID,table, warehouseTableHeader, headerName);
			tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (int index = 1;index<=tableRows.size();index++) {
					String gridRow = "Grid Row #xpath=//div[@id='" + tableID + "']//div[@class='dx-scrollable-wrapper']//tr["+ index + "]//td[" + coloumnheaderIndex + "]";
					actualResult = findWebElement(gridRow).getText().trim();
					if (actualResult.equalsIgnoreCase(expectedResult)) {
						testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table.");
						flag = true;
						break;
					}
					else {
						tableRows = getTableRows(table, tableRow);
						scrolltoGivenData(gridRow);
						flag = false;
						index++;
					}
				}
			} else {
				testStepFailed(expectedResult+" is not present in grid. Table is empty");
			}
			if (!flag) {
				testStepFailed("" + headerName + " : " + expectedResult+ " is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :"+e.getMessage());
		}
		return flag;
	}

	public void createNewLocationCode(boolean flag, String locationHeaderName,String locationCode,String descriptionHeaderName, String description) {
		try {

			if(flag) {
				clickOnConfigurationButton("New", "pageContent");
				EnterValIntextbox(locationHeaderName, locationCode);
				EnterValIntextbox(descriptionHeaderName, description);
				clickOnConfigurationButton("Save", "pageContent");
			}
			else {
				testStepInfo("Already Location code is created");
			}

		} catch (Exception e) {
			testStepFailed("Validate Input field Cointaining details functionality failed.ERROR :"+e.getMessage());
		}
	}

	/***
	 * type write part number in part number text field
	 * new implementation 01-07-2019
	 *
	 * @param existingPartNumber
	 */
	public void typePartNumber(String existingPartNumber) {
		try {
			if(isElementDisplayed(Part_Number_Field)){
				typeIn(Part_Number_Field, existingPartNumber);
				testStepPassed("type on part number field");
			}
			else {
				testStepFailed("Unable to type on part number field");

			}
		}catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to type on part number field");
		}
	}

	/***
	 * check the Traceby checkbox if it is not yet checked.
	 * new implementation 01-07-2019
	 *
	 * @param checkBoxTitle
	 */
	public void selectTraceByCheckBox(String checkBoxTitle) {
		try {
			String selectCheckBox = TraceBy_CheckBox + checkBoxTitle + "']";
			if(isElementDisplayed(selectCheckBox)){
				String classvalue= getAttributeValue(selectCheckBox, "class");
				if(classvalue.contains("ng-empty")) {
					findWebElement(selectCheckBox).click();
					testStepPassed("Checkbox found");
				}
				else {
					testStepInfo("Check Box already selected");
				}
			}
			else {
				testStepFailed("Unable to find Checkbox");

			}
		}catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to find Checkbox");
		}
	}

	/***
	 * Uncheck the Traceby checkbox if it is not yet unchecked.
	 * new implementation 01-07-2019
	 *
	 * @param checkBoxTitle
	 */
	public void deselectTraceByCheckBox(String checkBoxTitle) {
		try {
			String selectCheckBox = TraceBy_CheckBox + checkBoxTitle + "']";
			if(isElementDisplayed(selectCheckBox)){
				String classvalue= getAttributeValue(selectCheckBox, "class");
				if(classvalue.contains("ng-not-empty")) {
					findWebElement(selectCheckBox).click();
					testStepPassed(checkBoxTitle+" Checkbox unchecked successfully");
				}
				else {
					testStepInfo(checkBoxTitle+" Checkbox already unchecked");
				}
			}
			else {
				testStepFailed("Unable to find Checkbox "+checkBoxTitle);

			}
		}catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to find Checkbox");
		}
	}

	/***
	 * Delete All data from table
	 * new implementation 07-07-2019
	 *
	 */
	public void deleteAllExistingDataFromDefectLocationTable() {
		try {
			String itemCount = itemCountFromTable;
			String warningYesButton = "Warning Yes button#xpath=//div[@id='yesNoDefectRelWarningModal']//button[text()='Yes']";
			if(isElementDisplayed(itemCount)){
				int itemNumber = findWebElements(itemCount).size() - 1;
				for(int i = 0; i < itemNumber; i++)
				{
					clickOn(deleteIcon);
					waitForLoadingSpinner();
					clickOn(warningYesButton);
				}
				testStepPassed("Clear all data from the table.");
			}
			else {
				testStepFailed("Unable to Clear all data from the table.");

			}
		}catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to find delete button");
		}
	}

	/***
	 * Insert A Test Defect Code 
	 * new implementation 07-07-2019
	 *
	 */
	public void insertDefectCode(String defectCode) {
		try {
			if(isElementDisplayed(Plus_icon)){
				clickOn(Plus_icon);
				clickOn(defectCodeField);
				typeIn(defectCodeTextInputField, defectCode);
				clickOn(Save_icon);
				testStepPassed("Able to add new defect code.");
			}
			else {
				testStepFailed("Unable to add new defect code.");

			}
		}catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to find to add new defect code");
		}
	}

	/***
	 * Insert process code to query field 
	 * new implementation 07-07-2019
	 *
	 */
	public void insertProcessCodeInQueryField(String processCode) {
		try {
			if(isElementDisplayed(processCodeQueryInputField)){
				typeIn(processCodeQueryInputField, processCode);
				testStepPassed("Able to add process code.");
			}
			else {
				testStepFailed("Unable to add process code.");

			}
		}catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to find to add new defect code");
		}
	}

	/***
	 * Delete All data from Process Code Defect Relation table
	 * new implementation 07-07-2019
	 *
	 */
	public void deleteAllExistingDataFromProcessCodeDefectRelationTable() {
		try {
			String itemCount = itemCountFromPrecessCodeTable;
			String warningYesButton = "Warning Yes button#xpath=//div[@id='yesNoDefectRelWarningModal']//button[text()='Yes']";
			if(isElementDisplayed(itemCount)){
				int itemNumber = findWebElements(itemCount).size();
				for(int i = 0; i < itemNumber; i++)
				{
					clickOn(deleteIcon);
					clickOn(warningYesButton);
				}
				testStepPassed("Clear all data from the table.");
			}
			else {
				testStepFailed("Unable to Clear all data from the table.");

			}
		}catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to find delete button");
		}
	}


	/***
	 * Insert A Test Process Defect Code 
	 * new implementation 07-07-2019
	 *
	 */
	public void insertPrecessDefectCode(String defectCode) {
		try {
			if (isElementDisplayed(Plus_icon)) {
				clickOnElement(Plus_icon, true, true);
				clickOnElement(processDefectCodeField, true, true);
				typeIn(processDefectCodeTextInputField, defectCode);
				clickOnElement(Save_icon, true, true);
				testStepPassed("Able to add new defect code.");
			} else {
				testStepFailed("Unable to add new defect code.");

			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to find to add new defect code");
		}
	}

	/***
	 * Setect deselect Find Defect grid column all row checkbox
	 * @param selectStatus expected to be change
	 */
	public void selectDeselectFindDefectCodeGridColumnAllRowCheckbox(boolean selectStatus){
		selectDeselectGridColumnAllRowCheckbox(divIDdefectCodeListGridContainer, selectStatus);
	}

	/***
	 * Get Item Master List Grid Colum nValue
	 * @param columnName Column name to retrieve value
	 */
	public String getItemMasterListGridColumnValue(String columnName){
		return getGridColumnValue(divIDitemMasterListGridContainer, columnName);
	}

	/***
	 * Get Item Master List Grid Colum nValue
	 * @param columnName Column name to retrieve value
	 */
	public void clickOnItemMasterListGridRow(String columnName, boolean firstItem){
		clickOnGridRow(divIDitemMasterListGridContainer, columnName, firstItem);
	}

	/***
	 * Set Value Into Item Master Input Fields
	 * @param inputFieldName input field name
	 * @param valueToBeSet value to be set in above input field
	 */
	public void setValueIntoItemMasterInputField(String inputFieldName, String valueToBeSet){
		testStepInfo("[Start]: "+getMethodName());
		String inputFieldLocator = "'"+inputFieldName+"' input field locator#xpath=//label[normalize-space(text())='" + inputFieldName + "']/..//input";
		try {
			setValueInToElement(inputFieldLocator, valueToBeSet, false);
			testStepPassed("Successfully set value into '"+inputFieldName+"' input field");
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed set value into '"+inputFieldName+"' input field");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Set Value Into Item Master Input Fields
	 * @param divID
	 * @param inputFieldName input field name
	 * @param valueToBeSet value to be set in above input field
	 */
	public void setValueIntoItemMasterInputField(String divID, String inputFieldName, String valueToBeSet){
		testStepInfo("[Start]: "+getMethodName());
		String inputFieldLocator = "'"+inputFieldName+"' input field locator#xpath=//div[@id='" + divID + "']//label[normalize-space(text())='" + inputFieldName + "']/..//input";
		try {
			setValueInToElement(inputFieldLocator, valueToBeSet, false);
			testStepPassed("Successfully set value into '"+inputFieldName+"' input field");
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed set value into '"+inputFieldName+"' input field");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Get Value From Item Master Input Fields
	 * @param inputFieldName input field name
	 * @return retievedValue value retieved from above input field
	 */
	public String getValueFromItemMasterInputField(String inputFieldName){
		testStepInfo("[Start]: "+getMethodName());
		String retievedValue = null;
		String inputFieldLocator = "'"+inputFieldName+"' input field locator#xpath=//label[normalize-space(text())='" + inputFieldName + "']/..//input";
		try {
			retievedValue = getTextFromElement(inputFieldLocator, true);
			if (retievedValue.length() !=0){
				retievedValue = retievedValue.trim();
				testStepPassed("Successfully value retrieved from '"+inputFieldName+"' input field");
			}
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed to retrieve value from '"+inputFieldName+"' input field");
		}finally {
			testStepInfo("[End]: "+getMethodName());
			return retievedValue;
		}
	}

	/***
	 * Select deselect checkbox in MasterData
	 * @param divID
	 * @param checkboxName
	 * @param expectedStatus
	 */

	public void selectDeselectCheckboxInMasterData(String divID, String checkboxName, boolean expectedStatus){
		testStepInfo("[Start]: "+getMethodName());
		String checkboxStatusFieldLocator = null;
		String checkboxIconLocator = null;
		if (divID != null && !divID.equals("")) {
			checkboxStatusFieldLocator = "'" + checkboxName + "' checkbox field locator#xpath=//div[@id='" + divID + "']//label[normalize-space(text())='" + checkboxName + "']/..//input | //div[@id='" + divID + "']//span[normalize-space(text())='" + checkboxName + "']/..//input";
			checkboxIconLocator = "'" + checkboxName + "' checkbox field locator#xpath=//div[@id='" + divID + "']//label[normalize-space(text())='" + checkboxName + "']/..//span[@class='dx-checkbox-icon'] | //div[@id='" + divID + "']//span[normalize-space(text())='" + checkboxName + "']/..//span[@class='dx-checkbox-icon']";
		}else{
			checkboxStatusFieldLocator = "'" + checkboxName + "' checkbox field locator#xpath=//label[normalize-space(text())='" + checkboxName + "']/..//input | //span[normalize-space(text())='" + checkboxName + "']/..//input";
			checkboxIconLocator = "'" + checkboxName + "' checkbox field locator#xpath=//label[normalize-space(text())='" + checkboxName + "']/..//span[@class='dx-checkbox-icon'] | //span[normalize-space(text())='" + checkboxName + "']/..//span[@class='dx-checkbox-icon']";
		}
		try {
			boolean currentStatus = getCheckboxStatus(checkboxStatusFieldLocator, true);
			if (currentStatus == expectedStatus){
				if(currentStatus) {
					testStepPassed("'" + checkboxName + "' Checkbox is already checked");
				}else{
					testStepPassed("'" + checkboxName + "' Checkbox is already Unchecked");
				}
			}else{
				clickOnElement(checkboxIconLocator, false, true);
				testStepPassed("Successfully checked '"+checkboxName+"' Checkbox");
			}
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed check the '"+checkboxName+"' checkbox");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Select deselect Part Number Active checkbox in item master
	 * @param expectedStatus
	 */

	public void selectDeselectPartNumberActiveCheckboxInItemMaster(boolean expectedStatus){
		testStepInfo("[Start]: "+getMethodName());
		String checkboxStatusFieldLocator = null;
		String checkboxIconLocator = null;
		checkboxStatusFieldLocator = "'Part Number Active' checkbox field locator#xpath=//div[@id='itemMasterQuery']//div[@ng-model='vm.itemmasterdomain.queryObj.activeDeactive']//input";
		checkboxIconLocator = "'Part Number Active' checkbox field locator#xpath=//div[@id='itemMasterQuery']//div[@ng-model='vm.itemmasterdomain.queryObj.activeDeactive']//span[@class='dx-checkbox-icon']";
		try{
			boolean currentStatus = getCheckboxStatus(checkboxStatusFieldLocator, true);
			if (currentStatus == expectedStatus){
				if(currentStatus) {
					testStepPassed("'Part Number Active' Checkbox is already checked");
				}else{
					testStepPassed("'Part Number Active' Checkbox is already Unchecked");
				}
			}else{
				clickOnElement(checkboxIconLocator, false, true);
				testStepPassed("Successfully checked 'Part Number Active' Checkbox");
			}
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed check the 'Part Number Active' checkbox");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Click On Query Button
	 * @param buttonName button name
	 */
	public void clickOnQueryButton(String buttonName){
		testStepInfo("[Start]: "+getMethodName());
		try {
			String buttonLocator = buttonName+" button locator#xpath=//div[@class='pull-right']//button[normalize-space(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))='"+buttonName.toLowerCase()+"']";
			clickOnElement(buttonLocator,false,true);
			testStepPassed("Successfully clicked on '" +buttonName+ "' button");
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to click on '" +buttonName+ "' button");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	/***
	 * Select deselect checkbox in MasterData
	 * @param checkboxName Checkbox name
	 * @param checkboxName Checkbox status
	 */
	public void selectDeselectCheckboxInMasterData(String checkboxName, boolean checkStatus){
		testStepInfo("[Start]: "+getMethodName());
		selectDeselectCheckboxInMasterData("",checkboxName, checkStatus);
		testStepInfo("[End]: "+getMethodName());
	}
}
