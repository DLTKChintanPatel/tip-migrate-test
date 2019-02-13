package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.SupplierManagementModule.SuppilerManagement;
import pages.SupplierManagementModule.generalTabPage;


public class SM_REQ_459 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SuppilerManagement supplierManagement;
	generalTabPage gt;

	public SM_REQ_459(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void tC_SM_REQ_459() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj);
		supplierManagement =new SuppilerManagement(obj);
		gt = new generalTabPage(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String suppilerName = retrieve("SuppilerName");
		String loginId = retrieve("LoginId");
		String labels = retrieve("labels");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		waitTime(20);
		clickOnButton("Find");
		waitLoadingSpinExist();
		/*supplierManagement.clickOnSuppilerMasterExistingRow("Supplier Name", suppilerName, "smListGridContainer");*/
		clickOnTab("General");
		supplierManagement.navigatedTabCheck("General");
		gt.labelsCheck(labels,"General Section");
		gt.checkBoxVerification("supplierLimitedToToolManufacturing", "Unselect");
		gt.checkBoxVerification("appliesToFracas", "Unselect" );


		if (accessControl.testFailure || setup.testFailure || supplierManagement.testFailure) {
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