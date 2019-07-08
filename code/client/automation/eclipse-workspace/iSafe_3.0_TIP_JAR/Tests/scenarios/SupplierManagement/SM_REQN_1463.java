package scenarios.SupplierManagement;

import iSAFE.ApplicationKeywords;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;
import pages.SupplierManagementModule.GeneralTabPage;
import pages.Login_Logout;


public class SM_REQN_1463 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierManagement supplierManagement;
	GeneralTabPage gt;
	Administration administration;
	

	public SM_REQN_1463(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void tC_SM_REQN_1463() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj);
		supplierManagement =new SupplierManagement(obj);
		gt = new GeneralTabPage(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String suppilerName = retrieve("SuppilerName");
		String loginId = retrieve("LoginId");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		waitTime(20);
		clickOnButton("Find");
		waitLoadingSpinExist();
		supplierManagement.clickOnSuppilerMasterExistingRow("Supplier Name", suppilerName, "smListGridContainer");
		clickOnTab("Supplier Recovery");
		supplierManagement.navigatedTabCheck("Supplier Recovery");  
		supplierManagement.clickOnelipseIcon("CA Number", "right","gridContainer");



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

