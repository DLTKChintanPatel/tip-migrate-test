package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC009_08_CA_Type_RelationTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC009_08_CA_Type_RelationTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void CA_Type_RelationTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String securityGroup = retrieve("SecurityGroup");
		String caType = retrieve("CA_Type");
		String caDescription = retrieve("CA_Description");
		String securityGroupDescription = retrieve("Description");
		String inactiveCAType = retrieve("InactiveCAType");
		String caType2 = retrieve("CA_Type2");

		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Security Group");	
		administration.enterDatainInputBox("Security Group",securityGroup);
		administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		administration.clickOnSecurityGroupTabs("CA Type Relation");
		
		//WR-V-35484-0160.01
		administration.verifyTabMayPresent("CA Type Relation");
		administration.verifyGridMayPresent("gridListContainer");
		//WR-V-35484-0160.08
		administration.verifySecurityGroupGridConfigurationButton("New");
		
		//WR-V-35484-0160.09
		administration.verifySecurityGroupGridConfigurationButton("Delete");
		
     	//WR-V-35484-0160.23
		administration.validateDropdownDefaultValue("D");
 		administration.validateDropdownValues("A");
		administration.validateDropdownValues("D");
		
		//WR-V-35484-0160.02
		administration.verifySecurityGroupColumnHeader("CA Type");
		//WR-V-35484-0160.03
		administration.verifySecurityGroupColumnHeader("Description");
		
		//WR-V-35484-0160.10
		accessControl.clickonConfigurationButton("tab_secGrpToCaType", "New");
		administration.verifyNewRowMayInserted("CA Type");
		
		//WR-V-35484-0160.12
		//Select dropdown item 
		administration.clickonColumn("CA Type");
		administration.clickonDropdownIcon("CA Type");
		administration.clickonDropdownOption("CA Type", caType);
		accessControl.clickonConfigurationButton("tab_secGrpToCaType", "Save");

		//..WR-V-35484-0160.13
		administration.verifyFindFormData("tab_secGrpToCaType","Description",caDescription);

		//TODO: WR-V-35484-0160.11
		accessControl.clickonConfigurationButton("tab_secGrpToCaType", "New");
		administration.clickonColumn("CA Type");
		administration.clickonDropdownIcon("CA Type");
		administration.clickonDropdownOption("CA Type", caType);
		accessControl.clickonSaveConfigurationButton("tab_secGrpToCaType", "Save","A duplicate CA Type Relation already exists. Please re-enter.","Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToCaType", "Cancel");

		//WR-V-35484-0160.04
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Create", "false");
		//WR-V-35484-0160.05
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Edit", "false");
		//WR-V-35484-0160.06
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To View", "false");
		//WR-V-35484-0160.07
		administration.verifyGridContainingCheckboxisDefaultValue("Allow Ability To Close", "false");
		
		//WR-V-35484-0160.14
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0160.15
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0160.16
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0160.17
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0160.18
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0160.19
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0160.20
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Close");
		//WR-V-35484-0160.21
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Close");
		

		
		//WR-V-35484-0160.26
		administration.clickOnExistingColumn("CA Type");
		administration.clickonDropdownIcon("CA Type");
		administration.clickonDropdownOption("CA Type", caType2);
		accessControl.clickonConfigurationButton("tab_secGrpToCaType", "Save");

		//WR-V-35484-0160.27
		accessControl.clickonConfigurationButton("tab_secGrpToCaType", "New");
		administration.clickonColumn("CA Type");
		administration.validateDropdownOptionNotPresent("CA Type", inactiveCAType);
		accessControl.clickonConfigurationButton("tab_secGrpToCaType", "Cancel");

		
		
		//WR-V-35484-0160.22
		administration.clickOnExistingColumn("CA Type");
		accessControl.clickonConfigurationButton("tab_secGrpToCaType", "Delete");
		administration.clickonDeletePopupButton("Delete Record","Yes");

				
		//WR-V-35484-0160.24
		administration.SecurityGroupdropdownvalueAbbrevation("A = Allow Access to Only These Document Types");
		administration.SecurityGroupdropdownvalueAbbrevation("D = Deny Access to These Document Types");
		
		//WR-V-35484-0160.25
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
