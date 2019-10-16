package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_2018 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	SupplierManagement SupplierManagement;

	public SM_REQN_2018(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_2018() 
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =new SupplierMaster(obj);
		SupplierManagement = new SupplierManagement(obj);

		String username = getConfigProperty("UserName"); 
		String password = getConfigProperty("Password");
		String loginId = retrieve("LoginId");

		login(username,password);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails("LogIn Id", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		SupplierManagement.navigatetoSpecificTabinSupplyManagement("Associated Sub-tiers");
		verifytheSpecifiedTabisSelectedandinActiveState("Associated Sub-tiers");
		SupplierManagement.verifyAssociatedTierColumnisNonSortable();
		logout();
		
		if ( accessControl.testFailure || SupplierManagement.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}	
}
