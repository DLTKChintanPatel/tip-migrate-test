package scenarios.CodeMaintenance.SubscriptionIdentifier;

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
		String inactiveSubscriptionIdentifier = retrieve("InactiveSubscriptionIdentifier");
		String mbu = retrieve("MasterBusinessUnit");
		String cbu = retrieve("ChildBusinessUnit");
		clickOnSideTab("Access Control");
		//clickOnAccessControlTab("Subscription Identifier");
		
		//WR-35484-MK0040.01
		testStepInfo("WR-35484-MK0040.01");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		waitTime(3);
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Subscription Identifier","tab_identification","Form");
		waitTime(3);
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		waitTime(3);
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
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
		waitTime(3);
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Subscription Identifier","tab_identification","Form");
		waitTime(3);
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		waitTime(3);
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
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
		waitTime(3);
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		waitTime(3);
		accessControl.selectDropdownMenuItemAccessValue("AC");
		waitTime(3);
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Subscription Identifier","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Subscription Identifier");
		clickOnAccessControlTab("Subscription Identifier");
		administration.verifyQueryTabByDefault("Query", "Subscription Identifier");
		
		//WR-35484-MK0040.04
		testStepInfo("WR-35484-MK0040.04");
		clickOnConfigurationButton("New","pageContent");
		administration.verifyCurrentTab("Subscription Identifier");
		administration.verifyInputFieldEnabled("Subscription Identifier");
		//administration.validateInputFieldContains("Subscription Identifier", "INDIUM");
		administration.validateSubscriptionIdentifier("Subscription Identifier", "INDIUM");
		administration.validateSubscriptionIdentifier("Description", "INDIUM");
		//administration.clickOnDivCheckbox("TIP Default");
		clickOnConfigurationButton("Save","pageContent");
		administration.clickonPopupButton("A duplicate record exists. Please re-enter.", "Ok");
		clickOnConfigurationButton("Cancel","pageContent");
		clickOnTab("Query");
		//administration.clickOnDivCheckbox("Active");
		administration.clickok("Ok");
		clickOnTab("List");
		administration.verifyuserMayCreateRecord("CodeMaintenanceSubscriptionIdentifierGridContainer", "INDIUM","Subscription Identifier");
		
		//WR-35484-MK0040.20
		testStepInfo("WR-35484-MK0040.20");
		administration.clickOnExistingRow("Subscription Identifier", "INDIUM", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.movetobutton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "No");
		
		
		//WR-35484-MK0040.05
		testStepInfo("WR-35484-MK0040.05");
		administration.clickOnExistingRow("Subscription Identifier", "INDIUM", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.movetobutton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		
		
		//WR-35484-MK0040.09
		testStepInfo("WR-35484-MK0040.09");
		clickOnTab("Query");
		administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","false");
		administration.clickok("Ok");
		administration.verifyTableContains("Subscription Identifier", "INDIUM", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		
		
		//WR-35484-MK0040.06
		testStepInfo("WR-35484-MK0040.06");
		administration.clickOnExistingRow("Subscription Identifier", "INDIUM", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		scrollToTop();
		scrollToTop();
		administration.clickOnButton("Reactivate");
		clickOnTab("Query");
		//clickOnButton("Reactivate"); //TODO: find out name of button; don't see it anywhere presently		
		//Go back to query tab and reset check box to active for future test steps:
		administration.clickOnActiveCheckboxI1("Active");
		administration.clickok("Ok");
		/*administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","true");*/
		administration.verifyuserMayCreateRecord("CodeMaintenanceSubscriptionIdentifierGridContainer", "INDIUM", "Subscription Identifier");		
		//administration.verifyListRecords("INDIUM","CodeMaintenanceSubscriptionIdentifierGridContainer");
	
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
		

		/*//WR-35484-MK0040.10
		//TODO: This requirement is only for users logged in to child business unit. Not sure how best to ensure that.
		administration.verifyTableContains("Business Unit", mbu, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyTableContains("Business Unit", cbu, "CodeMaintenanceSubscriptionIdentifierGridContainer");*/

		//WR-35484-MK0040.13
		testStepInfo("WR-35484-MK0040.13");
		administration.verifyTabMayPresent("List");
		administration.clickOnTabs("List");
		administration.verifyGridMayPresent("CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyColumnHeader("Subscription Identifier", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyColumnHeader("Description", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyColumnHeader("TIP Default", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyColumnHeader("Business Unit", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.clickOnExistingRow("Subscription Identifier", "INDIUM", "CodeMaintenanceSubscriptionIdentifierGridContainer");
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
		/*clickOnButton("OK");
		administration.verifyCurrentTab("List");*/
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
		administration.enterDatainInputBox("Subscription Identifier", "INDIUM");
		administration.enterDatainInputBox("Description", "INDIUM");
		clickOnConfigurationButton("Save","pageContent");
		administration.clickonPopupButton("A duplicate record exists. Please re-enter.", "Ok");
	//	administration.enterDatainInputBox("Subscription Identifier", subscriptionIdentifier);
	//	administration.enterDatainInputBox("Description", description);
	//	clickOnButton("Save");
		//administration.clickonPopupButton("A duplicate record already exists. Please re-enter.", "Ok");		
		//clickOnButton("Cancel");
		
	

		
	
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
