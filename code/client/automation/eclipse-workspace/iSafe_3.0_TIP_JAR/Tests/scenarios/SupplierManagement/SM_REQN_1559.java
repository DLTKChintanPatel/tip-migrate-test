package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQN_1559 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierManagement supplierManagement;
	Administration administration;
	public SM_REQN_1559(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1559() {

		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement = new SupplierManagement(obj);

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "5");
		clickOnTab("Part Certification");
		supplierManagement.verifyCommentbox("Comments");

		if (accessControl.testFailure||supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}

