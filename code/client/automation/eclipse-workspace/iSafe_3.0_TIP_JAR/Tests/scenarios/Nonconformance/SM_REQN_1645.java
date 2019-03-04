package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_1645 extends ApplicationKeywords{
 
	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonconformance;
	public SM_REQN_1645(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void sM_REQN_1645() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String new_Btn = retrieve("New_Button");
	/*	String new_Btn = retrieve("New_Button");
		String new_Btn = retrieve("New_Button");
		String new_Btn = retrieve("New_Button");
		String new_Btn = retrieve("New_Button");
		String new_Btn = retrieve("New_Button");*/

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnTab("Nonconformance");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonconformance.clickOnNonconformanceExistingRow("NC Type", "VR", "NcTypeSelect");
		//nonconformance.clickOnNCpopupOkButton();
		nonconformance.enterDatainTextField("ncSummary", "Testing");
		nonconformance.enterDatainTextField("ncLotQty", "1");
		clickOnConfigurationButton("Save", "ncPageContainer");
		waitTime(3);
		clickOnConfigurationButton("Save", "tracebility");
		waitTime(3);
		nonconformance.enterDatainTextField("lineQty", "3");
		waitTime(3);
		clickOnConfigurationButton("Save", "ncPageContainer");
		waitTime(3);
		nonconformance.verifyUserCanEditinWPDStatus("Status", "WPD");
		clickOnTab("Discrepancy");
		nonconformance.enterDatainTextField("lineQty", "5");
		clickOnConfigurationButton("Save", "ncPageContainer");
		nonconformance.verifyTextfieldValue("lineQty","5");

		

		
		if (login_logout.testFailure || accessControl.testFailure || nonconformance.testFailure) {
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
