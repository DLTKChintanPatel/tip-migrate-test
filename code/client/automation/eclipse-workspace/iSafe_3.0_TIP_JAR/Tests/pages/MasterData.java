package pages;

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
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='masterDataWarehouseListGridData']//div[@class='dx-datagrid-headers']//tr//td[" + coloumnheaderIndex + "]")).getText();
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

		elipseIcon = "ElipseIcon#xpath=//label[contains(text(),'" + fieldName + "')]/sibling::span//i[contains(@class, 'fa-ellipsis-v')]";
		if (isElementDisplayed(elipseIcon)) {
			clickOn(elipseIcon);
		} else {
			testStepFailed("No elipse icon element is present for the " + fieldName + " field.");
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

	public void verifyFormAsDepicted() {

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
}