

package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_2103 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	 Nonconformance nonconformance;
	
	 
	 public SM_REQN_2103(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;

		}
	 
	public void sM_REQN_2103() {
		try {
			
			obj.driver = driver;
			login_logout = new Login_Logout(obj);
			accessControl = new AccessControl(obj);
			nonconformance = new Nonconformance(obj);	
			String headerName = retrieve("headerName");
			String expectedResult = retrieve("expectedResult");
			String id = retrieve("id");
			String username= retrieve("username");
			String password= retrieve("password");
			String headerNameNC = retrieve("headerNameNC");
			String expectedResultNC = retrieve("expectedResultNC");
			String idNC = retrieve("idNC");
			login(username, password);
			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab(" Nonconformance ");
			nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);
			nonconformance.queryPoNumber(headerNameNC, expectedResultNC, idNC);
			nonconformance.relaseNumber();
			
			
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
