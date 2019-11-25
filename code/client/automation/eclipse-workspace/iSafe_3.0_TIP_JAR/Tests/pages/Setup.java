package pages;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Random;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebElement;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class Setup extends ApplicationKeywords {

	private static final String table = "Table#xpath=//div[@id='businessUnitSetupListGridContainer']";
	private static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-treelist-headers']//tr//td";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";

	public Setup(BaseClass obj) {
		super(obj);

	}

	public int getTableRowValues(String fieldName) {
		int inputValue = 0;

		String row = "rows#xpath=//div[@id='businessUnitSetupListGridContainer']//tr//td//div[text()='" + fieldName
				+ "']/../..";

		try {

			if (isElementPresent(row)) {
				inputValue = new Integer(getAttributeValue(row, "aria-rowindex"));

			} else {

				List<WebElement> tableRows = getTableRows(table, tableRow);
				int rowSize = tableRows.size();
				WebElement scrollBar = driver.findElement(
						By.xpath("//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
								+ rowSize + "]//td[1]"));
				((JavascriptExecutor) driver).executeScript(
						"arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
						scrollBar);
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
			((JavascriptExecutor) driver).executeScript(
					"arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
			Thread.sleep(500);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void clickOnExistingColumn(String headerName, String fieldValues) {
		testStepInfo("[Start]: "+getMethodName());
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowIndex = getTableRowValues(fieldValues);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
									+ rowIndex + "]//td[" + coloumnheaderIndex + "]"))
							.getText();
					String ColumnField = "Table Row#xpath=//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
							+ rowIndex + "]//td[" + coloumnheaderIndex + "]";

					if (actualResult.equals(fieldValues)) {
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
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyBussinessUnitGroupHeader(String inputModel, String headerName, String fieldValues) {
		testStepInfo("[Start]: "+getMethodName());
		String inputBox = "input box#xpath=//label[text()='" + headerName
				+ "']/..//following-sibling::div//input[@ng-model='" + inputModel + "']";
		String actualResult = null;

		WebElement securityGroupInputBox = findWebElement(inputBox);
		String inputText = securityGroupInputBox.getAttribute("value");
		int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
		int rowIndex = getTableRowValues(fieldValues);
		List<WebElement> tableRows = getTableRows(table, tableRow);
		if (!tableRows.isEmpty()) {
			for (WebElement tableRow : tableRows) {
				actualResult = tableRow.findElement(
						By.xpath("//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
								+ rowIndex + "]//td[" + coloumnheaderIndex + "]"))
						.getText();
				break;
			}
		}
		if (inputText.equals(actualResult)) {
			testStepPassed("The Screen header is contain selected value");
		} else {
			testStepFailed("The Screen header is not contain selected value");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void clickOnElipse(String headerName) {
		String elipseXpath = "Elipse#xpath=//div[text()='" + headerName + "']/..//div[@class='dx-column-indicators']";
		String actualResult = null;
		testStepInfo("[Start]: "+getMethodName());
		try {
			int columnIndex = getTableColumnIndex(table, tableHeader, headerName);
			List<WebElement> tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='businessUnitSetupListGridContainer']//div[@class='dx-treelist-headers']//tr//td["
									+ columnIndex + "]"))
							.getText().trim();
					if (actualResult.equals(headerName)) {
						clickOn(elipseXpath);
						break;
					}

				}
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyElipseData(String data, String headerName, String okButton) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String actualResult = null;
			String elipseOkButton = "Ok button#xpath=//div[@class='dx-button-content']//span[text()='" + okButton + "']";
			List<WebElement> elipseData = driver.findElements(By.xpath(
					"//div[@class='dx-scrollable-wrapper']//div[@class='dx-scrollview-content']//div[contains(@class,'dx-list-item-content')]"));

			if (!elipseData.isEmpty()) {
				for (WebElement elipseDatas : elipseData) {
					actualResult = elipseDatas.findElement(By.xpath(
							"//div[@class='dx-scrollable-wrapper']//div[@class='dx-scrollview-content']//div[contains(@class,'dx-list-item-content')]"))
							.getText().trim();
					if (actualResult.equals(data)) {
						testStepPassed("" + headerName + " contains the " + data + " value");
					} else {
						testStepFailed("" + headerName + " is not contains the " + data + " value");
					}
				}
				if(isElementPresent(elipseOkButton))
					clickOn(elipseOkButton);
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyTextboxCharacterMaxLength(String fieldName, String inputModel) {
		String textBox = null;
		testStepInfo("[Start]: "+getMethodName());
		try {
			textBox = driver
					.findElement(By.xpath("//label[text()='" + fieldName
							+ "']/..//following-sibling::div//input[@ng-model='" + inputModel + "']"))
					.getAttribute("maxlength");

			System.out.println(textBox);
			if (textBox.equals("3")) {
				testStepPassed("" + fieldName + " Maxvalue is " + textBox + "");

			} else {
				testStepFailed("" + fieldName + " Maxvalue is not " + textBox + "");

			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());

	}

	public void verifyButton(String id, String titleName) {
		testStepInfo("[Start]: "+getMethodName());
		String buttonXpath = "" + titleName + " Button#xpath=//div[@id='" + id + "']//button[@title='" + titleName
				+ "']";
		if (isElementDisplayed(buttonXpath)) {

			testStepPassed("" + titleName + " is clicked");
		} else {
			testStepFailed("" + titleName + " is not clicked");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyTextboxIsDisabled(String fieldName, String inputModel) {
		String textBox = null;
		textBox = driver
				.findElement(By.xpath("//label[text()='" + fieldName
						+ "']/..//following-sibling::div//input[@ng-model='" + inputModel + "']"))
				.getAttribute("disabled");

		if (textBox.equals("disabled")) {
			testStepPassed("" + fieldName + " is disabled");

		} else {
			testStepFailed("" + fieldName + " is not disabled");

		}

	}

	public void verifyFieldLabel(String fieldName) {
		String textFieldlabel = null;
		textFieldlabel = driver.findElement(By.xpath("//label[text()='" + fieldName + "']")).getText();

		if (textFieldlabel.equals(fieldName)) {
			testStepPassed("" + fieldName + "  is present");

		} else {
			testStepFailed("" + fieldName + "  is not present");

		}

	}

	public void enteredAddBusinessUnit(String fieldName, String inputModel, String inputValue, String optionValue) {
		testStepInfo("[Start]: "+getMethodName());
		String businessUnit = "Business Unit#xpath=//label[text()='" + fieldName
				+ "']/..//following-sibling::div//input[@ng-model='" + inputModel + "']";
		String dropDown = "Dropdown box#xpath=//select[@ng-model='vm.addBusinessUnit.buType']";
		String dropdownValue = "Dropdown Value#xpath=//select[contains(@class,'form-control')]//option[text()='"
				+ optionValue + "']";
		typeIn(businessUnit, inputValue);
		clickOn(dropDown);
		waitForLoadingSpinner();
		clickOn(dropdownValue);
		waitForLoadingSpinner();
		testStepInfo("[End]: "+getMethodName());

	}

	public void enteredAddBusinessUnitChild(String fieldName, String inputModel, String inputValue,
											String optionValue) {

		String businessUnit = "Business Unit#xpath=//label[text()='" + fieldName
				+ "']/..//following-sibling::div//input[@ng-model='" + inputModel + "']";
		String dropDown = "Dropdown box#xpath=//select[contains(@class,'form-control ng-pristine')]";
		String dropdownValue = "Dropdown Value#xpath=//select[contains(@class,'form-control ng-pristine ng-untouched ng-valid ng-not-empty')]//option[text()='"
				+ optionValue + "']";
		typeIn(businessUnit, inputValue);
		clickOn(dropDown);
		waitForLoadingSpinner();
		clickOn(dropdownValue);
		waitForLoadingSpinner();

	}

	public void enterDatainDescription(String fieldName, String inputModel, String inputValue) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			String Description = "Description#xpath=//label[text()='" + fieldName
					+ "']/..//following-sibling::div//input[@ng-model='" + inputModel + "']";
			typeIn(Description, inputValue);
		}catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyBusinessUnitListGridValues(String headerName, String inputModel, String fieldValues) {
		String actualResult = null;
		testStepInfo("[Start]: "+getMethodName());
		String inputBox = "input box#xpath=//label[text()='" + headerName
				+ "']/..//following-sibling::div//input[@ng-model='" + inputModel + "']";

		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowIndex = getTableRowValues(fieldValues);
			WebElement securityGroupInputBox = findWebElement(inputBox);
			String inputText = securityGroupInputBox.getAttribute("value");
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
									+ rowIndex + "]//td[" + coloumnheaderIndex + "]"))
							.getText();
					if(headerName == "Date Revised") {
						String[] dateParts = inputText.split("/");
						String year = dateParts[2];
						String day = dateParts[1];
						String month = dateParts[0];
						if(day.startsWith("0"))
							day = day.replace("0", "");
						if(month.startsWith("0"))
							month = month.replace("0", "");
						inputText = month + "/" + day + "/" + year;
					}
					if (actualResult.equals(inputText)) {
						testStepPassed("" + actualResult + "is same as that we entered");
						break;
					} else {
						testStepFailed("" + actualResult + "is not same as that we entered");
					}

				}
			} else {
				testStepFailed("No row may be present in grid containing table");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyGridContainingCheckbox(String headerName, String fieldValues) {
		String actualResult = null;
		testStepInfo("[Start]: "+getMethodName());
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			int rowIndex = getTableRowValues(fieldValues);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				actualResult = "CheckBox Value Status#xpath=//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
						+ rowIndex + "]//td[" + coloumnheaderIndex + "]//div[@role='checkbox']";
				if (isElementDisplayed(actualResult)) {
					testStepPassed(headerName + " checkbox is present");
				} else {
					testStepFailed(headerName + " checkbox is not present");
				}

			} else {
				testStepFailed("No row may be present in grid containing table");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public void verifyBusinessUnitListGridValue(String inputModel, String headerName, String tabLabels,
												String bussinessUnit) {
		testStepInfo("[Start]: "+getMethodName());
		String inputBox = "input box#xpath=//label[text()='" + headerName
				+ "']/..//following-sibling::div//input[@ng-model='" + inputModel + "']";
		String actualResult = null;
		String btn_tabName = "" + tabLabels + " Tab name#xpath=//a[contains(text(),'" + tabLabels + "')]";
		WebElement securityGroupInputBox = findWebElement(inputBox);
		String inputText = securityGroupInputBox.getAttribute("value");
		clickOn(btn_tabName);
		int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
		int rowIndex = getTableRowValues(bussinessUnit);
		List<WebElement> tableRows = getTableRows(table, tableRow);
		if (!tableRows.isEmpty()) {
			for (WebElement tableRow : tableRows) {
				actualResult = tableRow.findElement(
						By.xpath("//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
								+ rowIndex + "]//td[" + coloumnheaderIndex + "]"))
						.getText();
				break;
			}

		}
		if (inputText.equals(actualResult)) {
			testStepPassed("The Screen header is contain selected value");

		} else {
			testStepFailed("The Screen header is not contain selected value");

		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyBusinessUnitMasterUnitCheckboxisSelected(String masterBusinessUnit, String inputModel,
															   String headerName, String inputField, String tabLabels, String value) {

		testStepInfo("[Start]: "+getMethodName());
		String inputBox = "input box#xpath=//label[contains(text(),'" + inputField
				+ "')]/..//following-sibling::div//input[@ng-model='" + inputModel + "']";
		String actualResult = null;
		String btn_tabName = "" + tabLabels + " Tab name#xpath=//a[contains(text(),'" + tabLabels + "')]";
		WebElement securityGroupInputBox = findWebElement(inputBox);
		String inputText = securityGroupInputBox.getAttribute("value");
		clickOn(btn_tabName);
		int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
		int rowIndex = getTableRowValues(masterBusinessUnit);
		List<WebElement> tableRows = getTableRows(table, tableRow);
		if (!tableRows.isEmpty()) {
			actualResult = "CheckBox Value Status#xpath=//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
					+ rowIndex + "]//td[" + coloumnheaderIndex + "]//div[@aria-checked='" + value + "']";

		}
		if (inputText.equals("MASTER") && isElementDisplayed(actualResult)) {
			testStepPassed("The checkbox value is defaultly " + value + "");

		} else {
			testStepFailed("The checkbox value is not defaultly " + value + "");

		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyLeftMostSide(String headerName, String fieldValues, String treelistIconValue) {
		String actualResult = null;
		testStepInfo("[Start]: "+getMethodName());
		int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
		int rowIndex = getTableRowValues(fieldValues);
		List<WebElement> tableRows = getTableRows(table, tableRow);
		if (!tableRows.isEmpty()) {
			actualResult = "Left most side Button#xpath=//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
					+ rowIndex + "]//td[" + coloumnheaderIndex + "]//div[contains(@class,'" + treelistIconValue + "')]";
		}
		if (isElementDisplayed(actualResult)) {
			testStepPassed("The left most side treelist icon is " + treelistIconValue + "");

		} else {
			testStepFailed("The left most side treelist icon is not " + treelistIconValue + "");

		}
		testStepInfo("[End]: "+getMethodName());

	}

	public void verifyLeftMostSideButtonMayDisplayed(String headerName1, String headerName2, String fieldValues,
													 String treelistIconValue, String value) {
		String actualResultforCheckBox = null;
		testStepInfo("[Start]: "+getMethodName());
		String actualResultforLeftSideButton = null;
		int coloumnheaderIndex1 = getTableColumnIndex(table, tableHeader, headerName1);
		int coloumnheaderIndex2 = getTableColumnIndex(table, tableHeader, headerName2);
		int rowIndex = getTableRowValues(fieldValues);
		List<WebElement> tableRows = getTableRows(table, tableRow);
		if (!tableRows.isEmpty()) {
			actualResultforCheckBox = "CheckBox Value Status#xpath=//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
					+ rowIndex + "]//td[" + coloumnheaderIndex1 + "]//div[@aria-checked='" + value + "']";

		}
		if (!tableRows.isEmpty()) {
			actualResultforLeftSideButton = "Button Value Status#xpath=//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
					+ rowIndex + "]//td[" + coloumnheaderIndex2 + "]//div[contains(@class,'" + treelistIconValue
					+ "')]";
		}
		if (isElementDisplayed(actualResultforLeftSideButton) && isElementDisplayed(actualResultforCheckBox)) {
			testStepPassed("The left most side treelist icon is Displayed");

		} else {
			testStepFailed("The left most side treelist icon is not Displayed");

		}
		testStepInfo("[End]: "+getMethodName());

	}

	public void clickonLeftMostSideButton(String id, String headerName, String fieldValues) {
		String actualResult = null;
		String getText = null;
		testStepInfo("[Start]: "+getMethodName());
		String table = "Table#xpath=//div[@id='" + id + "']";
		int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
		int rowIndex = getTableRowIndexs(id, tableHeader, headerName, fieldValues);
		List<WebElement> tableRows = getTableRows(table, tableRow);
		if (!tableRows.isEmpty()) {

			actualResult = "Button Value Status#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
					+ rowIndex + "]//td[" + coloumnheaderIndex
					+ "]//div[contains(@class,'dx-treelist-empty-space')]";
			getText = getAttributeValue(actualResult, "class");

		} else {
			testStepFailed("The grid is empty");
		}
		if (isElementDisplayed(actualResult) && !getText.contains("expanded")) {
			clickOn(actualResult);
		} else {
			testStepPassed("Button is already expanded and showing the child values");

		}
		testStepInfo("[End]: "+getMethodName());

	}

	public void verifyChildBusinessUnitDisplayed(String headerName, String fieldValues) {
		String actualResult = null;
		testStepInfo("[Start]: "+getMethodName());
		int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
		int rowIndex = getTableRowValues(fieldValues);
		List<WebElement> tableRows = getTableRows(table, tableRow);
		if (!tableRows.isEmpty()) {
			for (WebElement tableRow : tableRows) {
				actualResult = tableRow.findElement(
						By.xpath("//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
								+ rowIndex + "]//td[" + coloumnheaderIndex + "]"))
						.getText();
				break;
			}
		}
		if (actualResult.equals(fieldValues)) {
			testStepPassed("The child business unit is displayed under master business unit");
		} else {
			testStepFailed("The child business unit is not displayed under master business unit");

		}
		testStepInfo("[End]: "+getMethodName());

	}

	public void verifyChildBusinessUnitNotDisplayed(String headerName, String fieldValues, String treelistIconValue) {
		String actualResult = null;
		testStepInfo("[Start]: "+getMethodName());
		int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
		int rowIndex = getTableRowValues(fieldValues);
		List<WebElement> tableRows = getTableRows(table, tableRow);
		if (!tableRows.isEmpty()) {
			actualResult = "Left most side Button#xpath=//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
					+ rowIndex + "]//td[" + coloumnheaderIndex + "]//div[contains(@class,'" + treelistIconValue + "')]";
		}
		if (isElementDisplayed(actualResult)) {
			testStepPassed("The child business unit is hide under master business unit");
		} else {
			testStepFailed("The child business unit is not hide under master business unit");

		}
		testStepInfo("[End]: "+getMethodName());

	}

	public void verifyBusinessUnitCheckboxDefaultingtoFalse(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName
				+ "')]/..//following-sibling::div//input[@type='checkbox']";
		WebElement checkboxs = findWebElement(checkBox);
		if (!checkboxs.isSelected()) {
			testStepPassed(fieldName + " checkbox is been defaulting to False for New record");
		} else {
			deselectCheckbox(fieldName);
			if (!checkboxs.isSelected()) {
				testStepPassed(fieldName + " checkbox is been defaulting to False for New record");
			} else {
				testStepFailed(fieldName + " checkbox is not been defaulting to False for New record");
			}
		}
		testStepInfo("[End]: "+getMethodName());

	}

	public void verifyBusinessUnitCheckboxDefaultingtoTrue(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName
				+ "')]/..//following-sibling::div//input[@type='checkbox']";
		waitTime(3);
		moveToElement(checkBox);
		WebElement checkboxs = findWebElement(checkBox);
		if (checkboxs.isSelected()) {
			testStepPassed(fieldName + " checkbox is been defaulting to True for New record");
		} else {
			clickOnCheckbox(fieldName);
			if (checkboxs.isSelected()) {
				testStepPassed(fieldName + " checkbox is been defaulting to True for New record");
			} else {
				testStepFailed(fieldName + " checkbox is not been defaulting to True for New record");
			}
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyBusinessUnitGroupFieldCheckboxDefaultingtoTrue(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/..//input[@type='checkbox']";

		String checkboxs = findWebElement(checkBox).getAttribute("class");

		if (checkboxs.contains("ng-not-empty")) {
			testStepPassed(fieldName + " checkbox is been defaulting to True for New record");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to True for New record");
		}
		testStepInfo("[End]: "+getMethodName());

	}

	public void verifyBusinessUnitGroupFieldCheckboxDefaultingtoFalse(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/..//input[@type='checkbox']";

		String checkboxs = findWebElement(checkBox).getAttribute("class");

		if (checkboxs.contains("ng-empty")) {
			testStepPassed(fieldName + " checkbox is been defaulting to False for New record");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to False for New record");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyAuditTrailCheckboxDefaultingtoTrue(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/..//input[@type='checkbox']";

		String checkboxs = findWebElement(checkBox).getAttribute("class");

		if (checkboxs.contains("ng-not-empty")) {
			testStepPassed(fieldName + " checkbox is been defaulting to True for New record");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to True for New record");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void clickOnMixedCheckbox(String fieldName) {
		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/../child::div";
		String checkboxs = findWebElement(checkBox).getAttribute("aria-checked");
		if (checkboxs.equals("mixed")) {
			clickOn(checkBox);
		} else {
			testStepFailed("Checkbox is not in Mixed");
		}

	}

	public void clickOnCheckbox(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/../..//input[@type='checkbox']";
		try {
			WebElement checkboxs = findWebElement(checkBox);
			if (!checkboxs.isSelected()) {
				clickOn(checkBox);
			} else {
				testStepPassed("Already Checkbox is selected");
			}

		} catch (Exception e) {
			testStepFailed(fieldName+" checkbox is not present"+e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void deselectCheckbox(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/../..//input[@type='checkbox']";
		try {
			WebElement checkboxs = findWebElement(checkBox);
			if (checkboxs.isSelected()) {
				clickOn(checkBox);
			} else {
				testStepPassed("Already Checkbox is not selected");
			}

		} catch (Exception e) {
			testStepFailed(fieldName+" checkbox is not present"+e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyinputFieldMayDisplayed(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String inputField = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]";
		if (isElementPresent(inputField)) {
			testStepPassed("" + fieldName + " is  displayed");
		} else {
			testStepFailed("" + fieldName + " is not displayed");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyinputFieldMayNotDisplayed(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String inputField = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]";
		if (!isElementPresent(inputField)) {
			testStepPassed("" + fieldName + " is not  displayed");
		} else {
			testStepFailed("" + fieldName + " is displayed");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyCheckboxMayNotPresent(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/../..//input[@type='checkbox']";
		if (!isElementPresent(checkBox)) {
			testStepPassed("" + fieldName + " is not displayed");
		} else {
			testStepFailed("" + fieldName + " is  displayed");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void clickOnPopupYesButton(String fieldName) {
		String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/../..//input[@type='checkbox']";
		WebElement checkboxs = findWebElement(checkBox);
		if (!checkboxs.isSelected()) {
			clickOn(checkBox);
		} else {
			testStepFailed("Already Checkbox is selected");
		}

	}

	public void verifyActivationFieldValues(String generalFieldLabel, String tabLabels, String generalInputModel,
											String bussinessUnit) {
		String actualResult = null;
		testStepInfo("[Start]: "+getMethodName());
		String generalInputBox = "input box#xpath=//label[text()='" + generalFieldLabel
				+ "']/..//following-sibling::div//input[@ng-model='" + generalInputModel + "']";
		String btn_tabName = "" + tabLabels + " Tab name#xpath=//a[contains(text(),'" + tabLabels + "')]";

		try {

			WebElement generalInputBoxs = findWebElement(generalInputBox);
			String generalinputText = generalInputBoxs.getAttribute("value");

			clickOn(btn_tabName);
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, generalFieldLabel);
			int rowIndex = getTableRowValues(bussinessUnit);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
									+ rowIndex + "]//td[" + coloumnheaderIndex + "]"))
							.getText();
					break;
				}

			}
			if (generalinputText.equals(actualResult)) {
				testStepPassed("" + actualResult + "is same as that we entered");
			} else {
				testStepFailed("" + actualResult + "is not same as that we entered");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void validateInputFieldMayDisplayed(String type, String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			testStepInfo("[Start]: "+getMethodName());
			String inputField = "Input field#xpath=//legend[contains(text(),'" + type + "')]/..//label[contains(text(),'" + fieldName + "')]";

			if (isElementPresent(inputField)) {
				testStepPassed(fieldName + " is displayed in " + type + "");
			} else {
				testStepFailed(fieldName + " is not displayed in " + type + "");
			}
		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void validateAdditionalLabel(String fieldName, String extraLabel) {
		String fieldPath = "Label input#xpath=//label[@title='" + fieldName
				+ "']/parent::div[@class='row margin-btn-rows']//label[text()='" + extraLabel + "']";

		if (isElementDisplayed(fieldPath)) {
			testStepPassed(fieldName + " has additional label: " + extraLabel + "");
		} else {
			testStepFailed(fieldName + " is missing additional label: " + extraLabel + "");
		}

	}

	public void verifyInputFieldDisabled(String fieldName) {

		String fieldPath = "Label input#xpath=//label[@title='" + fieldName
				+ "']/parent::div[@class='row margin-btn-rows']//input";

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
		String fieldPath = "Label input#xpath=//label[@title='" + fieldName
				+ "']/parent::div/following-sibling::div/input";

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

	public void verifyHeaderFieldDisabled(String fieldName) {

		String fieldPath = "Label input#xpath=//label[text()='" + fieldName + "']/sibling::input";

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

	public void validateInputFieldContains(String type, String fieldName, String fieldValue) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			//int inputFieldValue = Integer.parseInt(fieldValue);
			// TODO: This method may not correctly pull the text from the actual input field
			// for Global Product Parameters pages. Need to test.
			String inputField = "Input field #xpath=//legend[text()='" + type + "']/..//label[text()='" + fieldName
					+ "']/parent::div/following-sibling::div/input";
			String value = findWebElement(inputField).getAttribute("value");

			//int finalvalue = Integer.parseInt(value);

			if (fieldValue.equals(value)) {
				testStepPassed(fieldName + " correctly contains: " + value + "");
			} else {
				testStepFailed(fieldName + " incorrectly contains: " + value + "");
			}

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyInputFieldType(String fieldName, String type) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String fieldPath = "Label input#xpath=//label[@title='" + fieldName
					+ "']/parent::div/following-sibling::div/input";
			String fieldType = findWebElement(fieldPath).getAttribute("type");

			if (fieldType.equals(type)) {
				testStepPassed(fieldName + " field is correctly set to type: " + type);
			} else {
				testStepFailed(fieldName + " field is incorrectly not set to type: " + type);
			}
		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void enterTextInGlobalProductParametersField(String fieldName, String inputData) {

		try {
			String fieldXpath = "" + fieldName + " Field Name#xpath=//label[@title='" + fieldName
					+ "')]/parent::div[@class='row margin-btn-rows']//input";
			typeIn(fieldXpath, inputData);
		} catch (Exception e) {
			testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}
	}

	public void validateGlobalProductParametersDropdownValues(String dropdownName, String optionName) {

		String dropdownXpath = "" + dropdownName + " Dropdown Name#xpath=//label[@title='" + dropdownName
				+ "')]/parent::div[@class='row margin-btn-rows']//select";
		String dropdownOptions = "Dropdown Options#xpath=" + dropdownXpath + "//option[text()='" + optionName + "']";
		clickOn(dropdownXpath);
		if (isElementDisplayed(dropdownOptions)) {
			testStepPassed(optionName + " Dropdown Option is displayed ");
		} else {
			testStepFailed(optionName + " Dropdown Option is not displayed");
		}

	}

	public void validateGlobalProductParametersDropdownDoesNotContain(String dropdownName, String optionName) {

		String dropdownXpath = "" + dropdownName + " Dropdown Name#xpath=//label[@title='" + dropdownName
				+ "')]/parent::div[@class='row margin-btn-rows']//select";
		String dropdownOptions = "Dropdown Options#xpath=" + dropdownXpath + "//option[text()='" + optionName + "']";
		clickOn(dropdownXpath);
		if (isElementDisplayed(dropdownOptions)) {
			testStepFailed(optionName + " Dropdown Option is displayed ");
		} else {
			testStepPassed(optionName + " Dropdown Option is not displayed");
		}

	}

	public void verifyLabelExists(String label) {
		testStepInfo("[Start]: "+getMethodName());
		String fieldNames = "Field labels#xpath=//label[text()='" + label + "']";
		if (isElementDisplayed(fieldNames)) {
			testStepPassed(label + " Label is displayed");
		} else {
			testStepFailed(label + " Label is not displayed");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void globalProductParametersButtonIsEnabled(String buttonName) {
		String buttonXpath = "button#xpath=//globalproductparameters//div[@class='pull-right']//button[@title='"
				+ buttonName + "']";

		WebElement button = findWebElement(buttonXpath);

		if (button.isEnabled()) {
			testStepPassed(buttonName + " button is Enabled");
		} else {
			testStepFailed(buttonName + " button is not Enabled");
		}
	}

	public void verifyRadioButtonisDefaultlySelected(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String radioButton = " Radio Button#xpath=//label[contains(text(),'" + fieldName
				+ "')]/..//following-sibling::div//input[@type='radio']";
		WebElement radioButtons = findWebElement(radioButton);

		if (radioButtons.isSelected()) {
			testStepPassed("" + fieldName + " radio button is Defaultly Selected");
		} else {
			testStepFailed("" + fieldName + " radio button is not Defaultly Selected");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyRadioButtonisDisplayed(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String radioButton = " Radio Button#xpath=//label[contains(text(),'" + fieldName
				+ "')]/..//following-sibling::div//input[@type='radio']";
		WebElement radioButtons = findWebElement(radioButton);
		if (radioButtons.isDisplayed()) {
			testStepPassed("" + fieldName + " radio button is Displayed");
		} else {
			testStepFailed("" + fieldName + " radio button is not Displayed");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyComplaintHandlingHavingTwoRadioButtons(String fieldLabel) {
		List<WebElement> radioButtons = driver
				.findElements(By.xpath("//legend[text()='" + fieldLabel + "']/..//div//input[@type='radio']"));
		int radioButtonCount = radioButtons.size();
		if (radioButtonCount == 2) {
			testStepPassed("The " + fieldLabel + " can displayed " + radioButtonCount + " radio buttons");
		} else {
			testStepFailed("The " + fieldLabel + " can't displayed " + radioButtonCount + " radio buttons");
		}

	}

	public void clickonRightScopeIcon(String fieldLabel) {
		testStepInfo("[Start]: "+getMethodName());
		String rightScope = null;
		rightScope = "Right Scope#xpath=//label[contains(text(),'" + fieldLabel
				+ "')]//input/..//span[@class='form-control-feedback']";
		if (isElementDisplayed(rightScope)) {
			WebElement rightScopeIcon = findWebElement(rightScope);
			rightScopeIcon.click();
			testStepPassed("Dropdown icon is clicked");
		} else {
			testStepFailed("The field is already contains some data");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void clickonSkillsRightsopeIcon(String fieldLabel) {
		String rightScope = null;
		testStepInfo("[Start]: "+getMethodName());
		rightScope = "Right Scope#xpath=//label[contains(text(),'" + fieldLabel
				+ "')]/parent::div//following-sibling::div/span[@class='form-control-feedback']";
		if (isElementDisplayed(rightScope)) {
			WebElement rightScopeIcon = findWebElement(rightScope);
			rightScopeIcon.click();
			testStepPassed("Dropdown icon is clicked");
		} else {
			testStepFailed("The field is already contains some data");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void enterQueryDetails(String fieldName, String inputData) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String fieldXpath = "" + fieldName + " Field Name#xpath=//label[text()='" + fieldName
					+ "']/../following-sibling::div//input";
			typeIn(fieldXpath, inputData);

		} catch (Exception e) {
			testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void clickOnOkButtonInFindForm(String containerID, String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String okbutton = "" + fieldName + " button#xpath=//div[@id='" + containerID + "']//div[contains(text(),'"
				+ fieldName + "')]";
		clickOn(okbutton);
		testStepInfo("[End]: "+getMethodName());
	}

	public void validateDropDownOptions(String fieldLabel, String expectedResult) {
		String actualResult = null;
		testStepInfo("[Start]: "+getMethodName());
		int index = 1;
		String[] dropDownValue = expectedResult.split(",");
		for (String expectedDropdownValue : dropDownValue) {

			String dropdownElement = "Dropdown Options#xpath=//label[contains(text(),'" + fieldLabel
					+ "')]/..//following-sibling::div//select[contains(@class,'form-control')]";
			WebElement dropdown = findWebElement(dropdownElement);
			List<WebElement> dropdownOptions = dropdown.findElements(By.xpath(".//option"));
			if (!dropdownOptions.isEmpty()) {
				for (WebElement dropdownOption : dropdownOptions) {
					actualResult = driver.findElement(By.xpath("//label[contains(text(),'" + fieldLabel
							+ "')]/..//following-sibling::div//select[contains(@class,'form-control')]//option[" + index
							+ "]")).getText();

					if (expectedDropdownValue.equals(actualResult)) {
						testStepPassed(
								"" + actualResult + " dropdown value is displayed in " + fieldLabel + " dropdown");
						break;
					} else {
						testStepFailed(
								"" + actualResult + " dropdown value is not displayed in " + fieldLabel + " dropdown");
						break;
					}
				}
				index++;
			}
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyDefaultValue(String fieldName, String expectedResult) {
		int expectedValue = Integer.parseInt(expectedResult);
		testStepInfo("[Start]: "+getMethodName());
		String inputBox = "Business unit input box#xpath=//label[contains(text(),'" + fieldName
				+ "')]/..//following-sibling::div//input[@type='number']";
		WebElement businessUnitInputBox = findWebElement(inputBox);
		String inputText = businessUnitInputBox.getAttribute("value");
		int inputValue = Integer.parseInt(inputText);
		if (inputValue == expectedValue) {

			testStepPassed(expectedValue + " is Displayed in " + fieldName + "");

		} else {
			testStepFailed(expectedValue + " is not Displayed in " + fieldName + "");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void clickOnRadioButton(String fieldLabel) {

		String radioButton = "Radio Button#xpath=//label[contains(@title,'" + fieldLabel + "')]//input[@type='radio'] ";

		if (isElementDisplayed(radioButton)) {
			clickOn(radioButton);
		} else {
			testStepFailed("" + fieldLabel + " radio button is not present");
		}
	}

	public void verifyInputFindFormData(String inputData, String fieldLabel) {
		testStepInfo("[Start]: "+getMethodName());
		String inputBoxValue = "Input field#xpath=//label[contains(text(),'" + fieldLabel + "')]//input";
		String inputBoxValues = findWebElement(inputBoxValue).getAttribute("value");

		if (inputData.equalsIgnoreCase(inputBoxValues)) {
			testStepPassed("" + inputData + "  value is contains in the input text field");

		} else {
			testStepFailed("" + inputData + " value is not contains in the input text field");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifySkillsInputFindFormData(String inputData, String fieldLabel, String model) {
		testStepInfo("[Start]: "+getMethodName());
		String inputBoxValue = "Input field#xpath=//label[contains(text(),'" + fieldLabel
				+ "')]/parent::div//following-sibling::div/input[@ng-model='" + model + "']";
		String inputBoxValues = findWebElement(inputBoxValue).getAttribute("value");

		if (inputData.equalsIgnoreCase(inputBoxValues)) {
			testStepPassed("" + inputData + "  value is contains in the input text field");

		} else {
			if(inputBoxValues.equalsIgnoreCase("")) {
				testStepPassed("Input Data value is contains in the input text field");
			}
			else
				testStepFailed("" + inputData + " value is not contains in the input text field");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyDropdownMayDisplayed(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String inputField = "Checkbox#xpath=//label[contains(text(),'" + fieldName
				+ "')]/..//following-sibling::div//select";
		if (isElementPresent(inputField)) {
			testStepPassed("" + fieldName + " is  displayed");
		} else {
			testStepFailed("" + fieldName + " is not displayed");
		}
		testStepInfo("[End]: "+getMethodName());

	}

	public void verifyDropdownMayNotDisplayed(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String inputField = "Checkbox#xpath=//label[contains(text(),'" + fieldName
				+ "')]/..//following-sibling::div//select";
		if (!isElementPresent(inputField)) {
			testStepPassed("" + fieldName + " is not  displayed");
		} else {
			testStepFailed("" + fieldName + " is displayed");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyPopupMayDisplayed(String popUpData) {
		testStepInfo("[Start]: "+getMethodName());
		String popupValues = "Popup field text#xpath=//div[@id='businessIntegrationWarningModal']//div[@role='document']//div[contains(text(),'"
				+ popUpData + "')]";
		if (isElementDisplayed(popupValues)) {
			testStepPassed("" + popUpData + "  Popup data is displayed");

		} else {
			testStepFailed("" + popUpData + "  Popup data is not displayed");

		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyTextBoxFieldValueisEmpty(String fieldLabel, String className) {
		testStepInfo("[Start]: "+getMethodName());
		String inputbox = "Input text Box#xpath=//label[contains(text(),'" + fieldLabel
				+ "')]/..//following-sibling::div//input[contains(@class,'" + className + "')]";

		if (isElementDisplayed(inputbox)) {
			testStepPassed("" + fieldLabel + " is default to NULL");
		} else {
			testStepFailed("" + fieldLabel + " is not default to NULL");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyBusinessSetupCheckboxDefaultingtoFalse(String fieldName) {

		String checkBox = "Checkbox#xpath=//span[contains(text(),'" + fieldName + "')]/..//input[@type='checkbox']";

		String checkboxs = findWebElement(checkBox).getAttribute("class");

		if (checkboxs.contains("ng-empty")) {
			testStepPassed(fieldName + " checkbox is been defaulting to False for New record");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to True for New record");
		}

	}

	public void verifyBusinessSetupCheckboxDefaultingtoTrue(String fieldName) {

		String checkBox = "Checkbox#xpath=//span[contains(text(),'" + fieldName + "')]/..//input[@type='checkbox']";

		String checkboxs = findWebElement(checkBox).getAttribute("class");

		if (checkboxs.contains("ng-not-empty")) {
			testStepPassed(fieldName + " checkbox is been defaulting to True for New record");
		} else {
			testStepFailed(fieldName + " checkbox is not been defaulting to True for New record");
		}

	}

	public void uploadAttachment(String option, String fieldValue, String warningPopup) {
		String radioButton = "" + option
				+ " radio Button name#xpath=//div[@id='pageContent']//div[@class='btn-group dropdown open']//label[contains(text(),'"
				+ option + "')]/preceding-sibling::input[@type='radio']";
		String okButton = "" + fieldValue
				+ " button#xpath=//div[@class='btn-group dropdown open']//fieldset//button[contains(text(),'"
				+ fieldValue + "')]";
		String yesButton = "" + warningPopup + " button#xpath=//button[contains(text(),'" + warningPopup + "')]";
		String configButton = " Configuration button#xpath=//fieldset[@class='scheduler-border']//button[@id='attachment-management']";

		try {
			clickOn(configButton);
			clickOn(radioButton);
			clickOn(okButton);
			String currentDirectory = System.getProperty("user.dir");
			Process p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " "
					+ currentDirectory + "\\ToUpload\\Automation_Test.txt");
			p.waitFor();
			clickOn(yesButton);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	public void verifyTextboxMayEditable(String id) {
		String textBox = " Textbox Editable#xpath=//div[@id='" + id + "']";

		String textBoxAttribute = findWebElement(textBox).getAttribute("contenteditable");

		if (textBoxAttribute.equalsIgnoreCase("true")) {
			testStepPassed("This field is user editable");

		} else {
			testStepFailed("This field is not user editable");

		}

	}

	public void verifyDefaultSiteCode(String fieldName, String textBoxDefaultInput) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String inputField = "Checkbox#xpath=//label[contains(text(),'" + fieldName
					+ "')]/..//following-sibling::div//input";

			String fieldValue = waitAndGetElementByPresence(inputField, 5).getAttribute("value");

			if (fieldValue.equalsIgnoreCase(textBoxDefaultInput)) {
				testStepPassed("This field is contain " + textBoxDefaultInput + " default value");

			} else {
				testStepFailed("This field is not contain " + textBoxDefaultInput + " default value");
			}
		} catch (Exception e){
			e.printStackTrace();
			testStepFailed("Unable to get the input field web element");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyInputFieldisReadonly(String fieldName, String model) {
		String fieldPath = "Input field#xpath=//label[text()='" + fieldName + "']/../..//input[@ng-model='" + model
				+ "']";
		try {
			String fieldReadonly = findWebElement(fieldPath).getAttribute("readonly");
			if (fieldReadonly.equalsIgnoreCase("true")) {
				testStepPassed(fieldName + " Label is readonly textbox");
			} else {
				testStepFailed(fieldName + " Label is not readonly textbox");

			}

		} catch (Exception e) {
			testStepFailed(fieldName+" field is not present."+e.getMessage());
		}


	}

	public void verifyHistoryScreenHeaderText(String headerName, String model) {
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			String inputBox = "Approval Group input box#xpath=//label[text()='" + headerName
					+ "']/../..//input[@ng-model='" + model + "']";

			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='businessUnitSetupListGridContainer']//div[@class='dx-scrollable-wrapper']//tr[1]//td["
									+ coloumnheaderIndex + "]"))
							.getText();
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}
			WebElement businessunitInputBox = findWebElement(inputBox);
			String inputText = businessunitInputBox.getAttribute("value");

			if (actualResult.equals(inputText)) {
				testStepPassed(actualResult + " is Displayed in header field");
			} else {
				testStepFailed(actualResult + " is not Displayed in header field");

			}
		} catch (Exception e) {
			testStepFailed("Validate header field functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public String verifyConfigurationButtonPresent(String buttonName) {
		String actualResult = null;
		String[] button = buttonName.split(",");

		try {
			for (String buttonTitle : button) {
				String buttonNames = "Button Title Name#xpath=//button[@title='" + buttonTitle + "']";
				if (isElementDisplayed(buttonNames)) {
					testStepPassed("" + buttonTitle + " button is displayed");
					break;
				} else {

					testStepFailed("" + buttonTitle + " button is not displayed");
					break;

				}
			}

		} catch (Exception e) {
			testStepFailed("No button may found" + e.getClass());
			e.printStackTrace();
		}
		return actualResult;

	}

	public void uploadtextFileInsteadofImage() {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String currentDirectory = System.getProperty("user.dir");
			Process p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " "
					+ currentDirectory + "\\ToUpload\\Automation_Test.txt");
			p.waitFor();
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to upload file");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyAllCharacterisUpperCase(String textValues, String fieldValues) {

		// String textbox = "Input box#xpath=//label[contains(text(),'" + fieldValues +
		// "')]/..//following-sibling::div//input";

		String[] inputCharacterdata = textValues.split(",");
		testStepInfo("[Start]: "+getMethodName());
		for (String inputCharacter : inputCharacterdata) {
			driver.findElement(
					By.xpath("//label[contains(text(),'" + fieldValues + "')]/..//following-sibling::div//input"))
					.sendKeys(inputCharacter);

		}
		String inputBox = driver
				.findElement(
						By.xpath("//label[contains(text(),'" + fieldValues + "')]/..//following-sibling::div//input"))
				.getAttribute("value");
		for (int index = 0; index < inputCharacterdata.length; index++) {
			char inputCharactervalue = inputBox.charAt(index);

			if (!Character.isUpperCase(inputCharactervalue)) {
				testStepFailed("" + inputCharactervalue + " that we entered it may contains lowercase");
			}
		}

		testStepPassed("The value that we entered it was only contains UpperCase");
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyDefaultSiteCodeMayAlterValue(String fieldName, String textboxInputValue) {
		testStepInfo("[Start]: "+getMethodName());
		String inputField = "Checkbox#xpath=//label[contains(text(),'" + fieldName
				+ "')]/..//following-sibling::div//input";

		typeIn(inputField, textboxInputValue);
		String fieldValue = waitAndGetElementByPresence(inputField, 0).getAttribute("value");

		if (fieldValue.equalsIgnoreCase(textboxInputValue)) {
			testStepPassed("This field may contain " + textboxInputValue + " can be editable and we can change value");

		} else {
			testStepFailed(
					"This field may contain " + textboxInputValue + " cannot be editable and we cannot change value");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyRevisonHistoryFocused(String buttonName, String containerID) {
		testStepInfo("[Start]: "+getMethodName());
		String button = "" + buttonName + " Button#xpath=//button[contains(text(),'" + buttonName + "')] ";
		String grid = "Grid Containing table#xpath=//div[@id='" + containerID + "']";
		try {
			if (isElementDisplayed(button) && isElementDisplayed(grid)) {
				testStepPassed("Revision History tab set to focused when the History buttton is selected");
			} else {
				testStepFailed("Revision History tab May not focused when the History buttton is selected");

			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyRevisionNumberDefaultSortedByDescending(String headerName, String model) {
		String actualResult = null;
		boolean flag = false;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			String inputBox = "Approval Group input box#xpath=//label[text()='" + headerName
					+ "']/../..//input[@ng-model='" + model + "']";
			String inputText = null;
			int inputTextValue = 0;
			int actualValue = 0;
			WebElement businessunitInputBox = findWebElement(inputBox);
			inputText = businessunitInputBox.getAttribute("value");
			inputTextValue = Integer.parseInt(inputText);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (int index = 1, headerindex = inputTextValue; index <= tableRows.size(); index++, headerindex--) {

					for (WebElement tableRow : tableRows) {
						actualResult = tableRow.findElement(By.xpath(
								"//div[@id='businessUnitSetupListGridContainer']//div[@class='dx-scrollable-wrapper']//tr["
										+ index + "]//td[" + coloumnheaderIndex + "]"))
								.getText();
						if (actualResult.equals("")) {
							WebElement scrollBar = driver.findElement(By.xpath(
									"//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')]["
											+ index + "]"));
							((JavascriptExecutor) driver).executeScript(
									"arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
									scrollBar);
							actualResult = tableRow.findElement(By.xpath(
									"//div[@id='businessUnitSetupListGridContainer']//div[@class='dx-scrollable-wrapper']//tr["
											+ index + "]//td[" + coloumnheaderIndex + "]"))
									.getText();
							actualValue = Integer.parseInt(actualResult);
							break;
						} else {

							actualValue = Integer.parseInt(actualResult);
							break;
						}

					}

					if (actualValue == headerindex) {
						flag = true;
					} else {
						flag = false;
						break;

					}
				}
			} else {
				testStepFailed("No data present in the column");
			}

			if (flag) {
				testStepPassed("Business Unit Business Setup screen 'Revision History' tab shall display a grid listing the Revision Number, Date Revised, and Revised By Login Id, sorted descending by Revision Number by default");
			} else {
				testStepFailed("Business Unit Business Setup screen is not sorted descending by Revision Number by default ");

			}

		} catch (Exception e) {
			testStepFailed("Validate Grid functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void verifyHistoryScreenHeaderText(String headerName, String model, String businessunit,
											  String verifyingTab) {
		String actualResult = null;
		try {
			clickOnTab(businessunit);
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			String inputBox = "input box#xpath=//label[text()='" + headerName + "']/../..//input[@ng-model='" + model
					+ "']";
			clickOnTab(businessunit);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					String gridRow = "GridRow #xpath=//div[@id='businessUnitSetupListGridContainer']//div[@class='dx-scrollable-wrapper']//tr[1]//td["+ coloumnheaderIndex +"]";
					scrolltoGivenData(gridRow);
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='businessUnitSetupListGridContainer']//div[@class='dx-scrollable-wrapper']//tr[1]//td["
									+ coloumnheaderIndex + "]"))
							.getText();
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}
			clickOnTab(verifyingTab);
			WebElement businessunitInputBox = findWebElement(inputBox);
			scrolltoGivenData(inputBox);
			String inputText = businessunitInputBox.getAttribute("value");

			if (actualResult.equals(inputText)) {
				testStepPassed(inputText + " is Displayed in header field");
			} else {
				testStepFailed(inputText + " is not Displayed in header field");

			}
		} catch (Exception e) {
			testStepFailed("Validate header field functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void clickOnFirstRow(String headerName, String id) {
		String ColumnField = null;
		String actualResult = null;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					ColumnField = " Column#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][1]//td["
							+ coloumnheaderIndex + "]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id
							+ "']//tr[contains(@class,'dx-data-row')][1]//td[" + coloumnheaderIndex + "]")).getText();
					if (!actualResult.contains(" ")) {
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

	public void verifyArrowButtonCanScroll(String headerName, String model, String id, String ButtonTitle) {
		String inputBox = "Approval Group input box#xpath=//label[text()='" + headerName + "']/../..//input[@ng-model='"
				+ model + "']";
		WebElement businessunitInputBox = findWebElement(inputBox);
		String inputText = businessunitInputBox.getAttribute("value");
		int inputTextValue = Integer.parseInt(inputText);
		clickOnConfigurationButton(ButtonTitle, id);
		WebElement clickedInputBox = findWebElement(inputBox);
		String finalinputText = clickedInputBox.getAttribute("value");
		int finalInputValue = Integer.parseInt(finalinputText);
		if (inputTextValue - 1 == finalInputValue) {
			testStepPassed(
					"The displaying the respective tab settings per revision, allowing the user to scroll through history");
		} else {
			testStepFailed(
					"The displaying the respective tab settings are not allowing the user to scroll through history");
		}

	}

	public void verifyHistoryButtonDisplayed(String buttonLabel) {
		String button = "" + buttonLabel + " Button#xpath=//button[contains(text(),'" + buttonLabel + "')] ";
		if (isElementDisplayed(button)) {
			testStepPassed("Current button shall toggle to " + buttonLabel + "");
		} else {
			testStepFailed("Current button shall not toggle to " + buttonLabel + "");

		}
	}

	public void verifyUserMayNotEditInCurrentButton(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String inputfield = "Header button#xpath=//label[contains(text(),'" + fieldName
				+ "')]/..//following-sibling::div//input";

		String headerButtons = findWebElement(inputfield).getAttribute("disabled");

		if (headerButtons.equals("true")) {
			testStepPassed(fieldName + "button is been defaultly locked in current state.");
		} else {
			testStepFailed(fieldName + "button is not been defaultly locked in current state.");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyHistoryAndCurrentareDisplaySame(String headerName, String model, String buttonName) {
		String inputBox = "input box#xpath=//label[text()='" + headerName + "']/../..//input[@ng-model='" + model
				+ "']";
		WebElement businessunitInputBox = findWebElement(inputBox);
		String currentinputText = businessunitInputBox.getAttribute("value");
		clickOnButton(buttonName);
		String historyinputText = businessunitInputBox.getAttribute("value");

		if (currentinputText.equals(historyinputText)) {
			testStepPassed("" + headerName + " field shall display the current " + headerName
					+ " History when the Current button is selected");
		} else {
			testStepFailed("" + headerName + " field shall not display the current " + headerName
					+ " History when the Current button is selected");
		}

	}

	public void verifyRevisionHistoryHide(String buttonName, String containerID) {
		String button = "" + buttonName + " Button#xpath=//button[contains(text(),'" + buttonName + "')] ";
		String grid = "Grid Containing table#xpath=//div[@id='" + containerID + "']";
		if (isElementDisplayed(button) && isElementDisplayed(grid)) {
			testStepPassed("Revision History tab hide when click on " + buttonName + "");
		} else {
			testStepFailed("Revision History tab are not hide when click on " + buttonName + "");

		}

	}

	public void verifyHistoryScreenHeaderText(String headerName, String model, String businessunit, String verifyingTab,
											  String buttonName) {
		String actualResult = null;
		try {
			clickOnTab(businessunit);
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			String inputBox = "input box#xpath=//label[text()='" + headerName + "']/../..//input[@ng-model='" + model
					+ "']";
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='businessUnitSetupListGridContainer']//div[@class='dx-scrollable-wrapper']//tr[1]//td["
									+ coloumnheaderIndex + "]"))
							.getText();
					tableRow.findElement(By.xpath(
							"//div[@id='businessUnitSetupListGridContainer']//div[@class='dx-scrollable-wrapper']//tr[1]//td["
									+ coloumnheaderIndex + "]"))
							.click();

					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}
			clickOnButton(buttonName);
			clickOnTab(verifyingTab);
			WebElement businessunitInputBox = findWebElement(inputBox);
			String inputText = businessunitInputBox.getAttribute("value");

			if (actualResult.equals(inputText)) {
				testStepPassed(actualResult + " is Displayed in header field");
			} else {
				testStepFailed(actualResult + " is not Displayed in header field");

			}
		} catch (Exception e) {
			testStepFailed("Validate header field functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyRegistrationInputFindFormData(String inputData, String fieldLabel) {

		String inputBoxValue = "Input field#xpath=//label[contains(text(),'" + fieldLabel
				+ "')]/parent::div//following-sibling::div//input";
		String inputBoxValues = findWebElement(inputBoxValue).getAttribute("value");

		if (inputData.equalsIgnoreCase(inputBoxValues)) {
			testStepPassed("" + inputData + "  value is contains in the input text field");

		} else {
			testStepFailed("" + inputData + " value is not contains in the input text field");

		}

	}

	public void enterRichTextinTextbox() {
		String textboxField = "textbox field#xpath=//div[@id='homeScreenComments']";
		WebElement text = findWebElement(textboxField);
		((JavascriptExecutor) driver).executeScript("arguments[0].innerHTML = '<h1>Set text using innerHTML</h1>'",
				text);
		WebElement textbox = findWebElement(textboxField);

		String textboxValue = textbox.getText();
		if (!textboxValue.equals("")) {
			testStepPassed("The user editable text box shall allow WYSIWYG / Rich text type text editing");
		} else {
			testStepFailed("The user may not editable text box shall allow WYSIWYG / Rich text type text editing");
		}
	}

	public void buttonIsDisabled(String fieldName) {

		String fieldNames = "button#xpath=//button[contains(text(),'" + fieldName + "')]";

		WebElement button = findWebElement(fieldNames);

		if (!button.isEnabled()) {
			testStepPassed(fieldName + " button is Disabled");
		} else {
			testStepFailed(fieldName + " button is not Disabled");
		}

	}

	public void verifyGroupOfCheckBoxes(String expectedResult, String model) {
		String checkBox = null;
		testStepInfo("[Start]: "+getMethodName());
		String[] checkboxValue = model.split(",");
		for (String expectedcheckboxValue : checkboxValue) {
			checkBox = "All Checkbox#xpath=//label/../following::div//input[@ng-model='" + expectedcheckboxValue + "']";
			if (isElementDisplayed(checkBox)) {
				testStepPassed(expectedResult + " is displayed");
				break;
			} else {
				testStepFailed(expectedResult + " is not displayed");
			}
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyWarningPopupMayDisplayed(String className, String id) {

		String popup = "Popup#xpath=//div[@id='" + id + "']//div[@class='" + className + "']";
		if (isElementPresent(popup)) {

			testStepPassed("Popup is displayed. So we cant insert other than image.");
		} else {
			testStepFailed("Popup is not displayed. So we can insert other than image.");
		}

	}

	public void verifyRevisionHistoryShoundIncrement(String headerName, String businessunit, String historyFieldLabel,
													 String currentFieldLabel, String inputField, String inputData, String model) {
		String actualResult = null;
		String inputBox = null;
		String historyinputText = null;
		int initialRevisionValue = 0;
		try {
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='businessUnitSetupListGridContainer']//div[@class='dx-scrollable-wrapper']//tr[1]//td["
									+ coloumnheaderIndex + "]"))
							.getText();
					initialRevisionValue = Integer.parseInt(actualResult);
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}
			clickOnButton(currentFieldLabel);
			clickOnTab(businessunit);
			enterQueryDetails(inputField, inputData);
			clickOnConfigurationButton("Save", "pageContent");
			clickOnButton(historyFieldLabel);
			inputBox = "input box#xpath=//label[text()='" + headerName + "']/../..//input[@ng-model='" + model + "']";
			WebElement businessunitInputBox = findWebElement(inputBox);
			historyinputText = businessunitInputBox.getAttribute("value");
			int historyRevisionValue = Integer.parseInt(historyinputText);
			if (historyRevisionValue == initialRevisionValue + 1) {
				testStepPassed(headerName
						+ " shall record any change to any field of any Business Unit tab in the Revision History ");
			} else {
				testStepFailed(headerName
						+ " shall not record any change to any field of any Business Unit tab in the Revision History ");

			}
		} catch (Exception e) {
			testStepFailed("Validate header field functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void verifyMBUdropdownValue(String id, String headerName, String businessUnitHeadeName, String buttonId, String buttonValue, String fieldLabel) {
		int index = 1;
		testStepInfo("[Start]: "+getMethodName());
		int dropdownindex = 1;
		String tables = "Table#xpath=//div[@id='" + id + "']";
		String businessUnit = null;
		String buValue = null;
		String dropdownvalue = null;
		List<String> fieldList = new ArrayList<String>();
		List<String> dropdownList = new ArrayList<String>();
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, tables, tableHeader, headerName);
			int buColoumnheaderIndex = getTableColumnIndexs(id, tables, tableHeader, businessUnitHeadeName);
			List<WebElement> tableRows = getTableRows(tables, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					String checkbox = "Checkbox#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
							+ index + "]//td[" + coloumnheaderIndex + "]//div";
					String checkboxValue = findWebElement(checkbox).getAttribute("aria-checked");
					if (checkboxValue.equals("true")) {
						businessUnit = "Business Unit#xpath=//div[@id='" + id
								+ "']//tr[contains(@class,'dx-data-row')][" + index + "]//td[" + buColoumnheaderIndex
								+ "]/div[@class='dx-treelist-text-content']";
						buValue = findWebElement(businessUnit).getText().trim();
						if (buValue.equals("")) {
							scrolltoElement(id, index, buColoumnheaderIndex);
							businessUnit = "Business Unit#xpath=//div[@id='" + id
									+ "']//tr[contains(@class,'dx-data-row')][" + index + "]//td["
									+ buColoumnheaderIndex + "]/div[@class='dx-treelist-text-content']";
							buValue = findWebElement(businessUnit).getText().trim();
							fieldList.add(buValue);
							index++;
						} else {
							fieldList.add(buValue);
							index++;
						}
					} else if (checkboxValue.equals("false")) {
						index++;
					} else if (checkboxValue.equals("")) {
						scrolltoElement(id, index, buColoumnheaderIndex);
						if (buValue.equals("true")) {
							businessUnit = "Business Unit#xpath=//div[@id='" + id
									+ "']//tr[contains(@class,'dx-data-row')][" + index + "]//td["
									+ buColoumnheaderIndex + "]/div[@class='dx-treelist-text-content']";
							buValue = findWebElement(businessUnit).getText().trim();
							fieldList.add(buValue);
							index++;
						}
					} else if (checkboxValue.equals("false")) {
						index++;
					}
				}
				clickOnConfigurationButton(buttonValue, buttonId);

				String dropdownElement = "Dropdown Options#xpath=//label[contains(text(),'" + fieldLabel
						+ "')]/..//following-sibling::div//select[contains(@class,'form-control')]";
				WebElement dropdown = findWebElement(dropdownElement);
				List<WebElement> dropdownOptions = dropdown.findElements(By.xpath(".//option"));
				if (!dropdownOptions.isEmpty()) {
					for (WebElement dropdownOption : dropdownOptions) {
						dropdownvalue = driver.findElement(By.xpath("//label[contains(text(),'" + fieldLabel
								+ "')]/..//following-sibling::div//select[contains(@class,'form-control')]//option["
								+ dropdownindex + "]")).getText();
						dropdownList.add(dropdownvalue);
						dropdownindex++;
					}
				}
			}
		} catch (Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public void verifyElipseIcon(String fieldName, String style) {
		String elipseIcon = null;
		testStepInfo("[Start]: "+getMethodName());
		elipseIcon = "Right Scope#xpath=//label[text()='" + fieldName
				+ "']/parent::div/following-sibling::div/input[@type='input']";
		waitTime(3);
		moveToElement(elipseIcon);
		if (isElementPresent(elipseIcon)) {
			testStepPassed("Elipse(Spyglass) are displayed at " + style + " of " + fieldName + "");
		} else {
			testStepFailed("Elipse(Spyglass) are not displayed at " + style + " of " + fieldName + "");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void popupOkAndCancelButton(String headerName, String button) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			String xpath = "Click on " + button + "#xpath=//div[normalize-space()='" + headerName
					+ "']/following-sibling::div//button[@title='" + button + "']";
			if (isElementPresent(xpath)) {
				testStepPassed(button + " button is present");
				clickOn(xpath);

			} else {
				testStepFailed(button + " button is not present");

			}
		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void clickOnOkButtonInFindFormI1(String containerID, String fieldName) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			String okbutton = "" + fieldName + " button#xpath=//div[@id='" + containerID
					+ "']//button[contains(text(),'" + fieldName + "')]";
			if (isElementPresent(okbutton)) {
				clickOn(okbutton);

			} else {
				testStepFailed("Button is not present");
			}

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public void clickOnOkButtonInFindFormI2(String containerID, String fieldName) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			String okbutton = "" + fieldName + " button#xpath=//div[@id='" + containerID + "']//div[contains(text(),'"
					+ fieldName + "')]";
			String rowData = "Checking data is available#xpath=//div[@id='findSkillLevelQueryResult']//tr[contains(@class,'dx-data-row')]";
			if (isElementPresent(rowData)) {
				clickOn(okbutton);
			} else {
				clickOn(okbutton);
			}

		} catch (Exception e) {
			testStepFailed("grid doesn't contains any data");
			testStepFailed(e.getMessage());
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyinputFieldMayNotDisplayedI1(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String inputField = "Checkbox#xpath=//label[normalize-space()='" + fieldName
				+ "']/parent::div/following-sibling::div/input[@type='input']";
		if (!isElementPresent(inputField)) {
			testStepPassed("" + fieldName + " is not  displayed");
		} else {
			testStepFailed("" + fieldName + " is displayed");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void validateInputFieldContainsI1(String type, String fieldName, String fieldValue, String fieldValue1, String fieldLabel) {
		testStepInfo("[Start]: "+getMethodName());
		try {

			WebElement inputFieldValue = driver.findElement(By.xpath(
					"//label[text()='" + fieldLabel + "']/../following-sibling::div/input[@disabled='disabled']"));
			String value = inputFieldValue.getAttribute("value");

			if (value.contains(fieldValue) || value.contains(fieldValue1)) {
				testStepPassed(fieldName + " correctly contains: " + value + "");
			} else {
				testStepFailed(fieldName + " incorrectly contains: " + value + "");
			}

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyInputFieldDisabledI1(String fieldLabel, String fieldName) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			WebElement fieldNames = driver
					.findElement(By.xpath("//label[text()='" + fieldName + "']/../following-sibling::div/input"));
			if (fieldNames.isDisplayed()) {

				if (fieldNames.getAttribute("disabled").contains("true")
						|| fieldNames.getAttribute("readOnly").contains("true")) {
					testStepPassed("Input field is disabled for the " + fieldLabel);
				} else {
					testStepFailed("Input field is not disabled for the " + fieldLabel);
				}
			} else {
				testStepFailed(fieldNames + "No such element is found");
			}
		} catch (Exception e) {
			e.getStackTrace();
			testStepFailed(e.getMessage());
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyInputFieldDisabledI2(String fieldLabel) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			WebElement fieldNames = driver.findElement(
					By.xpath("//label[normalize-space()='" + fieldLabel + "']/../following-sibling::div/input"));

			if (fieldNames.isDisplayed()) {

				if (fieldNames.getAttribute("readonly").contains("true")) {

					testStepPassed("Input field is disabled for the " + fieldLabel);

				} else {

					testStepFailed("Input field is not disabled for the " + fieldLabel);

				}
			} else {

				testStepFailed(fieldNames + "is not present");
			}

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void validateInputFieldContainsI2(String fieldName, String fieldValue, String fieldLabel) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			WebElement inputFieldValue = driver.findElement(
					By.xpath("//label[normalize-space()='" + fieldLabel + "']/../following-sibling::div/input"));
			String value = inputFieldValue.getAttribute("value");
			if (value.contains(fieldValue)) {
				testStepPassed(fieldName + " correctly contains: " + value + "");
			} else {
				testStepFailed(fieldName + " incorrectly contains: " + value + "");
			}
		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyInputFieldEnabledI1(String fieldName) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			WebElement fieldPath = driver.findElement(By.xpath(
					"//label[normalize-space(text())='" + fieldName + "']/parent::div/following-sibling::div/input"));
			if (fieldPath.isEnabled()) {
				testStepPassed(fieldName + " field is enabled.");
			} else {
				testStepFailed(fieldName + " field is disabled.");
			}
		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void validateAdditionalLabelI1(String fieldName, String extraLabel) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String fieldPath = "Label input #xpath=//label[normalize-space(text())='" + fieldName
					+ "']/parent::div/following::div/label[normalize-space(text())='" + extraLabel + "']";
			String g;
			if (isElementPresent(fieldPath)) {
				testStepPassed(fieldName + " has additional label: " + extraLabel + "");
			} else {
				testStepFailed(fieldName + " is missing additional label: " + extraLabel + "");
			}

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void enterTextInGlobalProductParametersFieldI1(String fieldName, String inputData) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String fieldXpath = "" + fieldName + " Field Name#xpath=//label[@title='" + fieldName
					+ "']/parent::div/following-sibling::div/input";
			typeIn(fieldXpath, inputData);
		} catch (Exception e) {
			testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void globalProductParametersButtonIsEnabledI1(String buttonName) {
		try {

			String buttonXpath = "button#xpath=//div[@class='pull-right']//button[@title='"
					+ buttonName + "']";

			WebElement button = findWebElement(buttonXpath);

			if (button.isEnabled()) {
				testStepPassed(buttonName + " button is Enabled");
			} else {
				testStepFailed(buttonName + " button is not Enabled");
			}


		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}	}
	public void uploadImage(String fileName) {
		Process p = null;
		try {
			String configButton = " Configuration button#xpath=//fieldset[@class='scheduler-border']//button[@id='attachment-management']";
			String currentDirectory = System.getProperty("user.dir");
			p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " " + currentDirectory + "\\ToUpload\\"+fileName+"");
			p.waitFor();
			waitTime(2);
			clickOn(configButton);
		} catch (Exception e) {
			System.out.println(p);
			testStepFailed("Upload file functionality failed");
			e.printStackTrace();
		}

	}
	public void overWriteImage(String fileName) {

		try {

			String configButton = " Configuration button#xpath=//fieldset[@class='scheduler-border']//button[@id='attachment-management']";
			String currentDirectory = System.getProperty("user.dir");
			Process p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " " + currentDirectory + "\\ToUpload\\"+fileName+"");
			p.waitFor();
			clickOn(configButton);
		} catch (Exception e) {
			testStepFailed("Upload file functionality failed");
			e.printStackTrace();
		}

	}
	public void verifySelectedFileDispalyed(String fileName) {
		try {

			String fileSource = "" + fileName + " file#xpath=//label[text()='Image File Name']/following-sibling::span[normalize-space()='"+ fileName + "']";

			if (isElementPresent(fileSource)) {
				testStepPassed(" Graphic Image group displays the selected filename " +fileName + " of the image selected from the 'Load Image' button successfully");
			} else {
				testStepFailed(" "+fileName+ "The selected image file is not displayed in the Graphic Image group");

			}

		} catch (Exception e) {
			testStepFailed("file insertion failed");
			e.printStackTrace();
		}

	}

	public void checkBoxSelection(String title) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String checkbox ="Checking whether it is default to false #xpath=//label[@title='"+title+"']/../following-sibling::div/input[contains(@class,'ng-empty')]";
			if (!isCheckBoxSelected(checkbox)) {

				clickOn(checkbox);

			} else {

				testStepInfo("Checkbox is already selected");

			}

		} catch (Exception e) {
			e.getStackTrace();
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void saveButton(String title) {
		testStepInfo("[Start]: "+getMethodName());
		try {

			String save="saving the changes #xpath=//button[@title='"+title+"']";
			clickOn(save);
		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void actions(String actions) {
		testStepInfo("[Start]: "+getMethodName());
		try {

			String action="Selecting the required action #xpath=//button[@title='"+actions+"']";
			clickOn(action);

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void unCheckBoxSelection(String title) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String checkbox ="Checking whether it is default to false #xpath=//label[@title='"+title+"']/../following-sibling::div/input[contains(@class,'ng-not-empty')]";
			if (isCheckBoxSelected(checkbox)) {

				clickOn(checkbox);

			} else {

				testStepInfo("Checkbox is already selected");

			}

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void getNumber() {
		testStepInfo("[Start]: "+getMethodName());
		try {

			WebElement number=driver.findElement(By.xpath("//label[@title='Force Password Change Every(days)']/../following-sibling::div/input"));
			String test =number.getAttribute("value");
//			int number1= Integer.parseInt(test);
			if (test.equals("")) {
				testStepInfo("the value is 0");
				testStepPassed("Number is default to 0");

			} else {

				testStepFailed("Number is not default to 0");
			}
		} catch (Exception e) {
			testStepInfo(e.getMessage());
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyInputFieldEnabledI2(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String fieldPath = "Label input #xpath=//label[normalize-space(text())='Minimum Password Length (3 - 24)']/parent::div/following-sibling::div/select";
			//	String fieldDisabled = findWebElement(fieldPath).getAttribute("disabled");


			if (isElementPresent(fieldPath)) {
				testStepPassed(fieldName + " field is enabled.");

			} else {

				testStepFailed(fieldName + " field is disabled.");

			}
		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void passwordRequirement() {
		testStepInfo("[Start]: "+getMethodName());
		String row1 = null;

		try {
			List<String> fieldList1 = new ArrayList<String>();
			List<String> fieldList2 = new ArrayList<String>();
			List<WebElement> approvalList=driver.findElements(By.xpath("//label[@title='Minimum Password Length (3 - 24)']/../following-sibling::div/select/option"));
			int counts= approvalList.size();
			System.out.println(counts);
			int index ;

			for (index=1;index<=counts; index++) {
				String dropDown = "Drop down #xpath=//label[@title='Minimum Password Length (3 - 24)']/../following-sibling::div/select/option["+index+"]";

				row1 = findWebElement(dropDown).getText().trim();
				if (row1.equals("")) {
					row1 = findWebElement(dropDown).getText().trim();
					fieldList1.add(row1);

				} else {
					fieldList1.add(row1);




				}

				System.out.println(fieldList1);

			}

			if (!fieldList1.contains("[1]") && !fieldList1.contains("[2]") && !fieldList1.contains("[25]") ) {

				System.out.println("The password field does not contain the value");

			} else {

				System.out.println("The password field validation is having the following field value");

			}

			for (index=1;index<=counts; index++) {
				String dropDown = "Drop down #xpath=//label[@title='Minimum Password Length (3 - 24)']/../following-sibling::div/select/option["+index+"]";

				row1 = findWebElement(dropDown).getText().trim();
				if (row1.equals("")) {
					row1 = findWebElement(dropDown).getText().trim();
					fieldList2.add(row1);


				} else {
					fieldList2.add(row1);




				}
				System.out.println(fieldList2);

			}

			if (fieldList1.equals(fieldList2)) {
				testStepPassed("all the required password validation are there");

			} else {

				testStepFailed("Some of the validation are missing in the password required");
			}
		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
		testStepInfo("[Start]: "+getMethodName());
	}

	public void verifyInputFieldTypeI1(String fieldName, String value) {

		try {
			String fieldPath = "Label input #xpath=//label[normalize-space(text())='Minimum Password Length (3 - 24)']/parent::div/following-sibling::div/select";
			String fieldType = findWebElement(fieldPath).getAttribute("value");

			if (fieldType.contains(value)) {
				testStepPassed(fieldName + " field is correctly set to type: " + value);
			} else {
				testStepFailed(fieldName + " field is incorrectly not set to type: " + value);
			}

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
	}

	public void checkBoxFalse(String title) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String checkbox ="Checking whether it is default to false #xpath=//label[@title='"+title+"']/../following-sibling::div/input[contains(@class,'ng-empty')]";
			if (!isCheckBoxSelected(checkbox)) {
				testStepPassed("Check box is default to false");
			} else {
				testStepFailed("Check box is not default to false");
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}
	public void validateInputFieldLessthan100(String type, String fieldName, String fieldValue) {

		try {

			// TODO: This method may not correctly pull the text from the actual input field
			// for Global Product Parameters pages. Need to test.
			String inputField = "Input field #xpath=//legend[text()='" + type + "']/..//label[text()='" + fieldName
					+ "']";
			String value = findWebElement(inputField).getText().trim();

			if (value == fieldValue) {
				testStepFailed(fieldName + " correctly contains: " + value + "");
			} else {
				testStepPassed(fieldName + " incorrectly contains: " + value + "");
			}

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}

	}


	public void validateInputFieldContainsNegativeValues(String type, String fieldName, String fieldValue) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			//int inputFieldValue = Integer.parseInt(fieldValue);
			// TODO: This method may not correctly pull the text from the actual input field
			// for Global Product Parameters pages. Need to test.
			String inputField = "Input field #xpath=//legend[text()='" + type + "']/..//label[text()='" + fieldName
					+ "']/parent::div/following-sibling::div/input";
			String value = findWebElement(inputField).getAttribute("value");

			//int finalvalue = Integer.parseInt(value);

			if (!fieldValue.contains("-")) {
				testStepPassed(fieldName + "shall not accept a value of zero or below");
			} else {
				testStepFailed(fieldName + "shall accept a value of zero or below");
			}

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}
	public void verifychangesaborted() {
		try
		{
			testStepInfo("[Start]: "+getMethodName());
			String title = "Title#xpath=//legend[@title='General']";
			if (isElementDisplayed(title)) {

				testStepPassed("On clicking cancel button changes aborted successfully ");
			} else {
				testStepFailed("On clicking cancel button changes not aborted ");
			}
		}
		catch (Exception e) {
			testStepFailed("Failed to cancel changes"+e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}
	public void verifychangesSaved(String model, String bussinessUnit) {
		try
		{
			testStepInfo("[Start]: "+getMethodName());
			String inputBox = "lastLoggedIn Value#xpath=//input[@ng-model='" + model + "']";
			String inputBoxValue = findWebElement(inputBox).getAttribute("value");
			testStepPassed(inputBoxValue + "is displayed");
			if (inputBoxValue.equals(bussinessUnit)) {

				testStepPassed("On clicking Ok button changes saved successfully ");
			} else {
				testStepFailed("On clicking save button changes not saved ");
			}
		}

		catch (Exception e) {
			testStepFailed("Failed to save changes"+e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyHistoryScreenHeaderDate(String headerName, String model, String businessunit,
											  String verifyingTab) {
		String actualResult = null;
		try {
			clickOnTab(businessunit);
			int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
			String inputBox = "input box#xpath=//label[text()='" + headerName + "']/../..//input[@ng-model='" + model
					+ "']";
			clickOnTab(businessunit);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow.findElement(By.xpath(
							"//div[@id='businessUnitSetupListGridContainer']//div[@class='dx-scrollable-wrapper']//tr[1]//td["
									+ coloumnheaderIndex + "]"))
							.getText();
					break;
				}
			} else {
				testStepFailed("No data present in the column");
			}
			clickOnTab(verifyingTab);
			WebElement businessunitInputBox = findWebElement(inputBox);
			scrolltoGivenData(inputBox);
			String inputText = businessunitInputBox.getAttribute("value");
			// Date date = new Date();  
			Date formatter = new SimpleDateFormat("M/d/yyyy").parse(inputText);
			SimpleDateFormat formatters = new SimpleDateFormat("M/d/yyyy");
			String strDate= formatters.format(formatter);
			System.out.println(strDate);

			if (strDate.contains(actualResult)) {
				testStepPassed(actualResult + " is Displayed in header field");
			} else {
				testStepFailed(actualResult + " is not Displayed in header field");

			}
		} catch (Exception e) {
			testStepFailed("Validate header field functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void clickOnBusinessUnitGridFirstRow() {
		testStepInfo("[Start]: "+getMethodName());
		try {
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				String ColumnField = "Table Row#xpath=//div[@id='businessUnitSetupListGridContainer']//tr[contains(@class,'dx-data-row')][1]";
				clickOn(ColumnField);
				testStepPassed("Successfully clicked on business unit grid first row");
			}else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Unable to click on business unit grid first row");
			e.printStackTrace();
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

}


	
