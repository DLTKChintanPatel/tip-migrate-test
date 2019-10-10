package scenarios.CodeMaintenance.SubscriptionIdentifier;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.ReceivingInspectionModule.ReceivingInspection;

public class TC016_01_General extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	ReceivingInspection receivingInspection;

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
		receivingInspection = new ReceivingInspection(obj);
		int iteration = 1;

		String loginId = retrieve("LoginId");
		String subscriptionIdentifier = retrieve("SubscriptionIdentifier");
		String description = retrieve("Description");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails("Login ID", loginId);
		administration.clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Subscription Identifier");

		//WR-35484-MK0040.04
		testStepInfo("WR-35484-MK0040.04");
		setValueInSpecificField("print-view-container", "Subscription Identifier", subscriptionIdentifier, false);
		clickOnConfigurationButton("Ok","print-view-container");
		if(verifyGridIsEmpty("CodeMaintenanceSubscriptionIdentifierGridContainer")) {
			clickOnTab("Query");
			setValueInSpecificField("print-view-container", "Subscription Identifier", subscriptionIdentifier, false);
			receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", false);
			clickOnConfigurationButton("Ok","print-view-container");
			if(verifyGridIsEmpty("CodeMaintenanceSubscriptionIdentifierGridContainer")){
				iteration = 2;
			}else{
				administration.clickOnButtonTitle("Reactivate");
			}
		}
		for(int i=1; i<=iteration; i++) {
			clickOnConfigurationButton("New", "pageContent");
			administration.verifyCurrentTab("Subscription Identifier");
			administration.validateSubscriptionIdentifier("Subscription Identifier", subscriptionIdentifier);
			administration.validateSubscriptionIdentifier("Description", description);
			clickOnConfigurationButton("Save", "pageContent");
		}
		administration.verifyDataisAlreadyCreated("Country Code","A duplicate record exists. Please re-enter.","A duplicate inactive record already exists in the database. Please re-enter.", "Ok", subscriptionIdentifier);
		clickOnConfigurationButton("Cancel","pageContent");
		clickOnTab("Query");
		administration.clickok("Ok");
		clickOnTab("List");
		filterGridColumn("Subscription Identifier", subscriptionIdentifier);
		administration.verifyuserMayCreateRecord("CodeMaintenanceSubscriptionIdentifierGridContainer", subscriptionIdentifier,"Subscription Identifier");
		
		//WR-35484-MK0040.20
		testStepInfo("WR-35484-MK0040.20");
		administration.clickOnExistingRow("Subscription Identifier", subscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.movetobutton("Delete");
		administration.clickonPopupButton("Delete Record?", "No");
		administration.verifyTableContains("Subscription Identifier", subscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");

		//WR-35484-MK0040.05
		testStepInfo("WR-35484-MK0040.05");
		administration.clickOnExistingRow("Subscription Identifier", subscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.movetobutton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");

		//WR-35484-MK0040.09
		testStepInfo("WR-35484-MK0040.09");
		clickOnTab("Query");
		administration.clickOnCountryCodeActiveCheckboxtoMakeInactive("Active");
		administration.clickok("Ok");
		filterGridColumn("Subscription Identifier", subscriptionIdentifier);
		administration.verifyTableContains("Subscription Identifier", subscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");

		//WR-35484-MK0040.06
		testStepInfo("WR-35484-MK0040.06");
		administration.clickOnExistingRow("Subscription Identifier", subscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		scrollToTop();
		scrollToTop();
		administration.clickOnButton("Reactivate");
		clickOnTab("Query");
		administration.clickOnCountryCodeInActiveCheckboxtoMakeActive("Active");
		administration.clickok("Ok");
		filterGridColumn("Subscription Identifier", subscriptionIdentifier);
		administration.verifyuserMayCreateRecord("CodeMaintenanceSubscriptionIdentifierGridContainer", subscriptionIdentifier, "Subscription Identifier");
	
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
		administration.clickOnExistingRow("Subscription Identifier", subscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		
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
		administration.enterDatainInputBox("Subscription Identifier", subscriptionIdentifier);
		administration.enterDatainInputBox("Description", description);
		clickOnConfigurationButton("Save","pageContent");
		administration.clickonPopupButton("A duplicate record exists. Please re-enter.", "Ok");
		clickOnConfigurationButton("Cancel","pageContent");

		//WR-35484-MK0040.01
		testStepInfo("WR-35484-MK0040.01");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		filterGridColumn("Security Group", "SUPERUSER");
		accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		clickOnTab("Menu Item Access");
		administration.selectMenuItemProcessAccessType("Access Type", "Subscription Identifier","Form","N");
		clickOnAccessControlButton("Save","tab_identification");

		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "ENGINEER");
		accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		clickOnTab("Menu Item Access");
		administration.selectMenuItemProcessAccessType("Access Type", "Subscription Identifier","Form","N");
		clickOnAccessControlButton("Save","tab_identification");

		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Subscription Identifier");

		//WR-35484-MK0040.02
		testStepInfo("WR-35484-MK0040.02");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		filterGridColumn("Security Group", "SUPERUSER");
		accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		clickOnTab("Menu Item Access");
		administration.selectMenuItemProcessAccessType("Access Type", "Subscription Identifier","Form","V");
		clickOnAccessControlButton("Save","tab_identification");

		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "ENGINEER");
		accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		clickOnTab("Menu Item Access");
		administration.selectMenuItemProcessAccessType("Access Type", "Subscription Identifier","Form","V");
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
		accessControl.selectDropdownMenuItemAccessValue("AC");
		filterGridColumn("Security Group", "SUPERUSER");
		accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		clickOnTab("Menu Item Access");
		administration.selectMenuItemProcessAccessType("Access Type", "Subscription Identifier","Form","E");
		accessControl.SelectValueFromDropdownMenuItemAccess("E");
		clickOnButton("Default All");
		clickOnAccessControlButton("Save","tab_identification");
		clickOnAccessControlButton("Save","tab_identification");

		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "ENGINEER");
		accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		clickOnTab("Menu Item Access");
		administration.selectMenuItemProcessAccessType("Access Type", "Subscription Identifier","Form","E");
		accessControl.SelectValueFromDropdownMenuItemAccess("E");
		clickOnButton("Default All");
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
		administration.clickOnExistingRow("Subscription Identifier", subscriptionIdentifier, "CodeMaintenanceSubscriptionIdentifierGridContainer");
		administration.movetobutton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");

		//TODO: WR-35484-MK0040.10 - Must be logged in to MBU for this one
		//TODO: WR-35484-MK0040.11 - Must be logged in to MBU for this one
		//TODO: WR-35484-MK0040.12 - Must be logged in to MBU for this one
		//WR-35484-MK0040.19 - Out of Scope: Requirement related to Report Printing.

		if(accessControl.testFailure || administration.testFailure || receivingInspection.testFailure) {
			this.testFailure = true;
		}
	}
}
