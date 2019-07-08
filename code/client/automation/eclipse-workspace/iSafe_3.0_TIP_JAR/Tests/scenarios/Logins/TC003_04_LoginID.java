package scenarios.Logins;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.Setup;

public class TC003_04_LoginID extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC003_04_LoginID(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void loginID()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String loginListResultsGridId = "accessControlLoginIdListGridContainer";
		String countryCodeGridId = "loginIdCountryCodeListGridContainer";
		String loginAlias = retrieve("LoginAlias");
		String firstName = retrieve("FirstName");
		String lastName = retrieve("LastName");
		String middleInitial = retrieve("MiddleInitial");
		String officePhoneNumber = retrieve("OfficePhoneNumber");
		String mobilePhoneNumber = retrieve("MobilePhoneNumber");
		String officePhoneExtension = retrieve("OfficePhoneExtension");
		String inspectionStamp = retrieve("InspectionStamp");
		String email = retrieve("Email");
		String defaultBU = retrieve("DefaultBU");
		String dateLastLoggedIn = retrieve("DateLastLoggedIn");
		String password1 = retrieve("Password1");
		String password2 = retrieve("Password2");
		String countryCode = retrieve("CountryCode");
		String incorrectPassword = retrieve("IncorrectPassword");
		String loginId2 = retrieve("LoginId2");
		String countryCodeName= retrieve("CountryCodeName");
		String auditTrialButtoName= retrieve("AuditTrialButtoName");
		String recordStatus= retrieve("RecordStatus");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, "indium2");
		clickOnButton("Ok");
		administration.clickOnExistingRow("Login ID", "indium2", loginListResultsGridId);
		administration.clickOnTabs("Logins");
		
