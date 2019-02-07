package scenarios.CodeMaintenance.Department;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC015_01_General extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC015_01_General(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void department_General()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String departmentNumber = retrieve("DepartmentNumber");
		String departmentCode = retrieve("DepartmentCode");
		String departmentName = retrieve("DepartmentName");
		String inactiveDepartmentNumber = retrieve("InactiveDepartmentNumber");
		String newDepartmentName = retrieve("NewDepartmentName");
		String mbu = retrieve("MasterBusinessUnit");
		String cbu = retrieve("ChildBusinessUnit");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Department");

		//WR-35484-MK0030.08
		testStepInfo("WR-35484-MK0030.08");
		administration.verifyQueryTabByDefault("Query", "Department Number");

		//WR-35484-MK0030.07
		testStepInfo("WR-35484-MK0030.07");
		administration.verifyTabMayPresent("Query");
		administration.validateInputFieldDisplayed("Department Number");
		administration.validateInputFieldDisplayed("Department Code");
		administration.validateInputFieldDisplayed("Department  Name");
		administration.verifyButtonisDisplayed("OK");
		administration.verifyButtonisDisplayed("Clear");
		administration.validateDivCheckboxDisplayed("Active");
		administration.verifyDivCheckboxisActive("Active");

		//WR-35484-MK0030.09
		testStepInfo("WR-35484-MK0030.09");
		administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","false");
		clickOnButton("OK");
		administration.verifyTableContains("Department Number", inactiveDepartmentNumber, "CodeMaintenanceDepartmentListGridContainer");

		//WR-35484-MK0030.04
		testStepInfo("WR-35484-MK0030.04");
		clickOnConfigurationButton("New","pageContent");
		administration.verifyCurrentTab("Department");
		administration.verifyInputFieldEnabled("Department Number");
		administration.createNewInput("Department  Name",newDepartmentName,"print-view-container");
		clickOnConfigurationButton("Save","pageContent");
		clickOnTab("List");
		administration.verifyuserMayCreateRecord("CodeMaintenanceDepartmentListGridContainer", newDepartmentName,"Department  Name");
		
		//WR-35484-MK0030.05
		testStepInfo("WR-35484-MK0030.05");
		administration.clickOnExistingRow("Department  Name", newDepartmentName, "CodeMaintenanceDepartmentListGridContainer");
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");


		//WR-35484-MK0030.06
		testStepInfo("WR-35484-MK0030.06");
		administration.clickOnExistingRow("Department  Name", newDepartmentName, "CodeMaintenanceDepartmentListGridContainer");
		clickOnButton("Reactivate");
		clickOnTab("Query");
		administration.enterDatainInputBox("Department  Name", newDepartmentName, "CodeMaintenanceDepartmentListGridContainer");
		administration.clickOnInActiveCheckbox("Active");
		clickOnButton("Ok");
		administration.verifyListRecords("Active","CodeMaintenanceDepartmentListGridContainer");

		//WR-35484-MK0030.15
		testStepInfo("WR-35484-MK0030.15");
		clickOnTab("Query");
		clickOnButton("OK");
		administration.verifyCurrentTab("List");

		//WR-35484-MK0030.13
		testStepInfo("WR-35484-MK0030.13");
		administration.verifyTabMayPresent("List");
		administration.verifyGridMayPresent("CodeMaintenanceDepartmentListGridContainer");
		administration.verifyColumnHeader("Department Number", "CodeMaintenanceDepartmentListGridContainer");
		administration.verifyColumnHeader("Department Code", "CodeMaintenanceDepartmentListGridContainer");
		administration.verifyColumnHeader("Department Name", "CodeMaintenanceDepartmentListGridContainer");
		administration.verifyColumnHeader("Business Unit", "CodeMaintenanceDepartmentListGridContainer");
		administration.verifyColumnHeader("Allow Department Number to be available on the DM Viewer Query dropdown selections when the user is not logged in", "CodeMaintenanceDepartmentListGridContainer");


		//WR-35484-MK0030.10
		testStepInfo("WR-35484-MK0030.10");
		//TODO: This requirement is only for users logged in to child business unit. Not sure how best to ensure that.
		administration.verifyTableContains("Business Unit", mbu, "CodeMaintenanceDepartmentListGridContainer");
		administration.verifyTableContains("Business Unit", cbu, "CodeMaintenanceDepartmentListGridContainer");

		//WR-35484-MK0030.20
		testStepInfo("WR-35484-MK0030.20");
		administration.clickOnExistingRow("Department Number", departmentNumber, "CodeMaintenanceDepartmentListGridContainer");
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "No");



		//WR-35484-MK0030.18
		testStepInfo("WR-35484-MK0030.18");
		administration.verifyDivCheckboxState("Allow Department Number to be available on the DM Viewer Query dropdown selections when ths user is not logged in", "false");

		//WR-35484-MK0030.21
		testStepInfo("WR-35484-MK0030.21");
		//NOTE: The departmentNumber used here should have the check box on this screen unchecked since it defaults that way when creating a new record.
		//Although I don't think that matters for the duplicate message; I think only the number and Business Unit have to be identical?
		administration.enterDatainInputBox("Department Number", departmentNumber);
		administration.enterDatainInputBox("Department Code", departmentCode);
		administration.enterDatainInputBox("Department Name", departmentName);
		clickOnButton("Save");
		administration.clickonPopupButton("A duplicate record already exists. Please re-enter.", "OK");

		clickOnButton("Cancel");

		//WR-35484-MK0030.14
		testStepInfo("WR-35484-MK0030.14");
		administration.verifyTabMayPresent("Department");
		administration.clickOnTabs("Department");
		administration.verifyCurrentTab("Department");
		administration.validateInputFieldDisplayed("Department Number");
		administration.validateInputFieldDisplayed("Department Code");
		administration.validateInputFieldDisplayed("Department Name");
		administration.validateInputFieldDisplayed("Business Unit");
		administration.validateDivCheckboxDisplayed("Allow Department Number to be available on the DM Viewer Query dropdown selections when ths user is not logged in");

		//WR-35484-MK0030.16
		testStepInfo("WR-35484-MK0030.16");
		administration.verifyInputFieldEnabled("Department Code");
		//WR-35484-MK0030.17
		testStepInfo("WR-35484-MK0030.17");
		administration.verifyInputFieldEnabled("Department Name");




		//WR-35484-MK0030.01
		testStepInfo("WR-35484-MK0030.01");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Department","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Department");


		//WR-35484-MK0030.02
		testStepInfo("WR-35484-MK0030.02");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Department","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Department");
		clickOnAccessControlTab("Department");
		accessControl.verifyButtonisDisabled("New","pageContent");

		//WR-35484-MK0030.03
		testStepInfo("WR-35484-MK0030.03");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Department","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Department");
		clickOnAccessControlTab("Department");






		//TODO: WR-35484-MK0030.11 - Must be logged in to MBU for this one
		//TODO: WR-35484-MK0030.12 - Must be logged in to MBU for this one
		//WR-35484-MK0030.19 - Out of Scope: Requirement related to Report Printing.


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
