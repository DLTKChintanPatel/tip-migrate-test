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


	public void SubscriptionIdentifier_General()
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
		administration.clickOnTab("Subscription Identifier");
		
		//WR-35484-MK0040.08
		administration.verifyQueryTabByDefault("Query", "Subscription Identifier");

		//WR-35484-MK0040.07
		administration.verifyTabMayPresent("Query");
		administration.validateInputFieldDisplayed("Subscription Identifier");
		administration.validateInputFieldDisplayed("Description");
		administration.verifyButtonisDisplayed("OK");
		administration.verifyButtonisDisplayed("Clear");
		administration.validateDivCheckboxDisplayed("Active");
		administration.verifyDivCheckboxisActive("Active");

		//WR-35484-MK0040.09
		administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","false");
		clickOnButton("OK");
		administration.verifyTableContains("Subscription Identifier", inactiveSubscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		
		//WR-35484-MK0040.06
		administration.clickOnExistingRow("Subscription Identifier", inactiveSubscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		clickOnButton("Reactivate"); //TODO: find out name of button; don't see it anywhere presently
		
		//Go back to query tab and reset check box to active for future test steps:
		administration.clickOnTabs("Query");
		administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","true");
		
		//WR-35484-MK0040.15
		clickOnButton("OK");
		administration.verifyCurrentTab("List");
		
		//WR-35484-MK0040.13
		administration.verifyTabMayPresent("List");
		administration.verifyGridMayPresent("CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyColumnHeader("Subscription Identifier", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyColumnHeader("Description", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyColumnHeader("TIP Default", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyColumnHeader("Business Unit", "CodeMaintenanceSubscriptionIdentifierGridContainer");
		
		//WR-35484-MK0040.10
		//TODO: This requirement is only for users logged in to child business unit. Not sure how best to ensure that.
		administration.verifyTableContains("Business Unit", mbu, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.verifyTableContains("Business Unit", cbu, "CodeMaintenanceSubscriptionIdentifierGridContainer");

		//WR-35484-MK0040.20
		administration.clickOnExistingRow("Subscription Identifier", subscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "No");
		
		//WR-35484-MK0040.05
		administration.clickOnExistingRow("Subscription Identifier", inactiveSubscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		
		//WR-35484-MK0040.04
		clickOnButton("New");
		administration.verifyCurrentTab("Subscription Identifier");
		administration.verifyInputFieldEnabled("Subscription Identifier");
		administration.validateInputFieldContains("Subscription Identifier", "");
		
		//WR-35484-MK0040.18
		administration.verifyDivCheckboxState("TIP Default", "false");
		
		//WR-35484-MK0040.21
		//NOTE: The subscriptionIdentifier used here should have the check box on this screen unchecked since it defaults that way when creating a new record.
		//Although I don't think that matters for the duplicate message; I think only the identifier and Business Unit have to be identical?
		administration.enterDatainInputBox("Subscription Identifier", subscriptionIdentifier);
		administration.enterDatainInputBox("Description", description);
		clickOnButton("Save");
		administration.clickonPopupButton("A duplicate record already exists. Please re-enter.", "OK");
		
		clickOnButton("Cancel");
		
		//WR-35484-MK0040.14
		administration.verifyTabMayPresent("Subscription Identifier");
		administration.clickOnTabs("Subscription Identifier");
		administration.verifyCurrentTab("Subscription Identifier");
		administration.validateInputFieldDisplayed("Subscription Identifier");
		administration.validateInputFieldDisplayed("Description");
		administration.validateInputFieldDisplayed("Business Unit");
		administration.validateDivCheckboxDisplayed("TIP Default");

		//WR-35484-MK0040.17
		administration.verifyInputFieldEnabled("Description");

		//WR-35484-MK0040.01
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Subscription Identifier","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Subscription Identifier");
		
		
		//WR-35484-MK0040.02
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Subscription Identifier","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Subscription Identifier");

		//WR-35484-MK0040.03
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Subscription Identifier","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Subscription Identifier");
		administration.clickOnTab("Subscription Identifier");
		
		//TODO: WR-35484-MK0040.11 - Must be logged in to MBU for this one
		//TODO: WR-35484-MK0040.12 - Must be logged in to MBU for this one
		//WR-35484-MK0040.19 - Out of Scope: Requirement related to Report Printing.


		if(accessControl.testFailure || administration.testFailure) {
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
