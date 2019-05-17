package scenarios.Setup.GlobalProductParameters;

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


	public void passwordRequirementsTab()
	{		
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginListResultsGridId = "accessControlLoginIdListGridContainer";
		String loginId = retrieve("LoginId");
		String password1 = retrieve("Password1");
		String password2 = retrieve("Password2");
		String password3 = retrieve("Password3");
		String shortPassword = retrieve("ShortPassword");
		String passwordConstraint = retrieve("PasswordConstraint");
	/*	int minimumPasswordLengthMinValue = Integer.parseInt(retrieve("MinimumPasswordLengthDropdownMinimumValue"));
		int minimumPasswordLengthMaxValue = Integer.parseInt(retrieve("MinimumPasswordLengthDropdownMaximumValue"));*/
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Global Product Parameters");
		clickOnTab("Password Requirements");

/*		//WR-V-35484-0540.01
		testStepInfo("WR-V-35484-0540.01");
		administration.verifyTabMayPresent("Password Requirements");

		//WR-V-35484-0540.02
		testStepInfo("WR-V-35484-0540.02");
		administration.verifyCheckboxHeaderLabel("Password Requirements");
				
		//WR-V-35484-0540.11
		testStepInfo("WR-V-35484-0540.11");
		setup.validateInputFieldMayDisplayed("Password Requirements", "Force Password Change Every(days)");
		setup.verifyInputFieldEnabledI1("Force Password Change Every(days)");
		setup.verifyInputFieldType("Force Password Change Every(days)","number");
		waitTime(5);
		setup.getNumber();
		
		//TODO: Requirement also states field should default to null, but not sure how to test this in a default state without creating new testing environment.
		
		//WR-V-35484-0540.12 - I tried using the "SendKeys" method to type data into a field, but it wasn't recognized. Will check past test cases to see what method was used to send data to text fields.
		testStepInfo("WR-V-35484-0540.12");
		setup.enterTextInGlobalProductParametersFieldI1("Force Password Change Every(days)", "0");
		setup.validateInputFieldContains("Password Requirements","Force Password Change Every(days)","");
		setup.enterTextInGlobalProductParametersFieldI1("Force Password Change Every(days)", "-1");
		setup.validateInputFieldContainsNegativeValues("Password Requirements","Force Password Change Every(days)","");
		setup.enterTextInGlobalProductParametersFieldI1("Force Password Change Every(days)", "");
		clickOnConfigurationButton("Save", "pageContent");
	
			//TODO: WR-V-35484-0540.13
		 Not sure how to test this as it requires a user ID who hasn't changed their password in more than X days.
		 * The lowest possible is 1 day, but that would still create a problem for normal user IDs.
		 
		
		//WR-V-35484-0540.14
		testStepInfo("WR-V-35484-0540.14");
		setup.validateInputFieldMayDisplayed("Password Requirements", "Minimum Password Length (3 - 24)");
		setup.verifyInputFieldEnabledI2("Minimum Password Length (3 - 24)");
		setup.verifyInputFieldTypeI1("Minimum Password Length (3 - 24)","number:3");
		
		
		//WR-V-35484-0540.15
		testStepInfo("WR-V-35484-0540.15");
		setup.passwordRequirement();
		
		//WR-V-35484-0540.17
		testStepInfo("WR-V-35484-0540.17");
		setup.validateInputFieldMayDisplayed("Password Requirements", "Enforce Password History, Number of Password to Remember");
		setup.verifyInputFieldEnabledI1("Enforce Password History, Number of Password to Remember");
		setup.verifyInputFieldType("Enforce Password History, Number of Password to Remember","number");
		//TODO: Unsure how to check default value without creating entirely new testing environment every time.
		
		//WR-V-35484-0540.18
		testStepInfo("WR-V-35484-0540.18");
		setup.enterTextInGlobalProductParametersFieldI1("Enforce Password History, Number of Password to Remember", "0");
		clickOnConfigurationButton("Save", "pageContent");
		setup.validateInputFieldContains("Password Requirements","Enforce Password History, Number of Password to Remember","");
		setup.enterTextInGlobalProductParametersFieldI1("Enforce Password History, Number of Password to Remember", "1");
		setup.validateInputFieldContains("Password Requirements","Enforce Password History, Number of Password to Remember","1");
		setup.enterTextInGlobalProductParametersFieldI1("Enforce Password History, Number of Password to Remember", "99");
		setup.validateInputFieldContains("Password Requirements","Enforce Password History, Number of Password to Remember","99");
		setup.enterTextInGlobalProductParametersFieldI1("Enforce Password History, Number of Password to Remember", "111");
		clickOnConfigurationButton("Save", "pageContent");
		setup.validateInputFieldContains("Password Requirements","Enforce Password History, Number of Password to Remember","");
	
		// the 22 and 23 test cases there is no proper UI for this hence the step would get fail.
		
		//WR-V-35484-0540.22 - As of 11/29/18 this test is failed manually, but the requirement is still valid
		testStepInfo("WR-V-35484-0540.22");
		setup.validateInputFieldMayDisplayed("Password Requirements", "Max Number of Computers per Login");
		setup.verifyInputFieldEnabledI1("Max Number of Computers per Login");
		setup.verifyInputFieldType("Max Number of Computers per Login","number");
		//TODO: Unsure how to check default value without creating entirely new testing environment every time.
		
		//WR-V-35484-0540.23
		testStepInfo("WR-V-35484-0540.23");
		setup.enterTextInGlobalProductParametersFieldI1("Max Number of Computers per Login", "0");
		setup.validateInputFieldContains("Password Requirements","Max Number of Computers per Login","");
		setup.enterTextInGlobalProductParametersFieldI1("Max Number of Computers per Login", "1001");
		setup.validateInputFieldContains("Password Requirements","Max Number of Computers per Login","100");
		setup.enterTextInGlobalProductParametersFieldI1("Max Number of Computers per Login", "1");
		setup.validateInputFieldContains("Password Requirements","Max Number of Computers per Login","1");
		setup.enterTextInGlobalProductParametersFieldI1("Max Number of Computers per Login", "1000");
		setup.validateInputFieldContains("Password Requirements","Max Number of Computers per Login","1000");
		*/
		
		//WR-V-35484-0540.25
		testStepInfo("WR-V-35484-0540.25");
		administration.verifyCheckboxHeaderLabel("Password Complexity");
		
		//WR-V-35484-0540.26
		testStepInfo("WR-V-35484-0540.26");
		setup.validateInputFieldMayDisplayed("Password Complexity", "Force Password Complexity");
		setup.verifyInputFieldEnabledI1("Force Password Complexity");
		setup.verifyInputFieldType("Force Password Complexity","checkbox");
		setup.checkBoxFalse("Force Password Complexity");
		

		
		 //WR-V-35484-0540.29
		testStepInfo("WR-V-35484-0540.29");
		setup.validateInputFieldMayDisplayed("Password Complexity", "Password Must be Different Than the Login ID or Alias");
		setup.verifyInputFieldEnabledI1("Password Must be Different Than the Login ID or Alias");
		setup.verifyInputFieldType("Password Must be Different Than the Login ID or Alias","checkbox");
		setup.checkBoxFalse("Password Must be Different Than the Login ID or Alias");
		
		
		//WR-V-35484-0540.31
		testStepInfo("WR-V-35484-0540.31");
		setup.validateInputFieldMayDisplayed("Password Complexity", "Number of Days of Inactivity Before Setting a Login ID to Inactive");
		setup.verifyInputFieldEnabledI1("Number of Days of Inactivity Before Setting a Login ID to Inactive");
		setup.verifyInputFieldType("Number of Days of Inactivity Before Setting a Login ID to Inactive","number");
		//TODO: Unsure how to check default value without creating entirely new testing environment every time.
				
		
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
