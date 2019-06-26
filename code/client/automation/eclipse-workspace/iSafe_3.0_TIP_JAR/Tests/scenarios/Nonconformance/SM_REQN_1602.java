package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_1602 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;
	NC_Type_Setup nc_Type_Setup;

	public SM_REQN_1602(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void sM_REQN_1602() {

		try {
			obj.driver = driver;
			login_logout = new Login_Logout(obj);
			accessControl = new AccessControl(obj);
			nonconformance = new Nonconformance(obj);
			nc_Type_Setup = new NC_Type_Setup(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			String headerName = retrieve("headerName");
			String expectedResult = retrieve("expectedResult");
			String id = retrieve("id");
			String id2 = retrieve("id2");
			String id3 = retrieve("id3");
			String id4 = retrieve("id4");
			String id5 = retrieve("id5");
			String id6 = retrieve("id6");
			String id7 = retrieve("id7");
			String id8 = retrieve("id8");
			String id9= retrieve("id9");
			
			String labelName = retrieve("labelName");
			String uisortableValue = retrieve("uisortableValue");
			String inputValue= retrieve("inputValue");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab(" Nonconformance ");
			nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);
			nc_Type_Setup.typeInputLabel(labelName, uisortableValue, inputValue);
			//nonconformance.enterTab();
			nonconformance.verifyFieldsDisabled(id2);
			nonconformance.verifyFieldsDisabled(id3);
			nonconformance.verifyFieldsDisabled(id4);
			nonconformance.verifyFieldsDisabled(id5);
			nonconformance.verifyFieldsDisabled(id6);
			nonconformance.verifyFieldsDisabled(id7);
			nonconformance.verifyFieldsDisabled(id8);
			nonconformance.verifyFieldsDisabled(id9);
			
			
			if(obj.testFailure ||login_logout.testFailure|| accessControl.testFailure || nonconformance.testFailure ) {
				this.testFailure = true;
			}
			

		} catch (Exception e) {
			e.printStackTrace();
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