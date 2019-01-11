package scenarios.ExportLicenseList;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC007_01 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC007_01(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void ExportLicenseListTab()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		
		
		clickOnTab("Export License List");	
		accessControl.verifyGridConfigurationFieldLabelsExportLicenseList("Export License");
		accessControl.verifyGridConfigurationFieldLabelsExportLicenseList("Description");
		accessControl.verifyGridConfigurationFieldLabelsExportLicenseList("Business Unit");


			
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
