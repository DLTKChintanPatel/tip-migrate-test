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


	public void NC_Type_RelationTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String ncType = retrieve("NC_Type");
		String ncType2 = retrieve("NC_Type2");
		String ncDescription = retrieve("NC_Description");
		String inactiveNCType = retrieve("InactiveNCType");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Security Group");	
		administration.enterDatainInputBox("Security Group",securityGroup);
		administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		administration.clickOnSecurityGroupTabs("NC Type Relation");
		
		administration.verifyTabMayPresent("NC Type Relation");
		//WR-V-35484-0180.01
		administration.verifyGridMayPresent("gridListContainer");
		
		//WR-V-35484-0180.08
		administration.verifySecurityGroupGridConfigurationButton("New");
		
		//WR-V-35484-0180.09
		administration.verifySecurityGroupGridConfigurationButton("Delete");
				
		//WR-V-35484-0180.02
		administration.verifySecurityGroupColumnHeader("NC Type");
		//WR-V-35484-0180.03
		administration.verifySecurityGroupColumnHeader("Description");
		
		//WR-V-35484-0180.10
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "New");
		administration.verifyNewRowMayInserted("NC Type");
		
		//WR-V-35484-0180.12
		administration.clickonColumn("NC Type");
		administration.clickonDropdownIcon("NC Type");
		administration.clickonDropdownOption("NC Type", ncType);
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Save");
		
		//WR-V-35484-0180.13
		administration.verifyFindFormData("tab_secGrpToNcType","Description",ncDescription);
		
		//WR-V-35484-0180.11
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "New");
		administration.clickonColumn("NC Type");
		administration.clickonDropdownIcon("NC Type");
		administration.clickonDropdownOption("NC Type", ncType);
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Save");
		//Verify that the warning message displays, then dismiss it:
		accessControl.verifyModalWindowIsDisplayed();
		accessControl.verifyModalWindowText("A duplicate NC Type Relation already exists. Please re-enter.");
		clickOnButton("Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");
		
		//WR-V-35484-0180.04
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Create", "false");
		//WR-V-35484-0180.05
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Edit", "false");
		//WR-V-35484-0180.06
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To View", "false");
		//WR-V-35484-0180.07
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Close", "false");
		
		//WR-V-35484-0180.14
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0180.15
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0180.16
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0180.17
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0180.18
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0180.19
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0180.20
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Close");
		//WR-V-35484-0180.21
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Close");
		
		//WR-V-35484-0180.22
		administration.clickonColumn("NC Type");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Delete");
		administration.clickonDeletePopupButton("Delete Record","Yes");
		//WR-V-35484-0180.23
  		administration.validateDropdownDefaultValue("D");
		administration.validateDropdownValues("A");
		administration.validateDropdownValues("D");
		//WR-V-35484-0180.24
		administration.SecurityGroupdropdownvalueAbbrevation("A = Allow Access to Only These Document Types");
		administration.SecurityGroupdropdownvalueAbbrevation("D = Deny Access to These Document Types");
		
		//WR-V-35484-0180.25
		administration.selectTypeAccessDropdownValue("A");
		administration.validateDropdownDefaultValue("A");
		administration.selectTypeAccessDropdownValue("D");
		administration.validateDropdownDefaultValue("D");
		
		//WR-V-35484-0180.27
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "New");
		administration.validateDropdownOptionNotPresent("NC Type", inactiveNCType);
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");

		
		//WR-V-35484-0180.26
		administration.clickOnExistingColumn("NC Type");
		administration.clickonDropdownIcon("NC Type");
		administration.clickonDropdownOption("NC Type", ncType2);
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Save");
				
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
