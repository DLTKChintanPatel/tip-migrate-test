package scenarios.Setup.GlobalProductParameters;

import com.gargoylesoftware.htmlunit.javascript.host.Set;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC013_02_CompanySetupTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC013_02_CompanySetupTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void CompanySetupTab()
	{		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String companyCode = retrieve("CompanyCode");
		String companyName = retrieve("CompanyName");
		String location = retrieve("Location");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Global Product Parameters");
		administration.clickOnTabs("Company Setup");

		//WR-V-35484-0530.01
		administration.verifyTabMayPresent("Company Setup");

		//WR-V-35484-0530.02
		administration.verifyCheckboxHeaderLabel("General");
		
		//WR-V-35484-0530.03
		setup.validateInputFieldMayDisplayed("General", "Company Code");
		setup.verifyInputFieldDisabled("Company Code");
		setup.validateInputFieldContains("General","Company Code",companyCode);
		
		//WR-V-35484-0530.04
		setup.validateInputFieldMayDisplayed("General", "Company Name");
		setup.verifyInputFieldDisabled("Company Name");
		setup.validateInputFieldContains("General","Company Name",companyName);
		
		//WR-V-35484-0530.05
		setup.validateInputFieldMayDisplayed("General", "Location");
		setup.verifyInputFieldDisabled("Location");
		setup.validateInputFieldContains("General","Location",location);

		//WR-V-35484-0530.06
		setup.validateInputFieldMayDisplayed("General", "Address Line 1");
		setup.verifyInputFieldEnabled("Address Line 1");
		//TODO: Requirement also states field should default to null, but not sure how to test this in a default state without creating new testing environment.
		
		//WR-V-35484-0530.07
		setup.validateInputFieldMayDisplayed("General", "Address Line 2");
		setup.verifyInputFieldEnabled("Address Line 2");
		//TODO: Requirement also states field should default to null, but not sure how to test this in a default state without creating new testing environment.		
		
		//WR-V-35484-0530.08
		setup.validateInputFieldMayDisplayed("General", "Address Line 3");
		setup.verifyInputFieldEnabled("Address Line 3");
		//TODO: Requirement also states field should default to null, but not sure how to test this in a default state without creating new testing environment.
		
		
		//WR-V-35484.0530.09 through WR-V-35484.0530.60 are out of scope and marked as invalid requirements per dev comments.
		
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
