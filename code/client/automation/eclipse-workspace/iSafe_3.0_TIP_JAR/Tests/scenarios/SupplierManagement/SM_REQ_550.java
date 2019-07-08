package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.PartStatus;

public class SM_REQ_550 extends ApplicationKeywords {
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierManagement supplierManagement;
	
	PartStatus partstatus;

	public SM_REQ_550(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	public void sM_REQ_550() {

		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
//		String suppilerName = retrieve("SuppilerName");
		String loginId = retrieve("LoginId");
		obj.clickOnSideTab("Access Control");
		obj.clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		obj.clickOnButton("Ok");
		obj.clickOnSideTab("Supplier Management");
		obj.clickOnAccessControlTab("Supplier Master");
		obj.waitTime(10);
		obj.clickOnButton("Find");
		obj.waitTime(10);
		obj.clickOnTab("Part Status");
		supplierManagement.navigatedTabCheck("Part Status");
		supplierManagement.manipulation();
		supplierManagement.selectpartPopUpValue("Query");
		obj.waitTime(60);
		supplierManagement.selectPartStatusMultipleQuery();
		supplierManagement.verifyPartStatusOutbound();
		supplierManagement.removeManipulation();
		
		if (accessControl.testFailure || obj.testFailure || supplierManagement.testFailure) {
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
