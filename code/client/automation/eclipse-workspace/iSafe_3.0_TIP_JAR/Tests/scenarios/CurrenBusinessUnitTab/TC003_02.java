package scenarios.CurrenBusinessUnitTab;

import org.openqa.selenium.remote.RemoteWebDriver;

import baseClass.BaseClass;
import pages.AccessControl;
import pages.Login_Logout;

public class TC003_02 {
	private BaseClass obj;
	private RemoteWebDriver driver;
	private AccessControl accessControl;
	private boolean testFailure;
	private Login_Logout login_logout;

	public TC003_02(BaseClass obj) 
	{
		super();
		this.obj=obj;
	}
	public void QueryFormAutoFill()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		
		String loginIdFieldName = retrieve("FieldName");
		String loginId = retrieve("InputData");
		String elementLabel=retrieve("ElementLabel");
		
		
		
		clickOnSideTab("Access Control");
		clickOnSideTab("Login Id");

		accessControl.enterQueryAndVerifyAutoFillElementPresent(loginIdFieldName, loginId,elementLabel);
		
		if(accessControl.testFailure) {
			this.testFailure = true;
		}
	
	}

	private void clickOnSideTab(String string) {
		// TODO Auto-generated method stub
		
	}
	private String retrieve(String string) {
		// TODO Auto-generated method stub
		return null;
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

	private void testStepFailed(String string) {
		// TODO Auto-generated method stub
		
	}
	private String getConfigProperty(String string) {
		// TODO Auto-generated method stub
		return "";
				
		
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
