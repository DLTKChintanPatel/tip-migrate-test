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
		administration = new Administration(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String leftMenu = retrieve("leftMenu");
		String fieldLoginId = retrieve("fieldLoginId");
		String button = retrieve("button");	
		String leftMenu1 = retrieve("leftMenu1");
		String subMenu = retrieve("subMenu");
		String find = retrieve("find");
		String tabName = retrieve("tabname");


		clickOnSideTab(leftMenu);
		clickOnAccessControlTab(fieldLoginId);	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton(button);
		clickOnSideTab(leftMenu1);
		clickOnAccessControlTab(subMenu);	
		clickOnButton(find);
		clickOnTab(tabName);
		supplierManagement.verifyCommentbox("Comments");

		if (accessControl.testFailure||supplierManagement.testFailure) {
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

