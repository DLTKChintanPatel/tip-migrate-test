package scenarios.ListTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC003_02 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC003_02(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	public void QueryFormAutoFill()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		
		
		clickOnSideTab("Access Control");
		clickOnTab("Login Id");	
		
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		
		accessControl.isColumnHeaderPresent("Login Id");
		accessControl.isColumnHeaderPresent("Business Unit");
		accessControl.isColumnHeaderPresent("First Name");
		accessControl.isColumnHeaderPresent("Last Name");
		accessControl.isColumnHeaderPresent("Default Business Unit");
		accessControl.isColumnHeaderPresent("Department Number");
		accessControl.isColumnHeaderPresent("Supervisor");
		accessControl.isColumnHeaderPresent("Inspection Stamp");
		accessControl.isColumnHeaderPresent("Restrict Access to Customer");
		accessControl.isColumnHeaderPresent("Customer Name");
		accessControl.isColumnHeaderPresent("Date Last Logged In");
		accessControl.isColumnHeaderPresent("Failed Login Count");
		accessControl.isColumnHeaderPresent("Force Change Next Login");
		accessControl.isColumnHeaderPresent("Part Buyer");
		accessControl.isColumnHeaderPresent("Part Planner");
		accessControl.isColumnHeaderPresent("Login Alias");
		accessControl.isColumnHeaderPresent("Personnel Id");
		accessControl.isColumnHeaderPresent("Show Part Cost");
		accessControl.isColumnHeaderPresent("Print Part Cost");
		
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
