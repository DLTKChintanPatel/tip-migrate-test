/***
 * The Application shall not allow any portal user NC access if the PS module Menu Item access is set to "N"
 */
package scenarios.Nonconformance;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;

public class SM_REQN_1591  extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	Administration administration;
	


	public SM_REQN_1591(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify NonConformance tab is present or not after changing the menu item access value to 'N'
	 */
	
	public void sM_REQN_1591() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonConformance =new Nonconformance(obj);
		administration = new Administration(obj);
		waitTime(5);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group","SUPERUSER","tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		
		nonConformance.selectDropdownMenu("N");
		clickOnButton("Default All");
		clickOnButton("Save");
		logout();
		waitTime(5);
		login();
		waitTime(5);
		administration.verifySideTabNotPresent("Nonconformance");

		
		if (accessControl.testFailure || administration.testFailure || nonConformance.testFailure ) {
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
