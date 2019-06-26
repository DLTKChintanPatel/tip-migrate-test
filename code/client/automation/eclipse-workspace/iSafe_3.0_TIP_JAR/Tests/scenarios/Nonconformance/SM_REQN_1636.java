package scenarios.Nonconformance;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_1636 extends ApplicationKeywords {
	BaseClass obj;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	AccessControl accessControl;
	
	public SM_REQN_1636(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	
	public void sM_REQN_1636() {
		obj.driver = driver;
		nonConformance = new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance ");
		clickOnConfigurationButton("New", "ncPageContainer");
		
		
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
