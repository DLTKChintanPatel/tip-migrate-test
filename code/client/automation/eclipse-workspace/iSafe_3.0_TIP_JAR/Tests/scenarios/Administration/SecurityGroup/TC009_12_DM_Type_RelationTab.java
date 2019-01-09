package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC009_12_DM_Type_RelationTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC009_12_DM_Type_RelationTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void DM_Type_RelationTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String dmType = retrieve("DM_Type");
		String dmType2 = retrieve("DM_Type2");
		String dmDescription = retrieve("DM_Description");
		String inactiveDMType = retrieve("InactiveDMType");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Security Group");	
		administration.enterDatainInputBox("Security Group",securityGroup);
		administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		administration.clickOnSecurityGroupTabs("DM Type Relation");
		administration.verifyTabMayPresent("DM Type Relation");
		
		//WR-V-35484-200.01
		administration.verifyGridMayPresent("gridListContainer");
		
		//WR-V-35484-200.07
		administration.verifySecurityGroupGridConfigurationButton("New");
		
		//WR-V-35484-200.08
		administration.verifySecurityGroupGridConfigurationButton("Delete");
				
		//WR-V-35484-200.02
		administration.verifySecurityGroupColumnHeader("DM Type");
		//WR-V-35484-200.03
		administration.verifySecurityGroupColumnHeader("Description");
		
		//WR-V-35484-200.09
		accessControl.clickonConfigurationButton("tab_secGrpToDmType", "New");
		administration.verifyNewRowMayInserted("DM Type");
		
		//WR-V-35484-200.11
		administration.clickonColumn("DM Type");
		administration.clickonDropdownIcon("DM Type");
		administration.clickonDropdownOption("DM Type", dmType);
		accessControl.clickonConfigurationButton("tab_secGrpToDmType", "Save");
		
		//WR-V-35484-200.12
		administration.verifyFindFormData("tab_secGrpToDmType","Description",dmDescription);

		//WR-V-35484-200.10
		accessControl.clickonConfigurationButton("tab_secGrpToDmType", "New");
		administration.clickonColumn("DM Type");
		administration.clickonDropdownIcon("DM Type");
		administration.clickonDropdownOption("DM Type", dmType);
		accessControl.clickonConfigurationButton("tab_secGrpToDmType", "Save");
		//Verify that the warning message displays, then dismiss it:
		accessControl.verifyModalWindowIsDisplayed();
		accessControl.verifyModalWindowText("A duplicate DM Type Relation already exists. Please re-enter.");
		clickOnButton("Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToDmType", "Cancel");
		
		//WR-V-35484-200.04
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Create", "false");
		//WR-V-35484-200.05
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Edit", "false");
		//WR-V-35484-200.06
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To View", "false");
		
		//WR-V-35484-200.13
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-200.14
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-200.15
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-200.16
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-200.17
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-200.18
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");

		//WR-V-35484-200.19
		administration.clickonColumn("DM Type");
		accessControl.clickonConfigurationButton("tab_secGrpToDmType", "Delete");
		administration.clickonDeletePopupButton("Delete Record","Yes");
		
		//WR-V-35484-200.20
  		administration.validateDropdownDefaultValue("D");
		administration.validateDropdownValues("A");
		administration.validateDropdownValues("D");
		//WR-V-35484-200.21
		administration.SecurityGroupdropdownvalueAbbrevation("A = Allow Access to Only These Document Types");
		administration.SecurityGroupdropdownvalueAbbrevation("D = Deny Access to These Document Types");

		//WR-V-35484-200.22
		administration.selectTypeAccessDropdownValue("A");
		administration.validateDropdownDefaultValue("A");
		administration.selectTypeAccessDropdownValue("D");
		administration.validateDropdownDefaultValue("D");
		
		//WR-V-35484-200.24
		accessControl.clickonConfigurationButton("tab_secGrpToDmType", "New");
		administration.validateDropdownOptionNotPresent("DM Type", inactiveDMType);
		accessControl.clickonConfigurationButton("tab_secGrpToDmType", "Cancel");

		
		//WR-V-35484-200.23
		administration.clickOnExistingColumn("DM Type");
		administration.clickonDropdownIcon("DM Type");
		administration.clickonDropdownOption("DM Type", dmType2);
		accessControl.clickonConfigurationButton("tab_secGrpToDmType", "Save");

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
