package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;

public class TC009_03_SecurityView extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Setup setup;

	public TC009_03_SecurityView(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void securityViewTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);

		String masterBusinessUnit = retrieve("MasterBusinessUnit");
		String val=retrieve("value");
		String val1=retrieve("value1");
		String securityGroup, securityGroupDescription;

		clickOnSideTab(GOR.accessControlMenu);
		clickOnAccessControlTab(GOR.loginIDSubMenu);
		accessControl.enterQueryDetails(AccessControl.loginIdFieldName, getConfigProperty("UserName"));
		clickOnButton(AccessControl.loginIdOkButton);
		clickOnTab(AccessControl.securityGroupListTab);
		securityGroup = getGridColumnValue(AccessControl.loginIdSecurityGroupListGridContainer, AccessControl.loginIdSecurityGroupColumn);
		securityGroupDescription = getGridColumnValue(AccessControl.loginIdSecurityGroupListGridContainer, AccessControl.loginIdSecurityGroupDescriptionColumn);

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		administration.enterDatainInputBox("Security Group",securityGroup);
		clickOnButton("Ok");
		//WR-V-35484-0110.01
		testStepInfo("WR-V-35484-0110.01");
		clickOnTab("Security View");
		administration.verifyTabMayPresent("Security View");
		//WR-V-35484-0110.02
		testStepInfo("WR-V-35484-0110.02");
		administration.verifyScreenHeaderData("col-md-4", securityGroup);
		//WR-V-35484-0110.03
		testStepInfo("WR-V-35484-0110.03");
		administration.verifyScreenHeaderData("col-md-6", securityGroupDescription);
		//WR-V-35484-0110.04
		testStepInfo("WR-V-35484-0110.04");
		administration.verifyCheckboxHeaderLabel("ITAR Restrictions");
		//WR-V-35484-0110.05
		testStepInfo("WR-V-35484-0110.05");
		administration.verifyCheckboxDefaultingtoTrue("Allow Security Group to Use the Find Part Number Function");
		//WR-V-35484-0110.06
		testStepInfo("WR-V-35484-0110.06");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow Security Group to Use the Find Part Number Function");
		//WR-V-35484-0110.07
		testStepInfo("WR-V-35484-0110.07");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow Security Group to Use the Find Part Number Function");
		//WR-V-35484-0110.08
		testStepInfo("WR-V-35484-0110.08");
		administration.verifyCheckboxDefaultingtoTrue("Allow Security Group to Use the Find Process Code Function");
		//WR-V-35484-0110.09
		testStepInfo("WR-V-35484-0110.09");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow Security Group to Use the Find Process Code Function");
		//WR-V-35484-0110.10
		testStepInfo("WR-V-35484-0110.10");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow Security Group to Use the Find Process Code Function");
		//WR-V-35484-0110.11
		testStepInfo("WR-V-35484-0110.11");
		administration.verifyCheckboxHeaderLabel("Dashboard");
		//WR-V-35484-0110.12
		testStepInfo("WR-V-35484-0110.12");
		administration.verifyCheckboxDefaultingtoFalse("Allow user to maintain Dashboard Configuration");
		//WR-V-35484-0110.13
		testStepInfo("WR-V-35484-0110.13");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to maintain Dashboard Configuration");
		//WR-V-35484-0110.14
		testStepInfo("WR-V-35484-0110.14");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to maintain Dashboard Configuration");
		//WR-V-35484-0110.15
		testStepInfo("WR-V-35484-0110.15");
		administration.verifyCheckboxHeaderLabel("General");
		//WR-V-35484-0110.16
		testStepInfo("WR-V-35484-0110.16");
		administration.verifyCheckboxDefaultingtoFalse(val);
		//WR-V-35484-0110.17
		testStepInfo("WR-V-35484-0110.17");
		administration.verifyUserMayAllowtoChangeCheckboxOption(val);
		//WR-V-35484-0110.18
		testStepInfo("WR-V-35484-0110.18");
		administration.verifyUserMayAllowtoChangeCheckboxOption(val);
		//WR-V-35484-0110.19
		testStepInfo("WR-V-35484-0110.19");
		administration.verifyCheckboxDefaultingtoFalse("Allow user to change the Issuing Agency Code and Enterprise Identifier during UID generation");
		//WR-V-35484-0110.20
		testStepInfo("WR-V-35484-0110.20");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to change the Issuing Agency Code and Enterprise Identifier during UID generation");
		//WR-V-35484-0110.21
		testStepInfo("WR-V-35484-0110.21");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to change the Issuing Agency Code and Enterprise Identifier during UID generation");
		//WR-V-35484-0110.22
		testStepInfo("WR-V-35484-0110.22");
		administration.verifyCheckboxDefaultingtoFalse("Allow user to re-print a previously printed Serial Number Label");
		//WR-V-35484-0110.23
		testStepInfo("WR-V-35484-0110.23");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to re-print a previously printed Serial Number Label");
		//WR-V-35484-0110.24
		testStepInfo("WR-V-35484-0110.24");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to re-print a previously printed Serial Number Label");
