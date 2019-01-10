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


	public void CH_Type_RelationTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String chType = retrieve("CH_Type");
		String chType2 = retrieve("CH_Type2");
		String chDescription = retrieve("CH_Description");
		String inactiveCHType = retrieve("InactiveCHType");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Security Group");	
		administration.enterDatainInputBox("Security Group",securityGroup);
		administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		administration.clickOnSecurityGroupTabs("CH Type Relation");
		
		administration.verifyTabMayPresent("CH Type Relation");
		//WR-V-35484-0170.01
		administration.verifyGridMayPresent("gridListContainer");
		
		//WR-V-35484-0170.08
		administration.verifySecurityGroupGridConfigurationButton("New");
		
		//WR-V-35484-0170.09
		administration.verifySecurityGroupGridConfigurationButton("Delete");
				
		//WR-V-35484-0170.02
		administration.verifySecurityGroupColumnHeader("CH Type");
		//WR-V-35484-0170.03
		administration.verifySecurityGroupColumnHeader("Description");
		
		//WR-V-35484-0170.10
		accessControl.clickonConfigurationButton("tab_secGrpToChType", "New");
		administration.verifyNewRowMayInserted("CH Type");
		
		//WR-V-35484-0170.12
		administration.clickonColumn("CH Type");
		administration.clickonDropdownIcon("CH Type");
		administration.clickonDropdownOption("CH Type", chType);
		accessControl.clickonConfigurationButton("tab_secGrpToChType", "Save");
		
		//WR-V-35484-0170.13
		administration.verifyFindFormData("tab_secGrpToChType","Description",chDescription);
		
		//WR-V-35484-0170.11
		accessControl.clickonConfigurationButton("tab_secGrpToChType", "New");
		administration.clickonColumn("CH Type");
		administration.clickonDropdownIcon("CH Type");
		administration.clickonDropdownOption("CH Type", chType);
		accessControl.clickonConfigurationButton("tab_secGrpToChType", "Save");
		//Verify that the warning message displays, then dismiss it:
		accessControl.verifyModalWindowIsDisplayed();
		accessControl.verifyModalWindowText("A duplicate CH Type Relation already exists. Please re-enter.");
		clickOnButton("Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToChType", "Cancel");
		
		
		//WR-V-35484-0170.04
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Create", "false");
		//WR-V-35484-0170.05
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Edit", "false");
		//WR-V-35484-0170.06
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To View", "false");
		//WR-V-35484-0170.07
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Close", "false");
		
		//WR-V-35484-0170.14
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0170.15
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0170.16
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0170.17
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0170.18
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0170.19
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0170.20
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Close");
		//WR-V-35484-0170.21
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Close");
		
		//WR-V-35484-0170.22
		administration.clickonColumn("CH Type");
		accessControl.clickonConfigurationButton("tab_secGrpToChType", "Delete");
		administration.clickonDeletePopupButton("Delete Record","Yes");
		//WR-V-35484-0170.23
		administration.validateDropdownDefaultValue("D");
 		administration.validateDropdownValues("A");
		administration.validateDropdownValues("D");
		//WR-V-35484-0170.24
		administration.SecurityGroupdropdownvalueAbbrevation("A = Allow Access to Only These Document Types");
		administration.SecurityGroupdropdownvalueAbbrevation("D = Deny Access to These Document Types");

		//WR-V-35484-0170.25
		administration.selectTypeAccessDropdownValue("A");
		administration.validateDropdownDefaultValue("A");
		administration.selectTypeAccessDropdownValue("D");
		administration.validateDropdownDefaultValue("D");

		//WR-V-35484-0170.27
		accessControl.clickonConfigurationButton("tab_secGrpToChType", "New");
		administration.validateDropdownOptionNotPresent("CH Type", inactiveCHType);
		accessControl.clickonConfigurationButton("tab_secGrpToChType", "Cancel");

		
		//WR-V-35484-0170.26
		administration.clickOnExistingColumn("CH Type");
		administration.clickonDropdownIcon("CH Type");
		administration.clickonDropdownOption("CH Type", chType2);
		accessControl.clickonConfigurationButton("tab_secGrpToChType", "Save");
				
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
