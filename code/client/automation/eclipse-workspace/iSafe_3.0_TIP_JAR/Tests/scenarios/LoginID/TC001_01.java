package scenarios.LoginID;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC001_01 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC001_01(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void ApprovalGroup_AM()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String bu = retrieve("BU");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		
		//WR-V-35484-0001.01
		//WR-V-35484-0001.21
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Form View","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Login ID");
		
		
		//WR-V-35484-0001.03
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Form View","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Login ID");

		//WR-V-35484-0001.02
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Form View","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Approval Group");
		clickOnTab("Login ID");	
		administration.verifyInputFieldisDisplayed("Login ID");
		
		
		//WR-V-35484-0001.09
		//TODO: Verify that this test is accurate; it seems that even if the setting this is tested is NOT set to "Full Access", the user can still edit the whole page on the Logins tab
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Form View","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		clickOnButton("Module Setup");
		//If needed, the Div element ID for the modal window that appears here is: accessControlModule
		clickOnRadioButton("Full Access");
		clickOnButton("Ok");
		administration.clickOnApprovalGroupFindFormRadioButton("Full Access");
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Approval Group");
		clickOnTab("Login ID");	
		clickOnButton("Ok");
		administration.clickOnExistingRow("Default Business Unit", bu, "accessControlLoginIdListGridContainer");
		clickOnTab("Logins");
		administration.verifyInputFieldEnabled("Email");
		clickOnButton("Cancel");
		//WR-V-35484-0001.10
		//TODO: Verify this test is accurate; may need to check a different field
		clickOnTab("Current Business Unit");
		administration.verifyInputFieldEnabled("Title / Occupation");
		//WR-V-35484-0001.12
		clickOnTab("Project Access");
		administration.verifyInputFieldEnabled("Project Access");
		//WR-V-35484-0001.13
		clickOnTab("Security Group List");
		administration.verifyButtonIsEnabled("reporting", "New");
		clickOnButton("Cancel");
		//WR-V-35484-0001.17
		clickOnTab("Supplier Access");
		administration.verifyButtonIsEnabled("reporting", "New");
		
		//WR-V-35484-0001.18
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Form View","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		clickOnButton("Module Setup");
		//If needed, the Div element ID for the modal window that appears here is: accessControlModule
		clickOnRadioButton("Full Access");
		clickOnButton("Ok");
		administration.clickOnApprovalGroupFindFormRadioButton("Limited to \"User Control\" Group Box Only");
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Approval Group");
		clickOnTab("Login ID");	
		clickOnButton("Ok");
		administration.clickOnExistingRow("Default Business Unit", bu, "accessControlLoginIdListGridContainer");
		clickOnTab("Project Access");
		administration.verifyButtonIsEnabled("reporting", "New");
		//WR-V-35484-0001.19
		clickOnTab("Security Group List");
		administration.verifyButtonIsEnabled("reporting", "New");
		
		//WR-V-35484-0001.22
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Current Business Unit","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.verifyTabisNotPresent("Current Business Unit");
		
		
		//WR-V-35484-0001.04
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Current Business Unit","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.verifyTabPresent("Current Business Unit");

		
		//WR-V-35484-0001.23
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Supplier Access","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.verifyTabisNotPresent("Supplier Access");
		
		//WR-V-35484-0001.05
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Supplier Access","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.verifyTabPresent("Supplier Access");

		
		//WR-V-35484-0001.24
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Project Access","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.verifyTabisNotPresent("Project Access");
		
		//WR-V-35484-0001.06
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Project Access","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.verifyTabPresent("Project Access");

		
		//WR-V-35484-0001.25
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Security Groups","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.verifyTabisNotPresent("Security Group List");

		
		//WR-V-35484-0001.07
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Security Groups","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.verifyTabPresent("Security Group List");

		
		//WR-V-35484-0001.26
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Export License","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.verifyTabisNotPresent("Export License List");

		//WR-V-35484-0001.08
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Export License","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.verifyTabPresent("Export License List");

		
		administration.clickOnTab("Approval Group");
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
