package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC009_10_NC_Type_RelationTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC009_10_NC_Type_RelationTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void ncTypeRelationTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdownOptions = retrieve("DropdownOptions");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String ncType = retrieve("NC_Type");
		String ncType2 = retrieve("NC_Type2");
		String ncDescription = retrieve("NC_Description");
		String inactiveNCType = retrieve("InactiveNCType");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");	
		administration.enterDatainInputBox("Security Group",securityGroup);
		//administration.enterDatainInputBox("Description",securityGroupDescription);
		waitTime(2);
		clickOnButton("Ok");
		clickOnTab("NC Type Relation");

		//To delete all existing Rows	
		//administration.deleteExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//WR-V-35484-0180.01
		testStepInfo("WR-V-35484-0180.01");
		administration.verifyTabMayPresent("NC Type Relation");
		administration.verifyGridMayPresent("gridListContainer");

		//WR-V-35484-0180.08
		testStepInfo("WR-V-35484-0180.08");
		administration.verifySecurityGroupGridConfigurationButton("New");

		//WR-V-35484-0180.09
		testStepInfo("WR-V-35484-0180.09");
		administration.verifySecurityGroupGridConfigurationButton("Delete");

		//WR-V-35484-0180.02
		testStepInfo("WR-V-35484-0180.02");
		administration.verifySecurityGroupColumnHeader("NC Type");
		
		//WR-V-35484-0180.03
		testStepInfo("WR-V-35484-0180.03");
		administration.verifySecurityGroupColumnHeader("Description");

		//WR-V-35484-0180.10
	  	testStepInfo("WR-V-35484-0180.10");
		administration.verifyDataIsAlreadyExist("Description", ncDescription, "tab_secGrpToNcType", "Delete", "Delete Record","Yes");
		clickOnConfigurationButton("New","tab_secGrpToNcType" );
		administration.verifyNewRowMayInserted("NC Type");

		//WR-V-35484-0180.12
		testStepInfo("WR-V-35484-0180.12");
		administration.clickonColumn("NC Type");
		administration.clickonDropdownIcon("NC Type");
		administration.clickonDropdownOption("NC Type", ncType);
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		verifyRecordIsInserted("NC Type", ncType, "tab_secGrpToNcType");

		//WR-V-35484-0180.13
		testStepInfo("WR-V-35484-0180.13");
		administration.verifyFindFormData("tab_secGrpToNcType","Description",ncDescription);

		//WR-V-35484-0180.11
		testStepInfo("WR-V-35484-0180.11");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonColumn("NC Type");
		administration.clickonDropdownIcon("NC Type");
		administration.clickonDropdownOption("NC Type", ncType);
		accessControl.clickonSaveConfigurationButton("tab_secGrpToNcType", "Save","A duplicate NC Type Relation already exists. Please re-enter.","Ok");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");

		//WR-V-35484-0180.04
		testStepInfo("WR-V-35484-0180.04");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Create", "false");
		//WR-V-35484-0180.05
		testStepInfo("WR-V-35484-0180.05");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Edit", "false");
		//WR-V-35484-0180.06
		testStepInfo("WR-V-35484-0180.06");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To View", "false");
		//WR-V-35484-0180.07
		testStepInfo("WR-V-35484-0180.07");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Close", "false");

		//WR-V-35484-0180.14
		testStepInfo("WR-V-35484-0180.14");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0180.15
		testStepInfo("WR-V-35484-0180.15");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0180.16
		testStepInfo("WR-V-35484-0180.16");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0180.17
		testStepInfo("WR-V-35484-0180.17");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0180.18
		testStepInfo("WR-V-35484-0180.18");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0180.19
		testStepInfo("WR-V-35484-0180.19");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0180.20
		testStepInfo("WR-V-35484-0180.20");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Close");
		//WR-V-35484-0180.21
		testStepInfo("WR-V-35484-0180.21");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Close");
		//clickOnConfigurationButton("Cancel","tab_secGrpToNcType");


		//WR-V-35484-0180.26
		testStepInfo("WR-V-35484-0180.26");
		administration.clickOnExistingColumn("gridListContainer","NC Type",ncType);
		administration.clickonDropdownIcon("NC Type");
		administration.clickonDropdownOption("NC Type", ncType2);
		clickOnConfigurationButton("Save","tab_secGrpToNcType");

		//WR-V-35484-0180.23
		testStepInfo("WR-V-35484-0180.23");
		administration.validateDropdownDefaultValue("D");
		administration.validateDropdownValues("A");
		administration.validateDropdownValues("D");
		//WR-V-35484-0180.24
		testStepInfo("WR-V-35484-0180.24");
		administration.SecurityGroupdropdownvalueAbbrevation("A = Allow Access to Only These Document Types","tab_secGrpToNcType");
		administration.SecurityGroupdropdownvalueAbbrevation("D = Deny Access to These Document Types","tab_secGrpToNcType");

		//WR-V-35484-0180.25
		//In this requirement the option will be change on UI. 
		//But according to functional the value will not selected.
		//For your reference Inspect the element and change the value and check the "selected" attribute will not change. 
		///It can change once we can make  select -> Save -> then swap the tabs then only the changes takes place.
		//Please make as check it.
		testStepInfo("WR-V-35484-0180.25");
		administration.validateTypeAccessDropDownOption("Type Access",dropdownOptions );
/*		administration.selectTypeAccessDropdownValue("A");
		administration.validateDropdownDefaultValue("A");
		administration.selectTypeAccessDropdownValue("D");
		administration.validateDropdownDefaultValue("D");*/

		//WR-V-35484-0180.27
		testStepInfo("WR-V-35484-0180.27");
		clickOnConfigurationButton( "New","tab_secGrpToNcType");
		administration.clickonColumn("NC Type");
		administration.clickonDropdownIcon("NC Type");
		administration.validateDropdownOptionNotPresent("NC Type", inactiveNCType);
		clickOnConfigurationButton( "Cancel","tab_secGrpToNcType");

		//WR-V-35484-0180.22
		testStepInfo("WR-V-35484-0180.22");
		administration.clickOnExistingColumn("gridListContainer","NC Type",ncType2);
		clickOnConfigurationButton("Delete","tab_secGrpToNcType");
		administration.clickonDeletePopupButton("Delete Record","Yes");
		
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
