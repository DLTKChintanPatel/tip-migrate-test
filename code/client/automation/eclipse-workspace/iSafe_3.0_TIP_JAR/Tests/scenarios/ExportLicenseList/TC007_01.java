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
	
	
	public void exportLicenseList()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnTab("Export License List");
		waitTime(5);
		//WR-V-35484-0009.01
		testStepInfo("WR-V-35484-0009.01");
		waitTime(4);
		accessControl.verifyGridConfigurationFieldLabelsExportLicenseList("Export License");
		//WR-V-35484-0009.02
		testStepInfo("WR-V-35484-0009.02");
		accessControl.verifyGridConfigurationFieldLabelsExportLicenseList("Description");
		//WR-V-35484-0009.03
		testStepInfo("WR-V-35484-0009.03");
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
