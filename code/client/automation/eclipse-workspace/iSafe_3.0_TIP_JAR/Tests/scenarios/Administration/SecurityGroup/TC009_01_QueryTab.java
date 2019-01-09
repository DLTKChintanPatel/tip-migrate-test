package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.Setup;

public class TC009_01_QueryTab extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC009_01_QueryTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}
	
	public void QueryTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String newSecurityGroup = retrieve("CreatingNewSecurityGroup");
		String newSecurityGroupDescription = retrieve("CreatingNewSecurityGroupDescription");
		String loginId = retrieve("LoginId");
		String masterBusinessUnit = retrieve("MasterBusinessUnit");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		
		//WR-V-35484-0100.01
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Security Group","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Security Group");
		
		
		//WR-V-35484-0100.02
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Security Group","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Security Group");

		//WR-V-35484-0100.03
		administration.clickOnTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Security Group","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		accessControl.clickOnConfigurationButtonAccessControl("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Security Group");
		administration.clickOnTab("Security Group");
		
		//WR-V-35484-0100.04
		administration.clickOnTab("List");
		accessControl.clickonConfigurationButton("pageContent", "New");
		administration.enterDatainInputBox("Security Group",securityGroup);	
		accessControl.clickonConfigurationButton("pageContent", "Save");
		administration.clickOnTab("List");
		administration.verifyuserMayCreateRecord("acSecurityGroupGridContainer", newSecurityGroup);
		
		//WR-V-35484-0100.05
		administration.clickOnExistingRow("Security Group", newSecurityGroup, "acSecurityGroupGridContainer");
		accessControl.clickonConfigurationButton("pageContent", "Cancel");
		clickOnTab("Query");
		administration.enterDatainInputBox("Security Group",securityGroup);
		administration.clickOnActiveCheckbox("Active");
		clickOnButton("Ok");
		administration.verifyListRecords("InActive","acSecurityGroupGridContainer");

		//WR-V-35484-0100.06
		administration.clickOnExistingRow("Security Group", newSecurityGroup, "acSecurityGroupGridContainer");
		clickOnButton("Reactivate");
		clickOnTab("Query");
		administration.enterDatainInputBox("Security Group",newSecurityGroup,"reporting");
		administration.clickOnActiveCheckbox("Active");
		clickOnButton("Ok");
		administration.verifyListRecords("Active","acSecurityGroupGridContainer");
		
		
		administration.clickOnTab("Security Group");	
		administration.verifyTabMayPresent("Query");
		administration.verifyQueryTabByDefault("Query", "Security Group");
		administration.verifyActiveCheckboxisActive(" Active");
		administration.verifyCheckboxHeaderLabel("ITAR Restrictions");
		administration.verifyCheckboxisIntermediate("Allow Security Group to Use the Part Number Function", "mixed");
		administration.verifyCheckboxisIntermediate("Allow Security Group to Use the Process Code Function", "mixed");
		administration.verifyCheckboxHeaderLabel("Dashboard");
		administration.verifyCheckboxisIntermediate("Allow user to maintain Dashboard Configuration", "mixed");
		administration.verifyCheckboxHeaderLabel("General");
		administration.verifyCheckboxisIntermediate("Allow security group to view / print attachments or Part Numbers marked as \"Proprietary\" or Export Restricted\"", "mixed");
		administration.verifyCheckboxisIntermediate("Allow user to change the Issuing Agency Code and Enterprise Identifier during UID generation", "mixed");
		administration.verifyCheckboxisIntermediate("Allow user to re-print a previously printed Serial Number Label", "mixed");
		

		
		
		administration.verifyCheckboxisIntermediate("Allow viewing of archive data", "mixed");
		administration.verifyCheckboxisIntermediate("Allow user to Query Local Business Unit data from the Master Business Unit", "mixed");
		administration.verifyCheckboxHeaderLabel("Item Master Control");
		administration.verifyCheckboxisIntermediate("Enable Part Number Control(View Only)", "mixed");
		administration.verifyCheckboxisIntermediate("Allow Security Group user to Hold / Release Part Numbers", "mixed");
		administration.verifyCheckboxHeaderLabel("Work Order Control");
		administration.verifyCheckboxisIntermediate("Allow User to perform Repair and Work Order Close Verification", "mixed");
		administration.verifyCheckboxisIntermediate("Limit user to current operation", "mixed");
		administration.verifyCheckboxHeaderLabel("Process/Inspections");
		administration.verifyProcessCheckboxisIntermediate("AM", "mixed");
		administration.verifyProcessCheckboxisIntermediate("GT", "mixed");
		administration.verifyProcessCheckboxisIntermediate("IP", "mixed");
		administration.verifyProcessCheckboxisIntermediate("RI", "mixed");
		administration.verifyCheckboxHeaderLabel("Routing Control");
		administration.verifyCheckboxisIntermediate("Allow User to modify Alternate Operation checkbox on the Routing", "mixed");
		clickOnButton("Ok");
		administration.verifyListRecords("Active","acSecurityGroupGridContainer");
		clickOnTab("Query");
		administration.clickOnActiveCheckbox("Active");
		clickOnButton("Ok");
		administration.verifyListRecords("InActive","acSecurityGroupGridContainer");
		clickOnTab("Query");
		administration.enterDatainInputBox("Security Group",securityGroup);
		clickOnButton("Ok");
		administration.verifyQueryDataisSameasinListTab("Security Group", securityGroup);
		clickOnTab("Query");
		administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		administration.verifyQueryDataisSameasinListTab("Security Group", securityGroup);

		//WR-V-35484-0100.27
		clickOnSideTab("Access Control");
		administration.clickOnTab("Business Unit");
		setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
		administration.clickOnTabs("Activation");
		setup.clickOnCheckbox("Enable Data Archiving");
		accessControl.clickonConfigurationButton("pageContent","Save");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Security Group");
		clickOnTab("Query");
		administration.verifyCheckboxisIntermediate("Allow viewing of archive data", "mixed");

		//WR-V-35484-0100.29
		administration.enterDatainInputBox("Security Group",securityGroup);
		clickOnButton("Ok");
		clickOnTab("Query");
		administration.verifyCheckboxisIntermediate("Allow user to Query Local Business Unit data from the Master Business Unit", "mixed");

		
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
