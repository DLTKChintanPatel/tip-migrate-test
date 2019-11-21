package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQN_2019 extends ApplicationKeywords {


	BaseClass obj;
	AccessControl accessControl;
	SupplierManagement SupplierManagement;

	public SM_REQN_2019(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_2019() 
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		SupplierManagement = new SupplierManagement(obj);

		String loginId = retrieve("LoginId");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails("LogIn Id", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		SupplierManagement.selectSupplierCategory("Supplier Number");
		SupplierManagement.selectSupplierCategorySearchOptions("Which is not blank");
		clickOnButton("Find");
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "5");
		SupplierManagement.navigatetoSpecificTabinSupplyManagement("Associated Sub-tiers");
		SupplierManagement.existingdatacheck("Supplier Name", "Tier", "SMListParentId");
		verifytheSpecifiedTabisSelectedandinActiveState("Associated Sub-tiers");
		SupplierManagement.verifyOtherThan1TierUserCouldNotabletoDeleteOtherTiers("1");

		if ( accessControl.testFailure || SupplierManagement.testFailure) {
			this.testFailure = true;
		}
	}	
}
