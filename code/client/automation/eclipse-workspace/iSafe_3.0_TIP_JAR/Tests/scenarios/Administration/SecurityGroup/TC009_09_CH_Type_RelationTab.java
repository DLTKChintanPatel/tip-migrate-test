package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC009_09_CH_Type_RelationTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC009_09_CH_Type_RelationTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void chTypeRelationTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdownOptions = retrieve("DropdownOptions");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String chType = retrieve("CH_Type");
		String chType2 = retrieve("CH_Type2");
		String chDescription = retrieve("CH_Description");
		String inactiveCHType = retrieve("InactiveCHType");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");	
		//administration.enterDatainInputBox("Security Group",securityGroup);
		//administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		waitTime(2);
		clickOnTab("CH Type Relation");

		//To delete all existing Rows	
		//administration.deleteExistingGridRow("Login ID","tab_secGrpToChType", "Delete","Delete Record","Yes");

		//WR-V-35484-0170.01
		testStepInfo("WR-V-35484-0170.01");
		administration.verifyTabMayPresent("CH Type Relation");
		administration.verifyGridMayPresent("gridListContainer");

		//WR-V-35484-0170.08
		testStepInfo("WR-V-35484-0170.08");
		administration.verifySecurityGroupGridConfigurationButton("New");

		//WR-V-35484-0170.09
		testStepInfo("WR-V-35484-0170.09");
		administration.verifySecurityGroupGridConfigurationButton("Delete");

		//WR-V-35484-0170.23
		testStepInfo("WR-V-35484-0170.23");
		administration.validateDropdownDefaultValue("D");
		administration.validateDropdownValues("A");
		administration.validateDropdownValues("D");

		//WR-V-35484-0170.02
		testStepInfo("WR-V-35484-0170.02");
		administration.verifySecurityGroupColumnHeader("CH Type");
		//WR-V-35484-0170.03
		testStepInfo("WR-V-35484-0170.03");
		administration.verifySecurityGroupColumnHeader("Description");

		//WR-V-35484-0170.10
		testStepInfo("WR-V-35484-0170.10");
		administration.verifyDataIsAlreadyExist("Description", chDescription, "tab_secGrpToChType", "Delete", "Delete Record","Yes");
		clickOnConfigurationButton("New","tab_secGrpToChType");
		administration.verifyNewRowMayInserted("CH Type");

		//WR-V-35484-0170.12
		testStepInfo("WR-V-35484-0170.12");
		administration.clickonColumn("CH Type");
		administration.clickonDropdownIcon("CH Type");
		administration.clickonDropdownOption("CH Type", chType);
		clickOnConfigurationButton("Save","tab_secGrpToChType");
		verifyRecordIsInserted("CH Type", chType, "tab_secGrpToChType");

		//WR-V-35484-0170.13
		testStepInfo("WR-V-35484-0170.13");
		administration.verifyFindFormData("tab_secGrpToChType","Description",chDescription);

		//WR-V-35484-0170.11
		testStepInfo("WR-V-35484-0170.11");
		clickOnConfigurationButton( "New","tab_secGrpToChType");
		administration.clickonColumn("CH Type");
		administration.clickonDropdownIcon("CH Type");
		administration.clickonDropdownOption("CH Type", chType);
		accessControl.clickonSaveConfigurationButton("tab_secGrpToChType", "Save","A duplicate CH Type Relation already exists. Please re-enter.","Ok");
		clickOnConfigurationButton("Cancel","tab_secGrpToChType");


		//WR-V-35484-0170.04
		testStepInfo("WR-V-35484-0170.04");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Create", "false");
		//WR-V-35484-0170.05
		testStepInfo("WR-V-35484-0170.05");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Edit", "false");
		//WR-V-35484-0170.06
		testStepInfo("WR-V-35484-0170.06");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To View", "false");
		//WR-V-35484-0170.07
		testStepInfo("WR-V-35484-0170.07");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Close", "false");

		//WR-V-35484-0170.14
		testStepInfo("WR-V-35484-0170.14");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0170.15
		testStepInfo("WR-V-35484-0170.15");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0170.16
		testStepInfo("WR-V-35484-0170.16");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0170.17
		testStepInfo("WR-V-35484-0170.17");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0170.18
		testStepInfo("WR-V-35484-0170.18");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0170.19
		testStepInfo("WR-V-35484-0170.19");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0170.20
		testStepInfo("WR-V-35484-0170.20");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Close");
		//WR-V-35484-0170.21
		testStepInfo("WR-V-35484-0170.21");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Close");
		//clickOnConfigurationButton("Cancel","tab_secGrpToChType");

		//WR-V-35484-0170.26
		testStepInfo("WR-V-35484-0170.26");
		administration.clickOnExistingColumn("gridListContainer","CH Type",chType);
		administration.clickonDropdownIcon("CH Type");
		administration.clickonDropdownOption("CH Type", chType2);
		clickOnConfigurationButton( "Save","tab_secGrpToChType");

		
		//WR-V-35484-0170.27
		testStepInfo("WR-V-35484-0170.27");
		clickOnConfigurationButton( "New","tab_secGrpToChType");
		administration.clickonColumn("CH Type");
		administration.clickonDropdownIcon("CH Type");
		administration.validateDropdownOptionNotPresent("CH Type", inactiveCHType);
		clickOnConfigurationButton("Cancel","tab_secGrpToChType");

		
		
		//WR-V-35484-0170.22
		testStepInfo("WR-V-35484-0170.22");
		administration.clickOnExistingColumn("gridListContainer","CH Type",chType2);
		clickOnConfigurationButton("Delete","tab_secGrpToChType");
		administration.clickonDeletePopupButton("Delete Record","Yes");

		//WR-V-35484-0170.24
		testStepInfo("WR-V-35484-0170.24");
		administration.SecurityGroupdropdownvalueAbbrevation("A = Allow Access to Only These Document Types","tab_secGrpToChType");
		administration.SecurityGroupdropdownvalueAbbrevation("D = Deny Access to These Document Types","tab_secGrpToChType");

		//WR-V-35484-0170.25 
		//In this requirement the option will be change on UI. 
		//But according to functional the value will not selected.
		//For your reference Inspect the element and change the value and check the "selected" attribute will not change. 
		///It can change once we can make  select -> Save -> then swap the tabs then only the changes takes place.
		//Please make as check it.
		testStepInfo("WR-V-35484-0170.25");
		administration.validateTypeAccessDropDownOption("Type Access",dropdownOptions );
/*		administration.selectTypeAccessDropdownValue("A");
		administration.validateDropdownDefaultValue("A");
		administration.selectTypeAccessDropdownValue("D");
		administration.validateDropdownDefaultValue("D");*/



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
