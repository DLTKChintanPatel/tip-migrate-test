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

	private static final String table = "Table#xpath=//tipgrid";
	private static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-treelist-headers']//tr//td";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String tableColumnData = "Table Column Data#xpath=//div[@class='dx-scrollable-wrapper']//tr//td";
	private static final String Plus_icon = "Plus icon in processcode page#xpath=//button[@title='New']//i[@class='glyphicon glyphicon-plus noMargin']";
	private static final String Save_icon = "Save icon in processcode page#xpath=//button[@title='Save']//i[@class='glyphicon glyphicon-ok noMargin']";
	private static final String ModuleDropdown = "Module dropdown#xpath=//label[normalize-space()='Module']/../following-sibling::div//select[@class='form-control ng-pristine ng-untouched ng-valid ng-empty']";
	private static final String DefaultAllDropdown = "DefaultAll dropdown#xpath=//button[normalize-space()='Default All']/../following-sibling::div//select";
	private static final String warehouseTableHeader = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td[@role='columnheader']";

	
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
		String checkBox = "Checkbox#xpath=//span[normalize-space(text())='"+fieldName+"']/ancestor::div[@role='checkbox']";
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
	public void SelectCheckbox(String text) {
		try {//Applies To AM
			final String val="Check box in master page#xpath=//label[normalize-space()='"+text+"']//following-sibling::input";
           String classvalue= getAttributeValue(val, "class");
           if(classvalue.contains("ng-empty")) {
        	   clickOn(val);
        	   testStepPassed(text+"Check box selected succesfully");
           }
           else {
        	   testStepFailed("Failed to select the "+text+"check box");
           }
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to select the checkbox");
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
			/*SelectCheckbox("Applies To AM");
			SelectCheckbox("Applies To CA");
			SelectCheckbox("Applies To IP");
			SelectCheckbox("Applies To NC Create / Predisposition Tab");
			SelectCheckbox("Applies To NC Identification Tab");
			SelectCheckbox("Applies To SR");*/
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
			
			if(!flag) {
				EnterValIntextbox(locationHeaderName, locationCode);
				EnterValIntextbox(descriptionHeaderName, description);
			}
			else {
				testStepInfo("Already Location code is created");
			}
			
		} catch (Exception e) {
			testStepFailed("Validate Input field Cointaining details functionality failed.ERROR :"+e.getMessage());
		}
	}
}