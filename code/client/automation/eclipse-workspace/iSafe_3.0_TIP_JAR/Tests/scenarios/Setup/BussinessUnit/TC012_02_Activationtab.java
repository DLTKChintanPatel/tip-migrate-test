package scenarios.Setup.BussinessUnit;


import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC012_02_Activationtab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC012_02_Activationtab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void activationTab()
	{		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String masterBusinessUnit = retrieve("MasterBusinessUnit");
		String loginId = retrieve("LoginId");
		String issuingAgencyCode = retrieve("IssuingAgencyCode");
		String childBusinessUnit = retrieve("ChildBusinessUnit");
		clickOnSideTab("Access Control");
		String bussinessUnitType = retrieve("BussinessUnitType");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Business Unit");
		waitTime(3);
		setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
		administration.clickOnTabs("Activation");
		
		//WR-V-35484-0470.01
		testStepInfo("WR-V-35484-0470.01");
		administration.verifyTabMayPresent("Activation");
		
		//WR-V-35484-0470.02
		testStepInfo("WR-V-35484-0470.02");
		administration.verifyCheckboxHeaderLabel("General");
		
		//WR-V-35484-0470.04
		testStepInfo("WR-V-35484-0470.04");
		setup.verifyDropdownMayDisplayed("Issuing Agency Code");
		
		//WR-V-35484-0470.05
		testStepInfo("WR-V-35484-0470.05");
		setup.validateDropDownOptions("Issuing Agency Code",issuingAgencyCode);
		
		//WR-V-35484-0470.08
		testStepInfo("WR-V-35484-0470.08");
		administration.verifyCheckboxHeaderLabel("Business Unit Type");
		//WR-V-35484-0470.49
		testStepInfo("WR-V-35484-0470.49");
		administration.verifyCheckboxHeaderLabel("Increase Level of Process Screen Audit Trail Recording In");
		//WR-V-35484-0470.24
		testStepInfo("WR-V-35484-0470.24");
		administration.verifyCheckboxHeaderLabel("Mass Nonconformance / Corrective Action Comments");
		//WR-V-35484-0470.30
		testStepInfo("WR-V-35484-0470.30");
		administration.verifyCheckboxHeaderLabel("Complaint Handling Version");
		//WR-V-35484-0470.35
		testStepInfo("WR-V-35484-0470.35");
		administration.verifyCheckboxHeaderLabel("Attachment");
		//WR-V-35484-0470.47
		testStepInfo("WR-V-35484-0470.47");
		administration.verifyCheckboxHeaderLabel("SFE Shop Floor Control");
		
		//WR-V-35484-0470.16
		testStepInfo("WR-V-35484-0470.16");
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Enable Data Archiving");
		
		//WR-V-35484-0470.23
		testStepInfo("WR-V-35484-0470.23");
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Allow synchronization of Item");
		
		//WR-V-35484-0470.17
		testStepInfo("WR-V-35484-0470.17");
		setup.clickOnCheckbox("Enable Data Archiving");
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Enable Data Purging");
		
		//WR-V-35484-0470.19
		testStepInfo("WR-V-35484-0470.19");
		setup.clickOnCheckbox("Enable Data Purging");
		setup.verifyinputFieldMayDisplayed("Allow Purging Approval Group");
		
		//WR-V-35484-0470.20
		testStepInfo("WR-V-35484-0470.20");
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Enable Data Purging");
		setup.verifyinputFieldMayDisplayed("Allow Purging Approval Group");
		
		//WR-V-35484-0470.21
		testStepInfo("WR-V-35484-0470.21");
		setup.deselectCheckbox("Enable Data Purging");
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Enable Data Purging");
		setup.verifyinputFieldMayNotDisplayed("Allow Purging Approval Group");

		//WR-V-35484-0470.18
		testStepInfo("WR-V-35484-0470.18");
		setup.deselectCheckbox("Enable Data Archiving");
		setup.verifyCheckboxMayNotPresent("Enable Data Purging");
				
		//WR-V-35484-0470.03
		testStepInfo("WR-V-35484-0470.03");
		setup.verifyActivationFieldValues("Administrator","Business Unit List","vm.domain.currentBuRecord.administrator","SAM");
		administration.clickOnTabs("Activation");
		
		//WR-V-35484-0470.10
		testStepInfo("WR-V-35484-0470.10");
		setup.verifyUserMayNotEditInCurrentButton("Business Unit Type");
		//WR-V-35484-0470.12
		testStepInfo("WR-V-35484-0470.12");
		setup.validateInputFieldMayDisplayed("Business Unit Type", "Master Business Unit");
		//WR-V-35484-0470.50
		testStepInfo("WR-V-35484-0470.50");
		setup.verifyAuditTrailCheckboxDefaultingtoTrue("AM");
		//WR-V-35484-0470.51
		testStepInfo("WR-V-35484-0470.51");
		setup.verifyAuditTrailCheckboxDefaultingtoTrue("CA");
		//WR-V-35484-0470.52
		testStepInfo("WR-V-35484-0470.52");
		setup.verifyAuditTrailCheckboxDefaultingtoTrue("CH");
		//WR-V-35484-0470.53
		testStepInfo("WR-V-35484-0470.53");

		setup.verifyAuditTrailCheckboxDefaultingtoTrue("NC");
		testStepInfo("WR-V-35484-0470.36");
	
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Allow Inserting Attachments");
		//WR-V-35484-0470.37

		testStepInfo("WR-V-35484-0470.37");
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Allow Linking Attachments");
		//WR-V-35484-0470.38
		testStepInfo("WR-V-35484-0470.38");
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Allow Attachment Search for NC/CA - Oracle Database Only");
		//WR-V-35484-0470.41
		testStepInfo("WR-V-35484-0470.41");
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Allow Removing Attachments");
		//WR-V-35484-0470.42
		testStepInfo("WR-V-35484-0470.42");
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Allow Web Linking Attachments");
		//WR-V-35484-0470.43
		testStepInfo("WR-V-35484-0470.43");
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Allow the ability to Acquire a file using a Twain Compliant Device");
		//WR-V-35484-0470.44
		testStepInfo("WR-V-35484-0470.44");
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Allow ability to Obtain DM Templates");
		//WR-V-35484-0470.45
		testStepInfo("WR-V-35484-0470.45");
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Prompt user to confirm if attachment is considered Proprietary or Export Restricted");
		//WR-V-35484-0470.46
		testStepInfo("WR-V-35484-0470.46");
		setup.verifyBusinessUnitCheckboxDefaultingtoTrue("Allow ability to Link DM Templates on specific Maintenance Screens");

		//WR-V-35484-0470.48
		testStepInfo("WR-V-35484-0470.48");
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Active Time (Labor) Charging Data Collection");

		//WR-V-35484-0470.32
		testStepInfo("WR-V-35484-0470.32");
		setup.verifyRadioButtonisDisplayed("Medical Device Manufacturing");
		//WR-V-35484-0470.33
		testStepInfo("WR-V-35484-0470.33");
		setup.verifyRadioButtonisDisplayed("Standard Complaint Handling");

		//WR-V-35484-0470.34
		testStepInfo("WR-V-35484-0470.34");
		setup.verifyRadioButtonisDefaultlySelected("Standard Complaint Handling");

		
		//WR-V-35484-0470.15
		testStepInfo("WR-V-35484-0470.15");
		administration.clickOnTabs("Business Unit List");
		setup.clickonLeftMostSideButton("businessUnitSetupListGridContainer","Business Unit", masterBusinessUnit);
		setup.clickOnExistingColumn("Business Unit",childBusinessUnit);
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//a[@title='Activation']"));
		js.executeScript("arguments[0].scrollIntoView(false);", scrollBar);
		administration.clickOnTabs("Activation");
		setup.verifyBusinessUnitCheckboxDefaultingtoFalse("Control Sampling, First Article and Skip Lot Inspection at the Master Business Unit Level");
		
		//WR-V-35484-0470.09
		testStepInfo("WR-V-35484-0470.09");
		clickOnConfigurationButton( "New","pageContent");
		setup.verifyDropdownMayDisplayed("Business Unit Type");
		
		//WR-V-35484-0470.11
		testStepInfo("WR-V-35484-0470.11");
		setup.validateDropDownOptions("Business Unit Type",bussinessUnitType);
		setup.popupOkAndCancelButton("Add Business Unit", "Cancel");
		
		//Out of Scope:WR-V-35484-0470.25 through WR-V-35484-0470.29 and WR-V-35484-0470.38 and WR-V-35484-0470.11
	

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
