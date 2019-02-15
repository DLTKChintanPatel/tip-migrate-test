package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.GeneralTabPage;

public class SM_REQN_1586 extends ApplicationKeywords{
	
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierManagement supplierManagement;
	GeneralTabPage gt;

	public SM_REQN_1586(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void tC_SM_REQN_1586() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);
		gt = new GeneralTabPage(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String suppilerName = retrieve("SuppilerName");
		String loginId = retrieve("LoginId");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		waitTime(5);
		clickOnButton("Find");
		waitLoadingSpinExist();
		clickOnTab("General");
		supplierManagement.navigatedTabCheck("General");  
		supplierManagement.manipulation();
        gt.labelsCheck("Sub-tier Type;");
        gt.verifyDropdownValueisVisible("subtierType");
        gt.selectDropdownValueinSuppilerManagement("subtierType", "Sub-tier");
        gt.selectDropdownValueinSuppilerManagement("subtierType", "Primary");
        gt.selectDropdownValueinSuppilerManagement("subtierType", "Both");

		if (accessControl.testFailure || supplierManagement.testFailure || gt.testFailure) {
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
