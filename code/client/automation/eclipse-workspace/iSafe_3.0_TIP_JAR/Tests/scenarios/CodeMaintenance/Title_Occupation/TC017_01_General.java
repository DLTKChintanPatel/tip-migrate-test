package scenarios.CodeMaintenance.Title_Occupation;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC017_01_General extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC017_01_General(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void Title_Occupation_General()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String title_Occupation = retrieve("Title_Occupation");
		String description = retrieve("Description");
		String inactiveTitle_Occupation = retrieve("InactiveTitle_Occupation");
		String mbu = retrieve("MasterBusinessUnit");
		String cbu = retrieve("ChildBusinessUnit");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Title / Occupation");
		
		//WR-35484-MK0050.08
		administration.verifyCurrentTab("Query");
//		administration.verifyQueryTabByDefault("Query", "Title / Occupation");

		//WR-35484-MK0050.07
		administration.verifyTabMayPresent("Query");
		administration.validateInputFieldDisplayed("Title / Occupation");
		administration.validateInputFieldDisplayed("Description");
		administration.verifyButtonisDisplayed("OK");
		administration.verifyButtonisDisplayed("Clear");
		administration.validateDivCheckboxDisplayed("Active");
		administration.verifyDivCheckboxisActive("Active");

		//WR-35484-MK0050.09
		administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","false");
		clickOnButton("OK");
		administration.verifyTableContains("Title / Occupation", inactiveTitle_Occupation, "specificInstructionListGridContainer");
		
		//WR-35484-MK0050.06
		administration.clickOnExistingRow("Title / Occupation", inactiveTitle_Occupation, "specificInstructionListGridContainer");
		clickOnButton("Reactivate"); //TODO: find out name of button; don't see it anywhere presently
		
		//Go back to query tab and reset check box to active for future test steps:
		administration.clickOnTabs("Query");
		administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","true");
		
		//WR-35484-MK0050.15
		clickOnButton("OK");
		administration.verifyCurrentTab("List");
		
		//WR-35484-MK0050.13
		administration.verifyTabMayPresent("List");
		administration.verifyGridMayPresent("specificInstructionListGridContainer");
		administration.verifyColumnHeader("Title / Occupation", "specificInstructionListGridContainer");
		administration.verifyColumnHeader("Description", "specificInstructionListGridContainer");
		administration.verifyColumnHeader("Business Unit", "specificInstructionListGridContainer");
		
		//WR-35484-MK0050.10
		//TODO: This requirement is only for users logged in to child business unit. Not sure how best to ensure that.
		administration.verifyTableContains("Business Unit", mbu, "specificInstructionListGridContainer");
		administration.verifyTableContains("Business Unit", cbu, "specificInstructionListGridContainer");

		//WR-35484-MK0050.19
		administration.clickOnExistingRow("Title / Occupation", title_Occupation, "specificInstructionListGridContainer");
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "No");
		
		//WR-35484-MK0050.05
		administration.clickOnExistingRow("Title / Occupation", inactiveTitle_Occupation, "specificInstructionListGridContainer");
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		
		//WR-35484-MK0050.04
		clickOnButton("New");
		administration.verifyCurrentTab("Title / Occupation");
		administration.verifyInputFieldEnabled("Title / Occupation");
		administration.validateInputFieldContains("Title / Occupation", "");
		
		
		//WR-35484-MK0050.20
		administration.enterDatainInputBox("Title / Occupation", title_Occupation);
		administration.enterDatainInputBox("Description", description);
		clickOnButton("Save");
		administration.clickonPopupButton("A duplicate record already exists. Please re-enter.", "OK");
		
		clickOnButton("Cancel");
		
		//WR-35484-MK0050.14
		administration.verifyTabMayPresent("Title / Occupation");
		administration.clickOnTabs("Title / Occupation");
		administration.verifyCurrentTab("Title / Occupation");
		administration.validateInputFieldDisplayed("Title / Occupation");
		administration.validateInputFieldDisplayed("Description");
		administration.validateInputFieldDisplayed("Business Unit");

		//WR-35484-MK0050.16
		administration.verifyInputFieldEnabled("Description");


		//WR-35484-MK0050.01
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Title / Occupation","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Title / Occupation");
		
		
		//WR-35484-MK0050.02
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Title / Occupation","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Title / Occupation");

		//WR-35484-MK0050.03
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Title / Occupation","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Title / Occupation");
		administration.clickOnTab("Title / Occupation");

		
		//TODO: WR-35484-MK0050.11 - Must be logged in to MBU for this one
		//TODO: WR-35484-MK0050.12 - Must be logged in to MBU for this one
		//WR-35484-MK0050.17 - Out of Scope: No such field exists in Legacy. This appears to be a copied and pasted requirement from the Subscription Identifier section.
		//WR-35484-MK0050.18 - Out of Scope: Requirement related to Report Printing.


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