//		//WR-V-35484-0110.25
//		testStepInfo("WR-V-35484-0110.25");
//		administration.verifyCheckboxDefaultingtoFalse("Allow viewing of archive data");
//		//WR-V-35484-0110.26
//		testStepInfo("WR-V-35484-0110.27");
//		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow viewing of archive data");
		//WR-V-35484-0110.27
//		testStepInfo("WR-V-35484-0110.28");
//		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow viewing of archive data");
		//WR-V-35484-0110.29
//		testStepInfo("WR-V-35484-0110.29");
//		administration.verifyCheckboxDefaultingtoFalse("Allow user to Query Local Business Unit data from the Master Business Unit");

		//WR-V-35484-0110.30
//		testStepInfo("WR-V-35484-0110.30");
//		accessControl.verifycheckboxDisabled("Allow user to Query Local Business Unit data from the Master Business Unit");
		//WR-V-35484-0110.26
//		testStepInfo("WR-V-35484-0110.31");
//		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow viewing of archive data");
//		//WR-V-35484-0110.27
//		testStepInfo("WR-V-35484-0110.32");
//		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow viewing of archive data");

		//WR-V-35484-0110.33
		testStepInfo("WR-V-35484-0110.33");
		administration.verifyCheckboxHeaderLabel("Item Master Control");
		//WR-V-35484-0110.32
		testStepInfo("WR-V-35484-0110.34");
		administration.verifyCheckboxDefaultingtoFalse("Enable Part Number Control(View Only)");
		//WR-V-35484-0110.33
		testStepInfo("WR-V-35484-0110.35");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Enable Part Number Control(View Only)");
		//WR-V-35484-0110.34
		testStepInfo("WR-V-35484-0110.36");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Enable Part Number Control(View Only)");
		//WR-V-35484-0110.35
		testStepInfo("WR-V-35484-0110.54");
		administration.verifyCheckboxDefaultingtoFalse("Allow Security Group user to Hold / Release Part Numbers");
		//WR-V-35484-0110.36
		testStepInfo("WR-V-35484-0110.55");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow Security Group user to Hold / Release Part Numbers");
		//WR-V-35484-0110.37
		testStepInfo("WR-V-35484-0110.56");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow Security Group user to Hold / Release Part Numbers");
		//WR-V-35484-0110.38
		testStepInfo("WR-V-35484-0110.37");
		administration.verifyCheckboxHeaderLabel("Work Order Control");
		//WR-V-35484-0110.39
		testStepInfo("WR-V-35484-0110.38");
		administration.verifyCheckboxDefaultingtoTrue("Allow User to perform Repair and Work Order Close Verification");
		//WR-V-35484-0110.40
		testStepInfo("WR-V-35484-0110.39");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow User to perform Repair and Work Order Close Verification");
		//WR-V-35484-0110.41
		testStepInfo("WR-V-35484-0110.40");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow User to perform Repair and Work Order Close Verification");
		//WR-V-35484-0110.42
		testStepInfo("WR-V-35484-0110.41");
		administration.verifyCheckboxDefaultingtoTrue1(val1);
		//WR-V-35484-0110.43
		testStepInfo("WR-V-35484-0110.42");
		administration.verifyUserMayAllowtoChangeCheckboxOption1(val1);
		//WR-V-35484-0110.44
		testStepInfo("WR-V-35484-0110.43");
		administration.verifyUserMayAllowtoChangeCheckboxOption1(val1);
		//WR-V-35484-0110.45
		testStepInfo("WR-V-35484-0110.44");
		administration.verifyCheckboxHeaderLabel("Process/Inspections");
		//WR-V-35484-0110.46
		testStepInfo("WR-V-35484-0110.45");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("AM",false);
		accessControl.clickOnConfigurationButton("Save","pageContent");
		administration.verifyCheckboxDefaultingtoFalseProcess("AM");
		//WR-V-35484-0110.47
		testStepInfo("WR-V-35484-0110.46");
		administration.verifyCheckboxLocatedBelow("AM");
		administration.verifyCheckboxLocatedBelow("GT");
		administration.verifyCheckboxLocatedBelow("IP");
		administration.verifyCheckboxLocatedBelow("RI");
		//WR-V-35484-0110.48
		testStepInfo("WR-V-35484-0110.47");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("AM",true);
		//WR-V-35484-0110.49
		testStepInfo("WR-V-35484-0110.51");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("AM",false);
		//WR-V-35484-0110.50
		testStepInfo("WR-V-35484-0110.48");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("GT",true);
		//administration.verifyCheckboxDefaultingtoFalseProcess("GT");

		testStepInfo("WR-V-35484-0110.52");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("GT",false);
		//WR-V-35484-0110.54
		//testStepInfo("WR-V-35484-0110.49");
		//administration.verifyCheckboxDefaultingtoFalseProcess("IP");
		//WR-V-35484-0110.55
		//testStepInfo("WR-V-35484-0110.55");

		//WR-V-35484-0110.56
		testStepInfo("WR-V-35484-0110.49");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("IP",true);
		//WR-V-35484-0110.57
		testStepInfo("WR-V-35484-0110.53");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("IP",false);
		//WR-V-35484-0110.58
		//testStepInfo("WR-V-35484-0110.50");
		//administration.verifyCheckboxDefaultingtoFalseProcess("RI");
		//WR-V-35484-0110.59
		//testStepInfo("WR-V-35484-0110.54");

		//WR-V-35484-0110.60
		testStepInfo("WR-V-35484-0110.50");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("RI",true);
		//WR-V-35484-0110.61
		testStepInfo("WR-V-35484-0110.54");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("RI",false);
		//WR-V-35484-0110.55
		testStepInfo("WR-V-35484-0110.55");
		administration.verifyCheckboxHeaderLabel("Routing Control");
		testStepInfo("WR-V-35484-0110.56");
		administration.verifyCheckboxDefaultingtoTrue("Allow User to modify Alternate Operation checkbox on the Routing");
		testStepInfo("WR-V-35484-0110.57");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow User to modify Alternate Operation checkbox on the Routing");
		testStepInfo("WR-V-35484-0110.58");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow User to modify Alternate Operation checkbox on the Routing");
		clickOnConfigurationButton("Cancel","pageContent");
		//WR-V-35484-0110.25
		testStepInfo("WR-V-35484-0110.25");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Business Unit");
		setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
		administration.clickOnTabs("Activation");
		setup.clickOnCheckbox("Enable Data Archiving");
		accessControl.clickOnConfigurationButton("Save","pageContent");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		clickOnTab("Query");
		administration.enterDatainInputBox("Security Group",securityGroup);
		clickOnButton("Ok");
		clickOnTab("Security View");
//		administration.verifyCheckboxDefaultingtoFalse("Allow viewing of archive data");
		//In this we can uncheck Allow viewing of archiving data because we can further run it may conflicts
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Business Unit");
		setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
		administration.clickOnTabs("Activation");
		setup.deselectCheckbox("Enable Data Archiving");
		accessControl.clickOnConfigurationButton("Save","pageContent");

		if(accessControl.testFailure || administration.testFailure || setup.testFailure) {
			this.testFailure = true;
		}
	}
}