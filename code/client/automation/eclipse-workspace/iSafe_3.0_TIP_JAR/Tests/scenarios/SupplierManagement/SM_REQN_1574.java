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

	public void sM_REQN_2019()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =new SupplierMaster(obj);
		SupplierManagement = new SupplierManagement(obj);

		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails("LogIn Id", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		SupplierManagement.navigatetoSpecificTabinSupplyManagement("Associated Sub-tiers");
		/* Following steps will fail because there is no data in the grid */
		SupplierManagement.existingdatacheck("Supplier Name", "Tier", "SMListParentId");
		SupplierManagement.verifySupplierAssociateSubCategoryFieldsareNonEditable();
		SupplierManagement.existingdatacheck("Supplier Name", "Tier", "SMListParentId");

		if ( accessControl.testFailure || SupplierManagement.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}
}
