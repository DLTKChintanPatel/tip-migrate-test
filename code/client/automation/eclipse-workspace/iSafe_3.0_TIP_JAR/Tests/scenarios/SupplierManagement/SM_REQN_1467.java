package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQN_1467 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierManagement supplierManagement;

	public SM_REQN_1467(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1467() {
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		supplierManagement = new SupplierManagement(obj);

		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails("LogIn Id", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");

		clickOnButton("Find");
		clickOnTab("Supplier Recovery");
		supplierManagement.supplierRecoverytextbox();

		if (accessControl.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}