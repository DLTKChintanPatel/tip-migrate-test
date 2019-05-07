package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC009_11_AM_Type_RelationTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC009_11_AM_Type_RelationTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void amTypeRelationTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdownOptions = retrieve("DropdownOptions");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String amType = retrieve("AM_Type");
		String amType2 = retrieve("AM_Type2");
		String amDescription = retrieve("AM_Description");
		String inactiveAMType = retrieve("InactiveAMType");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");	
		administration.enterDatainInputBox("Security Group",securityGroup);
		/*administration.enterDatainInputBox("Description",securityGroupDescription);*/
		clickOnButton("Ok");
		waitTime(4);
		clickOnTab("AM Type Relation");

		//To delete all existing Rows	
		//administration.deleteExistingGridRow("Login ID","tab_secGrpToAmType", "Delete","Delete Record","Yes");

		//WR-V-35484-0190.01
		testStepInfo("WR-V-35484-0190.01");
		administration.verifyTabMayPresent("AM Type Relation");
		administration.verifyGridMayPresent("gridListContainer");

		//WR-V-35484-0190.07
		testStepInfo("WR-V-35484-0190.07");
		administration.verifySecurityGroupGridConfigurationButton("New");

		//WR-V-35484-0190.08
		testStepInfo("WR-V-35484-0190.08");
		administration.verifySecurityGroupGridConfigurationButton("Delete");

		//WR-V-35484-0190.02
		testStepInfo("WR-V-35484-0190.02");
		administration.verifySecurityGroupColumnHeader("AM Type");
		//WR-V-35484-0190.03
		testStepInfo("WR-V-35484-0190.03");
		administration.verifySecurityGroupColumnHeader("Description");

		//WR-V-35484-0190.09
		testStepInfo("WR-V-35484-0190.09");
		administration.verifyDataIsAlreadyExist("Description", amDescription, "tab_secGrpToAmType", "Delete", "Delete Record","Yes");
		clickOnConfigurationButton("New","tab_secGrpToAmType");
		administration.verifyNewRowMayInserted("AM Type");

		//WR-V-35484-0190.11
		testStepInfo("WR-V-35484-0190.11");
		administration.clickonColumn("AM Type");
		administration.clickonDropdownIcon("AM Type");
		administration.clickonDropdownOption("AM Type", amType);
		clickOnConfigurationButton( "Save","tab_secGrpToAmType");
		verifyRecordIsInserted("AM Type", amType, "tab_secGrpToAmType");

		//WR-V-35484-0190.12
		testStepInfo("WR-V-35484-0190.12");
		administration.verifyFindFormData("tab_secGrpToAmType","Description",amDescription);

		//WR-V-35484-0190.10
		testStepInfo("WR-V-35484-0190.10");
		clickOnConfigurationButton( "New","tab_secGrpToAmType");
		administration.clickonColumn("AM Type");
		administration.clickonDropdownIcon("AM Type");
		administration.clickonDropdownOption("AM Type", amType);
		accessControl.clickonSaveConfigurationButton("tab_secGrpToAmType", "Save","A duplicate AM Type Relation already exists. Please re-enter.","Ok");
		clickOnConfigurationButton("Cancel","tab_secGrpToAmType");

		//WR-V-35484-0190.04
		testStepInfo("WR-V-35484-0190.04");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Create", "false");
		//WR-V-35484-0190.05
		testStepInfo("WR-V-35484-0190.05");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Edit", "false");
		//WR-V-35484-0190.06
		testStepInfo("WR-V-35484-0190.06");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To View", "false");

		//WR-V-35484-0190.13
		testStepInfo("WR-V-35484-0190.13");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0190.14
		testStepInfo("WR-V-35484-0190.14");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0190.15
		testStepInfo("WR-V-35484-0190.15");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0190.16
		testStepInfo("WR-V-35484-0190.16");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0190.17
		testStepInfo("WR-V-35484-0190.17");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0190.18
		testStepInfo("WR-V-35484-0190.18");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//clickOnConfigurationButton("Cancel","tab_secGrpToAmType");

		//WR-V-35484-0190.23
		testStepInfo("WR-V-35484-0190.23");
		administration.clickOnExistingColumn("gridListContainer","AM Type",amType);
		administration.clickonDropdownIcon("AM Type");
		administration.clickonDropdownOption("AM Type", amType2);
		clickOnConfigurationButton("Save","tab_secGrpToAmType");
		
		//WR-V-35484-0190.19
		testStepInfo("WR-V-35484-0190.19");
		administration.clickOnExistingColumn("gridListContainer","AM Type",amType2);
		clickOnConfigurationButton("Delete","tab_secGrpToAmType");
		administration.clickonDeletePopupButton("Delete Record","Yes");
		
		//WR-V-35484-0190.24
		testStepInfo("WR-V-35484-0190.24");
		clickOnConfigurationButton("New","tab_secGrpToAmType");
		administration.clickonColumn("AM Type");
		administration.clickonDropdownIcon("AM Type");
		administration.validateDropdownOptionNotPresent("AM Type", inactiveAMType);
		clickOnConfigurationButton("Cancel","tab_secGrpToAmType");

		//WR-V-35484-0190.20
		testStepInfo("WR-V-35484-0190.20");
		administration.validateDropdownDefaultValue("D");
		administration.validateDropdownValues("A");
		administration.validateDropdownValues("D");
		//WR-V-35484-0190.21
		testStepInfo("WR-V-35484-0190.21");
		administration.SecurityGroupdropdownvalueAbbrevation("A = Allow Access to Only These Document Types","tab_secGrpToAmType");
		administration.SecurityGroupdropdownvalueAbbrevation("D = Deny Access to These Document Types","tab_secGrpToAmType");

		//WR-V-35484-0190.22
		//In this requirement the option will be change on UI. 
		//But according to functional the value will not selected.
		//For your reference Inspect the element and change the value and check the "selected" attribute will not change. 
		///It can change once we can make  select -> Save -> then swap the tabs then only the changes takes place.
		//Please make as check it.
		testStepInfo("WR-V-35484-0190.22");
		administration.validateTypeAccessDropDownOption("Type Access",dropdownOptions );
		administration.selectTypeAccessDropdownValue("A");
		administration.validateDropdownDefaultValue("A");
		administration.selectTypeAccessDropdownValue("D");
		administration.validateDropdownDefaultValue("D");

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
