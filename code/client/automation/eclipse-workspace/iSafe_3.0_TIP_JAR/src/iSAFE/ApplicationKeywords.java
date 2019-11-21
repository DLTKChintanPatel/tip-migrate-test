package iSAFE;

import java.io.File;

import java.io.FileInputStream;
import java.io.FileReader;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;

import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.ui.ExpectedCondition;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;
import automationFramework.GenericKeywords;
import baseClass.BaseClass;

public class ApplicationKeywords extends GenericKeywords {
	Workbook wrkbook=null;
	File file=null;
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
	public void clickOnConfigurationButtonI1(String titleName,String id) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			//id code usage = pageContent
			//id for Query Tab = pageContent
			//id for security Tab in autoLogin Creation = reporting

			String buttonXpath = ""+titleName+" Button#xpath=//div[@id='"+id+"']//button[text()='"+titleName+"']";
			if(isElementDisplayed(buttonXpath))
			{
				clickOnSpecialElement(buttonXpath);
				testStepPassed(""+titleName+" button is clicked");
			}
			else {
				testStepFailed(""+titleName+" button is not clicked");
			}
		} catch (Exception e) {
			testStepFailed(""+titleName+" button is not clicked");
			e.printStackTrace();
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void clickOnFindFormOK() {
		testStepInfo("[Start]: "+getMethodName());
		String btn_ok = "OK#xpath=//div[@id='massUpdate']//div[contains(text(),'Ok')]";
		try{
			clickOnElement(btn_ok, true, true);
			testStepPassed("Successfully clicked on the Find Form OK button");
		}catch(Exception e) {
			writeToLogFile("Info", "Exception :"+e);
			testStepFailed("Failed to click on the clicked on the Find Form OK button");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void clickOnFindFormQuery() {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String tab_Query = "Query Tab#xpath=//div[@id='partNumberFindForm']//a[contains(text(),'Query')]";
			clickOnElement(tab_Query, false, true);
			testStepPassed("Successfully clicked on the part Number Find Form Query");
		}catch(Exception e) {
			writeToLogFile("Info", "Exception :"+e);
			testStepFailed("Failed to click on the part Number Find Form Query");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}



	/**
	 * Retrieving table header index
	 *
	 * @param table
	 * @param tableHeader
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

	public void login(){
		testStepInfo("[Start]: "+getMethodName());
		login(getConfigProperty("UserName"), getConfigProperty("Password"));
		testStepInfo("[End]: "+getMethodName());
	}

	public void login(String username, String password) {
		try {
			if(isElementPresent(GOR.txt_username)) {
				typeIn(GOR.txt_username, username);
				typeIn(GOR.txt_password, password);
				clickOn(GOR.btn_login);
			}
			else {
				testStepSkipped("Login Skipped cause Login page not appeared.");
			}			
			if(!waitForElementToBeVisible(GOR.side_menu_bar_locator, 180))
				testStepSkipped("Login Skipped cause home page not appeared in expected time.");
			if(isElementPresent(GOR.login_logo)) {
				testStepPassed("Login Sucessful");
			}
			else {
				testStepFailed("Login Failed.");
			}
		}
		catch(Exception e) {
			testStepFailed("Login functionality failed.ERRROR :"+e.getMessage());
		}
	}

	public void waitForElementFast2(String xpath, long timeOutInSeconds) {
		try {
			WebDriverWait wait = new WebDriverWait(driver, timeOutInSeconds);
			WebElement element = driver.findElement(By.xpath(xpath));
			wait.until(ExpectedConditions.visibilityOf(element));
		}
		catch (Exception e)
		{
			// TODO Auto-generated catch block
			e.printStackTrace();

			testStepFailed("Element not found in "+timeOutInSeconds+ "seconds");

		}
	}

	public void logout()
	{
		testStepInfo("[Start]: "+getMethodName());
		try {
			testStepInfo("Logout");
			selectFromSettingsDropDown("Logout");
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :"+e.getMessage());
			e.printStackTrace();
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public WebElement waitForElementFast(String xpath, long timeOutInSeconds) {
		ExpectedCondition<WebElement> function = ExpectedConditions
				.visibilityOfElementLocated(By.xpath(xpath));
		return waitForElementFast(function, "Unable to locate element " + xpath
				+ " within " + timeOutInSeconds, timeOutInSeconds);
	}

	private WebElement waitForElementFast(ExpectedCondition<WebElement> function, String string,
										  long timeOutInSeconds) {
		// TODO Auto-generated method stub
		return null;
	}

	public void moveToTheElement(String xpath)
	{
		try
		{
			WebElement element = driver.findElement(By.xpath(xpath));
			((JavascriptExecutor)driver).executeScript("arguments[0].scrollIntoView();", element);
		}
		catch (Exception e)
		{
			testStepFailed("Exception : "+e.getStackTrace());
		}
	}

	public void supplierManagementPageNavigation(String navigation)
	{
		driver.findElement(By.xpath("//button/i[contains(@class, '"+navigation+"')]")).click();
	}

	public void verifytheSpecifiedTabisSelectedandinActiveState(String tabName)
	{
		testStepInfo("[Start]: "+getMethodName());
		if (driver.findElement(By.xpath("//ul[contains(@role,'tablist')]//li[contains(@class,'active')]//a[contains(text(),'"+tabName+"')]")).isDisplayed())
		{
			testStepPassed(tabName+" Tab is selected and in Active state");
		}
		else
		{
			testStepFailed(tabName+" Tab is selected and in Active state");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void navigatetoSpecificTabinSupplyManagement(String tabName)
	{
		testStepInfo("[Start]: "+getMethodName());
		driver.findElement(By.xpath("//ul[contains(@role,'tablist')]//li//a[contains(text(),'"+tabName+"')]")).click();
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifytheSpecifiedTabisAvailable(String tabName)
	{
		testStepInfo("[Start]: "+getMethodName());
		if (driver.findElement(By.xpath("//ul[contains(@role,'tablist')]//li//a[contains(text(),'"+tabName+"')]")).isDisplayed())
		{
			testStepPassed(tabName+" Tab is available in Supplier Management");
		}
		else
		{
			testStepFailed(tabName+" Tab is not available in Supplier Management");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public int getTableRowIndexs(String id, String tableHeader, String headerName,String expectedResult) {
		int index = 1;
		List<WebElement> tableHeadersXpath;
		try {
			String table = "Table#xpath=//div[@id='"+id+"']";
			int columnIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			WebElement tableXpath=findWebElement(table);
			String rowvalue = "Rows#xpath=//tr[contains(@class,'dx-data-row')]//td["+columnIndex+"]";
			tableHeadersXpath = findWebElementsFrom(tableXpath, rowvalue);

			for (WebElement element : tableHeadersXpath) {
				String rowData = element.getText().trim();
				if(rowData.equals("")) {
					scrolltoElement(id, index, columnIndex);
					rowData = element.getText().trim();
					if (rowData.equals(expectedResult)) {
						WebElement scrolltoBegining = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
						((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrolltoBegining);
						break;
					} else {
						index++;
					}
				}
				else {
					if (rowData.equals(expectedResult)) {
						WebElement scrolltoBegining = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-header-row')][1]//td[1]"));
						((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrolltoBegining);
						break;
					} else {
						index++;
						tableHeadersXpath = findWebElementsFrom(tableXpath, rowvalue);

					}
				}


			}

		} catch (Exception e) {
			testStepFailed("Retrieving table header index functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}
		return index;
	}



	/*public int getTableRowIndexs(String id, String tableHeader, String headerName,String expectedResult) {
		int index = 1;
		List<WebElement> tableHeadersXpath;
		try { 
		String table = "Table#xpath=//div[@id='"+id+"']";
		int columnIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
		WebElement tableXpath=findWebElement(table);
		String rowvalue = "Rows#xpath=//tr[contains(@class,'dx-data-row')]//td["+columnIndex+"]";
		tableHeadersXpath = findWebElementsFrom(tableXpath, rowvalue);

		for (index =1; index<=tableHeadersXpath.size();index++ ) {
			String iterationRow = "#xpath//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+index+"]//td["+columnIndex+"]";
			String rowData = findWebElement(iterationRow).getText().trim();
		if(rowData.equals("")) {
		scrolltoGivenData(iterationRow);
		rowData = findWebElement(iterationRow).getText().trim();
		if (rowData.equals(expectedResult)) {
		break;
		} else {
		index++;
		scrolltoGivenData(iterationRow);
		tableHeadersXpath = findWebElementsFrom(tableXpath, rowvalue);
		}
		}
		else {
		if (rowData.equals(expectedResult)) {
		WebElement scrolltoBegining = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-header-row')][1]//td[1]"));
		((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrolltoBegining);
		break;
		} else {
		index++;
		scrolltoGivenData(iterationRow);
		tableHeadersXpath = findWebElementsFrom(tableXpath, rowvalue);

		}
		}


		}

		} catch (Exception e) {
		testStepFailed("Retrieving table header index functionality failed. ERROR :" + e.getMessage());
		e.printStackTrace();
		}
		return index;
		}
*/
	public int getTableColumnIndexs(String id, String table, String tableHeader, String headerName) {
		int index = 1;
		try {

			WebElement tableXpath=findWebElement(table);
			List<WebElement> tableHeadersXpath = findWebElementsFrom(tableXpath, tableHeader);
			//int size=tableHeadersXpath.size();

			for (WebElement element : tableHeadersXpath) {
				String textColumnHeader = element.getText().trim();

				if(textColumnHeader.equals("")) {
					String element1 = ""+headerName+" field#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]//td["+index+"]";
					scrolltoGivenData(element1);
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
		String columnData ="Grid Row#xpath= //tipgrid//td[contains(text(),\""+fieldName+"\")]/..";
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
		testStepInfo("[Start]: "+getMethodName());
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=//button[normalize-space(text())='" + buttonName + "']";
			clickOnElement(buttonXpath, true, true);
			testStepPassed("Successfully clicked '" + buttonName + "'  button");
		} catch (Exception e) {
			testStepFailed("Failed to click on '" + buttonName + "'  button");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void clickOnButtonI1(String buttonName) {
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=//button[normalize-space(text())='" + buttonName + "']";
			if (isElementDisplayed(buttonXpath)) {
				clickOnSpecialElement(buttonXpath);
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
				clickElement(buttonXpath,"Present",false,false,0);
				testStepPassed("[" + buttonName + "] radio button is clicked");
			} else {
				testStepFailed("[" + buttonName + "] radio button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Click on radio button [" + buttonName + "]");
		}

	}

	public void clickOnRadioButton(String buttonName, boolean inputBeforeLabel) {
		testStepInfo("[Start]: "+getMethodName());
		String buttonXpath = null;
		try {
			if (inputBeforeLabel) {
				buttonXpath = "" + buttonName + " RadioButton#xpath=//label[contains(text(),'" + buttonName + "')]/..//input[@type='radio']";
			}else{
				buttonXpath = "" + buttonName + " RadioButton#xpath=//label[contains(text(),'" + buttonName + "')]//input[@type='radio']";
			}
			if (isElementDisplayed(buttonXpath)) {
				clickOnElement(buttonXpath, "present" , true, false);
				testStepPassed("Successfully clicked on " + buttonName + " radio button");
			} else {
				testStepFailed("[" + buttonName + "] radio button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Failed to click on radio button [" + buttonName + "]");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	/**
	 * Select from settings drop down
	 *
	 * @param optionName
	 */
	public void selectFromSettingsDropDown(String optionName) {
		testStepInfo("[Start]: "+getMethodName());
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
		testStepInfo("[End]: "+getMethodName());
	}

	public void clickOnTab(String tabName) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String btn_tabName = "" + tabName + " Tab#xpath=//a[normalize-space(text())='"+tabName+"']";
			clickOnElement(btn_tabName, "present", true, true);
			testStepPassed("Successfully clicked on the '" + tabName + "' tab");
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			testStepFailed("Failed to click on the " + tabName + " tab");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void clickOnAccessControlTab(String tabName) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='megaMenu']//a[normalize-space(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))='" + tabName.toLowerCase() + "']";
			clickOnElement(btn_tabName, false, true);
			testStepPassed("Successfully clicked on the '" + tabName + "' item in pop up");
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			testStepFailed("Failed to click on the '" + tabName + "' item in pop up");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void clickOnSideTab(String tabName) {
		testStepInfo("[Start]: "+getMethodName());
		boolean flag = true;
		try {
			String lnk_sideTab = "Side tab#xpath=//span[normalize-space()='"+tabName+"']";
			String module_drpdwn = "module dropdown#xpath=//div[@id='headingTwo']//span[text()='Modules\u00a0'] | //div[@id='headingTwo']//span[text()='Modules']";
			if(isElementDisplayed(lnk_sideTab)) {
				testStepInfo("Old Side Panel UI");
				flag = false;
			}
			if(flag == true) {
				testStepInfo("NEW Side Panel Module UI Filter");
				clickOn(module_drpdwn);
			}
			if(waitForElementToBeVisible(lnk_sideTab, 60)) {
//				clickOn(lnk_sideTab);
				clickOnElement(lnk_sideTab, false, false);
				testStepPassed("Click on side tab '"+ tabName+"'");
			}else{
				testStepFailed("Click on side tab '" + tabName + "' Failed");
			}
		}
		catch(Exception e) {
			testStepFailed(""+tabName+" tab is not present in side panel" +e.getMessage());
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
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
		testStepInfo("[Start]: "+getMethodName());
		try {
			String buttonXpath = ""+titleName+" Button#xpath=//div[@id='"+id+"']//button[@title='"+titleName+"'] | //div[@id='"+id+"']//button[text()='"+titleName+"']";
			clickOnElement(buttonXpath, "present", true, true);
			testStepPassed("'"+titleName+"' button is clicked");
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
			testStepFailed("'"+titleName+"' button is not clicked");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void clickOnAccessControlButton(String fieldLabel, String id) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String okButtonXpath = ""+fieldLabel+" Button#xpath=//div[@id='"+id+"']//button[normalize-space(text())='" + fieldLabel + "'] | //div[@id='"+id+"']//div[normalize-space(text())='" + fieldLabel + "'] | //div[@id='"+ id +"']//span[normalize-space(text())='" + fieldLabel + "']/..";
			if (waitForElementToBeVisible(okButtonXpath)){
				clickOnSpecialElement(okButtonXpath);
				waitForLoadingSpinner();
				testStepPassed("The "+fieldLabel+" is clicked ");
			} else{
				testStepFailed(" The "+fieldLabel+" is not clicked ");
			}
		}
		catch(Exception e) {
			testStepFailed(" The "+fieldLabel+" is not clicked ");
		}		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyRecordIsInserted(String headerName, String expectedResult, String gridId) {
		String actualResult = null;
		testStepInfo("[Start]: "+getMethodName());
		try {
			waitForLoadingSpinner();
			String table = "Grid Table#xpath=//div[@id='"+gridId+"']";
			int coloumnheaderIndex = getTableColumnIndex(table,GOR.tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table,GOR.tableHeader);
			if (!tableRows.isEmpty()) {
				int rowIndex = getTableRowIndexs(gridId, GOR.tableHeader, headerName, expectedResult);
				waitForLoadingSpinner();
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyRecordIsDeleted(String headerName, String expectedResult, String gridId) {
		String actualResult = null;
		List<WebElement> tableRows = null;
		String gridRow = null;
		boolean flag = false;
		try {
			String tablexpath = "Grid Table#xpath=//div[@id='"+gridId+"']";
			int coloumnheaderIndex = getTableColumnIndex(tablexpath,GOR.tableHeader, headerName);
			WebElement table = findWebElement(tablexpath);
			tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {
				for (int index =1;index<=tableRows.size();index++) {
					gridRow = "GridRow#xpath=//div[@id='"+gridId+"']//tr[contains(@class,'dx-data-row')][" + index + "]/td[" + coloumnheaderIndex + "]";
					actualResult =findWebElement(gridRow).getText().trim();
					if (!actualResult.equals(expectedResult)) {
						flag = true;
						break;

					} else {
						scrolltoGivenData(gridRow);
						flag = false;
						tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
						actualResult = findWebElement(gridRow).getText().trim();
						if (!actualResult.equals(expectedResult)) {
							testStepPassed("" + actualResult+ " is displayed in the list table.");
							flag = true;
							break;
						}
					}
				}
			}
			if(flag){
				testStepPassed("User can allow to delete existing record.");
			}else {
				testStepFailed("User can't allow to delete existing record.");
			}
		} catch (Exception e ) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}

	public void validateActualWithExpected(String expectedValue,String actualValue)
	{
		try {
			if(expectedValue.trim().equalsIgnoreCase(actualValue.trim())) {
				testStepPassed("Expected value :"+expectedValue+" matched with Actual value:"+actualValue);
			}
			else {
				testStepFailed("Expected value :"+expectedValue+" not matched with Actual value:"+actualValue);
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public void navigatedTabCheck(String tabName)
	{
		String tab = ""+tabName+"#xpath=//li[@class='ng-scope active']/a[normalize-space()='"+tabName+"']";
		testStepInfo("[Start]: "+getMethodName());
		try
		{
			if(isElementDisplayed(tab))
			{
				testStepPassed("Navigated to " + tabName +" tab successfully");
			}
			else
			{
				testStepFailed("Not Navigated to " + tabName +" tab");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed(tabName +" tab is Missing");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void clickOnModalTab(String tabName) {
		testStepInfo("[Start]: "+getMethodName());
		String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='megaMenu']//a[contains(text(),'" + tabName
				+ "')]";
		clickOn(btn_tabName);
		waitForLoadingSpinner();
		testStepInfo("[End]: "+getMethodName());
	}

	public void waitLoadingSpinExist() {
		try {
			WebDriverWait wait=new WebDriverWait(driver, 20);
			wait.until(ExpectedConditions.visibilityOfElementLocated(formLocatorBy(GOR.loadingSpin)));
			wait.until(ExpectedConditions.invisibilityOfElementLocated(formLocatorBy(GOR.loadingSpin)));
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public String windowsOpenDialogPopUpWindow(String fileNameWithExtension) {
		String fileLocation=null;
		try {
			Path currentRelativePath = Paths.get("");
			String absolutePath = currentRelativePath.toAbsolutePath().toString()+"\\AutoIt\\fileupload.exe";
			String filePathWithExtension=currentRelativePath.toAbsolutePath().toString()+"\\ToUpload\\"+fileNameWithExtension;
			String[] inputArguments= {absolutePath,filePathWithExtension};
//			fileLocation=inputArguments[2];
			Process saveDialog= Runtime.getRuntime().exec(inputArguments);
			saveDialog.waitFor();
			saveDialog.destroyForcibly();
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return fileLocation;
	}

	public String windowsSaveDialogPopUpWindow(String fileNameWithExtension,Boolean clickSave) {
		String fileLocation=null;
		try {
			testStepInfo("[Start]: "+getMethodName());
			Path currentRelativePath = Paths.get("");
			String absolutePath = currentRelativePath.toAbsolutePath().toString()+"\\AutoIt\\SaveAs.exe";
			String filePathWithExtension=currentRelativePath.toAbsolutePath().toString()+"\\AutoIt\\Download\\"+fileNameWithExtension;
			String[] inputArguments= {absolutePath, clickSave.toString(),filePathWithExtension};
			fileLocation=inputArguments[2];
			Process saveDialog= Runtime.getRuntime().exec(inputArguments);
			saveDialog.waitFor();
			saveDialog.destroyForcibly();
			if(clickSave) {
				File file=new File(filePathWithExtension);
				if(file.canRead())
					System.out.println("File have found");
				else {
					String home = System.getProperty("user.home");
					file = new File(home+"/Downloads/" + fileNameWithExtension); 
					fileLocation = file.getPath();
				}
				long filesize1,filesize2;
				do {

					filesize1 = file.length(); // check file size
					Thread.sleep(2000); // wait for 5 seconds
					filesize2 = file.length(); // check file size again

				} while (filesize2 != filesize1);
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return fileLocation;
		}
	}

	public int getRowCountInFileLocation(String fileLocation,String fileNameWithExtension)
	{	int rowCount=0;
		try {
			testStepInfo("[Start]: "+getMethodName());
			file =new File(fileLocation);
			FileInputStream inputStream = new FileInputStream(file);
			Workbook workbook=null;
			String fileExtensionName = fileNameWithExtension.substring(fileNameWithExtension.indexOf("."));
			if(fileExtensionName.equals(".xlsx")){
				workbook = new XSSFWorkbook(inputStream);
			}
			else if(fileExtensionName.equals(".xls")){
				workbook = new HSSFWorkbook(inputStream);
			}
			Sheet workBookSheet = workbook.getSheet("Sheet");
			rowCount = workBookSheet.getLastRowNum()-workBookSheet.getFirstRowNum();
			if(rowCount > 0)
				testStepPassed("Found the data file in desired folder path, which count is :" + rowCount);
			workbook.close();
			inputStream.close();
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return rowCount;
		}
	}


	public void removeManipulation() {
		clickOn("Remove manipulation#xpath=//i[contains(@class,'glyphicon glyphicon-remove')]");
	}

	public void selectPartStatusMultipleQuery() {
		clickOn("Select all data#xpath=//div[@class='dx-select-checkbox dx-datagrid-checkbox-size dx-checkbox dx-widget dx-checkbox-indeterminate']");
		clickOn("Ok button#xpath=//div[@id='findPartNumberQueryResult']//div[text()='Ok']");

	}

	public void verifyPartStatusOutbound() {
		moveToElement("Site code#xpath=//div[text()='Site Code']");
		if(isElementPresent("Scroll value#xpath=//div[@class='dx-datagrid-rowsview dx-scrollable dx-visibility-change-handler dx-scrollable-both dx-scrollable-simulated dx-scrollable-scrollbars-alwaysvisible dx-scrollable-customizable-scrollbars']//div[@class='dx-scrollable-scrollbar dx-widget dx-scrollbar-vertical dx-scrollbar-hoverable']")) {
			testStepPassed("Scroll bar present");
		}
		else {
			testStepFailed("Scroll bar not present");
		}
	}

	public void selectpartPopUpValue(String data) {
		clickOn("Select Part Status value#xpath=//div[@id='findPartNumberQuery']//button[normalize-space(text())='"+data+"']");
	}

	public void headerValueChecksPartStatusSection(String header,String headersubValue)
	{
		try {
			//String headerIndexDecector123 = "Header #xpath=//div[@id='smPartStatusGridContainer']//div[@class='dx-datagrid-headers']//td";
			List<WebElement> headerIndexDetector = driver.findElements(By.xpath("//div[@id='smPartStatusGridContainer']//div[@class='dx-datagrid-headers']//td"));
			int size = headerIndexDetector.size();
			int actualSizebfe =0;
			for(int i = 0;i<size;i++)
			{
				if(headerIndexDetector.get(i).getText().equals(header))
				{
					break;
				}
				else
				{
					actualSizebfe++;
				}
			}
			//D-PART-MBU
			List<WebElement> headercolumnsubValue = driver.findElements(By.xpath("//div[@id='smPartStatusGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='"+headersubValue+"']"));
			int subValueSize = headercolumnsubValue.size();
			int actualsize = 0;
			for(int j=0;j<subValueSize;j++)
			{
				String value = headersubValue;
				if(headercolumnsubValue.get(j).getText().equals(value))
				{
					actualsize++;
				}
				else
				{
					testStepFailed("Fails to update in all status");
				}

				if(actualsize == subValueSize)
				{
					testStepPassed("Successfully verified "+headersubValue+" is present under "+header+" fields");
				}
			}

		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Failed in Header value Verification");
		}

	}

	public void deleteFile(String fileLocation,boolean isSaveAction)
	{
		try {
			testStepInfo("[Start]: "+getMethodName());
			file = new File(fileLocation);
			boolean existFile = file.exists();
			if (existFile && isSaveAction) {
				if(file.delete()) {
					testStepPassed("File :"+fileLocation+" is deleted successfully");
				}
				else{
					testStepFailed("File :"+fileLocation+" fail to delete download");
				}
			}
			else if (!existFile && !isSaveAction) {
				testStepPassed("File download cancelled successfully");
			}
			else{
				testStepFailed("File :"+fileLocation+" fail to download");
			}

		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyTextFieldisEditable(String fieldLabel, String fieldType) {
		String elementInput = fieldLabel+" Input Field#xpath=//label[text()='"+fieldLabel+"']/following-sibling::input";
		testStepInfo("[Start]: "+getMethodName());
		try {			

			if(fieldType.equalsIgnoreCase("alphabets")) {
				typeIn(elementInput, "TestData");
				if(getTextFromElement(elementInput,true).equalsIgnoreCase("TestData")) {
					testStepPassed(fieldLabel+" field is editable and accepts alphabets");
				}else {
					testStepFailed(fieldLabel+" field is Not editable");
				}

			}else if(fieldType.equalsIgnoreCase("numbers")) {
				typeIn(elementInput, "123");
				if(getTextFromElement(elementInput,true).equalsIgnoreCase("123")) {
					testStepPassed(fieldLabel+" field is editable and accepts numerical values");
				}else {
					testStepFailed(fieldLabel+" field is Not editable");
				}
			}else if(fieldType.equalsIgnoreCase("alphanumeric")) {
				typeIn(elementInput, "123Test");
				if(getTextFromElement(elementInput,true).equalsIgnoreCase("123Test")) {
					testStepPassed(fieldLabel+" field is editable and accepts alphanumberic values");
				}else {
					testStepFailed(fieldLabel+" field is Not editable");
				}
			}
		}catch(Exception e) {
			testStepFailed(fieldLabel+" field is Not editable");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void printFieldHeading(String headerText) {
		try {
			testStepInfo("Field header : "+headerText);
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public void warningVerification(String warningcontent)
	{
		try
		{
			String warningMessage = "Warning #xpath=//div[@id='warningMessNcIdent']/div[@class='modal-dialog']//div[normalize-space()='"+warningcontent+"']";
			String message = driver.findElement(By.xpath("//div[@id='warningMessNcIdent']/div[@class='modal-dialog']//div[contains(@class,'body')]")).getText();  //[normalize-space()='"+warningcontent+"']

			boolean status = warningcontent.contains(message);
			if(status == false)
			{
				testStepFailed("Warning Verification Failed");
			}
			else
			{
				testStepPassed("Warning Verified");
			}
		}
		catch (Exception e) {
			testStepFailed("Warning Verification Failed");
		}
	}

	public void scrollToTheElement(String titleName,String id)
	{
		String buttonXpath = ""+titleName+" Button#xpath=//div[@id='"+id+"']//button[@title='"+titleName+"']";
		try {
			if(isElementDisplayed(buttonXpath))
			{
				WebElement Element = findWebElement(buttonXpath);
				JavascriptExecutor js = (JavascriptExecutor) driver;
				js.executeScript("arguments[0].scrollIntoView();", Element);
			}
		}catch (Exception e) {
			testStepFailed("Failed to scroll to an Element");
		}
	}


	public void scrollToTop()
	{
		try {

			JavascriptExecutor js = (JavascriptExecutor) driver;
			js.executeScript("window.scrollBy(0,-250)", "");

		}catch (Exception e) {
			testStepFailed("Failed to scroll to an Top");
		}
	}

	public void click(String tag , String value )
	{
		String clicksOn = ""+value+"#xpath=//"+tag+"[normalize-space()='"+value+"']";

		try {
			if(isElementDisplayed(clicksOn))
			{
				clickOn(clicksOn);
			}else
			{
				testStepFailed("Failed to click on "+value);
			}

		} catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Failed in Click Operation");
		}
	}

	public String timeStamp()
	{
		String tstamp = null;
		DateFormat dateFormat = new SimpleDateFormat("dd/MM/yy/HH/mm/ss");
		Date date = new Date();

		String currentDataandTime = dateFormat.format(date);
		tstamp = currentDataandTime.replaceAll("/", "_");
		return tstamp;
	}

	public String timeStampdd_HH_MM()
	{
		String tstamp = null;
		DateFormat dateFormat = new SimpleDateFormat("d/M/m/s");
		Date date = new Date();

		String currentDataandTime = dateFormat.format(date);
		tstamp = currentDataandTime.replaceAll("/", "");
		return tstamp;
	}

	public String getLoginfromPropertyFile()
	{
		String NewLogin_ID = null;
		try
		{
			Properties properties = new Properties();
			FileReader reader = new FileReader("./config/AutoLoginCreatedDetails.properties");
			properties.load(reader);

			NewLogin_ID = properties.getProperty("NewLogin_ID-0");
		}
		catch (Exception e) {
			testStepFailed("Failed to get Value from Property File");
		}

		return NewLogin_ID;
	}
	public void waitforElement(String objectLocator) {
		try {
			WebDriverWait wait = new WebDriverWait(driver, 20);

			WebElement element = wait.until(ExpectedConditions.presenceOfElementLocated(By.xpath(""+objectLocator+"")));


		} catch (Exception e) {
			// TODO: handle exception
		}
	}

	public void clickOnConfigurationButtonViewPersonApprovalGroupPopupPage(String id,String title) {
		//id code usage = pageContent
		//id for Query Tab = pageContent
		//id for security Tab in autoLogin Creation = reporting
		testStepInfo("[Start]: "+getMethodName());
		try {
			String buttonXpath = ""+title+" Button#xpath=//*[@id='"+id+"']//button[@title='"+title+"']";
			if(isElementDisplayed(buttonXpath))
			{
				clickOn(buttonXpath);
				testStepPassed(""+title+" button is clicked");
			}
			else {
				testStepFailed(""+title+" button is not clicked");
			}
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
			testStepFailed(""+title+" button is not clicked");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	public void explicitWait(String objectLocator) {
		try {
			parseidentifyByAndlocator(objectLocator);
			System.out.println(locator);
			WebDriverWait wait = new WebDriverWait(driver, 30);
			wait.until(ExpectedConditions.visibilityOfElementLocated(By.xpath(""+locator+"")));
		} catch (Exception e) {
			testStepFailed("No element is present");
		}

	}
	public String getandreturnlistValueByIndex(String id,int columnIndex,int indexofListtobereturn)
	{
		List<WebElement> list = new ArrayList<WebElement>();
		try {
			list = driver.findElements(By.xpath("//div[@id='"+id+"']//div[@class='dx-datagrid-headers']//tr[contains(@class,'header-row')]/td["+columnIndex+"]//ancestor::div[@class='dx-datagrid-headers']/following-sibling::div[1]//td["+columnIndex+"]"));
			Set<WebElement> set = new HashSet<>(list);
			set.clear();
			list.addAll(set);
		}
		catch (Exception e) {
			testStepInfo("Failed to Get and Return List Value with Index : "+e);
		}	return list.get(indexofListtobereturn).getText();
	}


	public void clickTableValueforApprovalGroup(int columnIndex,String ApprovalName)
	{
		int k=0;
		List<WebElement> list = new ArrayList<WebElement>();
		ArrayList<String> eL = new ArrayList<>();
		try {
			list = driver.findElements(By.xpath("//div[@class='dx-datagrid-headers']/following-sibling::div[1]//td["+columnIndex+"]"));
			int columnValuesize = list.size();
			for(int i=0;i<columnValuesize;i++)
			{
				eL.add(list.get(i).getText());
			}
			for(int j =0;j<columnValuesize;j++)
			{
				if(eL.get(j).equals(ApprovalName))
				{
					list.get(k).click();
					break;
				}
				k++;

			}


		}
		catch (Exception e) {
			testStepInfo("Failed to Get and Return List Value with Index : "+e);
		}
	}

	public void checkHeaderValueisPresent(String id,int columnIndex,String ApprovalName)
	{/*
	boolean valuestatus = false;
	List<WebElement> list = new ArrayList<WebElement>();
	try {
	list = driver.findElements(By.xpath("//div[@id='"+id+"']//div[@class='dx-datagrid-headers']//tr[contains(@class,'header-row')]/td["+columnIndex+"]//ancestor::div[@class='dx-datagrid-headers']/following-sibling::div[1]//td["+columnIndex+"]"));
	Set<WebElement> set = new HashSet<>(list);
	set.clear();
	list.addAll(set);
	valuestatus = list.equals(headerContentValue);*/
		int k=0;
		boolean valuestatus = false;
		List<WebElement> list = new ArrayList<WebElement>();
		ArrayList<String> eL = new ArrayList<>();
		try {
			list = driver.findElements(By.xpath("//div[@id='"+id+"']//div[@class='dx-datagrid-headers']//tr[contains(@class,'header-row')]/td["+columnIndex+"]//ancestor::div[@class='dx-datagrid-headers']/following-sibling::div[1]//td["+columnIndex+"]"));
			int columnValuesize = list.size();
			for(int i=0;i<columnValuesize;i++)
			{	waitTime(2);
				eL.add(list.get(i).getText());
			}
			for(int j =0;j<columnValuesize;j++)
			{
				if(eL.get(j).equals(ApprovalName))
				{
					valuestatus = true;

					break;
				}
				k++;

			}
			if(valuestatus == false)
			{
				testStepPassed(ApprovalName+" :Approval Group is not Present as Excepted");
			}else
			{
				testStepFailed(ApprovalName+" :Approval Group is Present");
			}
		}
		catch (Exception e) {
			testStepInfo("Failed to Get and Return List Value with Index : "+e);
		}
	}

	public String PopupTableIDGetter(String popupHeaderName) {
		String tableID = null;
		String id = null;
		try {
			tableID = "Run time ID Getter#xpath=//*[text()='"+popupHeaderName+"']/ancestor::div[@class='modal-content']//div[contains(@style,'block')]/ancestor::div[@role='presentation']";
			id = findWebElement(tableID).getAttribute("id");

		} catch (Exception e) {
			testStepFailed("Failed to get Table ID:" +e.getMessage());
		}
		return id;
	}


	public String formTableIDGetter(String popupHeaderName) {
		String tableID = null;
		String id = null;
		try {
			tableID = "Run time ID Getter#xpath=//*[text()='"+popupHeaderName+"']/ancestor::div[@class='modal-content']//div[contains(@style,'block')]";
			id = findWebElement(tableID).getAttribute("id");

		} catch (Exception e) {
			testStepFailed("Failed to get Table ID:" +e.getMessage());
		}
		return id;
	}

	public String tableIDGetter() {
		String tableID = null;
		String id = null;
		try {
			tableID = "Run time ID Getter#xpath=(//tipgrid/div[@role='presentation'])[1]";
			id = findWebElement(tableID).getAttribute("id");

		} catch (Exception e) {
			testStepFailed("Failed to get Table ID:" +e.getMessage());
		}
		return id;
	}

	public void scrolltoGivenData(String objectLocator) {

		try {
			WebElement scrolltoElement = findWebElement(objectLocator);
			((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrolltoElement);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	/***
	 * This method will expand the Module dropdown
	 *
	 */

	public void expandModuleTab() {
		boolean flag = true;
		try {
			String lnk_sideTab = "Side tab#xpath=//span[text()='Access Control']";
			String module_drpdwn = "module dropdown#xpath=//div[@id='headingTwo']//span[text()='Modules\u00a0'] | //div[@id='headingTwo']//span[text()='Modules']";
			if(isElementDisplayed(lnk_sideTab)) {
				testStepInfo("Old Side Panel UI");
				flag = false;
			}
			if(flag == true) {
				testStepInfo("NEW Side Panel Module UI Filter");
				clickOn(module_drpdwn);

			}
			testStepPassed("The Side Panel Module Dropdown is expanded.");
		}
		catch(Exception e) {
			testStepFailed("Tab is not found properly. " +e.getMessage());
		}
	}

	/***
	 * find the current date by getting format as param
	 *
	 * @return
	 */
	public String getCurrentDate(String dateFormats) {
		String currentDate = null;
		try {
			DateFormat dateFormat = new SimpleDateFormat(dateFormats);
			Date date = new Date();

			currentDate = dateFormat.format(date);
		}
		catch(Exception e) {
			testStepFailed("Date not found properly. " +e.getMessage());
		}

		return currentDate;
	}

	/***
	 * Wait for loading spinner visibility in application with default 'ElementLoadWaitTime' timeout
	 */
	public void waitForLoadingSpinner(){
		waitForLoadingSpinner(elementLoadWaitTime);
	}

	/***
	 * Wait for element visibility in application
	 *
	 * @param locator
	 * @param timeOutInSeconds
	 */
	@SuppressWarnings("finally")
	public boolean waitForElementToBeVisible(String locator, long timeOutInSeconds) {
		boolean visible_status = false;
		try {
			WebDriverWait wait = new WebDriverWait(driver, timeOutInSeconds);
			wait.until(ExpectedConditions.refreshed(ExpectedConditions.visibilityOfElementLocated(formLocatorBy(locator))));
			visible_status = true;
		}
		catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
			testStepInfo(locator+" locator was not visible in "+timeOutInSeconds+ "seconds");
		}
		finally {
			return visible_status;
		}
	}

	/***
	 * Wait for element visibility in application with default timeout value
	 *
	 * @param locator
	 */
	public boolean waitForElementToBeVisible(String locator) {
		return  waitForElementToBeVisible(locator, elementLoadWaitTime);
	}

	/***
	 * Select value from drop down with drop down name and value
	 *
	 * @param dropdownName
	 * @param dropdownValue
	 * @param firstItem
	 */
	public void selectDropDownValue(String dropdownName, String dropdownValue, boolean firstItem) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String dropdownLocator = dropdownName+" Dropdown Locator #xpath=//label[normalize-space(text())='"+ dropdownName +"']/../descendant::select";
			if (isElementPresent(dropdownLocator) == false) {
				dropdownLocator = dropdownName+" Dropdown Locator #xpath=//label[normalize-space(text())='"+ dropdownName +"']/../../descendant::select";
			}
			webElement = waitAndGetElementByPresence(dropdownLocator,0);
			Select select = new Select(webElement);
			if (firstItem) {
				select.selectByIndex(1);
				waitForLoadingSpinner();
				testStepPassed("Successfully selected first dropdown value from '" + dropdownName + "' drop-down");
			} else {
				select.selectByVisibleText(dropdownValue);
				waitForLoadingSpinner();
				testStepPassed("Successfully selected '"+ dropdownValue +"' dropdown value from '" + dropdownName + "' drop-down");
			}
		}catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to set "+ dropdownValue +" dropdown value from '" + dropdownName + "' drop-down");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Select value from drop down with drop down name and value
	 *
	 * @param dropdownName
	 * @param dropdownValue
	 * @param firstItem
	 * @param underDifferentDiv
	 */
	public void selectDropDownValue(String dropdownName, String dropdownValue, boolean firstItem, boolean underDifferentDiv) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String dropdownLocator = dropdownName+" Dropdown Locator #xpath=//label[normalize-space(text())='"+ dropdownName +"']/../descendant::select";
			if (underDifferentDiv) {
				dropdownLocator = dropdownName+" Dropdown Locator #xpath=//label[normalize-space(text())='"+ dropdownName +"']/../../descendant::select";
			}
			waitForLoadingSpinner();
			webElement = findWebElement(dropdownLocator);
			Select select = new Select(webElement);
			if (firstItem) {
				select.selectByIndex(1);
				waitForLoadingSpinner();
				testStepPassed("Successfully selected first dropdown value");
			} else {
				select.selectByVisibleText(dropdownValue);
				waitForLoadingSpinner();
				testStepPassed("Successfully selected '"+ dropdownValue +"' dropdown value");
			}
		}catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to set "+ dropdownValue +" dropdown value");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Select value from drop down with drop down name and value
	 *
	 * @param dropdownName dropdown name
	 * @param dropdownValue dropdown value
	 * @param firstItem select first item
	 * @param underDifferentDiv if select is in different div
	 * @param useCustomFunction use custom method
	 */
	public void selectDropDownValue(String dropdownName, String dropdownValue, boolean firstItem, boolean underDifferentDiv, boolean useCustomFunction) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String labelLocator = "//label[normalize-space(text())='"+ dropdownName +"']";
			String dropdownLocator = dropdownName+" Dropdown Locator #xpath="+labelLocator+"/../descendant::select";
			if (underDifferentDiv) {
				dropdownLocator = dropdownName+" Dropdown Locator #xpath="+labelLocator+"/../../descendant::select";
			}
			webElement = waitAndGetElementByPresence(dropdownLocator,0);
			if (firstItem) {
				if (useCustomFunction){
					clickOnElement(dropdownLocator, false, false);
					waitAndGetElementByPresence(dropdownLocator+"/option[1]", 0).click();
					clickOnElement("Dropdown label Locator #xpath="+labelLocator, false, false);
				} else {
                    Select select = new Select(webElement);
					select.selectByIndex(1);
				}
				testStepPassed("Successfully selected first dropdown value");
			} else {
				if (useCustomFunction){
					clickOnElement(dropdownLocator, false, false);
					waitAndGetElementByPresence(dropdownLocator+"/option[normalize-space(text())='"+ dropdownValue +"']", 0).click();
					clickOnElement("Dropdown label Locator #xpath="+labelLocator, false, false);
				}
				else {
                    Select select = new Select(webElement);
					select.selectByVisibleText(dropdownValue);
				}
				testStepPassed("Successfully selected '"+ dropdownValue +"' dropdown value");
			}
		}catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to set "+ dropdownValue +" dropdown value");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Get selected text from drop down with drop down name
	 *
	 * @param dropdown_name
	 */
	@SuppressWarnings("finally")
	public String getSelectedTextFromDropDown(String dropdown_name) {
		testStepInfo("[Start]: "+getMethodName());
		String retrieved_value = null;
		String dropdown_locator = dropdown_name+" Dropdown Locator #xpath=//label[normalize-space(text())='"+ dropdown_name +"']/../descendant::select";
		if (isElementPresent(dropdown_locator) == false) {
			dropdown_locator = dropdown_name+" Dropdown Locator #xpath=//label[normalize-space(text())='"+ dropdown_name +"']/../../descendant::select";
		}
		try {
			webElement = waitAndGetElementByPresence(dropdown_locator, 0);
			Select select = new Select(webElement);
			retrieved_value = select.getFirstSelectedOption().getText();
			if (retrieved_value.length()!=0)
			{
				retrieved_value = retrieved_value.trim();
			}
			testStepPassed(dropdown_name +" dropdown value retrieved successfully");
		} catch(Exception e) {
			e.printStackTrace();
			testStepFailed(dropdown_name +" dropdown value retrieve unsuccessful");
		} finally {
			testStepInfo("[End]: "+getMethodName());
			return retrieved_value;
		}
	}

	/***
	 * Deselect all item in dropDown with dropdown name
	 *
	 * @param dropdown_name
	 */
	public void deselectAllItemInDropDown(String dropdown_name) {
		testStepInfo("[Start]: "+getMethodName());
		String dropdown_locator = dropdown_name+" Dropdown Locator #xpath=//label[normalize-space(text())='"+ dropdown_name +"']/../descendant::select";
		if (isElementPresent(dropdown_locator) == false) {
			dropdown_locator = dropdown_name+" Dropdown Locator #xpath=//label[normalize-space(text())='"+ dropdown_name +"']/../../descendant::select";
		}
		try {
			webElement = findWebElement(dropdown_locator);
			Select select = new Select(webElement);
			select.selectByVisibleText("");
			testStepPassed(dropdown_name +" dropdown value deselection was successfully");
		} catch(Exception e) {
			e.printStackTrace();
			testStepFailed(dropdown_name +" dropdown value deselection was not unsuccessful");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Get grid column value
	 * @param gridContainerDivId
	 * @param columnName
	 * @return columnValue
	 */
	public String getGridColumnValue(String gridContainerDivId, String columnName) {
		testStepInfo("[Start]: "+getMethodName());
		String columnValue = "";
		try {
			String firstRowXpath = "First row locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='1']//td["+getGridColumnIndex(gridContainerDivId, columnName)+"]";
			if (waitForElementToBePresent(firstRowXpath)) {
				moveToElement(firstRowXpath);
				columnValue = getText(firstRowXpath);
				if (columnValue.length() != 0){
					columnValue = columnValue.trim();
				}
				writeToLogFile("Info", "First row '"+columnName+"' column value is: '"+columnValue+"'");
			}
			testStepPassed("Value retrieved successfully from '"+columnName+"' column");
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to read '"+columnName+"' column value");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return columnValue;
		}
	}

	/***
	 * Wait for element presence in application
	 * @param locator
	 * @param timeOutInSeconds
	 */
	@SuppressWarnings("finally")
	public boolean waitForElementToBePresent(String locator, long timeOutInSeconds) {
		boolean presentStatus = false;
		try {
			WebDriverWait wait = new WebDriverWait(driver, timeOutInSeconds);
			wait.until(ExpectedConditions.refreshed(ExpectedConditions.presenceOfElementLocated(formLocatorBy(locator))));
			presentStatus = true;
		}
		catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
			testStepInfo(locator+" locator was not present in "+timeOutInSeconds+ "seconds");
		}
		finally {
			return presentStatus;
		}
	}

	/***
	 * Wait for element present in application with default timeout value
	 *
	 * @param locator
	 */
	public boolean waitForElementToBePresent(String locator) {
		return  waitForElementToBePresent(locator, elementLoadWaitTime);
	}

	/***
	 * Filter Grid Column with specific value
	 * @param gridContainerDivId
	 * @param columnName
	 * @param columnValue
	 */
	public void filterGridColumn(String gridContainerDivId, String columnName, String columnValue){
		testStepInfo("[Start]: "+getMethodName());
		try {
			String columnFilterInputFieldLocator = "Column Filter Input Box Locator#xpath=//div[@id='"+gridContainerDivId+"']//div[contains(@class,'dx-datagrid-headers')]//tr[@class='dx-row dx-column-lines dx-datagrid-filter-row']//td["+ getGridColumnIndex(gridContainerDivId, columnName) +"]//input[@type='text']";
			setValueInToElement(columnFilterInputFieldLocator, columnValue, false);
			waitForLoadingSpinner();
			testStepPassed("Successfully filtered "+ columnName +" column with "+columnValue+ " value");
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to filter '"+columnName+"' column");
			writeToLogFile("ERROR", "Failed to filter '"+columnName+"' column");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Filter Grid Column with specific value
	 * @param columnName
	 * @param columnValue
	 */
	public void filterGridColumn(String columnName, String columnValue){
		testStepInfo("[Start]: "+getMethodName());
		try {
			String columnFilterInputFieldLocator = "Column Filter Input Box Locator#xpath=//div[@class='dx-datagrid-headers']//tr[@class='dx-row dx-column-lines dx-datagrid-filter-row']//td["+ getGridColumnIndex("", columnName) +"]//input";
			setValueInToElement(columnFilterInputFieldLocator, columnValue, true);
			waitForLoadingSpinner();
			testStepPassed("Successfully filtered '"+ columnName +"' column with '"+columnValue+ "' value");
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to filter '"+columnName+"' column");
			writeToLogFile("ERROR", "Failed to filter '"+columnName+"' column");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Click On Item In the data grid
	 * @param gridContainerDivId
	 * @param clickItemText
	 * @param firstItem
	 */
	public void clickOnGridRow(String gridContainerDivId, String clickItemText, boolean firstItem) {
		testStepInfo("[Start]: "+getMethodName());
		String gridItemLocator = "'"+ clickItemText +"' item text locator #xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//td[normalize-space(text())='" + clickItemText + "']";
		if (firstItem){
			gridItemLocator = "First row item locator #xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='1']";
		}
		try {
			if (waitForElementToBePresent(gridItemLocator)) {
				clickOnElement(gridItemLocator, "present", true, true);
				testStepPassed("Successfully clicked on the Grid row");
			}else {
				if (firstItem) {
					testStepFailed("Failed to click on the First row item in the grid");
				}else{
					testStepFailed("Failed to click on the '"+clickItemText+"' item in the grid");
				}
			}
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed to click on the grid item");
		} finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Click on item in the data grid
	 * @param gridContainerDivId
	 * @param rowNumber
	 */
	public void clickOnGridRow(String gridContainerDivId, String rowNumber) {
		testStepInfo("[Start]: "+getMethodName());
		String gridItemLocator = "Row number '"+ rowNumber +"' item locator #xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='" + rowNumber + "']/td[@aria-colindex='1']";
		try {
			clickOnElement(gridItemLocator, "present",true,true);
			testStepPassed("Successfully clicked on the Grid row number '" +rowNumber+ "'");
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed to click on the grid item");
		} finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Sort grid column
	 * @param gridContainerDivId
	 * @param columnName
	 * @param sortOrder
	 */
	public void sortGridColumn(String gridContainerDivId, String columnName, String sortOrder){
		testStepInfo("[Start]: "+getMethodName());
		String ascendingSortArrowLocator = "First row#xpath=//div[@id='"+ gridContainerDivId +"']//tr[contains(@class,'dx-header-row')]//div[text()='"+columnName+"']/..//span[@class='dx-sort dx-sort-down']";
		String descendingSortArrowLocator = "First row#xpath=//div[@id='"+ gridContainerDivId +"']//tr[contains(@class,'dx-header-row')]//div[text()='"+columnName+"']/..//span[@class='dx-sort dx-sort-up']";
		String sortNoneLocator = "Sort none locator#xpath=//div[@id='"+ gridContainerDivId +"']//tr[contains(@class,'dx-header-row')]//div[text()='"+columnName+"']/..//span[@class='dx-sort dx-sort-none']";
		boolean sortedInAscendingOrder = false;
		try {
			if (isElementPresent(sortNoneLocator)){
				clickOnGridColumnHeader(gridContainerDivId,columnName);
				sortedInAscendingOrder = true;
			}
			if (!sortedInAscendingOrder && sortOrder.equalsIgnoreCase("ascending") && waitForElementToBeVisible(ascendingSortArrowLocator, 5)) {
				clickOnElement(ascendingSortArrowLocator,"present",true,true);
			}
			else if (sortOrder.equalsIgnoreCase("descending") && waitForElementToBeVisible(descendingSortArrowLocator, 5)) {
				clickOnElement(descendingSortArrowLocator,"present",true,true);
			}
			testStepPassed("Grid is sorted in "+sortOrder+" order");
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to sort grid column");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Get grid column index for a column from a grid
	 * @param gridContainerDivId
	 * @param columnName
	 */
	public int getGridColumnIndex(String gridContainerDivId, String columnName){
		int columnIndex = -1;
		String columnIndexLocator = "Column Index Locator#xpath=//div[@id='"+gridContainerDivId+"']//div[contains(@class,'dx-datagrid-headers')]//div[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + columnName.toLowerCase() + "']/..";
		if (gridContainerDivId.equals("") || gridContainerDivId == null){
			columnIndexLocator = "Column Index Locator without divID#xpath=//div[@class='dx-datagrid-headers']//div[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + columnName.toLowerCase() + "']/..";
		}
		try {
			if (waitForElementToBePresent(columnIndexLocator)) {
				moveToElement(columnIndexLocator);
				columnIndex = Integer.parseInt(findWebElement(columnIndexLocator).getAttribute("aria-colindex"));
			}else {
				testStepInfo("Unable to find the mentioned '"+columnName+"' column");
			}
		} catch (NumberFormatException e) {
			e.printStackTrace();
			testStepFailed("Unable to get grid column index");
		}
		return columnIndex;
	}

	/***
	 * Set value into grid column first row
	 * @param gridContainerDivId
	 * @param columnName
	 * @param columnValue
	 */
	public void setValueIntoGridColumnFirstRow(String gridContainerDivId, String columnName, String columnValue){
		testStepInfo("[Start]: "+getMethodName());
		String firstRowXpath = "First row locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='1']//td["+getGridColumnIndex(gridContainerDivId, columnName)+"]";
		String firstRowInputboxLocatorPart = "//input[@class='dx-texteditor-input']";
		String messagePanelDivLocator = "First row locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-group-panel-message']";
		try {
			if (waitForElementToBePresent(firstRowXpath)) {
				moveToElement(firstRowXpath);
				clickOnSpecialElement(firstRowXpath);
				if (waitForElementToBePresent(firstRowXpath+firstRowInputboxLocatorPart)){
					typeIn(firstRowXpath+firstRowInputboxLocatorPart, columnValue);
					testStepPassed("Successfully set value into '"+columnName+"' column row");
					clickOn(messagePanelDivLocator);
				}
			}else {
				testStepFailed("Unable to find the mentioned '"+columnName+"' column row");
			}
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Unable to set value in mentioned '"+columnName+"' column");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Setect deselect grid column first row checkbox
	 * @param gridContainerDivId
	 * @param columnName
	 * @param selectStatus
	 */
	public void selectDeselectGridColumnFirstRowCheckbox(String gridContainerDivId, String columnName, boolean selectStatus){
		testStepInfo("[Start]: "+getMethodName());
		String firstRowXpath = "First row locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='1']//td["+getGridColumnIndex(gridContainerDivId, columnName)+"]";
		try {
			if (waitForElementToBePresent(firstRowXpath+"//input")) {
				WebElement checkboxInputLocator = findWebElement(firstRowXpath+"//input");
				moveToElement(firstRowXpath+"//span");
				if (checkboxInputLocator.getAttribute("value").equals("true") == selectStatus) {
					if (checkboxInputLocator.getAttribute("value").equals("true")) {
						testStepPassed("'"+columnName + "' column first row checkbox was already selected");
					}
					else{
						testStepPassed("'"+columnName + "'  column first row checkbox was already unselected");
					}
				} else {
					clickOnElement(firstRowXpath+"//span", true, true);
					if (selectStatus){
						testStepPassed("'"+columnName + "'  column first row checkbox is selected successfully");
					}else{
						testStepPassed("'"+columnName + "'  column first row is uncheckbox successfully");
					}
				}
			}else {
				testStepFailed("Unable to find the mentioned '"+columnName+"' column row checkbox");
			}
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Unable to set change in mentioned '"+columnName+"' column row checkbox");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Setect deselect grid column all row checkbox
	 * @param gridContainerDivId
	 * @param selectStatus
	 */
	public void selectDeselectGridColumnAllRowCheckbox(String gridContainerDivId, boolean selectStatus){
		testStepInfo("[Start]: "+getMethodName());
		String firstRowXpath = "First row locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-headers']//tr[@class='dx-row dx-column-lines dx-header-row']//td[@aria-label='Select all']";
		try {
			if (waitForElementToBePresent(firstRowXpath+"//input")) {
				WebElement checkboxInputLocator = findWebElement(firstRowXpath+"//input");
				moveToElement(firstRowXpath+"//span");
				if (checkboxInputLocator.getAttribute("value").equals("true") == selectStatus) {
					if (checkboxInputLocator.getAttribute("value").equals("true")) {
						testStepPassed("Select all checkbox was already selected");
					}
					else{
						testStepPassed("Select all checkbox was already unselected");
					}
				} else {
					clickOnElement(firstRowXpath+"//span", true, true);
					if (selectStatus){
						testStepPassed("Select all checkbox is selected successfully");
					}else{
						testStepPassed("Select all checkbox is uncheckbox successfully");
					}
				}
			}else {
				testStepFailed("Unable to find the select all checkbox");
			}
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Unable to set change select all checkbox");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Click on grid column first row icon
	 * @param gridContainerDivId
	 * @param columnName
	 */
	public void clickOnGridColumnFirstRowIcon(String gridContainerDivId, String columnName, boolean withOutI){
		testStepInfo("[Start]: "+getMethodName());
		String firstRowXpath = null;
		if(withOutI == true)
			firstRowXpath = "First row locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='1']//td["+getGridColumnIndex(gridContainerDivId, columnName)+"]";
		else
			firstRowXpath = "First row locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='1']//td["+getGridColumnIndex(gridContainerDivId, columnName)+"]/i";
		try {
			if (waitForElementToBePresent(firstRowXpath)) {
				moveToElement(firstRowXpath);
				clickOnElement(firstRowXpath, "present",true, false);
				waitForLoadingSpinner();
			}else {
				testStepFailed("Unable to find the mentioned '"+columnName+"' column row icon");
			}
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Unable to click on the mentioned '"+columnName+"' column row icon");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Get Future Date
	 * @param dayToAdd
	 * @param dateFormat
	 * @return future date
	 */
	public String getFutureDate(Integer dayToAdd, String dateFormat) {
		testStepInfo("[Start]: "+getMethodName());
		String futureDate = null;
		try {
			SimpleDateFormat dmyFormat = new SimpleDateFormat(dateFormat);
			String systemCurrentDate = getCurrentDate(dateFormat);
			Calendar c = Calendar.getInstance();
			c.setTime(dmyFormat.parse(systemCurrentDate));
			c.add(Calendar.DAY_OF_MONTH, dayToAdd);
			futureDate = dmyFormat.format(c.getTime());
		} catch (Exception e) {
			testStepFailed("Future date not found properly. " + e.getMessage());
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return futureDate;
		}
	}

	/***
	 * Get Past Date
	 * @param dayToBack
	 * @param dateFormat
	 * @return past date
	 */
	public String getPastDate(Integer dayToBack, String dateFormat) {
		testStepInfo("[Start]: "+getMethodName());
		String pastDate = null;
		try {
			SimpleDateFormat dmyFormat = new SimpleDateFormat(dateFormat);
			String systemCurrentDate = getCurrentDate(dateFormat);
			Calendar c = Calendar.getInstance();
			c.setTime(dmyFormat.parse(systemCurrentDate));
			c.add(Calendar.DAY_OF_MONTH, -dayToBack);
			pastDate = dmyFormat.format(c.getTime());
			testStepPassed("Get past date: "+pastDate);
		}catch (Exception e){
			testStepFailed("Past date not found properly. " +e.getMessage());
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return pastDate;
		}
	}

	/***
	 * find the browse button(3 dots button) with label name and click on it.
	 * @param labelName
	 */
	public void clickOnDots(String labelName) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String buttonLocator = "'"+labelName+"' button Locator #xpath=//label[normalize-space(text())='"+ labelName +"']/../..//span/i[@class='fa fa-ellipsis-v']";
			clickOnElement(buttonLocator, false, true);
			testStepPassed("Successfully clicked on '" + labelName + "' browse button.");
		}catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to click on the '" + labelName + "' browse button.");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Click on the element
	 * @param locator
	 * @param condition
	 * @param scriptExecutor
	 * @param loadingSpinner
	 * @param timeout
	 */
	public void clickOnElement(String locator, String condition, boolean scriptExecutor, boolean loadingSpinner, int timeout){
		clickElement(locator, condition, scriptExecutor, loadingSpinner, timeout);
	}

	/***
	 * Click on the element
	 * @param locator
	 * @param condition
	 * @param scriptExecutor
	 * @param loadingSpinner
	 */
	public void clickOnElement(String locator, String condition, boolean scriptExecutor, boolean loadingSpinner){
		clickElement(locator, condition, scriptExecutor, loadingSpinner,0);
	}

	/***
	 * Click on the element
	 * @param locator
	 * @param scriptExecutor
	 * @param loadingSpinner
	 */
	public void clickOnElement(String locator, boolean scriptExecutor, boolean loadingSpinner){
		clickElement(locator, "", scriptExecutor, loadingSpinner, 0);
	}

	/***
	 * Select option from select dropdown
	 * @param selectDropdownLocator
	 * @param dropdownValue
	 * @param firstItem
	 */
	public void selectOptionFromSelectDropdown(String selectDropdownLocator, String dropdownValue, boolean firstItem){
		WebElement selectDropdownElement = waitAndGetElementByPresence(selectDropdownLocator, 0);
		Select select = new Select(selectDropdownElement);
		if (firstItem) {
			select.selectByIndex(1);
		} else {
			select.selectByVisibleText(dropdownValue);
		}
	}

	/***
	 * Clear input field.
	 * @param fieldLocator
	 * @param fieldName
	 */
	public void clearInputField(String fieldLocator, String fieldName) {
		try {
			clickOnElement(fieldLocator, true, false);
			waitAndGetElementByPresence(fieldLocator, 0).clear();
			testStepInfo("Successfully cleared " + fieldName + " input field");
		} catch (Exception e) {
			testStepInfo("Failed to clear " + fieldName + " input field");
		}
	}

	/***
	 * Clear input field.
	 * @param locator
	 * @param valueToBeSet
	 * @param scriptExecutor
	 */
	public void setValueInToElement(String locator, String valueToBeSet, boolean scriptExecutor){
		WebElement element = null;
		clickOnElement(locator, scriptExecutor, false);
		element = waitAndGetElementByPresence(locator, 0);
		element.clear();
		element.sendKeys(valueToBeSet);
	}

	/**
	 * Click on button
	 * @param buttonName
	 * @param scriptExecutorClick
	 */
	public void clickOnButton(String buttonName, boolean scriptExecutorClick) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=//button[normalize-space(text())='" + buttonName + "']";
			clickOnElement(buttonXpath, "visible", scriptExecutorClick, true);
			testStepPassed("Successfully clicked '" + buttonName + "'  button");
		} catch (Exception e) {
			testStepFailed("Failed to click on '" + buttonName + "'  button");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/**
	 * Click on tab
	 * @param tabName
	 * @param scriptExecutorClick
	 */
	public void clickOnTab(String tabName, boolean scriptExecutorClick) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String btn_tabName = "'" + tabName + "' Tab#xpath=//a[contains(text(),'"+ tabName +"')]";
			clickOnElement(btn_tabName, scriptExecutorClick, true);
			testStepPassed("Successfully clicked on the '" + tabName + "' tab");
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			testStepFailed("Failed to click on the " + tabName + " tab");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/**
	 * Get Text Fro mElement
	 * @param locator
	 * @param isInputField
	 */
	public String getTextFromElement(String locator, boolean isInputField){
		WebElement element = null;
		String retrievedValue = null;
		try {
			element = waitAndGetElementByPresence(locator,0);
			if (isInputField){
				retrievedValue = element.getAttribute("value");
			}else {
				retrievedValue = element.getText();
			}
			if (retrievedValue.length() != 0) {
				retrievedValue = retrievedValue.trim();
			}
		} catch (Exception e) {
			testStepInfo(e.getMessage());
		}
		return retrievedValue;
	}

	/***
	 * Re-Login into application
	 */
	public void reLogin() {
		testStepInfo("[Start]: "+getMethodName());
		try {
			navigateTo(getConfigProperty("AppURL"));
			login();
			testStepPassed("Successfully Re-Login into application");
		} catch (Exception e) {
			testStepFailed("Failed to Re-Login into application");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Verify grid is empty
	 * @param gridContainerDivId
	 */
	@SuppressWarnings("finally")
	public boolean verifyGridIsEmpty(String gridContainerDivId) {
		testStepInfo("[Start]: "+getMethodName());
		List<WebElement> element;
		boolean isEmpty= false;
		String rowLocator = "First row locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//tr[1]";
		try{
			WebDriverWait wait = new WebDriverWait(driver, elementLoadWaitTime);
			element = wait.until(ExpectedConditions.refreshed(ExpectedConditions.presenceOfAllElementsLocatedBy(formLocatorBy(rowLocator))));
			if (element.size() == 1 && waitAndGetElementByPresence(rowLocator, 0).getAttribute("class").contains("dx-freespace-row")){
				isEmpty = true; }
		}catch (Exception e){
			isEmpty= false;
		}finally {
			testStepInfo("[End]: "+getMethodName());
			return isEmpty;
		}
	}

	/***
	 * Select value into grid column first row
	 * @param gridContainerDivId
	 * @param columnName
	 * @param columnValue
	 */
	public void selectDropdownValueIntoGridColumnFirstRow(String gridContainerDivId, String columnName, String columnValue){
		testStepInfo("[Start]: "+getMethodName());
		String firstRowXpath = "First row locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='1']//td["+getGridColumnIndex(gridContainerDivId, columnName)+"]";
		String firstRowInputboxLocatorPart = "//input[@class='dx-texteditor-input']";
		String messagePanelDivLocator = "First row locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-group-panel-message']";
		String dropDownItem = "Dropdown Item#xpath=//div[@role='listbox']//div[text()='" + columnValue +"']";
		try {
			if (waitForElementToBePresent(firstRowXpath)) {
				moveToElement(firstRowXpath);
				clickOnSpecialElement(firstRowXpath);
				if (waitForElementToBePresent(firstRowXpath+firstRowInputboxLocatorPart)){
					typeIn(firstRowXpath+firstRowInputboxLocatorPart, columnValue);
					waitForLoadingSpinner();
					clickOnElement(dropDownItem,"present", true,false);
					testStepPassed("Successfully select value in '"+columnName+"' column row");
					clickOn(messagePanelDivLocator);
					waitForLoadingSpinner();
				}
			}else {
				testStepFailed("Unable to find the mentioned '"+columnName+"' column row");
			}
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Unable to select value in mentioned '"+columnName+"' column");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Check/Uncheck checkbox
	 * @param checkbox_locator
	 * @param selectStatus
	 */
	public void verifyCheckUncheckCheckbox(String checkbox_locator, boolean selectStatus) {
		WebElement checkbox = waitAndGetElementByPresence(checkbox_locator, 0);
		if (checkbox.isSelected() == selectStatus) {
			if (checkbox.isSelected()) {
				testStepInfo("Checkbox was already selected");
			} else {
				testStepInfo("Checkbox was already unselected");
			}
		} else {
			clickOnElement(checkbox_locator, false, false);
		}
	}

	/***
	 * Get day of week by passing specific date
	 * @param date
	 * @return finalDay
	 */
	public String getDayOfWeek(String date) {
		testStepInfo("[Start]: "+getMethodName());
		String dayOfWeek = null;
		try {
			SimpleDateFormat format1=new SimpleDateFormat("MM/dd/yyyy");
			Date dt1=format1.parse(date);
			DateFormat format2=new SimpleDateFormat("EEEE");
			dayOfWeek=format2.format(dt1);
			testStepPassed("Successfully get day of week");
		}
		catch(Exception e) {
			testStepFailed("Day not found properly. " +e.getMessage());
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return dayOfWeek;
		}
	}

	/***
	 * Get expected working day by passing specific date
	 * @param date
	 * @param workdays
	 * @param dateFormate
	 * @param nonWorkingDays
	 * @return expectedDate
	 */
	public String getExpectedWorkingDay(String date, int workdays, String dateFormate, String[] nonWorkingDays) {
		testStepInfo("[Start]: "+getMethodName());
		String expectedDate = null;
		boolean flag = false;
		try {
			DateTimeFormatter formatter1 = DateTimeFormatter.ofPattern("yyyy-MM-dd");
			LocalDate result = LocalDate.parse(date, formatter1);
			int addedDays = 0;
			while (addedDays < workdays) {
				result = result.plusDays(1);
				int numberOfItems = nonWorkingDays.length;
				for (int i=0; i<numberOfItems; i++) {
					if (result.getDayOfWeek() == DayOfWeek.valueOf(nonWorkingDays[i].toUpperCase())) {
						flag = true;
						break;
					}
				}
				if (!flag){
					++addedDays;
				}
				flag = false;
			}
			DateTimeFormatter formatter = DateTimeFormatter.ofPattern(dateFormate);
			expectedDate = result.format(formatter);
			testStepPassed("Successfully get expected working day");
		} catch (Exception e){
			testStepFailed("Day not found properly. " +e.getMessage());
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return expectedDate;
		}
	}

	/***
	 * Click on grid column header
	 */
	public void clickOnGridColumnHeader(String gridContainerDivId, String columnName) {
		testStepInfo("[Start]: "+getMethodName());
		String columnHeader = "Column header locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-headers']//div[text()='"+columnName+"']";
		try {
			clickOnElement(columnHeader, "present",true,true);
			testStepPassed("Successfully clicked on "+columnName+" column header");
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to click on "+columnName+" column header");
		} finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Get random string
	 * @param lengthOfString Length of random string
	 * @return randomString
	 */
	public String getRandomString(int lengthOfString)
	{
		String AlphaNumericString = "ABCDEFGHIJKLMNOPQRSTUVWXYZ" + "0123456789" + "abcdefghijklmnopqrstuvwxyz";
		StringBuilder randomString = new StringBuilder(lengthOfString);
		for (int i = 0; i < lengthOfString; i++) {
			int index = (int)(AlphaNumericString.length() * Math.random());
			randomString.append(AlphaNumericString.charAt(index));
		}
		return randomString.toString().toUpperCase();
	}

    /***
     * Get random numeric value
     * @param lengthOfString Length of random string
     * @return randomNumericValue
     */
    public String getRandomNumericValue(int lengthOfString)
    {
        String AlphaNumericString = "123456789";
        StringBuilder randomString = new StringBuilder(lengthOfString);
        for (int i = 0; i < lengthOfString; i++) {
            int index = (int)(AlphaNumericString.length() * Math.random());
            randomString.append(AlphaNumericString.charAt(index));
        }
        return randomString.toString();
    }

	/***
	 * Is specified pop up available in the screen
	 * @param popUpName Pop up name
	 * @param popUpDivId Pop up div id
	 */
	public void isSpecificPopUpPresent(String popUpName, String popUpDivId){
		testStepInfo("[Start]: "+getMethodName());
		try{
			String popUpTitleLocator = "Pop up title locator#xpath=//div[@id='"+popUpDivId+"']//div[@class='modal-header']//*[text()='"+popUpName+"'] | //div[@id='"+popUpDivId+"']//div[@class='modal-dialog']//*[normalize-space()='"+popUpName+"']";
			if (isElementPresent(popUpTitleLocator)){
				testStepPassed(popUpName + " pop up is available");
			}
			else{
				testStepFailed(popUpName + " pop up in not present in the screen");
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to find " + popUpName + " pop up locator");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Get checkbox check/uncheck status
	 * @param checkboxLocator checkbox locator
	 * @param usingAttribute use attribute value
	 */
	public boolean getCheckboxStatus(String checkboxLocator, boolean usingAttribute){
		WebElement checkbox = null;
		boolean checkbox_Status = false;
		try {
			checkbox = waitAndGetElementByPresence(checkboxLocator, 0);
			if (usingAttribute){
				if (checkbox.getAttribute("value").equals("true")){
					checkbox_Status = true;
				}
			}else{
				checkbox_Status = checkbox.isSelected();
			}
		} catch (Exception e) {
			checkbox_Status = false;
			testStepInfo("Failed to get the status of '"+checkboxLocator+"' checkbox locator");
		} finally {
			return checkbox_Status;
		}
	}

	/***
	 * Is specific checkbox checked or unchecked
	 * @param checkBoxName Checkbox name
	 * @param expectedStatus Checkbox status
	 * @param usingAttribute Attribute status
	 */
	public void isSpecificCheckboxCheckedUnchecked(String checkBoxName, boolean expectedStatus, boolean usingAttribute){
		testStepInfo("[Start]: "+getMethodName());
		try{
			String checkbox_locator = checkBoxName + " Checkbox locator#xpath=//label[normalize-space()='" + checkBoxName + "']/..//input[@type='checkbox']";
			if ((getCheckboxStatus(checkbox_locator, usingAttribute) && expectedStatus)){
				testStepFailed("The " + checkBoxName + " checkbox is checked");
			}else if((getCheckboxStatus(checkbox_locator, usingAttribute) == false) && (expectedStatus == false)){
				testStepFailed("The " + checkBoxName + " checkbox is unchecked");
			}else{
				if(expectedStatus){
					testStepFailed("The " + checkBoxName + " checkbox is not checked");
				}else{
					testStepFailed("The " + checkBoxName + " checkbox is not unchecked");
				}
			}
		}catch(Exception e){
			e.printStackTrace();
			testStepFailed("Failed to verify " + checkBoxName + " checkbox status");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Is specific checkbox checked or unchecked
	 * @param checkBoxName Checkbox name
	 * @param divId Checkbox div id
	 * @param expectedStatus Checkbox status
	 * @param usingAttribute Attribute status
	 */
	public void isSpecificCheckboxCheckedUnchecked(String checkBoxName, String divId, boolean expectedStatus, boolean usingAttribute){
		testStepInfo("[Start]: "+getMethodName());
		try{
			String checkbox_locator = checkBoxName + " Checkbox locator#xpath=//div[@id='" + divId + "']//label[normalize-space()='" + checkBoxName + "']/..//input[@type='checkbox']";
			if ((getCheckboxStatus(checkbox_locator, usingAttribute) && expectedStatus)){
				testStepPassed("The " + checkBoxName + " checkbox is checked");
			}else if((getCheckboxStatus(checkbox_locator, usingAttribute) == false) && (expectedStatus == false)){
				testStepPassed("The " + checkBoxName + " checkbox is unchecked");
			}else{
				if(expectedStatus){
					testStepFailed("The " + checkBoxName + " checkbox is not checked");
				}else{
					testStepFailed("The " + checkBoxName + " checkbox is not unchecked");
				}
			}
		}catch(Exception e){
			e.printStackTrace();
			testStepFailed("Failed to verify " + checkBoxName + " checkbox status");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Is specific checkbox checked or unchecked
	 * @param divID Grid div id
	 * @param columnName grid column name
	 */
	public void iSExpectedColumnPresentInGrid(String divID, String columnName){
		testStepInfo("[Start]: "+getMethodName());
		String columnNameLocator = "'"+columnName + "' column name locator#xpath=//div[@id='"+divID+"']//div[@class='dx-datagrid-headers']//tr[@class='dx-row dx-column-lines dx-header-row']//td[@title='"+columnName+"']";
		try{
			if (waitForElementToBePresent(columnNameLocator)){
				testStepPassed("Expected '" + columnName + "' column name is present in the grid");
			}else{
				testStepFailed("Expected '" + columnName + "' column name is not present in the grid");
			}
		}
		catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed to verify '" + columnName + "' column name");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Is specific checkbox checked or unchecked
	 * @param columnName grid column name
	 */
	public void iSExpectedColumnPresentInGrid(String columnName){
		testStepInfo("[Start]: "+getMethodName());
		String columnNameLocatorPart = "//div[@class='dx-datagrid-headers']//tr[@class='dx-row dx-column-lines dx-header-row']//td[@role='columnheader']//div[normalize-space()=\"" + columnName + "\"]";
		String columnNameLocator = "'"+columnName + "' column name locator#xpath="+columnNameLocatorPart;
		try{
			moveToTheElement(columnNameLocatorPart);
			if (waitForElementToBePresent(columnNameLocator)){
				testStepPassed("'" + columnName + "' column name is present in the grid");
			}
			else{
				testStepFailed("Expected '" + columnName + "' column name is not present in the grid");
			}
		}
		catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed to verify '" + columnName + "' column name");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Is specific field disabled
	 * @param fieldName Field name
	 * @param divId Field div id
	 * @param isaDropdown Field type status
	 */
	public void isSpecificFieldDisabled(String fieldName, String divId, boolean isaDropdown) {
		testStepInfo("[Start]: "+getMethodName());
		String fieldLocator = null;
		fieldLocator = (isaDropdown) ? "" + fieldName + " field#xpath=//div[@id='" + divId + "']//label[normalize-space()='" + fieldName + "']/..//select"
				: "" + fieldName + " field#xpath=//div[@id='" + divId + "']//label[normalize-space()='" + fieldName + "']/..//input";
		try {
			if (waitForElementToBePresent(fieldLocator)) {
				WebElement buttonElement = findWebElement(fieldLocator);
				String fieldDisabledAttribute;
				fieldDisabledAttribute = (isaDropdown) ? buttonElement.getAttribute("disabled") : buttonElement.getAttribute("readonly");
				if (fieldDisabledAttribute != null || fieldDisabledAttribute.equals("readonly") || fieldDisabledAttribute.equals("true") || fieldDisabledAttribute.equals("disabled")) {
					testStepPassed("" + fieldName + " field is disabled");

				} else{
					testStepFailed("" + fieldName + " field is not disabled");
				}
			} else {
				testStepFailed("" + fieldName + " field is not found");
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("" + fieldName + " field is not disabled");
		}  finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	/***
	 * Is specific field disabled
	 * @param fieldName Field name
	 * @param divId Field div id
	 * @param isaDropdown Field type status
	 */
	@SuppressWarnings("null")
	public boolean isSpecificFieldIsDisable(String fieldName, String divId, boolean isaDropdown) {
		testStepInfo("[Start]: "+getMethodName());
		boolean result = false;
		String fieldLocator = null;
		fieldLocator = (isaDropdown) ? "" + fieldName + " field#xpath=//div[@id='" + divId + "']//label[normalize-space()='" + fieldName + "']/..//select"
				: "" + fieldName + " field#xpath=//div[@id='" + divId + "']//label[normalize-space()='" + fieldName + "']/..//input";
		try {
			if (waitForElementToBePresent(fieldLocator)) {
				WebElement buttonElement = findWebElement(fieldLocator);
				String fieldDisabledAttribute;
				fieldDisabledAttribute = (isaDropdown) ? buttonElement.getAttribute("disabled") : buttonElement.getAttribute("readonly");
				if (fieldDisabledAttribute != null) {
					if(fieldDisabledAttribute.equals("readonly") || fieldDisabledAttribute.equals("true") || fieldDisabledAttribute.equals("disabled")) {
						testStepPassed("" + fieldName + " field is disabled");
						result = true;
					}
					else {
						testStepFailed("" + fieldName + " field is not disabled");
						result = false;
					}

				} else{
					testStepFailed("" + fieldName + " field is not disabled");
					result = false;
				}
			} else {
				testStepFailed("" + fieldName + " field is not found");
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("" + fieldName + " field is not disabled");
		}  finally {
			testStepInfo("[End]: "+getMethodName());
			return result;
		}
	}


	/***
	 * Is specific field disabled
	 * @param fieldName Field name
	 * @param isaDropdown Field type status
	 */
	public void isSpecificFieldDisabled(String fieldName, boolean isaDropdown) {
		testStepInfo("[Start]: "+getMethodName());
		String fieldLocator = null;
		fieldLocator = (isaDropdown) ? "" + fieldName + " field#xpath=//label[normalize-space()='" + fieldName + "']/..//select"
				: "" + fieldName + " field#xpath=//label[normalize-space()='" + fieldName + "']/..//input";
		try {
			if (waitForElementToBePresent(fieldLocator)) {
				WebElement buttonElement = findWebElement(fieldLocator);
				String fieldDisabledAttribute;
				fieldDisabledAttribute = (isaDropdown) ? buttonElement.getAttribute("disabled") : buttonElement.getAttribute("readonly");
				if (fieldDisabledAttribute != null || fieldDisabledAttribute.equals("readonly") || fieldDisabledAttribute.equals("true") || fieldDisabledAttribute.equals("disabled")) {
					testStepPassed("" + fieldName + " field is disabled");

				} else{
					testStepFailed("" + fieldName + " field is not disabled");
				}
			} else {
				testStepFailed("" + fieldName + " field is not found");
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("" + fieldName + " field is not disabled");
		}  finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Verify expected grid row is selected
	 * @param divID Grid div id
	 * @param rowNumber expected row number which should be selected
	 */
	public void iSExpectedGridRowSelected(String divID, String rowNumber){
		String gridRowLocator = "User name input field Locator#xpath=//div[@id='" + divID + "']//div[@class='dx-datagrid-content']//tr["+rowNumber+"]";
		try{
			WebElement gridRowElement = waitAndGetElementByPresence(gridRowLocator, 0);
			String gridRowElementClassValue  = gridRowElement.getAttribute("class");
			if (gridRowElementClassValue.contains("dx-selection")){
				testStepPassed("Expected Row number: '" +rowNumber + "' is Selected");
			}else{
				testStepFailed("Expected Row number: '" +rowNumber + "' is not Selected");
			}
		}catch (Exception e){
			testStepFailed("Expected Row number: '" +rowNumber + "' is not Selected, due following reason "+e.getMessage());
		}finally {
			waitForLoadingSpinner();
		}
	}
	
	/***
	 * Verify expected grid row is selected
	 * @param divID Grid div id
	 */
	public boolean getExpectedGridFirstRowSelectStatus(String divID){
		testStepInfo("[Start]: "+getMethodName());
		String gridRowLocator = "User name input field Locator#xpath=//div[@id='" + divID + "']//div[@class='dx-datagrid-content']//tr[1]";
		boolean result = false;
		try{
			WebElement gridRowElement = waitAndGetElementByPresence(gridRowLocator, 0);
			String gridRowElementClassValue  = gridRowElement.getAttribute("class");
			if (gridRowElementClassValue.contains("dx-selection")){
				result = true;
			}
		}catch (Exception e){
			testStepFailed("Expected 1st Row is not Selected, due following reason "+e.getMessage());
		}finally {
			testStepInfo("[End]: "+getMethodName());
			return result;
		}
	}

	/***
	 * Get Value from PopUp Input Fields
	 * @param popUpID pop up id
	 * @param fieldName field name
	 * @param underDifferentDiv under different div
	 */
	@SuppressWarnings("finally")
	public String getValueFromPopUpInputFields(String popUpID, String fieldName, boolean underDifferentDiv){
		testStepInfo("[Start]: "+getMethodName());
		String targetedText = "";
		String inputfieldLocator = "Pop up '" +fieldName+ "' field name locator#xpath=//div[@id='"+popUpID+"']//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldName.toLowerCase() + "']/following-sibling::input";
		if (underDifferentDiv) {
			inputfieldLocator = "Pop up '" +fieldName+ "' field name locator#xpath=//div[@id='"+popUpID+"']//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldName.toLowerCase() + "']/../..//input";
		}
		try{
			targetedText = getTextFromElement(inputfieldLocator, true);
			testStepPassed("Successfully got the value from '"+fieldName+"' field");
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed to get the value from '"+ fieldName + "'");
		}finally {
			testStepInfo("[End]: "+getMethodName());
			return targetedText;
		}
	}

	/***
	 * Set Value Into PopUp Input Fields
	 * @param popUpID
	 * @param fieldName
	 * @param inputFieldValue
	 * @param underDifferentDiv
	 */
	public void setValueIntoPopUpInputFields(String popUpID, String fieldName, String inputFieldValue, boolean underDifferentDiv){
		testStepInfo("[Start]: "+getMethodName());
		String inputfieldLocator = "Pop up '" +fieldName+ "' field name locator#xpath=//div[@id='"+popUpID+"']//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldName.toLowerCase() + "']/following-sibling::input";
		if (underDifferentDiv) {
			inputfieldLocator = "Pop up '" +fieldName+ "' field name locator#xpath=//div[@id='"+popUpID+"']//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldName.toLowerCase() + "']/../..//input";
		}
		try{
			setValueInToElement(inputfieldLocator, inputFieldValue, false);
			testStepPassed("Successfully set value in '"+inputFieldValue+"' field");
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed to set value in '"+ inputFieldValue + "'");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Verify is specific element not available
	 * @param locator Locator of the web object
	 * @param timeOut Time to find the element
	 * @return true/false
	 */
	public boolean isSpecificElementNotVisible(String locator, long timeOut){
		boolean elementNotPresent = true;
		try{
			if (waitForElementToBeVisible(locator, timeOut)){
				elementNotPresent = false;
			}
		}catch (Exception e){
			e.printStackTrace();
			testStepInfo("Failed to check whether the element is not present");
		}
		finally{
			return elementNotPresent;
		}
	}

	/**
	 * Get Text Fro mElement
	 * @param popUpID dropdown locator for which value to be retrieved
	 * @param fieldName field name
	 * @param underDifferentDiv if the select is under different div
	 * @return  retrievedValue return retrieved value
	 */
	public String getSelectedTextFromPopupDropdown(String popUpID, String fieldName, boolean underDifferentDiv){
		WebElement element = null;
		String retrievedValue = null;
		String dropdownLocator = "'"+fieldName+"' Dropdown Locator #xpath=//div[@id='"+popUpID+"']//label[normalize-space(text())='"+ fieldName +"']/../descendant::select";
		if (underDifferentDiv) {
			dropdownLocator = "'"+fieldName+" Dropdown Locator #xpath=//div[@id='"+popUpID+"']//label[normalize-space(text())='"+ fieldName +"']/../../descendant::select";
		}
		try {
			webElement = waitAndGetElementByPresence(dropdownLocator, 0);
			Select select = new Select(webElement);
			retrievedValue = select.getFirstSelectedOption().getText();
			if (retrievedValue.length()!=0)
			{
				retrievedValue = retrievedValue.trim();
			}
		} catch (Exception e) {
			testStepInfo(e.getMessage());
		}finally {
			return retrievedValue;
		}
	}

	/***
	 * Verify table content is present in the screen
	 * @param contentDivId content div id
	 */
	public void isTabContentPresent(String contentDivId) {
		testStepInfo("[Start]: "+getMethodName());
		String contentLocator = "Content Locator#xpath=//div[@id='"+contentDivId+"']";
		if (isElementPresent(contentLocator)){
			testStepPassed("Table Content is present");
		}
		else {
			testStepFailed("Table Content is not present");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	/***
	 * Verify specific column is present
	 * @param gridContainerDivId div id
	 * @param columnName column name
	 */
	public void isSpecificColumnPresent(String gridContainerDivId, String columnName) {
		testStepInfo("[Start]: "+getMethodName());
		String columnLocator = "Column Index Locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-headers']//div[normalize-space(text())='" + columnName + "']";
		if (isElementPresent(columnLocator)){
			testStepPassed(columnName+" is present");
		}
		else {
			testStepFailed(columnName+" is not present");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	/***
	 * Verify specific checkbox is present
	 * @param checkboxName div id
	 */
	public void isSpecificCheckboxPresent(String checkboxName) {
		testStepInfo("[Start]: "+getMethodName());
		String columnLocator = "Checkbox Locator#xpath=//label[normalize-space(text())='" + checkboxName + "']/..//input[@type='checkbox']";
		if (isElementPresent(columnLocator)){
			testStepPassed(checkboxName+" checkbox is present");
		}
		else {
			testStepFailed(checkboxName+" checkbox is not present");
		}
		testStepInfo("[End]: "+getMethodName());
	}

	/***
	 * Get all column value
	 * @param gridContainerDivId grid container div id
	 * @param columnName column name
	 * @return listOfColumnValue
	 */
	public String[] getAllGridColumnValue(String gridContainerDivId, String columnName) {
		testStepInfo("[Start]: "+getMethodName());
		List<WebElement> listOfRow;
		String[]  listOfColumnValue = new String[0];
		String allRowLocator = "All row locator#xpath=//div[@id='"+gridContainerDivId+"']//tbody//tr[contains(@class,'dx-row dx-data-row')]";
		try {
			WebDriverWait wait = new WebDriverWait(driver, elementLoadWaitTime);
			if (isElementPresent(allRowLocator)){
				listOfRow = wait.until(ExpectedConditions.refreshed(ExpectedConditions.presenceOfAllElementsLocatedBy(formLocatorBy(allRowLocator))));
				listOfColumnValue = new String[listOfRow.size()];
				for (int i=0;listOfRow.size()>i;i++) {
					String rowXpath = "Row locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='"+(i+1)+"']//td["+getGridColumnIndex(gridContainerDivId, columnName)+"]";
					if (waitForElementToBePresent(rowXpath)) {
						moveToElement(rowXpath);
						Thread.sleep(500);
						listOfColumnValue[i] = getText(rowXpath);
						testStepInfo((i+1)+" no row '"+columnName+"' column value is: '"+ getText(rowXpath) +"'");
					}
				}
			}
			else {
				testStepInfo("Grid is empty");
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to read column value");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return listOfColumnValue;
		}
	}

	/***
	 * Click on configuration button
	 * @param titleName Button title name
	 * @param divIdentifier Div identifier
	 * @param isDivClassName Div class name status
	 */
	public void clickOnConfigurationButton(String titleName, String divIdentifier, boolean isDivClassName) {
		testStepInfo("[Start]: "+getMethodName());
		String buttonXpath = null;
		try {
			if (isDivClassName) {
				buttonXpath = "" + titleName + " Button#xpath=//div[@class='" + divIdentifier + "']//button[@title='" + titleName + "']";
			}else{
				buttonXpath = "" + titleName + " Button#xpath=//div[@id='" + divIdentifier + "']//button[@title='" + titleName + "']";
			}
			clickOnElement(buttonXpath, "present", true, true);
			testStepPassed(""+titleName+" button is clicked");
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
			testStepFailed(""+titleName+" button is not clicked");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Is specific field enabled
	 * @param fieldName Field name
	 * @param isaDropdown Field type status
	 */
	public void isSpecificFieldEnabled(String fieldName, boolean isaDropdown) {
		testStepInfo("[Start]: "+getMethodName());
		String fieldLocator = null;
		fieldLocator = (isaDropdown) ? "" + fieldName + " field#xpath=//label[normalize-space()='" + fieldName + "']/..//select"
				: "" + fieldName + " field#xpath=//label[normalize-space()='" + fieldName + "']/..//input";
		try {
			if (waitForElementToBePresent(fieldLocator)) {
				WebElement buttonElement = waitAndGetElementByPresence(fieldLocator, 60);
				String fieldDisabledAttribute;
				fieldDisabledAttribute = (isaDropdown) ? buttonElement.getAttribute("disabled") : buttonElement.getAttribute("readonly");
				if (fieldDisabledAttribute == null) {
					testStepPassed("" + fieldName + " field is enabled");

				} else{
					testStepFailed("" + fieldName + " field is disabled");
				}
			} else {
				testStepFailed("" + fieldName + " field is not found");
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("" + fieldName + " field is disabled");
		}  finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Set value in to specific field.
	 * @param fieldLabelName
	 * @param inputFieldValue
	 */
	public String setValueInSpecificField(String fieldLabelName, String inputFieldValue) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String fieldXpath = fieldLabelName + " #xpath=//label[normalize-space(text())='" + fieldLabelName + "']/following-sibling::input";
			setValueInToElement(fieldXpath, inputFieldValue, false);
			testStepPassed("Successfully field value set in '" + fieldLabelName+"'");
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to set field value in '" + fieldLabelName+"'");
		} finally {
			testStepInfo("[End]: "+getMethodName());
			return inputFieldValue;
		}
	}

	/***
	 * Set value in to specific field.
	 * @param fieldLabelName Label name of expected field
	 * @param inputFieldValue Field value to set
	 * @param underDifferentDiv Different div status
	 */
	public void setValueInSpecificField(String fieldLabelName, String inputFieldValue, boolean underDifferentDiv) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String fieldXpath = null;
			fieldXpath = fieldLabelName + "#xpath=//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldLabelName.toLowerCase() + "']/following-sibling::input";
			if (underDifferentDiv) {
				fieldXpath = fieldLabelName + "#xpath=//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldLabelName.toLowerCase() + "']/../..//input";
			}
			if (waitForElementToBeVisible(fieldXpath, 60)) {
				typeIn(fieldXpath, inputFieldValue);
				testStepPassed("Successfully to set field value in " + fieldLabelName);
			} else {
				testStepFailed("Failed to set field value in " + fieldLabelName);
			}
		} catch (Exception e) {
			testStepFailed("Unable to set value in " + fieldLabelName);
		} finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Set value in to specific field.
	 * @param divId Field div id
	 * @param fieldLabelName Label name of expected field
	 * @param inputFieldValue Field value to set
	 * @param underDifferentDiv Different div status
	 */
	public void setValueInSpecificField(String divId, String fieldLabelName, String inputFieldValue, boolean underDifferentDiv) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String fieldXpath = null;
			fieldXpath = fieldLabelName + "#xpath=//div[@id='" + divId + "']//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldLabelName.toLowerCase() + "']/following-sibling::input";
			if (underDifferentDiv) {
				fieldXpath = fieldLabelName + "#xpath=//div[@id='" + divId + "']//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldLabelName.toLowerCase() + "']/../..//input";
			}
			if (waitForElementToBeVisible(fieldXpath, 60)) {
				typeIn(fieldXpath, inputFieldValue);
				testStepPassed("Successfully to set field value in " + fieldLabelName);
			} else {
				testStepFailed("Failed to set field value in " + fieldLabelName);
			}
		} catch (Exception e) {
			testStepFailed("Unable to set value in " + fieldLabelName);
		} finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Get text from specific input field.
	 * @param fieldName
	 * @return fieldValue
	 */
	@SuppressWarnings("finally")
	public String getTextFromInputField(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		String fieldValue = null;
		String inputFieldLocator = "" + fieldName + " field locator#xpath=//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldName.toLowerCase() + "']/following-sibling::input | //label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldName.toLowerCase() + "']/..//input";
		try {
			fieldValue = getTextFromElement(inputFieldLocator, true);
			testStepPassed("Get text from " + fieldName + " input field");
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("" + fieldName + " field is not visible in the page");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return fieldValue;
		}
	}

	/***
	 * Get text from specific input field.
	 * @param fieldName
	 * @param underDifferentDiv
	 * @return fieldValue
	 */
	@SuppressWarnings("finally")
	public String getTextFromInputField(String fieldName, boolean underDifferentDiv) {
		testStepInfo("[Start]: "+getMethodName());
		String fieldValue = null;
		String inputFieldLocator = "'" + fieldName + "' field locator#xpath=//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldName.toLowerCase() + "']/../descendant::input";
		if (underDifferentDiv) {
			inputFieldLocator =  "'" + fieldName + "' field locator#xpath=//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldName.toLowerCase() + "']/../../descendant::input";
		}
		try {
			fieldValue = getTextFromElement(inputFieldLocator, true);
			testStepPassed("Get text from " + fieldName + " input field");
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("" + fieldName + " field is not visible in the page");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return fieldValue;
		}
	}

	/***
	 * Get text from specific input field.
	 * @param divId Div id
	 * @param fieldName Input field name
	 * @param underDifferentDiv Under different div status
	 * @return fieldValue
	 */
	@SuppressWarnings("finally")
	public String getTextFromInputField(String divId, String fieldName, boolean underDifferentDiv) {
		testStepInfo("[Start]: "+getMethodName());
		String fieldValue = null;
		String inputFieldLocator = "'" + fieldName + "' field locator#xpath=//div[@id='" + divId + "']//label[normalize-space(text())='" + fieldName + "']/../descendant::input";
		if (underDifferentDiv) {
			inputFieldLocator =  "'" + fieldName + "' field locator#xpath=//div[@id='" + divId + "']//label[normalize-space(text())='" + fieldName + "']/../../descendant::input";
		}
		try {
			fieldValue = getTextFromElement(inputFieldLocator, true);
			testStepPassed("Get text from " + fieldName + " input field");
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("" + fieldName + " field is not visible in the page");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return fieldValue;
		}
	}

	/***
	 * Get grid column value
	 * @param gridContainerDivId Grid div id
	 * @param columnName Column name
	 * @param timeOutInSeconds Time to check presence of element
	 * @return columnValue
	 */
	public String getGridColumnValue(String gridContainerDivId, String columnName, long timeOutInSeconds) {
		testStepInfo("[Start]: "+getMethodName());
		String columnValue = "";
		String firstRowXpath = "First row locator#xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='1']//td["+getGridColumnIndex(gridContainerDivId, columnName)+"]";
		try {
			if (waitForElementToBePresent(firstRowXpath, timeOutInSeconds)) {
				moveToElement(firstRowXpath);
				columnValue = getText(firstRowXpath);
				if (columnValue.length() != 0){
					columnValue = columnValue.trim();
				}
				writeToLogFile("Info", "First row '"+columnName+"' column value is: '"+columnValue+"'");
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to read "+columnName+" column value");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return columnValue;
		}
	}

	/***
	 * Is specific button disabled
	 * @param buttonName Button name
	 * @return true/false
	 */
	public boolean isSpecificButtonDisabled(String buttonName) {
		testStepInfo("[Start]: "+getMethodName());
		boolean status = false;
		String buttonLocator = "" + buttonName + " button#xpath=//button[text()='" + buttonName + "'] | //button[@title='" + buttonName + "']";
		try {
			if (waitForElementToBePresent(buttonLocator)) {
				WebElement buttonElement = findWebElement(buttonLocator);
				String buttonDisabledAttribute = buttonElement.getAttribute("disabled");
				if (buttonDisabledAttribute != null || buttonDisabledAttribute.equals("true") || buttonDisabledAttribute.equals("disabled")) {
					status = true;
				}
			} else {
				testStepFailed("" + buttonName + " button is not found");
			}
		} catch (Exception e) {
			testStepInfo("" + buttonName + " button was Enabled");
		}  finally {
			testStepInfo("[End]: "+getMethodName());
			return status;
		}
	}

	/***
	 * remove All Row From Grid
	 * @param gridContainerDivId divID for grid
	 * @param tabID tabID for tab where grid is located
	 */
	public void removeAllRowFromGrid(String gridContainerDivId, String tabID){
		testStepInfo("[Start]: "+getMethodName());
		try{
			if (!verifyGridIsEmpty(gridContainerDivId)){
				if(!getExpectedGridFirstRowSelectStatus(gridContainerDivId)) {
					String gridFirstRowItemLocator = "First row item locator #xpath=//div[@id='"+gridContainerDivId+"']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='1']";
					clickOnElement(gridFirstRowItemLocator, false,false);
				}
				while(!verifyGridIsEmpty(gridContainerDivId)) {
					clickOnConfigurationButton("Delete", tabID);
					String yesButtonLocator = "'Yes' button#xpath=//div[contains(text(),'Delete Record')]/parent::div//following-sibling::div/button[normalize-space()='Yes']";
					clickOnElement(yesButtonLocator, true, true);
					if(verifyGridIsEmpty(gridContainerDivId)){
						testStepPassed("Successfully removed all rows from grid");
						break;
					}
				}
			}else{
				testStepInfo("There is no data in the approval group grid");
			}
		}
		catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed to remove rows from grid");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
}
