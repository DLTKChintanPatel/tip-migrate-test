package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC009_13_NC_Disposition_RelationTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC009_13_NC_Disposition_RelationTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void NC_Disposition_RelationTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String dispositionCode = retrieve("NC_Diposition");
		String dispositionDescription = retrieve("Disposition_Description");
		String inactiveDispositionCode = retrieve("InactiveDispositionCode");
		String masterBU = retrieve("MasterBU");
		String childBU = retrieve("ChildBU");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Security Group");	
		administration.enterDatainInputBox("Security Group",securityGroup);
		administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		administration.clickOnSecurityGroupTabs("NC Disposition Relation");
		administration.verifyTabMayPresent("NC Disposition Relation");
		
		//WR-V-35484-210.01
		administration.verifyGridMayPresent("gridListContainer");
		//WR-V-35484-210.02
		administration.verifySecurityGroupColumnHeader("Disposition Code");
		//WR-V-35484-210.03
		administration.verifySecurityGroupColumnHeader("Description");
		//WR-V-35484-210.04
		administration.verifySecurityGroupColumnHeader("Originating Business Unit");		
		//WR-V-35484-210.05
		administration.verifySecurityGroupGridConfigurationButton("New");
		//WR-V-35484-210.06
		administration.verifySecurityGroupGridConfigurationButton("Delete");

		//WR-V-35484-210.07
		accessControl.clickonConfigurationButton("tab_secGrpToDispCd", "New");
		administration.verifyNewRowMayInserted("Disposition Code");

		//WR-V-35484-210.09 ----------------------------------------------------------------------
		administration.clickonFindFormIcon("Disposition Code");
		administration.verifyFindFormPresent("dispositionCodeQuery");
		accessControl.clickonConfigurationButton("dispositionCodeQuery", "Query");
		administration.verifyFindFormData("dispositionCodeQuery","Disposition Code",dispositionCode);
		
		//Below two lines check for master and child business unit; this will change based on the current BU + database combination the user is logged into
		administration.verifyFindFormData("dispositionCodeQuery","Business Unit",masterBU);
		administration.verifyFindFormData("dispositionCodeQuery","Business Unit",childBU);
		
		administration.clickOnRow("Disposition Code",dispositionCode);
		accessControl.clickonConfigurationButton("dispositionCodeQuery", "Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToDispCd", "Save");
		//-----------------------------------------------------------------------------------------
		
		//WR-V-35484-210.10
		administration.verifyFindFormData("tab_secGrpToDispCd","Description",dispositionDescription);
		
		//WR-V-35484-210.08 ----------------------------------------------------------------------
		accessControl.clickonConfigurationButton("tab_secGrpToDispCd", "New");
		administration.clickonFindFormIcon("Disposition Code");
		accessControl.clickonConfigurationButton("dispositionCodeQuery", "Query");
		
		administration.clickOnRow("Disposition Code", dispositionCode);
		accessControl.clickonConfigurationButton("dispositionCodeQuery", "Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToDispCd", "Save");
		
		//Verify that the warning message displays, then dismiss it:
		accessControl.verifyModalWindowIsDisplayed();
		accessControl.verifyModalWindowText("A duplicate NC Disposition Relation already exists. Please re-enter.");
		clickOnButton("Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToDispCd", "Cancel");
		//-----------------------------------------------------------------------------------------
		
		
		//WR-V-35484-210.11
		administration.clickonColumn("Disposition Code");
		accessControl.clickonConfigurationButton("tab_secGrpToDispCd", "Delete");
		administration.clickonDeletePopupButton("Delete Record","Yes");
		
		//WR-V-35484-210.12
  		administration.validateDropdownDefaultValue("D");
		administration.validateDropdownValues("A");
		administration.validateDropdownValues("D");
		//WR-V-35484-210.13
		administration.SecurityGroupdropdownvalueAbbrevation("A = Allow Access to Only These Document Types");
		administration.SecurityGroupdropdownvalueAbbrevation("D = Deny Access to These Document Types");
		//WR-V-35484-210.14
		administration.selectTypeAccessDropdownValue("A");
		administration.validateDropdownDefaultValue("A");
		administration.selectTypeAccessDropdownValue("D");
		administration.validateDropdownDefaultValue("D");
		
		//WR-V-35484-210.15
		accessControl.clickonConfigurationButton("tab_secGrpToDispCd", "New");
		administration.clickonFindFormIcon("Disposition Code");
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		accessControl.clickonConfigurationButton("findDispositionCodeQueryResult", "Cancel");
		accessControl.clickonConfigurationButton("tab_secGrpToDispCd", "Cancel");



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
