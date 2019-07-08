package pages.NonconformanceModule.Nonconformance;

import java.util.List;


import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import com.sun.org.apache.bcel.internal.generic.Select;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class NC_Type_Setup extends ApplicationKeywords{

	public NC_Type_Setup (BaseClass obj) {
		super(obj);
	}
	private static final String btn_new = "Add Letter#xpath=//div[@id='NCDiscrepancyParentId']//button[contains(@ng-click,'Add')]";
	private static final String tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid-text-content')]";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";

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
		{ //eye //active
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
				else if(isElementPresent(labelMandatoryCheck)) 
				{
					labelMandatoryStatusCheck = true;
				}			
				else
				{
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

	public void warningkOk()
	{
		try {
			String warningOk = "Warning Ok #xpath=//div[@id='warningMessNcIdent']//div[@class='modal-dialog']//button[@ng-click='vm.warningClickOk()']";
			clickOn(warningOk);
		}
		catch (Exception e) {
			testStepFailed("Failed to click Warning");
		}
	}
	
	/***
	 * type some text in text field for NC module 
	 * Updated on 25-06-2019
	 * @param labelName
	 * @param uisortableValue
	 * @param inputValue
	 */
	public void typeInputLabel(String labelName , String uisortableValue , String inputValue)
	{
		try {
			String inputField = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input |//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea";
			if(isElementDisplayed(inputField)) {
				System.out.println(inputField);
				typeIn(inputField, ""+inputValue+"");				
			}
			else {
				testStepFailed("Failed to Enter the Value in the Input Field for " + labelName);
			}
		}
		catch (Exception e) {
			testStepFailed("Failed to Enter the Value in the Input Field");
			
		}
	}
	
	
	public void setLabelMandatoryVerifications(String table,String labelName)
	{
	try {

		String labelCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/span[@class='required']";
		if(isElementPresent(labelCheck))
		{
			testStepPassed(""+labelName+" is Mandatory as Excepted");
		}
		else
		{
			testStepFailed("Label is not Mandatory");
		}
	}
	catch (Exception e) {
		// TODO: handle exception
		testStepFailed("Fails to check Mandatory Fields");
	}
	}

	public void labelDropdownSelection(String labelName , String uisortableValue,int dropdownIndex){
		try {
			WebElement dropDown = driver.findElement(By.xpath("//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div//select"));
			org.openqa.selenium.support.ui.Select dropDownValue  = new org.openqa.selenium.support.ui.Select(dropDown);
			dropDownValue.selectByIndex(dropdownIndex);
			testStepPassed("Dropdown Value Selected");
		} catch (Exception e) {
			testStepFailed("Failed to select DropDownvalue in "+labelName);
		}
	}
	
	public void ClickYesorNo(String value)
	{
		String status = "#xpath=//div[@id='warnOnUnSavedData']//button/div[text()='"+value+"']";
		try
		{
			if(isElementPresent(status))
			{
				clickOn(status);
				testStepPassed(value+" is Clicked");
			}else
			{
				testStepFailed("Failed to click "+value);
			}
		}catch (Exception e) {
			testStepFailed("Failed to click "+value);
		}
	}

	public void UncheckbeforeProcessingFollowingStatus(String groupBoxValue,String mandatoryCheckBox) {
		try {
			String setMandatoryFieldGroupBoxisUncheck = " "+groupBoxValue+ "GroupBox #xpath=//legend[@class='scheduler-border ng-binding' and text()='"+groupBoxValue+"']/parent::fieldset//label[text()='"+mandatoryCheckBox+"']/../input[contains(@class,'ng-empty')]/../input";
			String setMandatoryFieldGroupBoxisCheck = " "+groupBoxValue+ "GroupBox #xpath=//legend[@class='scheduler-border ng-binding' and text()='"+groupBoxValue+"']/parent::fieldset//label[text()='"+mandatoryCheckBox+"']/../input[contains(@class,'ng-not-empty')]/../input";
			if(isElementPresent(setMandatoryFieldGroupBoxisUncheck))
			{
				testStepInfo(mandatoryCheckBox+ " is Already UnChecked");
			}else
			{
				clickOn(setMandatoryFieldGroupBoxisCheck);
				testStepPassed("Successfully Unchecked "+mandatoryCheckBox);
			}

		} catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Failed to uncheck"+mandatoryCheckBox);
		}
	}

	public void checkbeforeProcessingFollowingStatus(String groupBoxValue,String mandatoryCheckBox)//Status NEW
	{
		try {
			String setMandatoryFieldGroupBoxisUncheck = " "+groupBoxValue+ "GroupBox #xpath=//legend[@class='scheduler-border ng-binding' and text()='"+groupBoxValue+"']/parent::fieldset//label[text()='"+mandatoryCheckBox+"']/../input[contains(@class,'ng-empty')]"; //cont /../input
			String setMandatoryFieldGroupBoxisCheck = " "+groupBoxValue+ "GroupBox #xpath=//legend[@class='scheduler-border ng-binding' and text()='"+groupBoxValue+"']/parent::fieldset//label[text()='"+mandatoryCheckBox+"']/../input[contains(@class,'ng-not-empty')]"; //cont /../input
			if(isElementPresent(setMandatoryFieldGroupBoxisCheck))
			{
				testStepInfo(mandatoryCheckBox+ " is Already Checked");
			}else
			{
				clickOn(setMandatoryFieldGroupBoxisUncheck);
				testStepPassed("Successfully Checked "+mandatoryCheckBox);
			}

		} catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Failed to Check"+mandatoryCheckBox);
		}
	}

	public void verifyinputFieldData(String labelName , String uisortableValue , String inputValue)
	{
		try {
			String inputField = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input |//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea";
			String fieldValue = findWebElement(inputField).getAttribute("value");
			if(fieldValue.equalsIgnoreCase(inputValue)){
				testStepPassed(""+fieldValue+" is Displayed in "+labelName+"");
			}
			else {
				testStepFailed(""+fieldValue+" is not Displayed in "+labelName+"");
			}
		}
		catch (Exception e) {
			testStepFailed("Failed to Enter the Value in the Input Field");
			// TODO: handle exception
		}
	}
	
	public void checkorUnchecktheLabel(String labelName,String uisortableValue,String checkorUncheck)
	{
		try {
			String uncheck = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input[contains(@class,'ng-empty')]/../input |//div[@ui-sortable='vm.sortableOptionssortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea[contains(@class,'ng-empty')]/../textarea";
			String check = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input[contains(@class,'ng-not-empty')]/../input |//div[@ui-sortable='vm.sortableOptionssortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea[contains(@class,'ng-not-empty')]/../textarea";
			String value = checkorUncheck.toLowerCase();
			switch (value) {
			case "check" :
				try {
					if(isElementPresent(check))
					{
						testStepInfo(labelName+ " is Already Checked");
					}else
					{
						clickOn(uncheck);
						testStepPassed("Successfully Checked "+labelName);
					}

				} catch (Exception e) {
					// TODO: handle exception
					testStepFailed("Failed to Check"+labelName);
				}
				break;
			case "uncheck" :
				try {
					if(isElementPresent(uncheck))
					{
						testStepInfo(labelName+ " is Already Unchecked");
					}else
					{
						clickOn(check);
						testStepPassed("Successfully Checked "+labelName);
					}

				} catch (Exception e) {
					// TODO: handle exception
					testStepFailed("Failed to Check"+labelName);
				}
				break;
			default:
				break;
			}
		} catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Failed to check the Label");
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
	
	public void clickOnTripleDot(String fieldLabel) {
		try {
			String tripleDot = "Triple Dot#xpath=//label[text()='"+fieldLabel+"']/following-sibling::input/parent::div/span/i[@class='fa fa-ellipsis-v']";
			if(isElementDisplayed(tripleDot)) {
				clickOn(tripleDot);
				testStepPassed(fieldLabel+" input field triple dot is clicked");
			}
			else {
				testStepFailed("No any triple dot is available for "+fieldLabel+"");
			}
		}
		catch (Exception e) {
			testStepFailed(e.getMessage());
		}
	}
	
	public void enterFindForminputData(String findformID,String fieldName, String inputData) {
		try {
			String fieldXpath = "" + fieldName + " Field Name#xpath=//div[@id='"+findformID+"']//label[text()='"+fieldName+"']/../following-sibling::div//input[@type='text']";
			typeIn(fieldXpath, inputData);

		} catch (Exception e) {
			testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
		}
	}
	
	public void clickOnfirstRowinFindForm(String findformId, int index) {
		String table = "Table#xpath=//div[@id='"+findformId+"']";
		try {
			List < WebElement > tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
			String tablefirstRow = "Table Row#xpath=//div[@id='"+findformId+"']//tr[contains(@class,'dx-data-row')]["+index+"]/td[2]";
			if(isElementDisplayed(tablefirstRow)) {
				clickOnSpecialElement(tablefirstRow);
				testStepPassed("Table First row is clicked");
			}
			else {
				testStepFailed("No any expected row is displayed in findform");
			}
			} else {
				testStepFailed("No data present in the column");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
	
	public void clickOnfirstRowinFindForm(String findformId) {
		String table = "Table#xpath=//div[@id='"+findformId+"']";
		try {
			List < WebElement > tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
			String tablefirstRow = "Table Row#xpath=//div[@id='"+findformId+"']//tr[contains(@class,'dx-data-row')][1]/td[2]";
			if(isElementDisplayed(tablefirstRow)) {
				clickOnSpecialElement(tablefirstRow);
				testStepPassed("Table First row is clicked");
			}
			else {
				testStepFailed("No any expected row is displayed in findform");
			}
			} else {
				testStepFailed("No data present in the column");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
		
	public void clickOnAddLetter() {
		try {
			clickOn(btn_new);
		}catch(Exception e) {
			writeToLogFile("INFO", "Exception :"+e);
		}
	}

	public void getTextFieldValue(String labelName , String uisortableValue , String expectedValue) {
		try {
			WebElement element= driver.findElement(By.id("//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input |//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea"));  
			 String val=element.getAttribute("innerText");
			 if(expectedValue.contains(val)) {
				 testStepPassed("Successfully verified that the given value is present");
			 }else {
				 testStepFailed("Failed to verify whether the given value is present");
			 }
		}catch(Exception e) {
			writeToLogFile("INFO", "Exception :"+e);
		}
	}
	
	public void subTabCodeUsage(String subTabName)
	{
		String subTab =""+subTabName+" #xpath=//nctypesetup[@class='ng-scope ng-isolate-scope']/div[@class='white-bk']/div/ui-view//a[normalize-space()='Code Usage']";
		try {
			clickOn(subTab);
			testStepPassed(subTabName+" is successfully");
		} catch (Exception e) {
			// TODO: handle exception
			testStepFailed(subTabName+" is not successfull");
		}
	}

	public void verifyUserCanAllowEditinSPR(String labelName , String uisortableValue,String fieldValue, String existingFieldValue) {
		try {
	
			typeInputLabel(labelName, uisortableValue, fieldValue);
			if(!existingFieldValue.equalsIgnoreCase(fieldValue)) {
				testStepPassed("Portal user can allow to edit in SPR process");

			}
			else {
				testStepFailed("Portal user can't allow to edit in SPR process");
			}
		} catch (Exception e) {
			testStepFailed("Failed to select DropDownvalue in "+labelName);
		}
		
	}
	
	public String existingFieldValue(String labelName , String uisortableValue) {
		String existingfieldValue = null;
		try {
			
			String inputField = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input |//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea";
			existingfieldValue = findWebElement(inputField).getAttribute("value");
			if(isElementDisplayed(inputField)) {
				testStepPassed(existingfieldValue+" value is already displayed in "+labelName+" field");
			}
			else {
				testStepFailed(existingfieldValue+" value is not displayed in "+labelName+" field");
			}
		} catch (Exception e) {
			testStepFailed("No any "+labelName+" field is displayed in this page");
		}
		return existingfieldValue;

	}
	
	/***
	 * Verify the field value with the actual value
	 * 
	 * @param labelName
	 * @param uisortableValue
	 * @param actualValue
	 * @return
	 */
	public String getExistingFieldValue(String labelName , String uisortableValue, String actualValue) {
		String existingfieldValue = null;
		try {
			String inputField = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input |//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea";
			existingfieldValue = findWebElement(inputField).getAttribute("value");
			
			if(actualValue.contentEquals(existingfieldValue)){
				testStepPassed(existingfieldValue+" value matched with the actual value and displayed in "+labelName+" field");
			}
			else {
				testStepFailed(existingfieldValue+" value is not matched with the actual value or not displayed in "+labelName+" field");
			}
		} catch (Exception e) {
			testStepFailed("No any "+labelName+" field is displayed in this page");
		}
		return existingfieldValue;

	}
	
}



