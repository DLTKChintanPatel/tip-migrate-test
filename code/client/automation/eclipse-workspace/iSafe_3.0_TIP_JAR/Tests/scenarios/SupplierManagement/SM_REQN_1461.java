package scenarios.SupplierManagement;

import iSAFE.ApplicationKeywords;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.GeneralTabPage;
import pages.Login_Logout;


public class SM_REQN_1461 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierManagement supplierManagement;
	GeneralTabPage gt;

	public SM_REQN_1461(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void tC_SM_REQN_1461() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj);
		supplierManagement =new SupplierManagement(obj);
		gt = new GeneralTabPage(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
//		String suppilerName = retrieve("SuppilerName");
		String loginId = retrieve("LoginId");

		obj.clickOnSideTab("Access Control");
		obj.clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		obj.clickOnButton("Ok");
		obj.clickOnSideTab("Supplier Management");
		obj.clickOnAccessControlTab("Supplier Master");
		obj.waitTime(20);
		obj.clickOnButton("Find");
		obj.waitLoadingSpinExist();
		obj.clickOnTab("General");
		supplierManagement.navigatedTabCheck("General");  
		gt.verifyLabelField("comments");

		if (obj.testFailure|| gt.testFailure||accessControl.testFailure || setup.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}

	}

	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}