/*
		//WR-V-35484-0004.18
		testStepInfo("WR-V-35484-0004.18");
		administration.verifyButtonisDisplayed("Modify Password");
		waitTime(5);
		accessControl.buttonIsDisabled("Modify Password");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		administration.clickOnExistingRow("Login ID", loginId, loginListResultsGridId);
		administration.clickOnTabs("Logins");

		//WR-V-35484-0004.01
		testStepInfo("WR-V-35484-0004.01");
		administration.verifyInputFieldisDisplayed("Login ID");
		administration.validateInputFieldContains("Login ID", loginId);
		//WR-V-35484-0004.02
		testStepInfo("WR-V-35484-0004.02");
		administration.verifyInputFieldisDisplayed("Login Alias");
		administration.validateInputFieldContains("Login Alias", loginAlias);
		//WR-V-35484-0004.03
		testStepInfo("WR-V-35484-0004.03");
		administration.verifyInputFieldisDisplayed("First Name");
		administration.validateInputFieldContains("First Name", firstName);

		//WR-V-35484-0004.04
		testStepInfo("WR-V-35484-0004.04");
		administration.verifyInputFieldisDisplayed("Last Name");
		administration.validateInputFieldContains("Last Name", lastName);
		//WR-V-35484-0004.05
		testStepInfo("WR-V-35484-0004.05");
		administration.verifyInputFieldisDisplayed("Middle Initial");
		administration.validateInputFieldContains("Middle Initial", middleInitial);
		//WR-V-35484-0004.06
		testStepInfo("WR-V-35484-0004.06");
		administration.verifyInputFieldisDisplayed("Office Phone Number");
		administration.validateInputFieldContains("Office Phone Number", officePhoneNumber);
		//WR-V-35484-0004.07
		testStepInfo("WR-V-35484-0004.07");
		administration.verifyInputFieldisDisplayed("Mobile Phone Number");
		administration.validateInputFieldContains("Mobile Phone Number", mobilePhoneNumber);
		//WR-V-35484-0004.08 - Note: There is no way to automate second part of requirement that checks where this field is on screen in relation to another field
		testStepInfo("WR-V-35484-0004.08");
		administration.verifyInputFieldisDisplayed("Office Phone Extension");
		administration.validateInputFieldContains("Office Phone Extension", officePhoneExtension);
		//WR-V-35484-0004.09
		testStepInfo("WR-V-35484-0004.09");
		administration.verifyInputFieldisDisplayed("Inspection Stamp");
		administration.validateInputFieldContains("Inspection Stamp", inspectionStamp);
		//WR-V-35484-0004.10
		testStepInfo("WR-V-35484-0004.10");
		administration.verifyInputFieldisDisplayed("Email");
		administration.validateInputFieldContains("Email", email);
		//WR-V-35484-0004.11
		testStepInfo("WR-V-35484-0004.11");
		administration.verifyInputFieldisDisplayed("Default Business Unit");
		administration.validateInputFieldContains("Default Business Unit", defaultBU);
		//WR-V-35484-0004.12
		testStepInfo("WR-V-35484-0004.12");
		administration.verifyInputFieldisDisplayed("Date Last Logged In");
		administration.validatedateInputFieldContains("Date Last Logged In", dateLastLoggedIn);

		//TODO: WR-V-35484-0004.13 - Need to use function to ensure it is a date/time format in this field
		testStepInfo("WR-V-35484-0004.13");
		administration.verifyInputFieldisDisplayed("Date Last Logged In");
		administration.verifyDateLastLoggedIn("Date Last Logged In");

		//TODO: WR-V-35484-0004.14 - This requirement seems identical to 0004.12. Not sure what the difference is.
		testStepInfo("WR-V-35484-0004.14");
		administration.verifyInputFieldisDisplayed("Date Last Logged In");
		administration.validatedateInputFieldContains("Date Last Logged In", dateLastLoggedIn);

		//WR-V-35484-0004.15
		testStepInfo("WR-V-35484-0004.15");
		administration.validateLabelDisplayed("User Access Control");
		//WR-V-35484-0004.16
		testStepInfo("WR-V-35484-0004.16");
		administration.verifyInputFieldisDisplayed("Failed Login Count");
		accessControl.verifyLoginIdInputFieldType("Failed Login Count", "number");
		//WR-V-35484-0004.17
		testStepInfo("WR-V-35484-0004.17");
		administration.verifyButtonisDisplayed("Clear Failed Login Count");

		//WR-V-35484-0004.19
		testStepInfo("WR-V-35484-0004.19");
		administration.validateDivCheckboxDisplayed("Force Change Next Login");

		//TODO: WR-V-35484-0004.22
		//TODO: WR-V-35484-0004.24
		//TODO: WR-V-35484-0004.25
		//TODO: WR-V-35484-0004.26
		//WR-V-35484-0004.23 - Out of Scope: Requirement is only checking something visual.

		//WR-V-35484-0004.27
		testStepInfo("WR-V-35484-0004.27");
		clickOnButton("Modify Password");
		//waitTime(2);
		accessControl.verifyModalWindowIsDisplayed("modifyPassword");


		//WR-V-35484-0004.28
		testStepInfo("WR-V-35484-0004.28");
		administration.validateInputFieldDisplayed("Enter Your Password");

		//WR-V-35484-0004.29
		testStepInfo("WR-V-35484-0004.29");
		administration.validateInputFieldContains("Username", loginId);
		//WR-V-35484-0004.30
		testStepInfo("WR-V-35484-0004.30");
		administration.validateInputFieldDisplayed("New Password");
		//WR-V-35484-0004.31
		testStepInfo("WR-V-35484-0004.31");
		administration.validateInputFieldDisplayed("Re-enter Password");
		//WR-V-35484-0004.32
		testStepInfo("WR-V-35484-0004.32");
		administration.validateDivCheckboxDisplayed("Force Change Next Login");
		administration.verifyDivCheckboxState("Force Change Next Login", "false");

		testStepInfo("WR-V-35484-0004.33");
		//clickOnButton("Modify Password");
		waitTime(2);
		administration.enterDatainLoginsInputBox("Enter Your Password", password1);
		administration.verifyTextValue("Enter Your Password",password1);
		administration.enterDatainLoginsInputBox("Enter Your Password", "");
		administration.enterDatainLoginsInputBox("New Password", password2);
		administration.enterDatainLoginsInputBox("Re-enter Password", password2);
		administration.clickOnSetPasswordOkButton();
		administration.verifyFailedToChangePasswordPopupisAppear("Enter Your Password", "Failed to change Password. Please enter a valid Login ID and Password combination before continuing.");
		//waitTime(2);
		administration.clickOnFailedLoginOkButton("Failed to change Password. Please enter a valid Login ID and Password combination before continuing.");
		//waitTime(3);

		//WR-V-35484-0004.34
		testStepInfo("WR-V-35484-0004.34");
		clickOnButton("Modify Password");
		waitTime(2);
		administration.enterDatainLoginsInputBox("New Password", password2);
		administration.verifyTextValue("New Password", password2);
		administration.enterDatainLoginsInputBox("New Password", "");
		administration.enterDatainLoginsInputBox("Enter Your Password", password1);
		administration.enterDatainLoginsInputBox("Re-enter Password", password2);
		administration.clickOnSetPasswordOkButton();
		administration.verifyFailedToChangePasswordPopupisAppear("New Password", "Failed to change Password. The Passwords do not match. Please re-enter.");
		//waitTime(2);
		administration.clickOnFailedLoginOkButton("Failed to change Password. The Passwords do not match. Please re-enter.");
		//waitTime(3);		
		//WR-V-35484-0004.35
		testStepInfo("WR-V-35484-0004.35");
		clickOnButton("Modify Password");
		waitTime(2);
		administration.enterDatainLoginsInputBox("Re-enter Password", password2);
		administration.verifyTextValue("Re-enter Password", password2);
		administration.enterDatainLoginsInputBox("Re-enter Password", "");
		administration.enterDatainLoginsInputBox("Enter Your Password", password1);
		administration.enterDatainLoginsInputBox("New Password", password2);
		administration.clickOnSetPasswordOkButton();
		administration.verifyFailedToChangePasswordPopupisAppear("New Password", "Failed to change Password. The Passwords do not match. Please re-enter.");
		//waitTime(2);
		administration.clickOnFailedLoginOkButton("Failed to change Password. The Passwords do not match. Please re-enter.");
		//waitTime(3);

		//WR-V-35484-0004.36
		testStepInfo("WR-V-35484-0004.36");
		clickOnButton("Modify Password");
		waitTime(2);
		administration.enterDatainLoginsInputBox("Enter Your Password", password1);
		administration.enterDatainLoginsInputBox("New Password", password1);
		administration.enterDatainLoginsInputBox("Re-enter Password", password2);
		administration.clickOnSetPasswordOkButton();
		//waitTime(2);
		administration.clickOnFailedLoginOkButton("Failed to change Password. The Passwords do not match. Please re-enter.");

		//WR-V-35484-0004.37
		testStepInfo("WR-V-35484-0004.37");
		clickOnButton("Modify Password");
		waitTime(2);
		administration.enterDatainLoginsInputBox("Enter Your Password", incorrectPassword);
		administration.enterDatainLoginsInputBox("New Password", password2);
		administration.enterDatainLoginsInputBox("Re-enter Password", password2);
		administration.clickOnSetPasswordOkButton();
		//waitTime(2);
		administration.clickOnFailedLoginOkButton("Failed to change Password. Invalid Login id or Password");


		//WR-V-35484-0004.38
		testStepInfo("WR-V-35484-0004.38");
		clickOnButton("Modify Password");
		waitTime(2);
		administration.clickOnForceChangeNextLoginCheckbox("Force Change Next Login");
		administration.verifyDivCheckboxState("Force Change Next Login", "true");
		//clickOnButton("Cancel");  

		//WR-V-35484-0004.39
		testStepInfo("WR-V-35484-0004.39");
		//clickOnButton("Ok");
		waitTime(2);
		administration.enterDatainLoginsInputBox("Enter Your Password", password1);
		administration.enterDatainLoginsInputBox("New Password", password2);
		administration.enterDatainLoginsInputBox("Re-enter Password", password2);
		administration.verifyDivCheckboxState("Force Change Next Login", "true");
		administration.clickOnSetPasswordOkButton();
		administration.clickOnconformationButton("Password has been successfully changed.","Ok");
		clickOnConfigurationButton("Save", "pageContent");
		logout();
		login_logout.Login(loginId2, incorrectPassword);  
		login_logout.Login(loginId, password2);  
		administration.verifyModelBox("Password Change Required");

		//WR-V-35484-0004.40

		testStepInfo("WR-V-35484-0004.40");
		administration.verifyModelBox("Password Change Required");

		//WR-V-35484-0004.41
		testStepInfo("WR-V-35484-0004.41");

		administration.verifyInputFieldisDisplayed("Username");
		//WR-V-35484-0004.42
		testStepInfo("WR-V-35484-0004.42");
		administration.verifyInputFieldisDisplayed("Old Password");
		//WR-V-35484-0004.43
		testStepInfo("WR-V-35484-0004.43");
		administration.verifyInputFieldisDisplayed("New Password");
		//WR-V-35484-0004.44
		testStepInfo("WR-V-35484-0004.44");
		administration.verifyInputFieldisDisplayed("Confirm Password");	

		//WR-V-35484-0004.45
		testStepInfo("WR-V-35484-0004.45");
		waitTime(2);
		administration.enterDatainPasswordChangeInputBox("Old Password", incorrectPassword);
		administration.enterDatainPasswordChangeInputBox("New Password", password1);
		administration.enterDatainPasswordChangeInputBox("Confirm Password", password1);
		clickOnConfigurationButton("Submit", "forcePassword");
		administration.clickOnFailedLoginOkButton("Failed to change Password. Invalid Login id or Password");

		//WR-V-35484-0004.46
		testStepInfo("WR-V-35484-0004.46");
		waitTime(2);
		administration.enterDatainPasswordChangeInputBox("Old Password", password1);
		administration.enterDatainPasswordChangeInputBox("New Password", password2);
		administration.enterDatainPasswordChangeInputBox("Confirm Password", incorrectPassword);
		clickOnConfigurationButton("Submit", "forcePassword");
		administration.clickOnFailedLoginOkButton("Failed to change Password. Invalid Login id or Password");


		//WR-V-35484-0004.47	
		testStepInfo("WR-V-35484-0004.47");
		waitTime(2);
		administration.enterDatainPasswordChangeInputBox("Old Password", password2);
		administration.enterDatainPasswordChangeInputBox("New Password", password1);
		administration.enterDatainPasswordChangeInputBox("Confirm Password", password1);
		clickOnConfigurationButton("Submit", "forcePassword");
		administration.clickOnconformationButton("Password has been successfully changed.","Ok");

		//-----------------------------------------------------------------------------------------------
		//NOTE: The following group of requirements should all be run in order and require the user
		//to login with an ID that will be forced to change its password on next login:
		//-----------------------------------------------------------------------------------------------
		//WR-V-35484-0004.48
		testStepInfo("WR-V-35484-0004.48");
		waitTime(2);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId2);	
		clickOnButton("Ok");
		waitTime(3);
		//administration.clickOnExistingRow("Login ID", loginId, loginListResultsGridId);
		administration.clickOnTabs("Logins");
		administration.verifyButtonIsEnabled("reporting", "Clear Failed Login Count");
		clickOnButton("Clear Failed Login Count");
		administration.clickOnconformationButton("Clear Failed Login Count?","Yes");
		administration.validateInputFieldvalue("Failed Login Count");


		//WR-V-35484-0004.49
		testStepInfo("WR-V-35484-0004.49");
		administration.validateLabelDisplayed("Item Master");
		//WR-V-35484-0004.50
		testStepInfo("WR-V-35484-0004.50");
		administration.validateInputFieldDisplayed("Buyer");
		//WR-V-35484-0004.51
		testStepInfo("WR-V-35484-0004.51");
		administration.validateInputFieldDisplayed("Planner");
		//WR-V-35484-0004.52
		testStepInfo("WR-V-35484-0004.52");
		administration.validateInputFieldDisplayed("Engineer");
		//WR-V-35484-0004.53
		testStepInfo("WR-V-35484-0004.53");
		administration.validateLabelDisplayed("Receive Document Assignment Emails from Module");
		//TODO: Note - for the below they check the default checked state of the checkbox, requiring a new login ID
		//WR-V-35484-0004.54
		testStepInfo("WR-V-35484-0004.54");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId2);
		clickOnButton("Ok");
		waitTime(3);
		administration.clickOnTabs("Logins");
		administration.validateDivCheckboxDisplayed("AM");
		administration.verifyReceivingDocumentCheckboxState("AM", "false");
		//WR-V-35484-0004.55
		testStepInfo("WR-V-35484-0004.55");
		administration.validateDivCheckboxDisplayed("CA");
		administration.verifyReceivingDocumentCheckboxState("CA", "false");
		//WR-V-35484-0004.56
		testStepInfo("WR-V-35484-0004.56");
		administration.validateDivCheckboxDisplayed("CH");
		administration.verifyReceivingDocumentCheckboxState("CH", "false");
		//WR-V-35484-0004.57
		testStepInfo("WR-V-35484-0004.57");		
		administration.validateDivCheckboxDisplayed("DM");
		administration.verifyReceivingDocumentCheckboxState("DM", "false");
		//WR-V-35484-0004.58
		testStepInfo("WR-V-35484-0004.58");
		administration.validateDivCheckboxDisplayed("NC");
		administration.verifyReceivingDocumentCheckboxState("NC", "false");
		//WR-V-35484-0004.59
		testStepInfo("WR-V-35484-0004.59");
		administration.validateDivCheckboxDisplayed("RI");
		administration.verifyReceivingDocumentCheckboxState("RI", "false");
		//WR-V-35484-0004.60
		testStepInfo("WR-V-35484-0004.60");
		administration.validateDivCheckboxDisplayed("TM");
		administration.verifyReceivingDocumentCheckboxState("TM", "false");
		//WR-V-35484-0004.61
		testStepInfo("WR-V-35484-0004.61");
		administration.validateDivCheckboxDisplayed("GT");
		administration.verifyReceivingDocumentCheckboxState("GT", "false");

		//WR-V-35484-0004.62 - Out of Scope since this requires checking for an email to be received 
		//(or checking a database/backend system for the trigger to send the email being triggered/not triggered). 

		//WR-V-35484-0004.64
		testStepInfo("WR-V-35484-0004.64");
		accessControl.clickOnUploadAttachment();
		administration.validateInputFieldDisplayedI2("Insert File");
		//WR-V-35484-0004.65 - Out of scope: Requires picking specific valid/invalid files from web browsers file picker dialog.
		//WR-V-35484-0004.66 - Out of scope: Requires picking specific valid/invalid files from web browsers file picker dialog.
		//WR-V-35484-0004.67 - Out of scope: Requires picking specific valid/invalid files from web browsers file picker dialog.
		//WR-V-35484-0004.68 - Out of scope: Requires picking specific valid/invalid files from web browsers file picker dialog.
		//WR-V-35484-0004.69 - Out of scope: Requires picking specific valid/invalid files from web browsers file picker dialog.
		//WR-V-35484-0004.70 - Out of scope: Requires picking specific valid/invalid files from web browsers file picker dialog.

		//WR-V-35484-0004.71
		testStepInfo("WR-V-35484-0004.71");
		administration.validateInputFieldDisplayedI2("Remove Attachment");
		
		//WR-V-35484-0004.72
		testStepInfo("WR-V-35484-0004.72");
		accessControl.uploadImage("Insert File");
		accessControl.clickOnUploadAttachment();
		accessControl.RemoveImage("indium_software.png", "Remove Attachment");

		//WR-V-35484-0004.73
		testStepInfo("WR-V-35484-0004.73");
		administration.enterDatainLoginsInputBox("First Name", "test");
		administration.verifyHeaderButtoninEditMode("Save");
		administration.verifyHeaderButtoninEditMode("Cancel");
		clickOnConfigurationButton("Cancel", "pageContent");

		//WR-V-35484-0004.74
		testStepInfo("WR-V-35484-0004.74");
		administration.validateLabelDisplayed("Revision");
		administration.verifyButtonisDisplayed("Audit Trail");
		
		//WR-V-35484-0004.75
		testStepInfo("WR-V-35484-0004.75");
		setup.verifyInputFieldisReadonly("Date Revised", "vm.domain.currentSelectedLoginIdDetail.dateModifiedText");
		setup.verifyInputFieldisReadonly("Revised By", "vm.domain.currentSelectedLoginIdDetail.whoModified");


		//WR-V-35484-0004.76
		testStepInfo("WR-V-35484-0004.76");
		//TODO: Note - Must ensure that one of the steps somewhere above makes a change to the login ID and saves so this test will be accurate!
		administration.validateInputFieldDisplayed("Revised By");
		administration.validateInputFieldContains("Revised By", loginId);

		//WR-V-35484-0004.79
		testStepInfo("WR-V-35484-0004.79");
		accessControl.validateLoginIDLabelisDisplayed(countryCodeName);

		//WR-V-35484-0004.80
		testStepInfo("WR-V-35484-0004.80");
		administration.verifyGridMayPresent(countryCodeGridId);
		
		//WR-V-35484-0004.81
		testStepInfo("WR-V-35484-0004.81");
		administration.verifyColumnHeader(countryCodeName, countryCodeGridId);
		
		//WR-V-35484-0004.82
		testStepInfo("WR-V-35484-0004.82");
		administration.verifyColumnHeader("Country Name", countryCodeGridId);
		
		testStepInfo("WR-V-35484-0004.83");
		administration.clickOnButtonInCountryCodeGroup("Country Code","New");
		
		testStepInfo("WR-V-35484-0004.84");
		clickOnConfigurationButton("Query", "findCountryCodeQuery");
		administration.clickOnExistingRow(countryCodeName, countryCode, "findCountryCodeQueryResult");
		accessControl.clickOnOkButtonForFindProject("countryCodeQuery","Ok");
		
		testStepInfo("WR-V-35484-0004.85");
		clickOnConfigurationButton("Save","pageContent");
		administration.verifyTableContains(countryCodeName, countryCode, countryCodeGridId);
		
		testStepInfo("WR-V-35484-0004.86");
		administration.clickOnButtonInCountryCodeGroup(countryCodeName,"Delete");
		clickOnConfigurationButton("Save","pageContent");
		administration.verifyTableDoesNotContain(countryCodeName, countryCode, countryCodeGridId);
		
		testStepInfo("WR-V-35484-0004.87");
		administration.verifyAuditButtonInCountryCodeGroup("Audit Trail");
		
		testStepInfo("WR-V-35484-0004.13");
		administration.getReadOnlyText("vm.domain.currentSelectedLoginIdDetail.lastLoggedInDateText");
		
		testStepInfo("WR-V-35484-0004.63");
		accessControl.validateLoginIDLabelisDisplayed("User Signature Image");
		accessControl.verifyUserSignatureImageRelationshipWithButton("Maintain Attachments");
		accessControl.verifyUserSignatureImageRelationshipWithButton("Capture Image");
		accessControl.verifyUserSignatureImageRelationshipWithButton("List Attachments");
		
		testStepInfo("WR-V-35484-0004.88");
		accessControl.clickOnCountryCodeAuditTrailButton(countryCodeName, auditTrialButtoName);
		accessControl.enterDatainPopupSearchBox("Revised By","Country Code Audit Trail", loginId);
		accessControl.enterDatainDateSearchBox("Date Revised", "Country Code Audit Trail");
		accessControl.enterDatainPopupSearchBox("Country Code","Country Code Audit Trail", countryCode);
		accessControl.enterDatainPopupSearchBox("Record Status","Country Code Audit Trail", recordStatus);
		accessControl.enterDatainPopupSearchBox("Revised By","Country Code Audit Trail", "");
		accessControl.enterDatainPopupSearchBox("Date Revised", "Country Code Audit Trail","");
		accessControl.enterDatainPopupSearchBox("Country Code","Country Code Audit Trail", "");
		accessControl.enterDatainPopupSearchBox("Record Status","Country Code Audit Trail", "");
		administration.verifyTableContains("Country Code", countryCode, "loginIdCountryCodeAuditTrailModal");
		accessControl.ClickOnCountryCodeAuditTrailOkButton("Country Code Audit Trail", "Ok");
		
		testStepInfo("WR-V-35484-0004.20");		
		logout();
		login("Admin", "admn");
		login(loginId, password1);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, "admin");
		clickOnButton("Ok");
		administration.clickOnExistingRow("Login ID", "admin", loginListResultsGridId);
		administration.clickOnTabs("Logins");
		administration.verifyFailedLoginCount("Failed Login Count");
		accessControl.buttonIsEnabled("reporting", "Clear Failed Login Count");
		administration.verifyFailedLoginCount("Failed Login Count");
		//accessControl.verifyFailedLoginCount("Failed Login Count");
			
		
		//WR-V-35484-0004.21
		testStepInfo("WR-V-35484-0004.21");
		if(Integer.parseInt(administration.getFieldValue("Failed Login Count")) > 0) {
			clickOnButton("Clear Failed Login Count");
			administration.clickonPopupButton("Clear Failed Login Count?", "Yes");
		}
		administration.verifyButtonDisabled("Clear Failed Login Count");
		
		
		testStepInfo("WR-V-35484-0004.22");		
		logout();
		login("Admin", "admn");
		login("Admin", "admin");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, "admin");
		clickOnButton("Ok");
		administration.clickOnExistingRow("Login ID", "admin", loginListResultsGridId);
		administration.clickOnTabs("Logins");
		administration.verifyFailedLoginCount("Failed Login Count");
		accessControl.verifyButtonisNotDisabled("Clear Failed Login Count", "pageContent");
		
		testStepInfo("WR-V-35484-0004.24");
		clickOnButton("Clear Failed Login Count");
		accessControl.verifypopupisDisplayed("Clear Failed Login Count?");
		
		testStepInfo("WR-V-35484-0004.25");
		accessControl.clickonPopupButton("Clear Failed Login Count?", "Yes");
		administration.verifyFailedLoginCountisZero("Failed Login Count");
*/	
		
		
		//WR-V-35484-0004.74
		testStepInfo("WR-V-35484-0004.74");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		administration.clickOnTabs("Logins");
		accessControl.verifyAuditButtonInRevision("Audit Trail");
		
		
		
		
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
