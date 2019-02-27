package pages.NonconformanceModule.Nonconformance;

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
	
	
	public void checkandSelectUIConfigurationIcons(String table,String labelName,String iconName)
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

}
