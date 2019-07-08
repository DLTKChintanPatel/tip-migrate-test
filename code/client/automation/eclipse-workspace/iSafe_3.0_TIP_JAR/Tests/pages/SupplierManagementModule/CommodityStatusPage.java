package pages.SupplierManagementModule;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class CommodityStatusPage extends ApplicationKeywords{
	
	private static final String clickFirstRowInGridCommodityStatus="First row value in Grid in Commodity Status page #xpath=//div[@id='smCommodityGridContainer']//tr[contains(@class,'dx-data-row')][1]/td[1]//span[@class='dx-checkbox-icon']";
	
	
	public CommodityStatusPage(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
	}
	
	public void clickFirstDataInGridTable()
	{
		try {
			if(isElementPresent(clickFirstRowInGridCommodityStatus)) {
				clickOn(clickFirstRowInGridCommodityStatus);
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
