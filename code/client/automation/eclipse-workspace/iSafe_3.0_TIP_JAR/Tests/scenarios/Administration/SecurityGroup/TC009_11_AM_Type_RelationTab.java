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


	public void AM_Type_RelationTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String amType = retrieve("AM_Type");
		String amType2 = retrieve("AM_Type2");
		String amDescription = retrieve("AM_Description");
		String inactiveAMType = retrieve("InactiveAMType");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Security Group");	
		administration.enterDatainInputBox("Security Group",securityGroup);
		administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		administration.clickOnSecurityGroupTabs("AM Type Relation");
		
		administration.verifyTabMayPresent("AM Type Relation");
		//WR-V-35484-0190.01
		administration.verifyGridMayPresent("gridListContainer");
		
		//WR-V-35484-0190.07
		administration.verifySecurityGroupGridConfigurationButton("New");
		
		//WR-V-35484-0190.08
		administration.verifySecurityGroupGridConfigurationButton("Delete");
				
		//WR-V-35484-0190.02
		administration.verifySecurityGroupColumnHeader("AM Type");
		//WR-V-35484-0190.03
		administration.verifySecurityGroupColumnHeader("Description");
		
		//WR-V-35484-0190.09
		accessControl.clickonConfigurationButton("tab_secGrpToAmType", "New");
		administration.verifyNewRowMayInserted("AM Type");
		
		//WR-V-35484-0190.11
		administration.clickonColumn("AM Type");
		administration.clickonDropdownIcon("AM Type");
		administration.clickonDropdownOption("AM Type", amType);
		accessControl.clickonConfigurationButton("tab_secGrpToAmType", "Save");
		
		//WR-V-35484-0190.12
		administration.verifyFindFormData("tab_secGrpToAmType","Description",amDescription);
		
		//WR-V-35484-0190.10
		accessControl.clickonConfigurationButton("tab_secGrpToAmType", "New");
		administration.clickonColumn("AM Type");
		administration.clickonDropdownIcon("AM Type");
		administration.clickonDropdownOption("AM Type", amType);
		accessControl.clickonConfigurationButton("tab_secGrpToAmType", "Save");
		//Verify that the warning message displays, then dismiss it:
		accessControl.verifyModalWindowIsDisplayed();
		accessControl.verifyModalWindowText("A duplicate AM Type Relation already exists. Please re-enter.");
		clickOnButton("Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToAmType", "Cancel");
		
		//WR-V-35484-0190.04
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Create", "false");
		//WR-V-35484-0190.05
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Edit", "false");
		//WR-V-35484-0190.06
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To View", "false");
		
		//WR-V-35484-0190.13
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0190.14
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0190.15
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0190.16
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0190.17
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0190.18
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");

		//WR-V-35484-0190.19
		administration.clickonColumn("AM Type");
		accessControl.clickonConfigurationButton("tab_secGrpToAmType", "Delete");
		administration.clickonDeletePopupButton("Delete Record","Yes");
		
		//WR-V-35484-0190.20
  		administration.validateDropdownDefaultValue("D");
		administration.validateDropdownValues("A");
		administration.validateDropdownValues("D");
		//WR-V-35484-0190.21
		administration.SecurityGroupdropdownvalueAbbrevation("A = Allow Access to Only These Document Types");
		administration.SecurityGroupdropdownvalueAbbrevation("D = Deny Access to These Document Types");

		//WR-V-35484-0190.22
		administration.selectTypeAccessDropdownValue("A");
		administration.validateDropdownDefaultValue("A");
		administration.selectTypeAccessDropdownValue("D");
		administration.validateDropdownDefaultValue("D");
		
		//WR-V-35484-0190.24
		accessControl.clickonConfigurationButton("tab_secGrpToAmType", "New");
		administration.validateDropdownOptionNotPresent("AM Type", inactiveAMType);
		accessControl.clickonConfigurationButton("tab_secGrpToAmType", "Cancel");

		
		//WR-V-35484-0190.23
		administration.clickOnExistingColumn("AM Type");
		administration.clickonDropdownIcon("AM Type");
		administration.clickonDropdownOption("AM Type", amType2);
		accessControl.clickonConfigurationButton("tab_secGrpToAmType", "Save");

				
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
