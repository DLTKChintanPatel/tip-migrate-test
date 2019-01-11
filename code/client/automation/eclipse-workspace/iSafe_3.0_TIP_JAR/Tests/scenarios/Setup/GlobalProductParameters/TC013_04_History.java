package scenarios.Setup.GlobalProductParameters;

import com.gargoylesoftware.htmlunit.javascript.host.Set;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC013_04_History extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC013_04_History(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void History()
	{		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String organizationName = retrieve("OrganizationName");
		String addressLine1 = retrieve("AddressLine1");
		String numberDays = retrieve("NumberDays");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Global Product Parameters");

		//WR-V-35484-0560.01
		administration.verifyCheckboxHeaderLabel("Revision");
		setup.verifyHeaderFieldDisabled("Revision");		

		//WR-V-35484-0560.02
		administration.verifyCheckboxHeaderLabel("Date Revised");
		setup.verifyHeaderFieldDisabled("Date Revised");
		
		//WR-V-35484-0560.03
		administration.verifyCheckboxHeaderLabel("Revised By");
		setup.verifyHeaderFieldDisabled("Revised By");
		
		//TODO: WR-V-35484-0560.04 through WR-V-35484-0560.21, and WR-V-35484-0560.23 are failed and blocked in manual testing as of 11/29/18.
		//		The elements are not present on screen, so unable to automate at this time.
		
		//WR-V-35484-0560.22 ----------------------------------------------------------------------------------
			administration.clickOnTabs("Activation");
			setup.enterTextInGlobalProductParametersField("Organization Name", organizationName);
			setup.globalProductParametersButtonIsEnabled("Save");
			setup.globalProductParametersButtonIsEnabled("Cancel");
			setup.clickonConfigurationButton("Cancel");
			administration.clickOnTabs("Company Setup");
			setup.enterTextInGlobalProductParametersField("Address Line 1", addressLine1);
			setup.globalProductParametersButtonIsEnabled("Save");
			setup.globalProductParametersButtonIsEnabled("Cancel");
			setup.clickonConfigurationButton("Cancel");
			administration.clickOnTabs("Password Requirements");
			setup.enterTextInGlobalProductParametersField("Force Password Change Every (days)", numberDays);
			setup.globalProductParametersButtonIsEnabled("Save");
			setup.globalProductParametersButtonIsEnabled("Cancel");
			setup.clickonConfigurationButton("Cancel");
		//-----------------------------------------------------------------------------------------------------
		
		if(accessControl.testFailure || administration.testFailure || setup.testFailure) {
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
