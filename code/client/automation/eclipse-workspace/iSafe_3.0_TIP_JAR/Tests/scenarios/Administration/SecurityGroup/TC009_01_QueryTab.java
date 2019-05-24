package scenarios.Administration.SecurityGroup;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;

import org.apache.commons.lang.RandomStringUtils;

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

	public void queryTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String newSecurityGroup = retrieve("CreatingNewSecurityGroup");
		String loginId = retrieve("LoginId");
	    int length = 4;
	    boolean useLetters = true;
	    boolean useNumbers = true;
	    String generatedString = RandomStringUtils.random(length, useLetters, useNumbers);
	    String generatedStringtoUpperCase = generatedString.toUpperCase();
		String masterBusinessUnit = retrieve("MasterBusinessUnit");
		String newSecurityUser = newSecurityGroup+"_"+generatedStringtoUpperCase ;
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");


		//WR-V-35484-0100.01
		testStepInfo("WR-V-35484-0100.01");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Security Group","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Security Group");


		//WR-V-35484-0100.02
		testStepInfo("WR-V-35484-0100.02");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Security Group","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Security Group");
		clickOnAccessControlTab("Security Group");
		accessControl.verifyButtonisDisabled("New", "pageContent");
		//WR-V-35484-0100.03
		testStepInfo("WR-V-35484-0100.03");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Security Group","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Security Group");
		clickOnAccessControlTab("Security Group");
		administration.enterDatainInputBox("Security Group",securityGroup);
		clickOnButton("Ok");
		administration.verifyQueryDataisSameasinListTab("Security Group", securityGroup,"acSecurityGroupGridContainer");
		
		//WR-V-35484-0100.09 & //WR-V-35484-0100.10
		testStepInfo("WR-V-35484-0100.09 & WR-V-35484-0100.010");
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Security Group");
		clickOnAccessControlTab("Security Group");
		administration.verifyQueryTabByDefault("Query", "Security Group");
		
		//WR-V-35484-0100.07
		testStepInfo("WR-V-35484-0100.07");
		administration.verifyTabMayPresent("Query");
		
		//WR-V-35484-0100.04
		testStepInfo("WR-V-35484-0100.04");
		administration.clickOnTabs("List");
		clickOnConfigurationButton("New","pageContent");
		administration.enterDatainInputBox("Security Group",newSecurityUser);	
		clickOnConfigurationButton("Save","pageContent");
		administration.verifyqueryMayAlreadyExist("Ok", "Active security group already exist.", "pageContent", "Cancel",newSecurityUser,"Security Group","Query");
		administration.clickOnTabs("Query");
		administration.enterDatainInputBox("Security Group",newSecurityUser);
		clickOnButton("Ok");
		administration.verifyQueryDataisSameasinListTab("Security Group", newSecurityUser,"acSecurityGroupGridContainer");
		administration.clickOnTabs("List");
		verifyRecordIsInserted("Security Group",newSecurityUser, "acSecurityGroupGridContainer"); 
		//WR-V-35484-0100.05
		testStepInfo("WR-V-35484-0100.05");
		administration.clickOnExistingRow("Security Group", newSecurityUser, "acSecurityGroupGridContainer");
		clickOnConfigurationButton("Delete","pageContent");
		administration.clickonPopupButton("Are you sure you wish to delete the selected record?", "Yes");
		administration.clickOnTabs("Query");
		administration.enterDatainInputBox("Security Group",newSecurityUser);
		administration.clickOnActiveCheckboxtoMakeInactive("Active");
		clickOnButton("Ok");
		administration.verifyListRecords("InActive","acSecurityGroupGridContainer"); 

		
		//WR-V-35484-0100.06
		testStepInfo("WR-V-35484-0100.06");
		administration.clickOnExistingRow("Security Group", newSecurityUser, "acSecurityGroupGridContainer");
		clickOnButton("Reactivate");
		administration.clickOnTabs("Query");
		administration.enterDatainInputBox("Security Group",newSecurityUser);
		administration.clickOnInActiveCheckboxtoMakeActive("Active");
		clickOnButton("Ok");
		administration.verifyListRecords("Active","acSecurityGroupGridContainer");

		//WR-V-35484-0100.18
		testStepInfo("WR-V-35484-0100.18");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		administration.verifyCheckboxHeaderLabel("ITAR Restrictions");
		
		//WR-V-35484-0100.19
		testStepInfo("WR-V-35484-0100.19");
		administration.verifyCheckboxisIntermediate("Allow Security Group to Use the Find Part Number Function", "mixed");
		
		//WR-V-35484-0100.20
		testStepInfo("WR-V-35484-0100.20");
		administration.verifyCheckboxisIntermediate("Allow Security Group to Use the Find Process Code Function", "mixed");
		
		//WR-V-35484-0100.21
		testStepInfo("WR-V-35484-0100.21");
		administration.verifyCheckboxHeaderLabel("Dashboard");
		
		//WR-V-35484-0100.22
		testStepInfo("WR-V-35484-0100.22");
		administration.verifyCheckboxisIntermediate("Allow user to maintain Dashboard Configuration", "mixed");
		
		//WR-V-35484-0100.23
		testStepInfo("WR-V-35484-0100.23");
		administration.verifyCheckboxHeaderLabel("General"); 
		
		//WR-V-35484-0100.24
		testStepInfo("WR-V-35484-0100.24");
		administration.verifyCheckboxisIntermediate("Allow security group to view / print attachments or Part Numbers marked as \"Proprietary\" or Export Restricted\"", "mixed");
		
		//WR-V-35484-0100.25
		testStepInfo("WR-V-35484-0100.25");
		administration.verifyCheckboxisIntermediate("Allow user to change the Issuing Agency Code and Enterprise Identifier during UID generation", "mixed");
		
		//WR-V-35484-0100.26
		testStepInfo("WR-V-35484-0100.26");
		administration.verifyCheckboxisIntermediate("Allow user to re-print a previously printed Serial Number Label", "mixed");
		
		//WR-V-35484-0100.31
		testStepInfo("WR-V-35484-0100.31");
		administration.verifyCheckboxHeaderLabel("Item Master Control");
		
		//WR-V-35484-0100.32
		testStepInfo("WR-V-35484-0100.32");
		administration.verifyCheckboxisIntermediate("Enable Part Number Control(View Only)", "mixed");
	
		//WR-V-35484-0100.33
		testStepInfo("WR-V-35484-0100.33");
		administration.verifyCheckboxisIntermediate("Allow Security Group user to Hold / Release Part Numbers", "mixed");
	
		//WR-V-35484-0100.34
		testStepInfo("WR-V-35484-0100.34");
		administration.verifyCheckboxHeaderLabel("Work Order Control");
	
		//WR-V-35484-0100.35
		testStepInfo("WR-V-35484-0100.35");
		administration.verifyCheckboxisIntermediate("Allow User to perform Repair and Work Order Close Verification", "mixed");
		
		//WR-V-35484-0100.36
		testStepInfo("WR-V-35484-0100.36");
		administration.verifyCheckboxHeaderLabel("Process/Inspections");
		
		//WR-V-35484-0100.37
		testStepInfo("WR-V-35484-0100.37");
		administration.verifyProcessCheckboxisIntermediate("AM", "mixed");
		administration.verifyProcessCheckboxisIntermediate("GT", "mixed");
		administration.verifyProcessCheckboxisIntermediate("IP", "mixed");
		administration.verifyProcessCheckboxisIntermediate("RI", "mixed");
		
		//WR-V-35484-0100.38
		testStepInfo("WR-V-35484-0100.38");
		administration.verifyCheckboxHeaderLabel("Routing Control");
		
		//WR-V-35484-0100.39
		testStepInfo("WR-V-35484-0100.39");
		administration.verifyCheckboxisIntermediate("Allow User to modify Alternate Operation checkbox on the Routing", "mixed");

		//WR-V-35484-0100.40
		testStepInfo("WR-V-35484-0100.40");
		administration.verifyActiveCheckboxisActive(" Active");
		
		//WR-V-35484-0100.111
		testStepInfo("WR-V-35484-0100.111");
		administration.verifyActiveCheckboxisActive(" Active");
		scrollToTop();
		administration.enterDatainInputBox("Security Group","");
		clickOnButton("Ok");
		administration.verifyListRecords("Active","acSecurityGroupGridContainer");
	

		//WR-V-35484-0100.08
		testStepInfo("WR-V-35484-0100.08");
		clickOnTab("Query");
		administration.enterDatainInputBox("Security Group",newSecurityUser);
		clickOnButton("Ok");
		administration.clickOnExistingRow("Security Group", newSecurityUser, "acSecurityGroupGridContainer");
		clickOnConfigurationButton("Delete","pageContent");
		administration.clickonPopupButton("Are you sure you wish to delete the selected record?", "Yes");
		clickOnTab("Query");
		administration.clickOnActiveCheckboxtoMakeInactive("Active");
		clickOnButton("Ok");
		administration.verifyListRecords("InActive","acSecurityGroupGridContainer");

		//WR-V-35484-0100.110
		testStepInfo("WR-V-35484-0100.110");
		clickOnTab("Query");
		administration.enterDatainInputBox("Security Group",securityGroup);
		administration.clickOnInActiveCheckboxtoMakeActive("Active");
		clickOnButton("Ok");
		administration.verifyQueryDataisSameasinListTab("Security Group", securityGroup,"acSecurityGroupGridContainer");

		//WR-V-35484-0100.12
		testStepInfo("WR-V-35484-0100.12");
		clickOnTab("Query");
		administration.enterDatainInputBox("Security Group","");
		administration.enterDatainInputBox("Description","Administrator\'s Security Group");
		clickOnButton("Ok");
		administration.verifyQueryDataisSameasinListTab("Security Group", securityGroup,"acSecurityGroupGridContainer");

		//WR-V-35484-0100.27
		testStepInfo("WR-V-35484-0100.27");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Business Unit");
		setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
		administration.clickOnTabs("Activation");
		setup.clickOnCheckbox("Enable Data Archiving");
		clickOnConfigurationButton("Save","pageContent");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		clickOnTab("Query");
		administration.verifyCheckboxisIntermediate("Allow viewing of archive data", "mixed");

		//WR-V-35484-0100.29
		testStepInfo("WR-V-35484-0100.29");
		administration.enterDatainInputBox("Security Group",securityGroup);
		clickOnButton("Ok");
		clickOnTab("Query");
		administration.verifyCheckboxisIntermediate("Allow user to Query Local Business Unit data from the Master Business Unit", "mixed");

		//In this we can uncheck Allow viewing of archiving data because we can further run it may conflicts
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Business Unit");
		setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
		administration.clickOnTabs("Activation");
		setup.deselectCheckbox("Enable Data Archiving");
		clickOnConfigurationButton("Save","pageContent");
/*
*/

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
