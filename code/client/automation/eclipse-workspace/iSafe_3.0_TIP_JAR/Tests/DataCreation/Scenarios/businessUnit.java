package DataCreation.Scenarios;

import DataCreation.pages.BusinessUnit;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;

public class businessUnit extends ApplicationKeywords{

	BaseClass obj;
	BusinessUnit businessUnit;
	Login_Logout login_logout;


	public businessUnit(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void businessUnit()
	{
		businessUnit = new BusinessUnit(obj);
		
		
	if(businessUnit.testFailure) {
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
