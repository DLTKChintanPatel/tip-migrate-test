package pages.SupplierManagementModule;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class PartStatus extends ApplicationKeywords {
	
	private static final String clickFirstRowInGridPartStatus="First row value in Grid in Part status page #xpath=//div[@id='smPartStatusGridContainer']//tr[contains(@class,'dx-data-row')][1]/td[1]";
	public static final String  Addbutton="Add button#xpath=//div[contains(@id,'ParentId')]//span[@class='glyphicon glyphicon-plus']";

	public PartStatus(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
	}
	
	public void clickFirstDataInGridTable()
	{
		try {
			if(isElementPresent(clickFirstRowInGridPartStatus)) {
				clickOn(clickFirstRowInGridPartStatus);
			}
			else {
				testStepFailed("Data in Part Status grid fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Data in Part Status grid fail to display");
			e.printStackTrace();
		}
	}

	public void manipulation() {
		try {
		clickOn(Addbutton);
		}
		catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Failed in Manipulation");
		}
		
		}
	
	public void dataAdd() {
		
		
		
	}
}
