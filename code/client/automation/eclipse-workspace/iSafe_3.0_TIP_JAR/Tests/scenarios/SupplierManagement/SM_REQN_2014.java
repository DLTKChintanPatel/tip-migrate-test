package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.*;

public class SM_REQN_2014 extends ApplicationKeywords {

	
	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	SupplierManagement	supplierManagement;

	public SM_REQN_2014(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void sM_REQN_2014() {
		try {			
			obj.driver = driver;
			accessControl = new AccessControl(obj);
			supplierManagement = new SupplierManagement(obj);
			
			String dropdown1WireFrame = retrieve("dropdown1WireFrame");
			String dropdown2WireFrame = retrieve("dropdown2WireFrame");
			String Value=retrieve("Value");
			String suppliername= retrieve("SupplierHeaderName");
			String Tierheader= retrieve("Tierheader");
			String id=retrieve("Parentid");
			String id1= retrieve("id1");
			String Tier= retrieve("Tier");
			
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");	
			accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
			clickOnButton("Ok");
			clickOnSideTab("Supplier Management");
			clickOnAccessControlTab("Supplier Master");
			supplierManagement.selectDropdownValueinSuppilerManagement("-3",dropdown1WireFrame);
			supplierManagement.selectDropdownValueinSuppilerManagement("-2",dropdown2WireFrame);
			clickOnButton("Find");
			clickOnTab("Associated Sub-tiers");
			supplierManagement.existingdatacheck(suppliername, Tierheader, id);
			supplierManagement.newbutton();
			supplierManagement.popup_query();
			supplierManagement.verifytierdata(Value, suppliername, Tierheader, id);
			supplierManagement.countCheck(id1, Tier);
			clickOnConfigurationButton("Cancel", "findSupplierQueryResult");
			
			if (obj.testFailure || accessControl.testFailure || supplierManagement.testFailure) {
				this.testFailure = true;
			}			
		} catch (Exception e) {
			testStepFailed("Method failed");
		}		
	}
}
