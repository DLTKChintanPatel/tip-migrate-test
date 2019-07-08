package scenarios.CodeMaintenance.SubscriptionIdentifier;

import java.util.Random;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC016_01_General extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC016_01_General(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void subscriptionIdentifier_General()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String subscriptionIdentifier = retrieve("SubscriptionIdentifier");
		String description = retrieve("Description");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		administration.clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Subscription Identifier");

		//WR-35484-MK0040.04
		testStepInfo("WR-35484-MK0040.04");
		clickOnConfigurationButton("New","pageContent");
		administration.verifyCurrentTab("Subscription Identifier");
		String newSubscriptionIdentifier = subscriptionIdentifier+"_"+new Random().nextInt(9999);
		administration.validateSubscriptionIdentifier("Subscription Identifier", newSubscriptionIdentifier);
		administration.validateSubscriptionIdentifier("Description", description);
		clickOnConfigurationButton("Save","pageContent");
		administration.verifyDataisAlreadyCreated("Country Code","A duplicate record exists. Please re-enter.","A duplicate inactive record already exists in the database. Please re-enter.", "Ok",newSubscriptionIdentifier);
		clickOnConfigurationButton("Save","pageContent");
		clickOnTab("Query");
		administration.clickok("Ok");			
		clickOnTab("List");
		administration.verifyuserMayCreateRecord("CodeMaintenanceSubscriptionIdentifierGridContainer", newSubscriptionIdentifier,"Subscription Identifier");
		
		//WR-35484-MK0040.20
		testStepInfo("WR-35484-MK0040.20");
		administration.clickOnExistingRow("Subscription Identifier", newSubscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.movetobutton("Delete");
		administration.clickonPopupButton("Delete Record?", "No");
		administration.verifyTableContains("Subscription Identifier", newSubscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");

		
		//WR-35484-MK0040.05
		testStepInfo("WR-35484-MK0040.05");
		administration.clickOnExistingRow("Subscription Identifier", newSubscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.movetobutton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		verifyRecordIsDeleted("Subscription Identifier", newSubscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");

		
		//WR-35484-MK0040.09
		testStepInfo("WR-35484-MK0040.09");
		clickOnTab("Query");
		administration.clickOnCountryCodeActiveCheckboxtoMakeInactive("Active");
		//administration.verifyDivCheckboxState("Active","false");
		administration.clickok("Ok");
		administration.verifyTableContains("Subscription Identifier", newSubscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		
		
		//WR-35484-MK0040.06
		testStepInfo("WR-35484-MK0040.06");
		administration.clickOnExistingRow("Subscription Identifier", newSubscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		scrollToTop();
		scrollToTop();
		administration.clickOnButton("Reactivate");
		clickOnTab("Query");
		//clickOnButton("Reactivate");	
		//Go back to query tab and reset check box to active for future test steps:
		administration.clickOnCountryCodeInActiveCheckboxtoMakeActive("Active");
		administration.clickok("Ok");
		administration.verifyuserMayCreateRecord("CodeMaintenanceSubscriptionIdentifierGridContainer", newSubscriptionIdentifier, "Subscription Identifier");		
	
		//WR-35484-MK0040.07
		testStepInfo("WR-35484-MK0040.07");
		scrollToTop();
		clickOnTab("Query");
		administration.verifyTabMayPresent("Query");
		administration.validateInputFieldDisplayed("Subscription Identifier");
		administration.validateInputFieldDisplayed("Description");
		administration.verifyButtonisDisplayedI1("Ok");
		administration.verifyButtonisDisplayedI1("Clear");
		administration.validateDivCheckboxDisplayedI1("Active");
		administration.verifyDivCheckboxisActiveI1("Active");
	
		//WR-35484-MK0040.08
		testStepInfo("WR-35484-MK0040.08");
		administration.verifyQueryTabByDefault("Query", "Subscription Identifier");
		
		//WR-35484-MK0040.13
		testStepInfo("WR-35484-MK0040.13");
		administration.verifyTabMayPresent("List");
		administration.clickOnTabs("List");
		administration.verifyGridMayPresent("CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyColumnHeader("Subscription Identifier", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyColumnHeader("Description", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyColumnHeader("TIP Default", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyColumnHeader("Business Unit", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.clickOnExistingRow("Subscription Identifier", newSubscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		
		//WR-35484-MK0040.14
		testStepInfo("WR-35484-MK0040.14");
        scrollToTop();
        scrollToTop();
		administration.verifyTabMayPresent("Subscription Identifier");
		administration.clickOnTabs("Subscription Identifier");
		administration.verifyCurrentTab("Subscription Identifier");
		administration.validateInputFieldDisplayed("Subscription Identifier");
		administration.validateInputFieldDisplayed("Description");
		administration.validateInputFieldDisplayed("Business Unit");
		administration.validateDivCheckboxDisplayedFalseI2("TIP Default");
		
		
		//WR-35484-MK0040.15
		testStepInfo("WR-35484-MK0040.15");
		clickOnTab("Query");
		administration.clickok("Ok");
	    waitTime(2);
		administration.verifyCurrentTab("List");

		//WR-35484-MK0040.17
		testStepInfo("WR-35484-MK0040.17");
		clickOnConfigurationButton("New","pageContent");
		administration.verifyInputFieldEnabled("Subscription Identifier");
		administration.verifyInputFieldEnabled("Description");

		//WR-35484-MK0040.18
		testStepInfo("WR-35484-MK0040.18");
		administration.validateDivCheckboxDisplayedFalseI2("TIP Default");

		
		//WR-35484-MK0040.21
		testStepInfo("WR-35484-MK0040.21");
		//NOTE: The subscriptionIdentifier used here should have the check box on this screen unchecked since it defaults that way when creating a new record.
		//Although I don't think that matters for the duplicate message; I think only the identifier and Business Unit have to be identical?
		clickOnConfigurationButton("New","pageContent");
		administration.verifyCurrentTab("Subscription Identifier");
		administration.verifyInputFieldEnabled("Subscription Identifier");			
		administration.enterDatainInputBox("Subscription Identifier", newSubscriptionIdentifier);
		administration.enterDatainInputBox("Description", description);
		clickOnConfigurationButton("Save","pageContent");
		waitTime(2);
		administration.clickonPopupButton("A duplicate record exists. Please re-enter.", "Ok");
		clickOnConfigurationButton("Cancel","pageContent");
	
	
		//WR-35484-MK0040.01
		testStepInfo("WR-35484-MK0040.01");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Subscription Identifier","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		waitTime(2);
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Subscription Identifier");
		
		
		//WR-35484-MK0040.02
		testStepInfo("WR-35484-MK0040.02");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Subscription Identifier","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		waitTime(2);
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Subscription Identifier");
		clickOnAccessControlTab("Subscription Identifier");
		accessControl.verifyButtonisDisabled("New","pageContent");
		
		//WR-35484-MK0040.03
		testStepInfo("WR-35484-MK0040.03");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Subscription Identifier","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		accessControl.SelectValueFromDropdownMenuItemAccess("E");
		clickOnButton("Default All");
		waitTime(2);
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Subscription Identifier");
		clickOnAccessControlTab("Subscription Identifier");
		administration.verifyQueryTabByDefault("Query", "Subscription Identifier");
		administration.clickOnTabs("List");
		administration.verifyButtonIsEnabled("pageContent", "New");
			
		testStepInfo("To Stablize the application");
		administration.clickOnTabs("Query");
		clickOnButton("Ok");
		waitTime(2);
		administration.clickOnExistingRow("Subscription Identifier", newSubscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.movetobutton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		
	
		//TODO: WR-35484-MK0040.10 - Must be logged in to MBU for this one
		//TODO: WR-35484-MK0040.11 - Must be logged in to MBU for this one
		//TODO: WR-35484-MK0040.12 - Must be logged in to MBU for this one
		//WR-35484-MK0040.19 - Out of Scope: Requirement related to Report Printing.


		if(accessControl.testFailure || administration.testFailure||login_logout.testFailure) {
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
