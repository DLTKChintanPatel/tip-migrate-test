package pages.SupplierManagementModule;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class ProcessCapabilityPage extends ApplicationKeywords{
	
	private static final String clickFirstRowInGridProcessCapability="First row value in Grid in Process Capability page #xpath=//div[@id='smProcessCapabilityGridContainer']//tr[contains(@class,'dx-data-row')][1]/td[1]";
	
	public ProcessCapabilityPage(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
	}
	
	public void clickFirstDataInGridTable()
	{
		try {
			if(isElementPresent(clickFirstRowInGridProcessCapability)) {
				clickOn(clickFirstRowInGridProcessCapability);
			}
			else {
				testStepFailed("Values in Commodity Status grid fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
}
