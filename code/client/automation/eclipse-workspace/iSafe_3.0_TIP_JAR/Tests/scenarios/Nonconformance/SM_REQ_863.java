package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQ_863 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Nonconformance nonconformance;



	public SM_REQ_863(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}
	public void sM_REQ_863()
	{
		try  {  
			obj.driver = driver;

			accessControl = new AccessControl(obj);
			nonconformance = new Nonconformance(obj);
			String headerName = retrieve("headerName");
			String expectedResult = retrieve("expectedResult");
			String id= retrieve("id");
			String loginIdFieldName = retrieve("loginIdFieldName");
			String loginId = retrieve("loginId");
			String loginid= retrieve("loginid");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			clickOnTab("Supplier Access");
			nonconformance.supplierValue();
			logout();
			login("presup1", "presup1");	
			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab(" Nonconformance ");
			nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);
			nonconformance.poNumber(loginid);


			if(obj.testFailure || accessControl.testFailure || nonconformance.testFailure ) {
				this.testFailure = true;
			}


		}catch (Exception e) {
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


