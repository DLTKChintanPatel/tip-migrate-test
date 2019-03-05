package pages.NonconformanceModule.Nonconformance;

import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import com.sun.org.apache.bcel.internal.generic.Select;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class NC_Type_Setup extends ApplicationKeywords{

	public NC_Type_Setup (BaseClass obj) {
		super(obj);
	}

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

	public void typeInputLabel(String labelName , String uisortableValue , String inputValue)
	{
		try {
			String inputField = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input |//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea";
			System.out.println("Input Field");
			typeIn(inputField, ""+inputValue+"");	
		}
		catch (Exception e) {
			testStepFailed("Failed to Enter the Value in the Input Field");
			// TODO: handle exception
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

public void labelDropdownSelection(String labelName , String uisortableValue,int dropdownIndex)
{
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


	public void UncheckbeforeProcessingFollowingStatus(String groupBoxValue,String mandatoryCheckBox)//Status NEW
	{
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
			String setMandatoryFieldGroupBoxisUncheck = " "+groupBoxValue+ "GroupBox #xpath=//legend[@class='scheduler-border ng-binding' and text()='"+groupBoxValue+"']/parent::fieldset//label[text()='"+mandatoryCheckBox+"']/../input[contains(@class,'ng-empty')]/../input";
			String setMandatoryFieldGroupBoxisCheck = " "+groupBoxValue+ "GroupBox #xpath=//legend[@class='scheduler-border ng-binding' and text()='"+groupBoxValue+"']/parent::fieldset//label[text()='"+mandatoryCheckBox+"']/../input[contains(@class,'ng-not-empty')]/../input";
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

}



