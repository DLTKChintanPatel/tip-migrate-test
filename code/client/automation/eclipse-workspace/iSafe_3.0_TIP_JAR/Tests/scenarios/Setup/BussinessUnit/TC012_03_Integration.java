package scenarios.Setup.BussinessUnit;


import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC012_03_Integration extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC012_03_Integration(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void IntegrationTab()
	{		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String masterBusinessUnit = retrieve("MasterBusinessUnit");
		String defaultItemMasterValue = retrieve("DefaultItemMasterValue");
		String defaultExcessiveReworkValue = retrieve("DefaultExcessiveReworkValue");
		String contractTypeValidation = retrieve("ContractTypeValidation");
		String startingAssetNumber = retrieve("StartingAssetNumber");
		String endingAssetNumber = retrieve("EndingAssetNumber");
		String skillLevel = retrieve("SkillLevel");
		String specialCharacters = retrieve("SpecialCharacters");
		String loginId = retrieve("LoginId");
		String defaultSiteCode = retrieve("DefaultSiteCode");
		String defaultSiteCodeinputValue = retrieve("DefaultSiteCodeinputValue");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Business Unit");
		setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
		administration.clickOnTabs("Integration");

		//WR-V-35484-0480.01
		administration.verifyTabMayPresent("Integration");
		
		
		//WR-V-35484-0480.02
		administration.verifyCheckboxHeaderLabel("Project Control");
		
		//WR-V-35484-0480.03
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Activate Access Control by Project Number for AM, CA, GT, IP, NC, RI, SN and SPC");
		
		//WR-V-35484-0480.04
		setup.clickOnCheckbox("Activate Access Control by Project Number for AM, CA, GT, IP, NC, RI, SN and SPC");
		setup.verifyinputFieldMayDisplayed("Number of Left Most Significant Characters of Project Number that will be Used to Verify Access Control");

		//WR-V-35484-0480.06
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Allow Restricted LoginId Access To <Null> Projects");

		//WR-V-35484-0480.05
		setup.deselectCheckbox("Activate Access Control by Project Number for AM, CA, GT, IP, NC, RI, SN and SPC");
		setup.verifyinputFieldMayNotDisplayed("Number of Left Most Significant Characters of Project Number that will be Used to Verify Access Control");
		
		//WR-V-35484-0480.07
		setup.verifyinputFieldMayNotDisplayed("Allow Restricted LoginId Access To <Null> Projects");
		
		//WR-V-35484-0480.08
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Activate Skill Level Requriements Validation");
		
		//WR-V-35484-0480.09
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Allow Ad-Hoc Criteria Measurements");
		
		//WR-V-35484-0480.10
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Show Shop Floor Execution Timers");

		
		//WR-V-35484-0480.12
		administration.verifyCheckboxHeaderLabel("Email Settings");
		
		//WR-V-35484-0480.13
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoTrue("Send Email with NC Reassignment");
		//WR-V-35484-0480.14
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoTrue("Send Email with CH Reassignment");
		//WR-V-35484-0480.15
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoTrue("Send Email with CA Reassignment");
		//WR-V-35484-0480.16
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoTrue("Send Email with DM Reassignment");
		
		//WR-V-35484-0480.17
		setup.verifyinputFieldMayDisplayed("If User is locked Out, Send Adminstrative Email to this Login ID  ");
		
		//WR-V-35484-0480.18
		setup.clickonRightScopeIcon("If User is locked Out, Send Adminstrative Email to this Login ID ");
		setup.clickOnRadioButton("Person");
		setup.enterQueryDetails("Login ID", loginId);
		clickOnButton("Query");
		setup.clickOnOkButtonInFindForm("findAssigneeModel","Ok");
		setup.verifyInputFindFormData(loginId,"If User is locked Out, Send Adminstrative Email to this Login ID ");
		
		//WR-V-35484-0480.19
		administration.verifyCheckboxHeaderLabel("Help and Printing");
		
		//WR-V-35484-0480.20
		setup.verifyinputFieldMayDisplayed("Web Help Root Directory");
		//WR-V-35484-0480.21
		setup.verifyinputFieldMayDisplayed("Business Specific Help File");
		//WR-V-35484-0480.25
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Operations will generate a Comma Separated Value(CSV) File Instead of a Label");
		//WR-V-35484-0480.26
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Default to Code 39-Extended in place of Code 39");

		
		//WR-V-35484-0480.27
		administration.verifyCheckboxHeaderLabel("Supplier Rating Settings");
		
		//WR-V-35484-0480.28
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoFalse("Activate Supplier Management By Site Code");
		
		//WR-V-35484-0480.29
		setup.clickOnCheckbox("Activate Supplier Management By Site Code");
		setup.verifyDefaultSiteCode("Default Site Code",defaultSiteCode);

		//WR-V-35484-0480.31
		setup.verifyDefaultSiteCodeMayAlterValue("Default Site Code", defaultSiteCodeinputValue);

		//WR-V-35484-0480.34
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoFalse("Include Child Suppliers in Ratings and Status Updates by Default");

		
		//WR-V-35484-0480.35
		administration.verifyCheckboxHeaderLabel("Test /Inspection Control");
		
		//WR-V-35484-0480.36
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Activate MIL-PRF-38534F Class");
		
		//WR-V-35484-0480.37
		setup.clickOnCheckbox("Activate MIL-PRF-38534F Class");
		setup.verifyDropdownMayDisplayed("Default Item Master Class");
		
		//WR-V-35484-0480.39
		setup.validateDropDownOptions("Default Item Master Class",defaultItemMasterValue);
		
		//WR-V-35484-0480.38
		setup.deselectCheckbox("Activate MIL-PRF-38534F Class");
		//setup.verifyDropdownMayNotDisplayed("Default Item Master Class");
		
		//WR-V-35484-0480.40
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Activate Excessive Rework Control");
		
		//WR-V-35484-0480.41
		setup.clickOnCheckbox("Activate Excessive Rework Control");
		setup.verifyDropdownMayDisplayed("Default Excessive Rework Limit");
		
		//WR-V-35484-0480.43
		setup.validateDropDownOptions("Default Excessive Rework Limit",defaultExcessiveReworkValue);

		//WR-V-35484-0480.42
		setup.deselectCheckbox("Activate Excessive Rework Control");
		//setup.verifyDropdownMayNotDisplayed("Default Excessive Rework Limit");
		
		//WR-V-35484-0480.44
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Activate Excessive Delidding Control");
		
		//WR-V-35484-0480.45
		setup.clickOnCheckbox(" Activate Excessive Delidding Control ");
		setup.verifyinputFieldMayDisplayed("Default Excessive Delidding Limit");
		
		////WR-V-35484-0480.46
		setup.deselectCheckbox(" Activate Excessive Delidding Control ");
		//setup.verifyinputFieldMayNotDisplayed("Default Excessive Delidding Limit");
		
		//WR-V-35484-0480.47
		administration.verifyCheckboxHeaderLabel("Asset Control");
		
		//WR-V-35484-0480.48
		setup.verifyDefaultValue("Starting Asset Number", startingAssetNumber);
		
		//WR-V-35484-0480.49
		setup.verifyDefaultValue("Ending Asset Number", endingAssetNumber);

		//WR-V-35484-0480.50
		administration.verifyCheckboxHeaderLabel("Serial Number / UID Control");
		
		//WR-V-35484-0480.51
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoFalse("Generate Stored UID during Serial Number Assignment");
		
		//WR-V-35484-0480.52
		setup.clickOnCheckbox("Generate Stored UID during Serial Number Assignment");
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoFalse("Only Generate UIDs for Item Master Parts where Trace By UID is enabled");

		//WR-V-35484-0480.53
		setup.deselectCheckbox("Generate Stored UID during Serial Number Assignment");
		//setup.verifyinputFieldMayNotDisplayed("Only Generate UIDs for Item Master Parts where Trace By UID is enabled");
		
		//WR-V-35484-0480.54
		setup.verifyDropdownMayDisplayed("Contract Type Validation");
		
		//WR-V-35484-0480.55
		setup.validateDropDownOptions("Contract Type Validation",contractTypeValidation);
		
		//WR-V-35484-0480.57
		setup.verifyinputFieldMayDisplayed("Default UID Registry Output Directory");

		//WR-V-35484-0480.59
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Activate Special Character(SC) Management when working with Serial Numbers");

		//WR-V-35484-0480.62
		setup.clickOnCheckbox("Activate Special Character(SC) Management when working with Serial Numbers");
		setup.verifyPopupMayDisplayed("Setting or changing the special characters can invalidate existing Item Master Serial Number Control parameters. Please review and revise your existing Item Master settings as needed");
		administration.clickOnpopupOkButton("Ok", "businessIntegrationWarningModal");
		
		//WR-V-35484-0480.60
		setup.verifyinputFieldMayDisplayed("Special Charaters (Comma Delimited)");
		
		//WR-V-35484-0480.61
		setup.deselectCheckbox("Activate Special Character(SC) Management when working with Serial Numbers");
		setup.verifyinputFieldMayNotDisplayed("Special Charaters (Comma Delimited)");

		//WR-V-35484-0480.64
		setup.verifyAllCharacterisUpperCase(specialCharacters, "Special Charaters (Comma Delimited)");
		
		//WR-V-35484-0480.65
		administration.verifyCheckboxHeaderLabel("Work Order Close Verification");

		//WR-V-35484-0480.66
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoTrue("Use these values as defaults when passing Item Master Records through any Interface");
		
		//WR-V-35484-0480.67
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Prevent Work Order Close if Open IP Transactions exist");
		
		//WR-V-35484-0480.68
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Prevent Work Order Close if Open NCs exist");
		
		//WR-V-35484-0480.69
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Prevent Work Order Close if Part requires a Configuration and none exists");
		
		//WR-V-35484-0480.70
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Prevent Work Order Close if Incomplete Configurations exist");
		
		//WR-V-35484-0480.71
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Prevent Work Order Close if Device Approval is not Complete");
		
		//WR-V-35484-0480.72
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Prevent Work Order Close if each Routed Operation does not have full Order Quantity Completed");
		
		//WR-V-35484-0480.73
		administration.verifyInnerBorderedLabel("Work Order Close Verification","Skill Level Control");
		
		//WR-V-35484-0480.74
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoFalse("Activate Skill Level requriement for Work Order Close Verification");
		
		//WR-V-35484-0480.75
		setup.clickOnCheckbox("Activate Skill Level requriement for Work Order Close Verification");
		setup.verifyinputFieldMayDisplayed("Skill Level");
		
		//WR-V-35484-0480.77
		setup.clickonRightScopeIcon("Skill Level");
		setup.enterQueryDetails("Skill Level", skillLevel);
		clickOnButton("Query");
		setup.clickOnOkButtonInFindForm("skillLevelQuery","Ok");
		setup.verifyInputFindFormData(skillLevel,"Activate Item Master Released");

		
		//WR-V-35484-0480.76
		setup.deselectCheckbox("Activate Skill Level requriement for Work Order Close Verification");
		setup.verifyinputFieldMayNotDisplayed("Skill Level");
		
		//WR-V-35484-0480.78
		administration.verifyCheckboxHeaderLabel("Item Master Control");
		
		//WR-V-35484-0480.79
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoTrue("Use Buyer Code from Receiver instead of from the Item Master");
		
		//WR-V-35484-0480.80
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoFalse("Activate Item Master Released");
		
		//WR-V-35484-0480.81
		setup.verifyBusinessUnitGroupFieldCheckboxDefaultingtoTrue("Activate Item Master Moisture Sensitivity Level");

		//WR-V-35484-0480.82	
		administration.verifyCheckboxHeaderLabel("Enhanced NC Sections");
		
		//WR-V-35484-0480.83
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Clear previous Date/By details as Check Out/In Status is modified when Using Physical Accountability");
		
		//WR-V-35484-0480.84
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Prompt for Check Out Login ID when Using Physical Accountability");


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
