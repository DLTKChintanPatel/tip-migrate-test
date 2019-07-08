package iSAFE;

import java.io.File;

import java.io.FileInputStream;
import java.io.FileReader;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Properties;
import java.util.Set;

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

		}

	public void clickOnFindFormOK() {
		waitTime(3);
		String btn_ok = "OK#xpath=//div[@id='massUpdate']//div[contains(text(),'Ok')]";
		clickOnSpecialElement(btn_ok);
	}
	
	public void clickOnFindFormQuery() {
		try {
			String tab_Query = "Query Tab#xpath=//div[@id='partNumberFindForm']//a[contains(text(),'Query')]";
			clickOn(tab_Query);
		}catch(Exception e) {
		writeToLogFile("Info", "Exception :"+e);	
		}
	}



	/**
	 * Retrieving table header index
	 * 
	 * @param countOfButtons
	 * @param countOfButtons2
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
	
	public void login(String username, String password) {
		try {
			typeIn(GOR.txt_username, username);
			typeIn(GOR.txt_password, password);
			clickOn(GOR.btn_login);
			if(isElementPresent(GOR.login_logo)) {
				testStepPassed("Login Sucessful");
			}
			else {
				testStepFailed("Login Failed");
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
		try {
			selectFromSettingsDropDown("Logout");
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :"+e.getMessage());
			e.printStackTrace();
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
		if (driver.findElement(By.xpath("//ul[contains(@role,'tablist')]//li[contains(@class,'active')]//a[contains(text(),'"+tabName+"')]")).isDisplayed()) 
		{
			testStepPassed(tabName+" Tab is selected and in Active state");
		} 
		else 
		{
			testStepFailed(tabName+" Tab is selected and in Active state");
		}
	}



	public void navigatetoSpecificTabinSupplyManagement(String tabName) 
	{
		driver.findElement(By.xpath("//ul[contains(@role,'tablist')]//li//a[contains(text(),'"+tabName+"')]")).click();
	}
	
	public void verifytheSpecifiedTabisAvailable(String tabName) 
	{
		if (driver.findElement(By.xpath("//ul[contains(@role,'tablist')]//li//a[contains(text(),'"+tabName+"')]")).isDisplayed()) 
		{
			testStepPassed(tabName+" Tab is available in Supplier Management");
		} 
		else 
		{
			testStepFailed(tabName+" Tab is not available in Supplier Management");
		}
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
				clickOn(buttonXpath);
			} else {
				testStepFailed("[" + buttonName + "] radio button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Click on radio button [" + buttonName + "]");
		}

	}

	/**
	 * Select from settings drop down
	 * 
	 * @param optionName
	 */
	public void selectFromSettingsDropDown(String optionName) {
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
	}

	public void clickOnTab(String tabName) {
		try {
			String btn_tabName = "" + tabName + " Tab#xpath=//a[contains(text(),'"+ tabName +"')]";
			if(isElementPresent(btn_tabName)) {
				clickOnSpecialElement(btn_tabName);
			}
			else {
				testStepFailed(""+tabName+" menu failed to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		
	}

	public void clickOnAccessControlTab(String tabName) {
		try {
			String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='megaMenu']//a[contains(text(),'" + tabName + "')]";
			if(isElementPresent(btn_tabName)) {
				clickOn(btn_tabName);
			}
			else {
				testStepFailed("\""+tabName+"\" tab failed to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public void clickOnSideTab(String tabName) {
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
			clickOn(lnk_sideTab);
			testStepPassed("Click on side tab "+tabName);
		
		}
		catch(Exception e) {
			testStepFailed(""+tabName+" tab is not present in side panel" +e.getMessage());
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
		//id code usage = pageContent
		//id for Query Tab = pageContent
		//id for security Tab in autoLogin Creation = reporting

		try {
			String buttonXpath = ""+titleName+" Button#xpath=//div[@id='"+id+"']//button[@title='"+titleName+"']";
 			if(isElementDisplayed(buttonXpath))
			{
				clickOnSpecialElement(buttonXpath);
				testStepPassed(""+titleName+" button is clicked");
			}
			else {
				testStepFailed(""+titleName+" button is not clicked");
			}
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
			testStepFailed(""+titleName+" button is not clicked");
		}

	}

	public void clickOnAccessControlButton(String fieldLabel, String id) {
      try {
		String okButtonXpath = ""+fieldLabel+" Button#xpath=//div[@id='"+id+"']//button[text()='"+fieldLabel+"']";
		clickOnSpecialElement(okButtonXpath);
		testStepPassed("The "+fieldLabel+" is clicked ");

	}
      catch(Exception e) {
    	  testStepFailed(" The "+fieldLabel+" is not clicked ");
      }
	}     

	public void verifyRecordIsInserted(String headerName, String expectedResult, String gridId) {
		String actualResult = null;
		try {
			String table = "Grid Table#xpath=//div[@id='"+gridId+"']";
			int coloumnheaderIndex = getTableColumnIndex(table,GOR.tableHeader, headerName);
			List < WebElement > tableRows = getTableRows(table,GOR.tableHeader);
			if (!tableRows.isEmpty()) {
				int rowIndex = getTableRowIndexs(gridId, GOR.tableHeader, headerName, expectedResult);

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
		}
	}

	public void clickOnModalTab(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='megaMenu']//a[contains(text(),'" + tabName
				+ "')]";
		clickOn(btn_tabName);
	}

	public void waitLoadingSpinExist() {
		try {
			WebDriverWait wait=new WebDriverWait(driver, 20);
			wait.until(ExpectedConditions.visibilityOfElementLocated(By.xpath(GOR.loadingSpin)));
			wait.until(ExpectedConditions.invisibilityOfElementLocated(By.xpath(GOR.loadingSpin)));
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
		return fileLocation;
	}

	public int getRowCountInFileLocation(String fileLocation,String fileNameWithExtension)
	{	int rowCount=0;
	try {
		//			Workbook wrkbook;
		//			System.out.println(fileLocation);
		//			File file=new File("C:\\Users\\AUTOTESTDEV\\Downloads\\Project\\eclipse-workspace\\iSafe_3.0_TIP_JAR\\AutoIt\\Test.xlxs");
		//			wrkbook = Workbook.getWorkbook(file);
		//			Sheet wrksheet = wrkbook.getSheet("Sheet1");
		//			rowCount=wrksheet.getRows();
		//			wrkbook.close();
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
		System.out.println(rowCount);
		workbook.close();
		inputStream.close();
	}
	catch (Exception e) {
		// TODO: handle exception
  		e.printStackTrace();
	}
	return rowCount;
	}
	
	
	public void removeManipulation() {
		clickOn("Remove manipulation#xpath=//span[@class='glyphicon glyphicon-remove']");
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
		//			try
		//			{ 
		//			Files.deleteIfExists(Paths.get(fileLocation)); 
		//			} 
		//			catch(NoSuchFileException e) 
		//			{ 
		//			System.out.println("No such file/directory exists"); 
		//			} 
		//			catch(DirectoryNotEmptyException e) 
		//			{ 
		//			System.out.println("Directory is not empty."); 
		//			} 
		//			catch(IOException e) 
		//			{ 
		//			System.out.println("Invalid permissions."); 
		//			} 
		//
		//			System.out.println("Deletion successful."); 
	}
	
	public void verifyTextFieldisEditable(String fieldLabel, String fieldType) {
		String elementInput = fieldLabel+" Input Field#xpath=//label[text()='"+fieldLabel+"']/following-sibling::input";
	
		if(fieldType.equalsIgnoreCase("alphabets")) {
			typeIn(elementInput, "TestData");
			if(getText(elementInput).equals("TestData")) {
				testStepPassed(fieldLabel+" field is editable and accepts alphabets");
			}else {
				testStepFailed(fieldLabel+" field is Not editable");
			}
				
		}else if(fieldType.equalsIgnoreCase("numbers")) {
			try {
			typeIn(elementInput, "123");
			testStepPassed(fieldLabel+" field is editable and accepts numerical values");
			}catch(Exception e) {
				testStepFailed(fieldLabel+" field is Not editable");
			}
		}else if(fieldType.equalsIgnoreCase("alphanumeric")) {
			try {
			    typeIn(elementInput, "123Test");
				testStepPassed(fieldLabel+" field is editable and accepts alphanumberic values");
			}catch(Exception e) {
				testStepFailed(fieldLabel+" field is Not editable");
		
			}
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

}