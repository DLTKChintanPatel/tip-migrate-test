package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.*;

public class SM_REQN_2020 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;

	public SM_REQN_2020(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void sM_REQN_2020()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =  new SupplierMaster(obj);

		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails("LogIn Id", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "5");
		clickOnTab("Associated Sub-tiers");
		clickOnTab("Associated Documents");
		clickOnTab("Associated Sub-tiers");
		supplierMaster.deleteExistingRow();
		
		if(accessControl.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}
}
