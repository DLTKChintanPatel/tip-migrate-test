package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import iSAFE.GOR;


public class SM_REQ_969 extends ApplicationKeywords{
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
    Nonconformance nonconformance;

    
    public SM_REQ_969(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}
public void sM_REQ_969(){
		
		try {
			obj.driver = driver;

			accessControl = new AccessControl(obj);
			nonconformance = new Nonconformance(obj);
			
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			String headerName = retrieve("headerName");
			String expectedResult = retrieve("expectedResult");
			String id= retrieve("id");
			
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			
			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab(GOR.ncTypeSubMenu);
			clickOnTab("Integration");
			nonconformance.prompt_Check();
			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab("Nonconformance");
			nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);
			nonconformance.identification();
			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab(GOR.ncTypeSubMenu);
			clickOnTab("Integration");
			nonconformance.promptdisable_Check();
			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab("Nonconformance");
			nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);
			nonconformance.nc_Creation();

			
			
			if(accessControl.testFailure || nonconformance.testFailure ) {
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





