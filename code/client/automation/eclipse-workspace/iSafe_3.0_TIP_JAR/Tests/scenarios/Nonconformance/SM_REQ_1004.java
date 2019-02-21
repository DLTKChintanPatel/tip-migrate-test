

package scenarios.Nonconformance;


import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_REQ_1004 extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	


	public SM_REQ_1004(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQ_1004() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		nonConformance =new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		//String expectedResult=retrieve("expectedResult");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance ");
		clickOnButton("Find");
		
		nonConformance.retrieveColumnPositionInNonConformanceTable("Site Code");
		nonConformance.retrieveColumnPositionInNonConformanceTable("NC Number");
		nonConformance.retrieveColumnPositionInNonConformanceTable("Type");
		nonConformance.retrieveColumnPositionInNonConformanceTable("Status");
		nonConformance.retrieveColumnPositionInNonConformanceTable("Part Number");
		nonConformance.retrieveColumnPositionInNonConformanceTable("Date Created");
		nonConformance.retrieveColumnPositionInNonConformanceTable("NC Date Closed");
		nonConformance.retrieveColumnPositionInNonConformanceTable("NC Summary");
		nonConformance.retrieveColumnPositionInNonConformanceTable("NC PO");
		nonConformance.retrieveColumnPositionInNonConformanceTable("NC PO Line");
		
		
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
