package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQ_935 extends ApplicationKeywords {
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;

	public SM_REQ_935(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	public void sM_REQ_881() {
		
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		
		String table= retrieve("table");//PartView
		String labelName= retrieve("labelName");//Drawing Number
		String iconName = retrieve("iconName");//registered
		String username=retrieve("username");
		String password= retrieve("password");
		String NC_Type= retrieve("NC_Type");
		String fieldvalue= retrieve("fieldvalue");
		String id = retrieve("id");
		String id1= retrieve("id1");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, username);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		clickOnConfigurationButton("New", "ncPageContainer");
		
	
		if (obj.testFailure ||accessControl.testFailure || nonconformance.testFailure) {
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
