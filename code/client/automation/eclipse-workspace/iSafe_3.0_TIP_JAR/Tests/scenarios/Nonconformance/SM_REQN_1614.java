package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;

public class SM_REQN_1614 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;

	public SM_REQN_1614(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}




	public void sM_REQN_1614() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		nonConformance =new Nonconformance(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");



		/*	String Gridcolumn=retrieve("GridTextBox1");
		String Statustype=retrieve("statusNew");
		String Gridxpath=retrieve("grid");
		String NcSummary=retrieve("Identificationtextbox");
		String value=retrieve("text");*/



		clickOnSideTab("Nonconformance");
		waitTime(3);
		clickOnAccessControlTab("Nonconformance");	


		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.clickOnNonconformanceExistingRowV2("Ok","NC Type", "VR", "NcTypeSelect");

		//clickOnButton("Find");
		waitTime(5);	
		//nonConformance.clickOnNonConformanceExistingRow("NC Type", "VR","ncTypeListGridContainer");

		//nonConformance.verifyPlusbuttondisabled("ncSummary","test");

		if ( accessControl.testFailure || nonConformance.testFailure) {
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






