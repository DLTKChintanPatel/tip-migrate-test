package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1574 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	SupplierManagement SupplierManagement;

	public SM_REQN_1574(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1574()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =new SupplierMaster(obj);
		SupplierManagement = new SupplierManagement(obj);

//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
//		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "1");
		SupplierManagement.navigatetoSpecificTabinSupplyManagement("Associated Sub-tiers");
		SupplierManagement.existingdatacheck("Supplier Name", "Tier", "SMListParentId");
		SupplierManagement.verifyOtherThan1TierUserCouldNotabletoDeleteOtherTiers("1");
		SupplierManagement.existingdatacheck("Supplier Name", "Tier", "SMListParentId");

		if ( accessControl.testFailure || SupplierManagement.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}
}
