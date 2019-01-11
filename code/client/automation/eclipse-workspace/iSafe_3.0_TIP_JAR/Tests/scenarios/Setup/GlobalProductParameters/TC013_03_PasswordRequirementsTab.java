package scenarios.Setup.GlobalProductParameters;

import com.gargoylesoftware.htmlunit.javascript.host.Set;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC013_03_PasswordRequirementsTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC013_03_PasswordRequirementsTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void PasswordRequirementsTab()
	{		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		int minimumPasswordLengthMinValue = Integer.parseInt(retrieve("MinimumPasswordLengthDropdownMinimumValue"));
		int minimumPasswordLengthMaxValue = Integer.parseInt(retrieve("MinimumPasswordLengthDropdownMaximumValue"));
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Global Product Parameters");
		administration.clickOnTabs("Password Requirements");

		//WR-V-35484-0540.01
		administration.verifyTabMayPresent("Password Requirements");

		//WR-V-35484-0540.02
		administration.verifyCheckboxHeaderLabel("Password Requirements");
				
		//WR-V-35484-0540.11
		setup.validateInputFieldMayDisplayed("Password Requirements", "Force Password Change Every (days)");
		setup.verifyInputFieldEnabled("Force Password Change Every (days)");
		setup.verifyInputFieldType("Force Password Change Every (days)","numeric");
		//TODO: Requirement also states field should default to null, but not sure how to test this in a default state without creating new testing environment.
		
		//WR-V-35484-0540.12 - I tried using the "SendKeys" method to type data into a field, but it wasn't recognized. Will check past test cases to see what method was used to send data to text fields.
		setup.enterTextInGlobalProductParametersField("Force Password Change Every (days)", "0");
		setup.validateInputFieldContains("Password Requirements","Force Password Change Every (days)","");
		setup.enterTextInGlobalProductParametersField("Force Password Change Every (days)", "-1");
		setup.validateInputFieldContains("Password Requirements","Force Password Change Every (days)","");

	
		//TODO: WR-V-35484-0540.13
		/* Not sure how to test this as it requires a user ID who hasn't changed their password in more than X days.
		 * The lowest possible is 1 day, but that would still create a problem for normal user IDs.
		 */
		
		//WR-V-35484-0540.14
		setup.validateInputFieldMayDisplayed("Password Requirements", "* Minimum Password Length (3 - 24)");
		setup.verifyInputFieldEnabled("* Minimum Password Length (3 - 24)");
		setup.verifyInputFieldType("* Minimum Password Length (3 - 24)","numeric");
		//TODO: Unsure how to check default value without creating entirely new testing environment every time.
		
		//WR-V-35484-0540.15
		for(int x = minimumPasswordLengthMinValue; x<=minimumPasswordLengthMaxValue; x++) {
			setup.validateGlobalProductParametersDropdownValues("* Minimum Password Length (3 - 24)", Integer.toString(x));
		}
		String lowerOutOfBounds = Integer.toString(minimumPasswordLengthMinValue-1);
		String upperOutOfBounds = Integer.toString(minimumPasswordLengthMaxValue+1);
		setup.validateGlobalProductParametersDropdownDoesNotContain("* Minimum Password Length (3 - 24)", lowerOutOfBounds);
		setup.validateGlobalProductParametersDropdownDoesNotContain("* Minimum Password Length (3 - 24)", upperOutOfBounds);
		
		//WR-V-35484-0540.16
		/* TODO: This requirement is complex as it requires a setting on this page to be set to a specific value,
		 * then the user to change their password to a value outside acceptable range and receive a prevent warning message.
		 */
		
		//WR-V-35484-0540.17
		setup.validateInputFieldMayDisplayed("Password Requirements", "* Enforce Password History Validation. Number of Passwords to Remember");
		setup.verifyInputFieldEnabled("* Enforce Password History Validation. Number of Passwords to Remember");
		setup.verifyInputFieldType("* Enforce Password History Validation. Number of Passwords to Remember","numeric");
		//TODO: Unsure how to check default value without creating entirely new testing environment every time.
		
		//WR-V-35484-0540.18
		setup.enterTextInGlobalProductParametersField("* Enforce Password History Validation. Number of Passwords to Remember", "0");
		setup.validateInputFieldContains("Password Requirements","* Enforce Password History Validation. Number of Passwords to Remember","");
		setup.enterTextInGlobalProductParametersField("* Enforce Password History Validation. Number of Passwords to Remember", "100");
		setup.validateInputFieldContains("Password Requirements","* Enforce Password History Validation. Number of Passwords to Remember","10");
		setup.enterTextInGlobalProductParametersField("* Enforce Password History Validation. Number of Passwords to Remember", "1");
		setup.validateInputFieldContains("Password Requirements","* Enforce Password History Validation. Number of Passwords to Remember","1");
		setup.enterTextInGlobalProductParametersField("* Enforce Password History Validation. Number of Passwords to Remember", "99");
		setup.validateInputFieldContains("Password Requirements","* Enforce Password History Validation. Number of Passwords to Remember","99");
		
		//WR-V-35484-0540.22 - As of 11/29/18 this test is failed manually, but the requirement is still valid
		setup.validateInputFieldMayDisplayed("Password Requirements", "Max Number of Computers per Login");
		setup.verifyInputFieldEnabled("Max Number of Computers per Login");
		setup.verifyInputFieldType("Max Number of Computers per Login","numeric");
		//TODO: Unsure how to check default value without creating entirely new testing environment every time.

		//WR-V-35484-0540.23
		setup.enterTextInGlobalProductParametersField("Max Number of Computers per Login", "0");
		setup.validateInputFieldContains("Password Requirements","Max Number of Computers per Login","");
		setup.enterTextInGlobalProductParametersField("Max Number of Computers per Login", "1001");
		setup.validateInputFieldContains("Password Requirements","Max Number of Computers per Login","100");
		setup.enterTextInGlobalProductParametersField("Max Number of Computers per Login", "1");
		setup.validateInputFieldContains("Password Requirements","Max Number of Computers per Login","1");
		setup.enterTextInGlobalProductParametersField("Max Number of Computers per Login", "1000");
		setup.validateInputFieldContains("Password Requirements","Max Number of Computers per Login","1000");
		
		//WR-V-35484-0540.25
		administration.verifyCheckboxHeaderLabel("Password Complexity");
		
		//WR-V-35484-0540.26
		setup.validateInputFieldMayDisplayed("Password Complexity", "* Force Password Complexity");
		setup.verifyInputFieldEnabled("* Force Password Complexity");
		setup.verifyInputFieldType("* Force Password Complexity","checkbox");
		//TODO: Unsure how to check default value without creating entirely new testing environment every time.
		
		//WR-V-35484-0540.29
		setup.validateInputFieldMayDisplayed("Password Complexity", "* Password must be different than the Login ID Alias");
		setup.verifyInputFieldEnabled("* Password must be different than the Login ID Alias");
		setup.verifyInputFieldType("* Password must be different than the Login ID Alias","checkbox");
		//TODO: Unsure how to check default value without creating entirely new testing environment every time.
		
		//WR-V-35484-0540.31
		setup.validateInputFieldMayDisplayed("Password Complexity", "* Number of days of inactivity before setting a Login ID to Inactive");
		setup.verifyInputFieldEnabled("* Number of days of inactivity before setting a Login ID to Inactive");
		setup.verifyInputFieldType("* Number of days of inactivity before setting a Login ID to Inactive","numeric");
		//TODO: Unsure how to check default value without creating entirely new testing environment every time.
		
		//WR-V-35484-0540.36
		setup.verifyLabelExists("Note: Any Changes to a Parameter Marked with an Asterisk * will Force All Users to Change their Password at Next Login");

		
		//Following requirements are complex and a lot of them require page objects for changing the user password and a known history of the users passwords to automate:
		//TODO: WR-V-35484-0540.19
		//TODO: WR-V-35484-0540.20
		//TODO: WR-V-35484-0540.21
		//TODO: WR-V-35484-0540.24 - Blocked as of 11/30/18: Requires us to actually use the functionality to automate and this functionality is not complete
		//TODO: WR-V-35484-0540.27
		//TODO: WR-V-35484-0540.28
		//TODO: WR-V-35484-0540.30
		//TODO: WR-V-35484-0540.32
		//TODO: WR-V-35484-0540.33
		//TODO: WR-V-35484-0540.37
		//TODO: WR-V-35484-0540.38 - Blocked as of 11/30/18: Requirement missing
		
		
		//WR-V-35484-0540.03 through WR-V-35484-0540.10 are out of scope and marked as invalid requirements per dev comments.
		//WR-V-35484-0540.34 - Out of Scope per developer comments
		//WR-V-35484-0540.35 - Out of Scope per developer comments
		//WR-V-35484-0540.39 - Out of Scope: Requirement invalid per dev comments.
		//WR-V-35484-0540.40 - Out of Scope: Requirement invalid per dev comments.
		//WR-V-35484-0540.41 - Out of Scope: Requirement invalid per dev comments.
		//WR-V-35484-0540.42 - Out of Scope: Requirement invalid per dev comments.
		
		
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
