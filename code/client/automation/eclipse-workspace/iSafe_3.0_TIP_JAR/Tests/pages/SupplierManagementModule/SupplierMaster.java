package pages.SupplierManagementModule;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.ui.Select;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class SupplierMaster extends ApplicationKeywords {

	private static final String commodity_tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid')]";
	private static final String tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid-text-content')]";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String validate_ProcessCapabilityTable = "Verify Data exist in table #xpath=//td/div[text()='Process Code']/../../../../../../following-sibling::div//tbody[@role='presentation']/tr[@aria-selected='true']";
	private static final String btn_Save="Save button #xpath=//div[@class='fixed-footer-button']//button[text()='Save']";
	private static final String btn_button="Add Button#xpath=//div/button/span[@class='glyphicon glyphicon-plus']";
	private static final String weight_field="code Field#xpath=//table/tbody/tr/td[@title='Rank']//following::tr[2]/td[3]";
	private static final String btn_MassUpdate = "Mass Update#xpath=//div[text()='Mass Update']";
	private static final String checkAllRow = "All check#xpath=//div[@id='smPartCertificationGridContainer']/div/div[5]/div/table/tbody/tr[1]/td[1]/div/div";	
	private static final String chkBox_MultipleSelection = "Multiple Selection#xpath=//label[normalize-space()='Multiple Selection']/input[@id='multipleSelection']";
	private static final String drpdown_certified ="Ceritified#xpath=//select[@id='routeCode']";
	private static final String popUp_MassUpdate = "PopUp Mass Update#xpath=//div[@id='massUpdate']//div[@class='modal-content']";
	private static final String txtbox_certRevCode ="Cert Rev Code#xpath=//input[@class='input-sm ng-pristine ng-valid ng-empty ng-touched']";
	private static final String chkbox_clearExistingCert = "Clear Existing Cert#xpath=//label[text()='Clear Existing Cert Rev Code']/../..//input[@type='checkbox']";
	private static final String commentsBox = "Comments Box#xpath=//label[text()='Comments']/following-sibling::textarea";
	private static final String NULL = null;
	private static final String textFieldXpath1 = "Text field Xpath #xpath=//div[@id='queryBuilder']//div[@style='text-align:left;display:inline-block']//input[@type='text']";
	private static final String textFieldXpath2 = "Text field Xpath #xpath=//div[@class='form-group ng-scope col-xs-12']//input[@type='text']";
	private static final String gridRow = "grid data is present#xpath=//div[@id='smListGridContainer']//tr[contains(@class,'dx-data-row')]";
	private static final String Supplier = "Supplier #xpath=//label[normalize-space()='Supplier']//following-sibling::input[@id='supplier']";
	private static final String InsertBtn="Insert button#xpath=//div[@id='ProcessCodesSelect']//button[text()='Insert']";
	private static final String Alertmsg="Warning pop up while adding duplicate record#xpath=//div[@class='modal in' and @id='warningMess']//div[@class='modal-body ng-binding']";
	private static final String Ok="Ok button in pop up#xpath=//div[@class='modal in' and @id='warningMess']//div[text()='Ok']";
	private static final String saveicon="save icon_footer position#xpath=//div[@id='SMQAParentId']//button[text()='Save']";
	public static final String siteCode="999";
	public static String supplier;
	public static String divIDpartListGridContainer = "partListGridContainer";
	public static String divIDsmPartCertificationGridContainer = "smPartCertificationGridContainer";
	public static String divIDsmListGridContainer = "smListGridContainer";
	public static String divIDsmPartStatusGridContainer = "smPartStatusGridContainer";
	public static String divIDpartNumberListGridContainer = "partNumberListGridContainer";
	public static String warningMessageOkButtonXpath = "Button#xpath=//div[@id='warningMess']//button[@title='Ok']";

	
	public SupplierMaster(BaseClass obj) {
		super(obj);

	}

	//	public void clickOnCheckBox(String id) {
	//		String btn_tabName = "" + tabName + " Tab name#xpath=//input[@id='" + id + "']";
	//		clickOn(btn_tabName);
	//}


	//	public void clickOnOrdinaryButton(String tabName) {
	//		String btn_tabName = "" + tabName + " Tab name#xpath=//button[text()='" + tabName + "']";
	//		clickOn(btn_tabName);
	//}

	public void typeInCertRevCode(String certRevCode) {
		typeIn(txtbox_certRevCode, certRevCode);
	}

	public void checkboxClearExisting() {
		testStepInfo("[Start]: "+getMethodName());
		try {
			clickOnElement(chkbox_clearExistingCert, false, true);
			testStepPassed("Successfully clicked on the 'Clear Existing Cert Rev Code'");
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Failed to click on the 'Clear Existing Cert Rev Code'");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void VerifyClearCertRevCode(String partNumber) {
		String textox ="#xpath=//td[text()='"+partNumber+"']/..//div/../following-sibling::td[@class='dx-editor-cell dx-focused']";
		if (isElementPresent(textox)) {
			testStepPassed("Cert Rev Code is Empty");
		} else {
			testStepFailed("Cert Rev Code is not Empty");
		}
	}
	
	public void ClickonInsert() {
		try {
			clickOnSpecialElement(InsertBtn);
			testStepPassed("Succesfully clicked on Insert btn");
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to click on Insert btn");
		}
		
	}
	public void VerifyAlertmsg() {
		try {
			//if(isAlertWindowPresent()) {
			String alerttxt= getText(Alertmsg);
			if(alerttxt.contains("Duplicate")) {
				testStepPassed("Expected pop up message displayed"+alerttxt);
				clickOn(Ok);
	        /* }
	         else {
	        	 testStepFailed("Failed to display Expected pop up message"+alerttxt);
	         }*/
			}
		}catch(Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to verify alert msg");
		}
	}
	public void verifyModifiedCertRevCodeForMassUpdate(String partNumber,String certRevCode) {

		String textbox = "#xpath=//td[text()='"+partNumber+"']/..//div/../following-sibling::td[@class='dx-focused']";
		String value = getText(textbox);
		if (certRevCode.equals(value)) {
			testStepPassed("Cert Value is Changed");
		} else {
			testStepFailed("Cert Value is not Changed");
		}
	}

	public void enterFieldsForMassUpdatePopup(String certified,String certRevCode,String okButton) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			isElementPresent(popUp_MassUpdate);
			selectFromDropdown(drpdown_certified, certified);
			setValueInToElement(txtbox_certRevCode, certRevCode, false);
			clickOnElement(chkbox_clearExistingCert, false, true);
			clickOnButton(okButton);
			testStepPassed("Successfully set value into mass update fields");
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Failed set value into mass update fields");
		} finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyMultipleCertifiedColumnCheckbox() {
		testStepInfo("[Start]: "+getMethodName());
		List<WebElement> certified = driver.findElements(By.xpath("//td[not(contains(@class,'disabled'))]/following-sibling::td/..//div[contains(@role,'checkbox') and @aria-checked='true']"));
		int count =certified.size();
		if (count>2) {
			testStepPassed("Multiple Certified Checkbox is Checked ");
		} else {
			testStepFailed("Multiple Ceritified Checkbox is not Checked");
		}
		testStepInfo("[End]: "+getMethodName());		
	}

	public void clickOnDropdownBox(String id) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String dropdownXpath = "Dropdown Box#xpath=//select[@id='"+id+"']";
			clickOnElement(dropdownXpath, false, true);
			testStepPassed("Successfully clicked on the dropdownbox");
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepPassed("Failed to click on the dropdownbox");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}
	


	public void verifyCertifiedColumnCheckbox(String partValue, String boxValue) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String btn_chkBox = "CheckBox #xpath=//td[not(contains(@class,'disabled'))]/following-sibling::td[text()='"+partValue+"']/..//div[contains(@role,'checkbox') and @aria-checked='"+boxValue+"']";
			if(isElementPresent(btn_chkBox)) {
				testStepPassed("Successfully verified the check box is selected or not");
			}else {
				testStepFailed("Failed to verify the checkbox status");
			}
		}catch(Exception e) {
			writeToLogFile("INFO", "Exception :"+e);
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public void singleClickOnSuppilerMasterExistingRow(String headerName, String expectedResult, String id) {
		testStepInfo("[Start]: "+getMethodName());
		String ColumnField = null;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			waitForLoadingSpinner();
			int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
			waitForLoadingSpinner();
			List<WebElement> tableRows = getTableRows(table, tableRow);
			waitForLoadingSpinner();
			if(!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
					if(!actualResult.equals("")) 		 {
						clickOn(ColumnField);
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public void modifyCertRevCode(String certRevCode, String id) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String table = "Table#xpath=//div[@id='"+id+"']";
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, "Cert Rev Code");
			String textbox = "#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td["+coloumnheaderIndex+"]";
			clearEditBox(textbox);
			typeIn(textbox+"//input", certRevCode);
			findWebElement(textbox + "//input").sendKeys(Keys.RETURN);
			String value = getText(textbox);
			if (certRevCode.equals(value)) {
				testStepPassed("Cert Rev Code is Changed");
			} else {
				testStepFailed("Cert Rev Code is Not Changed");
			}
		}catch(Exception e) {
			writeToLogFile("INFO", "Exception :"+e);
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}


	public void verifyNewPartNumberInserted(String headerName, String expectedResult, String id) {
		testStepInfo("[Start]: "+getMethodName());
		String actualResult = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if(!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					//	ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
					if(actualResult.equalsIgnoreCase(expectedResult)) {
						testStepPassed("Successfully verified that the "+expectedResult+" data is inserted");
						//	clickOn(ColumnField);
						/*	clickOn(ColumnField);
							Actions action = new Actions(driver);
							 WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
							 action.doubleClick(ele).build().perform();
							 action.doubleClick(ele).build().perform();
							 action.doubleClick(ele).build().perform();*/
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}


	public void selectDropdownValueinSuppilerManagement(String id, String fieldName) {

		try {
			String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//select[@id='"+id+"']/option[text()='"+fieldName+"']";
			clickOnElement(dropdownXpath, false, true);
			testStepPassed("Successfully clicked on the '"+fieldName+"' dropdown value");
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepPassed("Failed to clicked on the '"+fieldName+"' dropdown value");
		}finally {
			testStepInfo("[End]: "+getMethodName());

		}

	}

	public String getValueFromQueryList() {
		String txt_value=null;
		testStepInfo("[Start]: "+getMethodName());
		try {
			String txt_firstRow = "First Value#xpath=//div[@id='partListGridContainer']//tr[contains(@class,'dx-data-row')][1]/td[2]";
			txt_value = waitAndGetElementByPresence(txt_firstRow, 0).getText();
			testStepPassed("Successfully retrieved value '"+txt_value+"' from Part Certification grid");
		}catch(Exception e)	{
			writeToLogFile("INFO", "Exception :"+e);
			testStepFailed("Failed to retrieve value from Part Certification");
		}finally {
			testStepInfo("[End]: "+getMethodName());
			return txt_value;
		}
	}

	public  void selectMultipleSelectionCheckbox() {
		testStepInfo("[Start]: "+getMethodName());
		try {
			clickOnElement(chkBox_MultipleSelection, false, true);
			testStepPassed("Successfully clicked on the multi-select checkbox");
		}catch(Exception e) {
			writeToLogFile("INFO", "Exception :"+e);
			testStepFailed("Failed to click on the multi-select checkbox");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifySelectAllColumnIsAdded() {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String column ="#xpath=//td[@class='dx-command-select dx-cell-focus-disabled dx-editor-cell dx-editor-inline-block']";
			if (isElementPresent(column)) {
				testStepPassed("Multiple Selection Column is Displayed in Table");
			}
			else {
				testStepFailed("Multiple Selection Column is not Displayed in Table");
			}
		}catch (Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void selectMultipleCheckBox() {
		testStepInfo("[Start]: "+getMethodName());
		try {
			@SuppressWarnings("unused")
			List<WebElement> element = driver.findElements(By.xpath("//div[contains(@role,'checkbox') and @aria-checked='true']/ancestor::tr//td[contains(@class,'focus-disabled')]//div[@aria-checked='false'] | //div[contains(@role,'checkbox') and @aria-checked='true']/ancestor::tr//div[@aria-checked='false']"));
		}catch(Exception e) {
			writeToLogFile("INFO", "Exception :"+e);
			testStepPassed("Failed to selected multiple checkbox");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void insertOrDeleteButton(String action) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String btn_deleteYes = "Delete Yes#xpath=//span[text()='Yes'] | //div[contains(text(),'Delete Record')]/..//button[@title='Yes']";
			String addDeleteButton = "Add Button#xpath=//span[@class='glyphicon glyphicon-"+action+"']";
			clickOnElement(addDeleteButton, false, true);
			if(action.equalsIgnoreCase("minus")) {
				clickOnElement(btn_deleteYes, false, true);
			}else {
				writeToLogFile("INFO", "Inserted Row");
			}
			testStepPassed("Successfully clicked on the insert Or Delete Button");
		}
		catch (Exception e) {
			e.printStackTrace();
			testStepPassed("Failed to click on the insert Or Delete Button");
		}	finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void insertOrDeleteButton(String action, String divID) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String btn_deleteYes = "Delete Yes#xpath=//button[@ng-if='vm.showYes']/div[text()='Yes']";
			String addDeleteButton = "Add/Minus Button#xpath=//div[@id='"+divID+"']//span[@class='glyphicon glyphicon-"+action+"']";

			clickOnElement(addDeleteButton, false, true);
			if(action.equalsIgnoreCase("minus")) {
				clickOnElement(btn_deleteYes, false, true);
			}else {
				writeToLogFile("INFO", "Inserted Row");
			}
			testStepPassed("Successfully clicked on the insert Or Delete Button");
		}
		catch (Exception e) {
			e.printStackTrace();
			testStepPassed("Failed to click on the insert Or Delete Button");
		}	finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void selectMassUpdate() {
		testStepInfo("[Start]: "+getMethodName());
		try {
			if(isElementPresent(checkAllRow))
				clickOn(checkAllRow);
			clickOn(btn_MassUpdate);				
		} catch (Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}
	public void selectCertifiedDrpDown() {
		testStepInfo("[Start]: "+getMethodName());
		try {	
			selectDropDownValue("Certified", "T", true, true);
		} catch (Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}		
	}
	
	public void selectCertifiedDrpDown(String certified) {

		selectFromDropdown(drpdown_certified, certified);
	}

	public void clickOnField(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//td[@class='" + tabName + "']";
		clickOn(btn_tabName);
	}
	public void clickonProcesscode(String processdat1) {
		try {

			List<WebElement>list1 =driver.findElements(By.xpath("//div[@id='processCodesSelectGridContainer']//div[contains(@class,'headers')]//td"));

			int i=0;
			for(WebElement list2:list1) {
				String text=list2.getText();
				i++;
				if(text.equalsIgnoreCase("Process Code")) {
					break;
				}
			}
			int j = 0;

			List<WebElement>list3 =driver.findElements(By.xpath("//div[@id='processCodesSelectGridContainer']//table//tr//td["+i+"]"));

			for(WebElement list4:list3) {
				String text=list4.getText();
				j++;
				if(text.equalsIgnoreCase(processdat1)) {
					list4.click();
					break;
				}
				else {
					JavascriptExecutor js = (JavascriptExecutor) driver;
					WebElement scrollBar = driver.findElement(By.xpath("(//div[@id='processCodesSelectGridContainer']//table//tr//td["+i+"])["+j+"]"));
					js.executeScript("arguments[0].scrollIntoView();", scrollBar);
				}
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}


	public void clickOnSuppilerMasterExistingRow(String headerName, String expectedResult, String id) {
		String ColumnField = null;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if(!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
					if(!actualResult.equals("")) 		 {
						clickOn(ColumnField);
						clickOn(ColumnField);
						Actions action = new Actions(driver);
						WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
						action.doubleClick(ele).build().perform();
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


	public int retrieveColumnPositionInSupplierTable(String columnName) {
		int columnIndex=0;
		int iterColumnName=0;
		try {
			List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='smListGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
			if(listColumnName.size()==0) {
				testStepFailed("No column names exist in Supplier table");
			}
			for(iterColumnName=0;iterColumnName<listColumnName.size();iterColumnName++) {
				//					testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
				if(columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
					columnIndex=iterColumnName+1;
					testStepInfo("\""+columnName+"\" present in Supplier table");
					break;
				}
				else {
					if(iterColumnName==(listColumnName.size()-1)) {
						testStepFailed("\""+columnName+"\" failed to display in Supplier table");
					}
				}
			}
		}
		catch (Exception e) {
			
			e.printStackTrace();
		}
		return columnIndex;
	} 

	public void labelsCheck(String Setoflabels)
	{
		String GeneralLabels[] = Setoflabels.split(";");
		int labelsize = GeneralLabels.length;
		if(labelsize==0)
		{
			testStepFailed("Enter the Vaild Data set");
		}
		else
		{
			for(int i = 0 ;i<labelsize;i++)
			{
				String labels = "Label #xpath=//label[text()='"+GeneralLabels[i]+"']";

				if(isElementPresent(labels))
				{
					String labelName = getText(labels);
					testStepPassed(labelName+" Label is Present");
				}
				else 
				{
					testStepFailed(GeneralLabels[i]+" Label is not  Present");
				}
			}
		}

	}


	public void checkTextBoxOrDropDown()
	{
		driver.switchTo().frame("contentFrame");
		Select rudropdown=new Select(driver.findElement(By.id("DefaultOrganisationDropDown")));
		List<WebElement> drop=rudropdown.getOptions();
		int e=drop.size();
		for(int i=0;i<e;i++)
		{
			String temp=drop.get(i).getText();
			String actual_RU="000139, NEXTRAN CORPORATION - JACKSONVILLE";
			boolean flag=false;
			if(temp.contains("000139"))
			{
				flag=true;
				rudropdown.selectByValue("actual_RU");

			}

		}
	}

	public int retrieveColumnPositionINTable(String columnName,String id) {
		int columnIndex=0;
		int iterColumnName=0;
		try {
			List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='"+id+"']//tr[contains(@class,'dx-header-row')]/td/div[3]");
			if(listColumnName.size()==0) {
				testStepFailed("No column names exist in the table");
			}
			for(iterColumnName=0;iterColumnName<listColumnName.size();iterColumnName++) {
				//				testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
				if(columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
					columnIndex=iterColumnName+1;
					testStepInfo("\""+columnName+"\" present in table");
					break;
				}
				else {
					if(iterColumnName==(listColumnName.size()-1)) {
						testStepFailed("\""+columnName+"\" failed to display in table");
					}
				}
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return columnIndex;
	}

	public void enterTextData(String modelName, String inputData) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String fieldXpath = "TextBox#xpath=//input[@ng-model='"+modelName+"']";
			setValueInToElement(fieldXpath, inputData, false);
			testStepPassed("Successfully set value '"+modelName+"' in query inputbox");
		} catch (Exception e) {
			testStepFailed("Entering data in TextBox failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyTableExist()
	{
		try {

			if(isElementPresent(validate_ProcessCapabilityTable)) {
				testStepPassed("Grid found in the Processor Capability tab :"+driver.findElementsByXPath("//td/div[text()='Process Code']/../../../../../../following-sibling::div//tbody[@role='presentation']/tr").size());
			}
			else {
				testStepFailed("Grid not found in the Processor Capability tab");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public void verifyCommentBoxDisplayed(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String commentBox = "grid data is present#xpath=//div/div[contains(text(),'"+fieldName+"')]/../..//textarea";
			if (isElementPresent(commentBox)) {
				testStepPassed("Comment box displayed for the selected record successfully");
			} else {
				testStepFailed("Comment box is not displayed for the selected record");
			}
		} catch (Exception e) {
			testStepFailed("Verify in Comment TextBox failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void retrieveStatusInTable(String columnName,int columnIndex, String status, String id) {
		try {
			String xpathselectedRowValue="#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-selection')]/td["+columnIndex+"]";
			//	WebElement selectedRowValue=driver.findElementByXPath(xpathselectedRowValue);
			String status1=getAttributeValue(xpathselectedRowValue, "class");

			if(status.equalsIgnoreCase(status1))
			{
				testStepPassed("Value for \""+columnName+"\" with index \""+columnIndex+"\" status is :"+status1);
			}
			else
			{
				testStepFailed("Value for \""+columnName+"\" with index \""+columnIndex+"\" status is not read only");	

			}


		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public void chgQualitativeRank(String rank,String headerName, String id) {
		try {
			String table = "Table#xpath=//div[@id='"+id+"']";
			String messagePanelDivLocator = "First row locator#xpath=//div[@id='"+id+"']//div[@class='dx-group-panel-message']";

			int columnIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowIndex=getTableRowIndexs(id, tableHeader,"R/D","23");
			String xpath="#xpath=(//div[@class='dx-texteditor-container']//input[@inputmode=\"decimal\"])[4]";
			driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowIndex+"]/td["+columnIndex+"]")).click();
			typeIn(xpath, rank);     
			clickOnElement(messagePanelDivLocator, false, true);
		}
		catch(Exception e) {
			testStepFailed("Exception occured");
			e.printStackTrace();
		}
	}

	public void clickSaveButton()
	{
		try {
			if(isElementPresent(btn_Save)) {
				clickOn(btn_Save);
			}
			else {
				testStepFailed("Save button is fail to display");
			}

		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public void insertButton() {

		clickOn(btn_button);


	}
	public void verifyWeightDisplayed()
	{

		try
		{
			if(isElementDisplayed(weight_field))
			{

				testStepPassed("QIC Weight column data displayed successfully");
			}
			else
			{
				testStepFailed("QIC Weight column data not displayed");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Attachment bar is Missing");
		}

	}	

	public void verifyWarningPopUp(String popupButtons, String data)
	{
		String popupButton = "Popup Ok button#xpath=//div[@id='warningMess']//div[contains(text(),'Please enter Rank in between 1 and 100')]/../div/..//button[@title='" + popupButtons + "']";

		String actualResult = null;
		try {

			WebElement popup = driver.findElement(By.xpath("//div[@id='warningMess']//div[contains(text(),'Please enter Rank in between 1 and 100')]"));
			actualResult = popup.getText().trim();
			if (actualResult.equalsIgnoreCase(data)) {
				clickOn(popupButton);
				testStepPassed("Warning message displayed when user enter the rank beyond the range 1-100 successfully ");
			} else {
				testStepPassed("Warning message not displayed");
			} 
		}
		catch(Exception e)
		{
			System.out.println(e);

		}
	}
	public void verifyAttachmentBarDisplayed()
	{
		testStepInfo("[Start]: "+getMethodName());
		String attachmentBar = "Attachment Bar#xpath=//attachmentbar[@settings='vm.commentAttachSettings']//button[@id='attachment-management']";
		try
		{
			if(isElementDisplayed(attachmentBar))
			{
				testStepPassed("Attachment bar is displayed for the selected record successfully");
			}
			else
			{
				testStepFailed("Attachment bar is not displayed for the selected record");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Attachment bar is Missing");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}	

	public void clickOnProcessCapabilityExistingRow(String headerName, String expectedResult, String id) {
		String ColumnField = null;
		String actualResult = null;
		testStepInfo("[Start]: "+getMethodName());
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if(!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+(rowindex-1)+"]//td["+coloumnheaderIndex+"]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+(rowindex-1)+"]//td["+coloumnheaderIndex+"]")).getText();
					if(!actualResult.equals("")) 		 {
						clickOn(ColumnField);
						clickOn(ColumnField);
						Actions action = new Actions(driver);
						WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+(rowindex-1)+"]//td["+coloumnheaderIndex+"]"));
						action.doubleClick(ele).build().perform();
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
		catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	public void verifyCommentSaved(String fieldName, String text) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			WebElement value = driver.findElement(By.xpath("//div/div[contains(text(),'"+fieldName+"')]/../..//p"));
			String commentBoxValue= value.getText();
			if (commentBoxValue.equals(text)) {
				testStepPassed("Comment box correctly contains: " + commentBoxValue + "");
			} else {
				testStepFailed("Comment box incorrectly contains: " + commentBoxValue + "");
			}
		} catch (Exception e) {
			testStepFailed("Comment box incorrectly");
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
		
	}


	public void verifyFieldLabel(String fieldName1,String fieldName2,String titleName, String id) {
		String textFieldlabel1 = null;
		String textFieldlabel2 = null;
		String textFieldlabel3 = null;
		String textFieldlabel4 = null;
		try {
			textFieldlabel1 = driver.findElement(By.xpath("//label[normalize-space(text())='"+fieldName1+"']/following-sibling::span[@class='blue-text ng-binding']")).getText();
			textFieldlabel2 = driver.findElement(By.xpath("//div[normalize-space(text())='"+fieldName2+"']/span")).getText();


			clickOnConfigurationButton(titleName, id);

			textFieldlabel3 = driver.findElement(By.xpath("//label[normalize-space(text())='"+fieldName1+"']/following-sibling::span[@class='blue-text ng-binding']")).getText();
			textFieldlabel4 = driver.findElement(By.xpath("//div[normalize-space(text())='"+fieldName2+"']/span")).getText();
			if (!textFieldlabel1.equals(textFieldlabel3)) {
				testStepPassed("The element is rollup");

			} else {
				if (!textFieldlabel2.equals(textFieldlabel4)) {
					testStepPassed("The element is rollup");
				}
				else {
					testStepFailed("Not rollup");
				}
			}
		}
		catch (Exception e) {
			e.printStackTrace();			}

	}

	public void labelsCheck(String Setoflabels,String Section)
	{
		String GeneralLabels[] = Setoflabels.split(";");
		int labelsize = GeneralLabels.length;
		String labels = null;
		if(labelsize==0)
		{
			testStepFailed("Enter the Vaild Data set");
		}
		else
		{
			for(int i = 0 ;i<labelsize;i++)
			{
				switch (Section) {
					case "Part Status":
						labels = "Label #xpath=//div[text()='"+GeneralLabels[i]+"']";
						break;
					case "General Section":
						labels = "Label #xpath=//label[text()='"+GeneralLabels[i]+"']";
						break;
					case "Address Section":
						labels = "Label #xpath=//label[text()='"+GeneralLabels[i]+"']";
						break;
					case "Report Setup Section":
						labels = "Label #xpath=//label[text()='"+GeneralLabels[i]+"']";
						break;

					default:
						testStepFailed("Intialize which Section as to be verified");
						break;
				}

				if(isElementPresent(labels))
				{
					String labelName = getText(labels);
					testStepPassed(labelName+" Label is Present");
				}
				else 
				{
					testStepFailed(GeneralLabels[i]+" Label is not  Present");
				}
			}
		}
	}

	public static String getAlphaNumericString(int n)
	{
		int lowerLimit = 97;
		int upperLimit = 122;
		Random random = new Random();
		StringBuffer r = new StringBuffer(n);
		for (int i = 0; i < n; i++) {
			int nextRandomChar = lowerLimit+ (int)(random.nextFloat()* (upperLimit - lowerLimit + 1));
			r.append((char)nextRandomChar);
		}
		return r.toString();
	}

	public void clickButton(String button) {
		String buttonClick = button+"#xpath=//*[@name='button' and text()='"+button+"']";
		clickOn(buttonClick);
	}

	public int retrieveColumnPositionINSupplierRecoveryTable(String columnName) {
		int columnIndex=0;
		int iterColumnName=0;
		try {
			List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='gridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
			if(listColumnName.size()==0) {
				testStepFailed("No column names exist in Supplier table");
			}
			for(iterColumnName=0;iterColumnName<listColumnName.size();iterColumnName++) {
				//						testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
				if(columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
					columnIndex=iterColumnName+1;
					testStepInfo("\""+columnName+"\" present in Supplier Recovery table");
					break;
				}
				else {
					if(iterColumnName==(listColumnName.size()-1)) {
						testStepFailed("\""+columnName+"\" failed to display in Supplier Recovery table");
					}
				}
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return columnIndex;
	}
	public void VerifyColumnHeaders(String id,String headerName) {
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			WebElement tableXpath=findWebElement(table);
			List<WebElement> tableHeadersXpath = findWebElementsFrom(tableXpath, tableHeader);
			int size=tableHeadersXpath.size();
			
	}
		catch(Exception e) {
			e.printStackTrace();
		}
	}
	
	public void DragandDrop(/*String title*/) {
		String Source="Table header column#xpath=//div[@id='smQAContainer']//div//div[@class='dx-datagrid-headers']//table//tbody//tr//td[1]";
		String dest ="Destination address#xpath=//div[@id='smQAContainer']//div//div[@class='dx-datagrid-header-panel']//div[@class='dx-datagrid-group-panel']";
		dragAndDrop(Source, dest);
		
	}
	public void draganddropRevert(/*String title*/) {
		String Source="Table header column#xpath=//div[@id='smQAContainer']//div//div[@class='dx-datagrid-headers']//table//tbody//tr//td[1]";
		String dest ="Destination address#xpath=//div[@id='smQAContainer']//div//div[@class='dx-datagrid-header-panel']//div[@class='dx-datagrid-group-panel']";
		dragAndDrop(dest, Source);
	}
	public void VerifyTablecolumncount( String id,String title/*,String title1*/) {

		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int size=getTableColumncountss( table, tableHeader);
			testStepInfo("No of column headers "+size);
			DragandDrop(/*title*/);
			int size1=getTableColumncountss( table, tableHeader);
			testStepInfo("No of column headers "+size1);
			if(size1==3) {
				testStepPassed("Drag and drop peroformed succesfully");
			}
			else {
				testStepFailed("Failed to drag and drop");
			}
			draganddropRevert(/*title1*/);
			clickOn(saveicon);
		}
		catch(Exception e) {
			
		}
	}
	public int getTableColumncountss( String table, String tableHeader) {
		//String Count=null;
		int size1 =0;
		try {

			WebElement tableXpath=findWebElement(table);
			List<WebElement> tableHeadersXpath = findWebElementsFrom(tableXpath, tableHeader);
			size1=tableHeadersXpath.size();

			// Count=Integer.toString(size);
			// testStepInfo("Number of columns in table ="+size1);

		} catch (Exception e) {

			e.printStackTrace();
		}
		return size1;

	}
	public void clickOnTheSuppilerMasterExistingRow(String headerName, String expectedResult, String id) {
		String ColumnField = null;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if(!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
					if(!actualResult.equals("")) 		 {
						clickOn(ColumnField);
						clickOn(ColumnField);
						Actions action = new Actions(driver);
						WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
						action.doubleClick(ele).build().perform();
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

	public void manipulationAdd(String className)
	{
		String tab = ""+className+"#xpath=//span[@class='"+ className +"']";
		try
		{
			if(isElementDisplayed(tab))
			{
				testStepPassed("Navigated to " + className +" tab successfully");
			}
			else
			{
				testStepFailed("Not Navigated to " + className +" tab");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed(className +" tab is Missing");
		}
	}

	public void manipulationDelete(String className)
	{
		String tab = ""+className+"#xpath=//span[@class='"+ className +"']";
		try
		{
			if(isElementDisplayed(tab))
			{
				testStepPassed("Navigated to " + className +" tab successfully");
			}
			else
			{
				testStepFailed("Not Navigated to " + className +" tab");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed(className +" tab is Missing");
		}
	}


	public void manipulationEdit(String className)
	{
		String tab = ""+className+"#xpath=//span[@class='"+ className +"']";
		try
		{
			if(isElementDisplayed(tab))
			{
				testStepPassed("Navigated to " + className +" tab successfully");
			}
			else
			{
				testStepFailed("Not Navigated to " + className +" tab");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed(className +" tab is Missing");
		}
	}


	public void verifyAddButtonisNotDisplayed(String className)
	{
		String tab = ""+className+"#xpath=//div[@class='white-bk']//span[@class='"+ className +"']";
		try
		{
			if(!isElementPresent(tab))
			{
				testStepPassed("User shall not allow to add new record in list.");
			}
			else
			{
				testStepFailed("User Can allow to add new record");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed(className +" tab is Missing");
		}
	}

	public void verifyRemoveButtonisNotDisplayed(String className)
	{
		String tab = ""+className+"#xpath=//span[@class='"+ className +"']";
		try
		{
			if(!isElementPresent(tab))
			{
				testStepPassed("User shall not allow to remove record in list.");
			}
			else
			{
				testStepFailed("User Can allow to remove record from list");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed(className +" tab is Missing");
		}
	}

	public void verifyEditButtonisNotDisplayed(String className)
	{
		String tab = ""+className+"#xpath=//span[@class='"+ className +"']";
		try
		{
			if(!isElementPresent(tab))
			{
				testStepPassed("User shall not allow to edit record in list.");
			}
			else
			{
				testStepFailed("User Can allow to edit record from list");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed(className +" tab is Missing");
		}
	}

	public void verifyGridisEdit(String className)
	{
		String tab = ""+className+"#xpath=//span[@class='"+ className +"']";
		try
		{
			if(isElementDisplayed(tab))
			{
				testStepPassed("Navigated to " + className +" tab successfully");
			}
			else
			{
				testStepFailed("Not Navigated to " + className +" tab");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed(className +" tab is Missing");
		}
	}

	public void enterText(String fieldName, String value) {
		try {
			String textEnter = "" + fieldName + " Tab name#xpath=//label[text()='"+fieldName+"']/parent::div/input";
			clickOn(textEnter);
			typeIn(textEnter, value);
			String txt_value =  driver.findElement(By.xpath("//label[text()='"+fieldName+"']/parent::div/input")).getAttribute("value");
			if(txt_value.equalsIgnoreCase(value)) {
				testStepPassed("Successfully verified that the '"+fieldName+"' is editable");

			}else
			{
				testStepFailed("Not able to edit '"+fieldName+"' field");
			}
		}
		catch (Exception e) {
			e.printStackTrace();
		}

	}


	public void enterIntoCommentBox(String fieldName, String inputData) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			String fieldXpath = "TextBox#xpath=//div/div[contains(text(),'"+fieldName+"')]/../..//p";
			typeIn(fieldXpath, inputData);
		} catch (Exception e) {
			testStepFailed("Entering data in TextBox failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyCommentDisplayed(String fieldName, String text) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			WebElement value = driver.findElement(By.xpath("//div/div[contains(text(),'"+fieldName+"')]/../..//p"));
			String commentBoxValue= value.getText();
			if (commentBoxValue.equals(text)) {
				testStepPassed("Comment box correctly contains: " + commentBoxValue + "");
			} else {
				testStepFailed("Comment box incorrectly contains: " + commentBoxValue + "");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}


	public void validateCheckBox(String checkboxId) {
		try {

			String checkbox = "#xpath=//input[@id='"+checkboxId+"' and contains(@class,'empty')]";
			clickOn(checkbox);
			if(isCheckBoxSelected(checkbox)) {
				testStepPassed("Checkbox is editable");
			}
			else {
				testStepFailed("Checkbox is not editable");

			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}

	public void TabCheck(String tabName) {
		String tab = "" + tabName + "#xpath=//li[@class='active']/a[normalize-space(text())='" + tabName + "']";
		try {
			if (isElementDisplayed(tab)) {
				testStepPassed("Navigated to " + tabName + " tab successfully");
			} else {
				testStepFailed("Not Navigated to " + tabName + " tab");
			}
		} catch (Exception e) {
			System.out.println(e);
			testStepFailed(tabName + " tab is Missing");
		}
	}

	public void getTextVerification(String actual, String expected) {
		try {
			if (actual.contains(expected)) {
				testStepPassed("Got " + actual + " text name");
			} else
				testStepFailed("Failed to get the text name");

		} catch (Exception e) {
			testStepFailed(expected + " text is missing");
		}
	}

	public void tableListCheck() {

		try {

			List<WebElement> element = driver
					.findElements(By.xpath("//div[@id='SMRatingHistoryParentId']//tr[contains(@class,'dx-data-row')]"));

			if (element.size() > 0) {
				testStepPassed("Table contains value");

			} else {
				testStepFailed("Table value not found");
			}

		} catch (Exception e) {

			testStepFailed("Table is not found");
		}
	}

	public void verifyFieldisDisabled(String fieldLabel) {

		try {
			String[] fieldValues = fieldLabel.split(",");
			for (String fieldValue : fieldValues) {
				String attributeValue = driver
						.findElement(By.xpath("//label[text()='" + fieldValue + "']/parent::div/input[@type='text']"))
						.getAttribute("readonly");
				if (attributeValue.equals("true")) {
					testStepPassed("" + fieldValue + " field is disabled as we expected");

				} else {
					testStepFailed("" + fieldValue + " field is not disabled as we expected");

				}
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void tableListCheckStatusUpdate(String xpath, String TableName) {

		try {


			String element = "#xpath="+xpath+"";


			if (isElementPresent(element)) {
				testStepPassed(TableName+ " present when status update tab is clicked");

			} else {
				testStepFailed(TableName+ " is not present when status update tab is clicked");
			}

		} catch (Exception e) {

			testStepFailed("Table is not found");
		}
	}


	public void tableListCheckStatusUpdate() {

		try {
			testStepInfo("[Start]: "+getMethodName());
			List<WebElement> element = driver.findElements(
					By.xpath("//div[@id='SMListParentId']//tr[contains(@class,'dx-row dx-data-row dx-column-lines')]"));

			if (element.size() > 0) {
				testStepPassed("Table contains value");
				testStepPassed("Internal user can access Status Update function");

			} else {
				testStepPassed("Table doesn't contain any value");
				testStepFailed("Internal user cannot access Status Update function");
			}

		} catch (Exception e) {

			testStepFailed("Table is not found");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void elementIsClickable(String id, String headerName) {
		try {
			String table = "Table#xpath=//div[@id='"+id+"']";
			int columnIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			String listValue = "#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td["+columnIndex+"]";
			String listValueText = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td["+columnIndex+"]")).getText().trim();

			clickOn(listValue);

			String cellValue = "#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-selection')]";

			if (cellValue.contains("dx-selection")) {
				testStepPassed(listValueText+ " element is Clickable");
			} else
				testStepFailed(listValueText+ "Element is not clickable");

		} catch (Exception e) {
			e.printStackTrace();
		}
	}


	public void deleteExistingRow() {
		try {
			List<WebElement> element = driver.findElements(By.xpath("//div[@id='SMListParentId']//tr[contains(@class,'dx-row dx-data-row dx-column-lines')]"));

			if (element.size() > 0) {
				testStepInfo("Table contains value");
				waitTime(2);

				String minusButton = "#xpath=//button[@title='Delete']/i";
				clickOn(minusButton);
				String popUpOkBtn = "#xpath=//div[@id='confirmMess']//button[@title='Ok']";
				clickOn(popUpOkBtn);
				List<WebElement> element2 = driver.findElements(By.xpath("//div[@id='SMListParentId']//tr[contains(@class,'dx-row dx-data-row dx-column-lines')]"));
				if (element2.size() < 1) {
					testStepPassed("Page is refreshed");
				} else {
					testStepFailed("Page is not refreshed");
				}
			}
			else {
				String btnPlus = "Plus Button#xpath=//button[@title='New']";
				clickOn(btnPlus);
				String Querybutton = "Query button#xpath=//button[@title='Query']";
				clickOn(Querybutton);
				waitTime(5);
				String btnOk = "OK Button#xpath=//div[@id='findSupplierQueryResult']//button[@type='button' and @title='Ok']";
				clickOn(btnOk);
				waitTime(3);
				String minusButton = "Minus Button#xpath=//button[@title='Delete']";
				clickOn(minusButton);
				String popUpOkBtn = "Popup OK Button#xpath=//div[@id='confirmMess']//button[@title='Ok']";
				clickOn(popUpOkBtn);
				if (element.size() > 0) {
					testStepFailed("Page is not refreshed");

				} else {
					testStepPassed("Page is refreshed");
				}



			}

		} catch (Exception e) {
			// TODO: handle exception
		}
	}


	public void calSumQicScores(String record,String className) {
		try {

			String sumOfScores= driver.findElement(By.xpath("(//input[@class='"+className+"'])[1]")).getAttribute("value");
			testStepPassed("Sum of QIC scores for the given record  "+record+" is "+sumOfScores);

		}
		catch(Exception e) {
			testStepFailed("Exception occured");
			e.printStackTrace();
		}
	}

	public void verifyGridContainingData(String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			if (isElementPresent(gridRow)) {
				testStepPassed("Internal User is allow to query recored by using "+fieldName+"");

			} else {
				testStepFailed("Internal User is not allow to query recored by using "+fieldName+"");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void enterDatainInputBox(String id, String inputData) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String textbox = "Textbox#xpath=//div[@id='"+id+"']//input[@type='text']";
			typeIn(textbox, inputData);

		}
		catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyDropdownValueisVisible(String className) {
		testStepInfo("[Start]: "+getMethodName());
		try {

			String dropdown = "Dropdown#xpath=//div[@class='"+className+"']/select/option";
			List<WebElement> dropdownOptions = findWebElements(dropdown);
			int dropdownSize = dropdownOptions.size();
			if(dropdownSize > 0) {
				testStepPassed("dropdown Value is present.");
			}
			else {
				testStepFailed("No dropdown Value is exist");

			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public void verifyDropdownValues(String optionDescriptionValue, String optionFieldValue, String className)
	{
		try {
			if(isElementPresent("Dropdown#xpath=//div[@class='"+className+"']select"))
			{
				Select labeldropdown=new Select(driver.findElement(By.xpath("//div[@class='"+className+"']/select")));
				labeldropdown.selectByValue("string:"+optionFieldValue);
				String dropdownValue = findWebElement("//div[@class='"+className+"']/select").getAttribute("value");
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

	public void verifyCommentsTextbox(String tabName) {
		testStepInfo("[Start]: "+getMethodName());
		clickOnTab(tabName);

		try {
			if(isElementPresent(commentsBox)) {
				testStepPassed(tabName+" Tab contains Comment Box");
			}else {
				testStepFailed(tabName+" Tab does not contains Comment Box");
			}

		}catch(Exception e){
			testStepFailed("Comment Box verification failed");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void selectDescriptionDropDown(String optionDescriptionValue, String className) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			if(isElementPresent("Dropdown#xpath=//div[@class='"+className+"']/select")) {
				Select labeldropdown=new Select(driver.findElement(By.xpath("//div[@class='"+className+"']/select")));
				labeldropdown.selectByValue("string:"+optionDescriptionValue);
				testStepPassed("Internal User are allow to select "+optionDescriptionValue+" dropdown value from SR Category");
			}
			else {
				testStepFailed("Internal User are not allow to select "+optionDescriptionValue+" dropdown value from SR Category");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void toCheckEditable(String field, String aria_colindex, String columnIndex) {

		try {
			WebElement ele=driver.findElementByXPath("(//td[@aria-colindex='"+aria_colindex+"'])["+columnIndex+"]");

			if(ele.isEnabled())
				testStepPassed(field+" column is not editable");
			else 
				testStepFailed(field+" column is editable");
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void toCheckEnabled(String text ) {
		try {

			WebElement ele=driver.findElement(By.xpath("//label[normalize-space()='"+text+"']/span/input"));

			if(ele.isEnabled())
				testStepPassed(text+" is Enabled");
			else
				testStepPassed(text+" is Disabled");

		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}


	public void getCommodityGridElements(String className ) {
		testStepPassed("Grid Elements are ");
		String gridElement=NULL;
		try {
			for(int i=1;i<=5;i++)
			{
				gridElement = getText("#xpath=(//div[@class='"+className+"'])["+i+"]");
				testStepPassed(gridElement+" ");
			}

		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void clickOnCommodityDropdownBoxIcon(String className ) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String dropdownXpath = "Dropdown Box#xpath=//div[@class='dx-datagrid-content']//div[@class='"+className+"']";
			clickOnElement(dropdownXpath, false, true);
			testStepPassed("Successfully clicked on the commodity code dropdown");
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepPassed("Failed to click on the commodity code dropdown");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public void clickOnCommodityTab(String aria_colindex ) {
		try {
			String dropdownXpath = "Dropdown Box#xpath=(//td[@aria-colindex='"+aria_colindex+"'])[2]";
			clickOn(dropdownXpath);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}


	public void clickOnCommodityDropdownBox(String num ) {
		testStepInfo("[Start]: "+getMethodName());
		String className="dx-item-content dx-list-item-content";
		try {
			String dropdownXpath = "Dropdown Box#xpath=(//div[@class='"+className+"'])["+num+"]";
			clickOnElement(dropdownXpath, true,true);
			testStepPassed("Successfully selected value from commodity code dropdown");
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to select value from commodity code dropdown");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyDupCommodityCode(String className) {
		try {

			if(isElementPresent("Dropdown #xpath=(//div[@class='"+className+"'])/div"))
				testStepPassed("Warning Message came due to Duplicate Commodity Code");
			else
				testStepFailed("Commodity Code accepted");	

		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}

	public void calGridcontainingRecords(int num) {
		int count=0;
		String gridRow=NULL;
		try {
			for(int i=3;i<=(num+2);i++)
			{   gridRow = "#xpath=//tr[@aria-rowindex='"+i+"']";
				if(isElementPresent(gridRow))
					count++;
				else
					break;
			}
			testStepPassed("Number of Records added "+count);
			testStepPassed("Outbound commodity status records created successfully ");
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}


	public void listedOnlyMBURecords() {
		//String ColumnField = null;
		String actualResult = null;
		String id = "smListGridContainer";
		String table = "Table#xpath=//div[@id='"+id+"']";

		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, "Business Unit");

			int rowindex = getTableRowIndexs(id, tableHeader, "Business Unit", "MBU");
			testStepInfo("Total number of Rows available :"+rowindex);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if(!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
					if(actualResult.equals("MBU")) 		 {
						testStepPassed("Record in the Business Unit field for "+rowindex+" Row MBU is :"+actualResult);
						rowindex++;
					}
					else
					{
						testStepFailed("Record in the Business Unit field for MBU is :"+actualResult+" not as expected");
						break;
					}
				}
			}
			else {
				testStepFailed("No row may be present in grid containing table");
			}
		}catch(Exception e) {
			testStepFailed("MBU record validation failed");
		}

	}

	public void generalTabFieldValidation() {
		try {			
			testStepInfo("[Start]: "+getMethodName());
			clickOnTab("General");
			verifyTextFieldisEditable("Supplier","alphanumeric");
			verifyDropDownEditable("Both","Sub-tier Type");
			verifyDropDownEditable("DEFAULT","SR Category");		
			testStepPassed("General Tab field is editable for the current logged in user");
		}catch(Exception e) {
			testStepFailed("General Tab field is Not editable for the current logged in user");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void addressTabFieldValidation() {
		testStepInfo("[Start]: "+getMethodName());
		try {			
			clickOnTab("Address");
			verifyTextFieldisEditable("Host Site ID","alphanumeric");
			testStepPassed("Address Tab field is editable for the current logged in user");
		}catch(Exception e) {
			testStepFailed("Address Tab field is Not editable for the current logged in user");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void surveyResultTabFieldValidation() {
		testStepInfo("[Start]: "+getMethodName());
		try {			
			clickOnTab("Survey Results");
			verifyTextFieldisEditable("Survey By","alphanumeric");
//			verifyTextFieldisEditable("Sequence Number","numbers");

			testStepPassed("Survey Results Tab field is editable for the current logged in user");
		}catch(Exception e) {
			testStepFailed("Survey Results Tab field is Not editable for the current logged in user");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}



	public void reportSetupTabFieldValidation() {
		try {	
			testStepInfo("[Start]: "+getMethodName());
			clickOnTab("Report Setup");
			verifyTextFieldisEditable("First Name","alphanumeric");
			verifyTextFieldisEditable("Last Name","alphanumeric");

			testStepPassed("Report setUp Tab field is editable for the current logged in user");
		}catch(Exception e) {
			testStepFailed("Report setUp Tab field is Not editable for the current logged in user");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}


	public void verifyDropDownEditable(String valueToSelect, String fieldLabel) {
		String elementSelect = fieldLabel+" Input Field#xpath=//label[text()='"+fieldLabel+"']/following-sibling::select";
		try {
			selectFromDropdown(elementSelect, valueToSelect);
			testStepPassed("DropDown field is editabl");
		}catch(Exception e) {
			testStepFailed("Dropdown field is Not editable");
		}
	}



	public void getAutoCommodityDescription(String str, String aria_colindex, String columnIndex) {
		String text=NULL;
		try {
			if(isElementPresent("Dropdown #xpath=(//td[@aria-colindex='"+aria_colindex+"'])["+columnIndex+"]"))
			{
				text = getText("Dropdown #xpath=(//td[@aria-colindex='"+aria_colindex+"'])["+columnIndex+"]");
				testStepPassed("Commodity Description for Commodity code "+str+"  "+text+" description is automatically loaded");
			}
			else 
				testStepFailed("Commodity Description for Commodity code "+str+"  "+text+" description is not automatically loaded");

		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}


	public String getCommodityCode(String aria_colindex,String columnIndex) {
		String text=NULL;
		try {
			if(isElementPresent("Dropdown#xpath=(//td[@aria-colindex='"+aria_colindex+"'])[columnIndex]"))

				text = getText("Dropdown#xpath=(//td[@aria-colindex='"+aria_colindex+"'])[columnIndex]");

			else 
				text="Commodity Code is not present";
		}
		catch(Exception e) {
			e.printStackTrace();
		}
		return text;
	}

	public void calGridRecords(String field) {
		int count=0;
		String gridRow=NULL;
		try {

			for(int i=1;i<=10;i++)
			{   gridRow ="#xpath=//tr[@aria-rowindex='"+i+"']";
				if(isElementPresent(gridRow))
					count++;
				else
					break;

			}
			testStepPassed("Number of Records present in "+field+" Grid : "+count);
		}
		catch(Exception e) {
			testStepFailed("Exception occured");
			e.printStackTrace();
		}
	}

	public void getGridcontainingRecords(String field, String value) {
		try {
			String text=NULL;
			String gridRow=NULL;
			testStepPassed("Records in "+field+" column wise are ");

			for(int i=1;i<=10;i++)
			{  
				gridRow = "(//tr[@aria-rowindex='"+i+"']/td)["+value+"]";

				if(isElementPresent("#xpath="+gridRow))
				{

					text=(driver.findElement(By.xpath(gridRow))).getText();
					testStepPassed(text);
				}
				else
					break;

			}

		}
		catch(Exception e) {
			testStepFailed("Exception occured");
			e.printStackTrace();
		}
	}


	public void calQualitativeScore(String rowIndex) {
		try {

			String qicCode=getText("#xpath=(//tr[@aria-rowindex='"+rowIndex+"']/td)["+1+"]");
			String qicScore=getText("#xpath=(//tr[@aria-rowindex='"+rowIndex+"']/td)["+4+"]");
			testStepPassed("QIC Score for  "+qicCode+" is changed to"+qicScore);
		}
		catch(Exception e) {
			testStepFailed("Exception occured");
			e.printStackTrace();
		}
	}


	public void calSumQicWeights(String record,String className) {
		try {

			String sumOfWeights= driver.findElement(By.xpath("(//input[@class='"+className+"'])[2]")).getAttribute("value");
			testStepPassed("Sum of QIC weights for the given record  "+record+" is "+sumOfWeights);

		}
		catch(Exception e) {
			testStepFailed("Exception occured");
			e.printStackTrace();
		}
	}


	public void clickonDeletePopupButton(String popupText, String value) {

		String button = "" + value + " button#xpath=//div[contains(text(),'"+popupText+"')]/parent::div/..//div[@aria-label='"+value+"']";

		if (isElementDisplayed(button)) {
			clickOn(button);
			testStepPassed("Record has been sucessfully deleted");
		} else {
			testStepFailed("Record has not yet been deleted");

		}
	}


	public int getCommodityColumnIndex(String id, String table, String tableHeader, String headerName) {
		int index = 1;
		try { 

			WebElement tableXpath=findWebElement(table);
			List<WebElement> tableHeadersXpath = findWebElementsFrom(tableXpath, tableHeader);

			for (WebElement element : tableHeadersXpath) {
				String textColumnHeader = element.getText().trim();

				if(textColumnHeader.equals("")) {
					String element1 = ""+headerName+" field#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]//td["+index+"]";
					moveToElement(element1);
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

	public void clickOnCommodityExistingRow(String headerName, String expectedResult, String id) {
		boolean flag = false;
		String actualResult = null;
		String desiredCell = null;

		try {
			String tablexpath = "table path#xpath=//div[@id='" + id + "']";
			int coloumnheaderIndex = getTableColumnIndexs(id, tablexpath, commodity_tableHeader, headerName);
			WebElement table = findWebElement(tablexpath);
			List < WebElement > tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {
				//int rowindex = tableRows.size();
				int rowindex = getTableRowIndexs(id, commodity_tableHeader, headerName, expectedResult);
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





	public void verifyDataIsAlreadyExist(String headerName, String expectedResult, String id, String button,String popupText,String popupButton) {
		String actualResult = null;
		try {
			String table = "Table#xpath=//div[@id='"+id+"']";
			int coloumnheaderIndex = getTableColumnIndexs(id, table, commodity_tableHeader, headerName);
			WebElement tables = findWebElement(table);
			List < WebElement > tableRows = tables.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {
				int rowindex = getTableRowIndexs(id, commodity_tableHeader, headerName,expectedResult);
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]/td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.contains(expectedResult)) {
						clickOnCommodityExistingRow(headerName, expectedResult, id);
						insertOrDeleteButton(button);
						clickonDeletePopupButton(popupText,popupButton);
						waitTime(20);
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


	public void verifyDropdownValuesV2(String optionDescriptionValue, String optionFieldValue, String className)
	{
		testStepInfo("[Start]: "+getMethodName());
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public void verifyFieldIsEditable() {
		try {
			String btn = "#xpath=//span[@class='glyphicon glyphicon-plus']";
			clickOn(btn);

			List<WebElement> element = driver.findElements(By.xpath(
					"//div[@id='processCodesSelectGridContainer']//tr[contains(@class,'dx-row dx-data-row dx-column-lines')]"));
			System.out.println(element.size());
			if (element.size() > 0) {
				testStepPassed("Table contains data");
				// click on existing row
				// click on Insert button
				String table = " table #xpath=//div[@id='tab_identification']";
				int tableColumnIndex = getTableColumnIndexs("tab_identification", table, tableHeader,
						"Capability Description");
				WebElement value = driver.findElement(By.xpath(
						"//div[@id='tab_identification']//tr[@class='dx-row dx-data-row dx-column-lines dx-selection']//td["
								+ tableColumnIndex + "]"));
				String getText = value.getAttribute("class");
				if (getText.contains("readonly")) {
					testStepPassed("The field is not editable");
				} else
					testStepFailed("The field is editable");

			} else {
				testStepInfo("Table does'nt contains any data");
			}
		}

		catch (Exception e) {
			e.getMessage();
		}

	}
	
	public void queryBuilder() {
		int index = 1;
		String queryName = "Auto";
		List<String> fieldList1 = new ArrayList<String>();
		String delete = "Delete button#xpath=//div[text()='" + queryName + "']/parent::div//button[@title='Delete']";
		String confirmButton = "Confirm button#xpath=//button[contains(text(),'Delete Query')]";

		try {

			typeIn(textFieldXpath1, queryName);
			clickOnDropdownBox("1");
			selectDropdownValueinSuppilerManagement("1", "Site Code");
			clickOnDropdownBox("2");
			selectDropdownValueinSuppilerManagement("2", "Equals");
			typeIn(textFieldXpath2, "Test");
			clickOnButton("Preview Query");
			clickOnButton("Save");

			List<WebElement> values = driver.findElements(By
					.xpath("//div[@class='panel-group ng-scope']//div[@style='display:inline-block']//select//option"));

			int valueSize = values.size();
			System.out.println(valueSize);

			for (WebElement webElement : values) {
				String valuesGetText = "#xpath=//div[@class='panel-group ng-scope']//div[@style='display:inline-block']//select//option["
						+ index + "]";

				String values1 = findWebElement(valuesGetText).getText().trim();
				fieldList1.add(values1);
				index++;
			}

			System.out.println(fieldList1);

			if (fieldList1.contains(queryName)) {
				testStepPassed("Dropdown contains the query which is created");
			} else {
				testStepFailed("Dropdown does'nt contains the query which is created");
			}

			clickOn(delete);
			clickOn(confirmButton);

		} catch (Exception e) {
			e.getMessage();

		}

	}



	public void Subtierplusordelete(String action) {
		try {

			String addDeleteButton = "Add Button#xpath=//i[@class='glyphicon glyphicon-"+action+"']";
			clickOn(addDeleteButton);
			testStepPassed(" button is clicked  New"+action+" AssociatedSubtier");

		}
		catch (Exception e) {
			testStepFailedDB("button is not  clicked  AssociatedSubtier");
			e.printStackTrace();
		}		
	}


















	public void clickOnReportSetupCheckBox(String checkboxText) {
		try {
			String btn_tabName = "Tab name#xpath=//input[@id='"+checkboxText+"']";
			if (!isCheckBoxSelected(btn_tabName)) {

				clickOn(btn_tabName);

			} else {

				testStepInfo("Checkbox is already selected");
			}

		} catch (Exception e) {
			e.getMessage();

		}


	}

	/***
	 * select deselect host organization
	 * @param itemNumber
	 * @param itemtext
	 */
	public void selectItemFromCommodityDropdownBox(String itemNumber, String itemtext) {
		testStepInfo("[Start]: "+getMethodName());
		String className="dx-item-content dx-list-item-content";
		String messagePanelDivLocator = "First row locator#xpath=//div[@id='smCommodityGridContainer']//div[@class='dx-group-panel-message']";
		try {
			String dropdownXpath ;
			if (itemtext == ""){
				dropdownXpath = "Dropdown Box#xpath=(//div[@class='"+className+"'])["+itemNumber+"]";
			}else{
				dropdownXpath = "Dropdown Box#xpath=//div[@class='"+className+"' and normalize-space(text())='" + itemtext + "']";
			}
			clickOnElement(dropdownXpath, true,true);
			clickOnElement(messagePanelDivLocator, false, true);
			testStepPassed("Successfully selected value from commodity code dropdown");
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to select value from commodity code dropdown");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public String getValueFromQueryList(String rowNumber) {
		String txt_value=null;
		testStepInfo("[Start]: "+getMethodName());
		try {
			String txt_firstRow = "First Value#xpath=//div[@id='partListGridContainer']//tr[contains(@class,'dx-data-row')][" + rowNumber + "]/td[2]";
			txt_value = waitAndGetElementByPresence(txt_firstRow, 0).getText();
			testStepPassed("Successfully retrieved value '"+txt_value+"' from Part Certification grid");
		}catch(Exception e)	{
			writeToLogFile("INFO", "Exception :"+e);
			testStepFailed("Failed to retrieve value from Part Certification");
		}finally {
			testStepInfo("[End]: "+getMethodName());
			return txt_value;
		}
	}
}


