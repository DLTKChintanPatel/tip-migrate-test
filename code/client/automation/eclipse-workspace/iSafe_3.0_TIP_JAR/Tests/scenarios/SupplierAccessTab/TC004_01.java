package scenarios.SupplierAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC004_01 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC004_01(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void SupplierAccessTab()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		
		clickOnTab("Supplier Access");
		
		accessControl.verifyConfigurationButtons("Audit Trail");
		accessControl.verifyConfigurationButtons("All Business Units");

		accessControl.verifyGridConfigurationFieldLabels("Site Code");
		accessControl.verifyGridConfigurationFieldLabels("Revised By");
		accessControl.verifyGridConfigurationFieldLabels("Date Revised");
		accessControl.verifyGridConfigurationFieldLabels("Default");
		accessControl.verifyGridConfigurationFieldLabels("Supplier");
		accessControl.verifyGridConfigurationFieldLabels("Supplier Name");

			
		if(accessControl.testFailure) {
			this.testFailure = true;
		}
		
		
	
	}

	public void login() {
		
		
		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if(login_logout.testFailure) {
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
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}
