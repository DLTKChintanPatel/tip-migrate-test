
package scenarios.Nonconformance;



import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_REQN_1599 extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	


	public SM_REQN_1599(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQN_1599() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		waitTime(3);
		clickOnAccessControlTab(" NC Type Setup ");
		nonConformance.clickOnNonconformanceExistingRow("NC Type", "VR", "ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.checkandSelectUIConfigurationIcons("criticalView", "PO Number", "lock");
		
		
		/*nonConformance.retrieveColumnPositionInNonConformanceNCTypeSetup("Description");
		nonConformance.retrieveColumnPositionInNonConformanceNCTypeSetup("Type Classification");*/
		
		

		if (accessControl.testFailure || setup.testFailure|| nonConformance.testFailure ) {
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
