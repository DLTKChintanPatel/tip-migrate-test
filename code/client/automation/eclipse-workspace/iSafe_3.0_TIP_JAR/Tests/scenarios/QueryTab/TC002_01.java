package scenarios.QueryTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC002_01 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;

	public TC002_01(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void queryAccessControl() {
		try {

			accessControl = new AccessControl(obj);

			String fieldName = retrieve("FieldName");
			String inputData = retrieve("InputData");

			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login ID");	

			// Enter and validate query details
			accessControl.enterQueryDetails(fieldName, inputData);
			clickOnButton("Ok");
			accessControl.validateQueryDetails(fieldName, inputData);
			clickOnTab("QUERY");
			waitTime(4);
			clickOnButton("Clear");
		} catch (Exception e) {
			testStepFailed("Enter and validate query details case failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}
		if (login_logout.testFailure || accessControl.testFailure) {
			this.testFailure = true;
		}

	}

	public void login() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}
}
