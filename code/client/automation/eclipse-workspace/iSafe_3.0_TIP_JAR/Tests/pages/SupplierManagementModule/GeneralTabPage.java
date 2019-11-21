package pages.SupplierManagementModule;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class GeneralTabPage extends ApplicationKeywords {

	private static final String tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid-text-content')]";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String supplierInputBox = "Supplier input box#xpath=//input[@id='supplier']";
	private static final String primaryValue="Primary Value box#xpath=//input[@id='internalContact']";

	public GeneralTabPage(BaseClass obj) {
		super(obj);

	}

	public void uploadAttachment(String option, String fieldValue, String warningPopup, String fileName) {
		testStepInfo("[Start]: "+getMethodName());
		String radioButton = "" + option + " radio Button name#xpath=//div[@id='pageContent']//div[@class='btn-group dropdown open']//label[normalize-space(text()) ='" + option + "']/preceding-sibling::input[@type='radio']";
		String okButton = "" + fieldValue + " button#xpath=//div[@class='btn-group dropdown open']//fieldset//button[contains(text(),'" + fieldValue + "')]";
		String yesButton = "" + warningPopup + " button#xpath=//button[contains(text(),'" + warningPopup + "')]";
		String configButton = " Configuration button#xpath=//div[contains(@class,'btn-group dropdown')]/button[@id='attachment-management' and @title='Maintain Attachments']";

		try {
			if (waitForElementToBeVisible(configButton, 60)){
				clickOnElement(configButton, false, true);
				clickOnElement(radioButton, false, true);
				clickOnElement(okButton, false, true);
				String currentDirectory = System.getProperty("user.dir");
				String[] inputArguments= {currentDirectory + "\\AutoIt\\fileupload.exe", currentDirectory + "\\ToUpload\\"+fileName};
				Process p = Runtime.getRuntime().exec(inputArguments);
				p.waitFor();
				testStepPassed("Successfully set the attcehment");
			}else{
				testStepFailed("Expected attcehment button is missing");
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to set attachement");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void deleteAttachedFile(String option, String fieldValue) {
		String radioButton = "" + option + " radio Button name#xpath=//div[@id='pageContent']//div[@class='btn-group dropdown open']//label[normalize-space(text()) ='" + option + "']/preceding-sibling::input[@type='radio']";
		String okButton = "" + fieldValue + " button#xpath=//div[contains(@class,'btn-group dropdown')]//fieldset//button[contains(text(),'" + fieldValue + "')]";
		String configButton = " Configuration button#xpath=//div[@class='btn-group dropdown']/button[@id='attachment-management' and @title='Maintain Attachments']";
		String okButtonConfirm="Confirm Ok Button #xpath=//table/following-sibling::span/button[contains(text(),'Ok')]";
		try {
			clickOnElement(configButton, true, true);
			clickOnElement(radioButton, true, true);
			clickOnElement(okButton, true, true);
			clickOnElement(okButtonConfirm, true, true);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}
	/*
	public void clickOnCheckBox(String id) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//input[@id='" + id + "']";
		clickOn(btn_tabName);
}*/


	//	public void clickOnOrdinaryButton(String tabName) {
	//		String btn_tabName = "" + tabName + " Tab name#xpath=//button[text()='" + tabName + "']";
	//		clickOn(btn_tabName);
	//}

	public void clickOnField(String tabName) {
		try {
			String btn_tabName = "" + tabName + " Tab name#xpath=//td[@class='" + tabName + "']";
			clickOn(btn_tabName);
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed(tabName+" Click Failed");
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


	public void labelsCheck(String Setoflabels)
	{
		testStepInfo("[Start]: "+getMethodName());
		String GeneralLabels[] = Setoflabels.split(";");
		int labelsize = GeneralLabels.length;
		try {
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
		}catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Label Missing");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
		
	}
	public void verifyLabelField(String value)
	{
		String labeltype = "Label #xpath=//*[@id='"+value+"']";
		try {
			if(isElementPresent(labeltype))
			{
				testStepPassed(value+" input field is verified");
			}
			else
			{
				testStepFailed("Label not Verified");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Label Missing");
		}

	}

	public void fieldEntry(String labelType, String input,String attributeValue)
	{
		String labeltype = "Field #xpath=//*[@id='"+labelType+"']";
		try {
			typeIn(labeltype, input);
			String inputValue = getAttributeValue(labeltype, attributeValue);
			if(inputValue.equalsIgnoreCase(input))
			{
				testStepPassed("Edit capability to add comments is Successfull"); 
			}
			else
			{
				testStepFailed("Edit capability to add comments is Unsuccessfull");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Field Missing");
		} 

	}





	public void verifyDropdownValueisVisible(String labelName) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			String dropdown = "Dropdown#xpath=//select[@id='"+labelName+"']";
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


	public void clickOnDropdownBox(String id) {
		try {
			String dropdownXpath = "Dropdown Box#xpath=//select[@id='"+id+"']";
			clickOn(dropdownXpath);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void selectDropdownValueinSuppilerManagement(String id, String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//select[@id='"+id+"']/option[text()='"+fieldName+"']";
			clickOn(dropdownXpath);
		}
		catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void checkBoxVerification(String value, String checkoruncheck)
	{
		/*String check ="CheckBox #xpath=//input[@id='"+value+"']";
		 boolean statusValue = runtimeValue != null;  
		 boolean status = isCheckBoxSelected(check);
		 isChe
		 if(status==statusValue)
		 {
			testStepPassed("Check Box is "+CheckBoxToBe); 
		 }else
		 {
			 testStepFailed("");
		 }*/
		String checkBox ="CheckBox #xpath=//input[@id='"+value+"']";
		switch (checkoruncheck) {
			case "Select":
				verifyCheckBoxIsChecked(checkBox);
				break;

			case "Unselect":
				verifyCheckBoxIsUnChecked(checkBox);
				break;
			default:
				break;
		}

	}


	public void clickOnCheckBox(String id) {
		String btn_tabName = " Label name#xpath=//input[@id='" + id + "']";
		clickOn(btn_tabName);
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


	public void clickOnPlus() {
		try {
			String buttonXpath =  " Button#xpath=//span[@class='glyphicon glyphicon-plus']";
			if (isElementDisplayed(buttonXpath)) {
				clickOn(buttonXpath);
			} else {
				testStepFailed("Plus button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Click on button");
		}

	}

	/* public void clickOnField(String tabName) {
			String btn_tabName = "" + tabName + " Tab name#xpath=//td[@class='" + tabName + "']";
			clickOn(btn_tabName);
		}*/	

	/*public void clickOnSuppilerMasterExistingRow(String headerName, String expectedResult, String id) {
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

		}*/

	/*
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
	 */


	/*public void labelsCheck(String Setoflabels,String Section)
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
		}*/

	/*	public void checkBoxVerification(String value, String checkoruncheck)
		{
			String checkBox ="CheckBox #xpath=//input[@id='"+value+"']";
			switch (checkoruncheck) {
			case "Select":
				verifyCheckBoxIsChecked(checkBox);
				break;
			case "Unselect":
				verifyCheckBoxIsUnChecked(checkBox);
				break;
			default:
				break;
			}

		}*/


	/*	public void clickOnCheckBox(String id) {
			String btn_tabName = " Tab name#xpath=//input[@id='" + id + "']";
			clickOn(btn_tabName);
		}
	 */
	public void supplierNumber(String supplier) {
		boolean flag = false;
		try {
			DateFormat dateFormat = new SimpleDateFormat("dd/MM/yy/HH/mm/ss");
			Date date = new Date();
			
			String currentDataandTime = dateFormat.format(date);
			String[] dataandTime = currentDataandTime.split("/");
			if(isElementDisplayed(supplierInputBox)) {
				typeIn(supplierInputBox, supplier);
				for (int index = 0; index < dataandTime.length; index++) {
					WebElement dateField = driver.findElement(By.xpath("//input[@id='supplier']"));
					dateField.sendKeys("_");
					dateField.sendKeys(dataandTime[index]);
					//typeIn(supplierInputBox, "_");
					//typeIn(supplierInputBox, dataandTime[index]);
					flag = true;
				}
			}
			else {
				testStepFailed("No any Supplier field is visible");
				flag = false;
			}
			if(flag = true) {
				testStepPassed("New supplier is entered in Supplier field");
			}
			
		}
		catch(Exception e) {
		
			testStepFailed(e.getMessage());
		}
		
		
		
	}

	public String getSupplierNumber_value() {
		String value=null;
		try {

			value=	getAttributeValue(supplierInputBox,"value");
		}
		catch(Exception e) {
			e.printStackTrace();
		}
		return value;
	}

	public String getPrimaryValue() {
		String value=null;
		try {

			value=	getAttributeValue(primaryValue,"value");
		}
		catch(Exception e) {
			e.printStackTrace();
		}
		return value;
	}

}
