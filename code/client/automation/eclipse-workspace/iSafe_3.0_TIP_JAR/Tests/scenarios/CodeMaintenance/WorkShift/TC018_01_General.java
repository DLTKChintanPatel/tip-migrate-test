package scenarios.CodeMaintenance.WorkShift;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC018_01_General extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC018_01_General(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void WorkShift_General()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String workShift = retrieve("WorkShift");
		String description = retrieve("Description");
		String inactiveWorkShift = retrieve("InactiveWorkShift");
		String mbu = retrieve("MasterBusinessUnit");
		String cbu = retrieve("ChildBusinessUnit");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Work Shift");
		
		//WR-35484-MK0060.08
		administration.verifyCurrentTab("Query");
//		administration.verifyQueryTabByDefault("Query", "Work Shift");

		//WR-35484-MK0060.07
		administration.verifyTabMayPresent("Query");
		administration.validateInputFieldDisplayed("Work Shift");
		administration.validateInputFieldDisplayed("Description");
		administration.verifyButtonisDisplayed("OK");
		administration.verifyButtonisDisplayed("Clear");
		administration.validateDivCheckboxDisplayed("Active");
		administration.verifyDivCheckboxisActive("Active");

		//WR-35484-MK0060.09
		administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","false");
		clickOnButton("OK");
		administration.verifyTableContains("Work Shift", inactiveWorkShift, "CodeMaintenanceWorkShiftGridContainer");
		
		//WR-35484-MK0060.06
		administration.clickOnExistingRow("Work Shift", inactiveWorkShift, "CodeMaintenanceWorkShiftGridContainer");
		clickOnButton("Reactivate"); //TODO: find out name of button; don't see it anywhere presently
		
		//Go back to query tab and reset check box to active for future test steps:
		administration.clickOnTabs("Query");
		administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","true");
		
		//WR-35484-MK0060.15
		clickOnButton("OK");
		administration.verifyCurrentTab("List");
		
		//WR-35484-MK0060.13
		administration.verifyTabMayPresent("List");
		administration.verifyGridMayPresent("CodeMaintenanceWorkShiftGridContainer");
		administration.verifyColumnHeader("Work Shift", "CodeMaintenanceWorkShiftGridContainer");
		administration.verifyColumnHeader("Description", "CodeMaintenanceWorkShiftGridContainer");
		administration.verifyColumnHeader("Business Unit", "CodeMaintenanceWorkShiftGridContainer");
		
		//WR-35484-MK0060.10
		//TODO: This requirement is only for users logged in to child business unit. Not sure how best to ensure that.
		administration.verifyTableContains("Business Unit", mbu, "CodeMaintenanceWorkShiftGridContainer");
		administration.verifyTableContains("Business Unit", cbu, "CodeMaintenanceWorkShiftGridContainer");

		//WR-35484-MK0060.19
		administration.clickOnExistingRow("Work Shift", workShift, "CodeMaintenanceWorkShiftGridContainer");
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "No");
		
		//WR-35484-MK0060.05
		administration.clickOnExistingRow("Work Shift", inactiveWorkShift, "CodeMaintenanceWorkShiftGridContainer");
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		
		//WR-35484-MK0060.04
		clickOnButton("New");
		administration.verifyCurrentTab("Work Shift");
		administration.verifyInputFieldEnabled("Work Shift");
		administration.validateInputFieldContains("Work Shift", "");
		
		
		//WR-35484-MK0060.20
		administration.enterDatainInputBox("Work Shift", workShift);
		administration.enterDatainInputBox("Description", description);
		clickOnButton("Save");
		administration.clickonPopupButton("A duplicate record already exists. Please re-enter.", "OK");
		
		clickOnButton("Cancel");
		
		//WR-35484-MK0060.14
		administration.verifyTabMayPresent("Work Shift");
		administration.clickOnTabs("Work Shift");
		administration.verifyCurrentTab("Work Shift");
		administration.validateInputFieldDisplayed("Work Shift");
		administration.validateInputFieldDisplayed("Description");
		administration.validateInputFieldDisplayed("Business Unit");

		//WR-35484-MK0060.16
		administration.verifyInputFieldEnabled("Description");


		//WR-35484-MK0060.01
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Work Shift","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Work Shift");
		
		
		//WR-35484-MK0060.02
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Work Shift","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Work Shift");

		//WR-35484-MK0060.03
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Work Shift","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Work Shift");
		administration.clickOnTab("Work Shift");

		
		//TODO: WR-35484-MK0060.11 - Must be logged in to MBU for this one
		//TODO: WR-35484-MK0060.12 - Must be logged in to MBU for this one
		//WR-35484-MK0060.17 - Out of Scope: No such field exists in Legacy. This appears to be a copied and pasted requirement from the Subscription Identifier section.
		//WR-35484-MK0060.18 - Out of Scope: Requirement related to Report Printing.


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
