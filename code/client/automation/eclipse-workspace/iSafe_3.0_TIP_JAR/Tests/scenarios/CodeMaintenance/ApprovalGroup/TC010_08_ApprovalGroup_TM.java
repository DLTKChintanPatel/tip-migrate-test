package scenarios.CodeMaintenance.ApprovalGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.Setup;

public class TC010_08_ApprovalGroup_TM extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC010_08_ApprovalGroup_TM(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void ApprovalGroup_TM()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String approvalGroup = retrieve("ApprovalGroup");
		String approvalGroupDescription = retrieve("Description");
		String loginIdwithMailID = retrieve("LoginIdwithMailID");
		String multipleLoginId = retrieve("MultipleLoginId");
		String loginIDMissingEmail = retrieve("LoginIDMissingEmail");
		String inactiveLoginId = retrieve("InactiveLoginId");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Approval Group");
		administration.clickOnApprovalGroupTab("Query");
		administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
		administration.enterDatainInputBox("Description",approvalGroupDescription,"reporting");
		clickOnButton("Ok");
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("TM Login ID Relation");

		//WR-V-35484-0380.01
		administration.verifyGridMayPresent("tab_secGrpToNcType");

		// To delete all record in a grid Rows
		administration.deleteExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");
		

		//WR-V-35484-0380.09
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "New");

		
	
		
		//WR-V-35484-0380.12
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIdwithMailID);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType","Save");
		accessControl.checkElementMayPresentInGrid("Ok","Cancel","ncLoginIdRelationWarningModal");
		
		//WR-V-35484-0380.02
		administration.verifyApprovedGroupGridData("Login ID", loginIdwithMailID);
		
		//WR-V-35484-0380.03
		administration.verifyElipseIcon("Login ID", "right");

		//WR-V-35484-0380.04
		administration.clickOnelipseIcon("Login ID", "right");
		administration.verifyDataMayPresentinElipse("Login ID",loginIdwithMailID);	
		administration.clickonElipseOkButton("OK");
		
		//WR-V-35484-0380.05
		administration.verifyGridContainingCheckboxisDefaultValue("Primary TM Email Recipient", "true");	

		//WR-V-35484-0380.06
		administration.verifyGridContainingCheckboxisDefaultValue("Use for TM Escalation", "true");	

		//WR-V-35484-0380.07
		administration.verifyApprovalRevisedByField("Revised By",loginId);

		//WR-V-35484-0380.08
		administration.validateDateRevisedWithTime("Date Revised", loginIdwithMailID);
	
		//WR-V-35484-0380.13
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary TM Email Recipient");

		//WR-V-35484-0380.14
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary TM Email Recipient");

		//WR-V-35484-0380.15
		administration.verifyUserMaytoChangeGridCheckboxValue("Use for TM Escalation");


		//WR-V-35484-0380.17
		administration.verifyUserMaytoChangeGridCheckboxValue("Use for TM Escalation");


		//WR-V-35484-0380.11
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", "nischal");
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType","Save");
		administration.verifyUserCanEditExistingRow("Login ID","nischal", "tab_secGrpToNcType");
		
		//WR-V-35484-0380.10
		administration.clickOnExistingColumn("Login ID");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Delete");
		administration.clickonDeletePopupButton("Delete Record","Yes");
		
		//WR-V-35484-0380.19
		accessControl.isInsertMultipleButtonPresent("tab_secGrpToNcType");

		//WR-V-35484-0380.20
		administration.clickonGridButton("tab_secGrpToNcType","Insert Multiple");
		administration.verifyFindFormPresent("findLoginIdQuery");
		clickOnButton("Query");
		administration.clickOnfindFormCheckBox("Select all");
		administration.clickOnfindFormCheckBox("Select all");
		administration.selectMultipleFromFindForm("findLoginIdQueryResult","Login Id",multipleLoginId,"findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType","Save");
		administration.verifyApprovedGroupGridData("Login ID", multipleLoginId);

		//To delete all existing Rows	
		administration.deleteExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");
		
		//WR-V-35484-0380.21
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
				accessControl.clickonConfigurationButton("tab_secGrpToNcType", "New");
				administration.clickonRightScopeIcon("Login ID");
				accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIDMissingEmail);
				clickOnButton("Query");
				accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
				accessControl.clickonConfigurationButton("tab_secGrpToNcType","Save");
				accessControl.verifyModalWindowIsDisplayed();
				accessControl.verifyModalWindowText("Login ID "+loginIDMissingEmail+" does not have a corresponding email address in Login ID Setup. This user will not receive email notifications until this is corrected.");
				clickOnButton("Ok");
				//Not sure if we need below line of code for this test or not...
				//accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");

		//WR-V-35484-0380.22
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/30/2018) the below test is complete.
				accessControl.clickonConfigurationButton("tab_secGrpToNcType", "New");
				administration.clickonRightScopeIcon("Login ID");
				accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIDMissingEmail);
				clickOnButton("Query");
				accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
				accessControl.clickonConfigurationButton("tab_secGrpToNcType","Save");
				accessControl.verifyModalWindowIsDisplayed();
				//Unsure on module name/code that should be used for below message like "from this module CA". The requirements have it as "<module>", indicating it is a variable the application will fill in.
				accessControl.verifyModalWindowText("Login ID "+loginIDMissingEmail+" Is not configured to receive emails from this module DM. This user will not receive email notifications from DM until this is corrected.");
				clickOnButton("Ok");
				accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");

				
		//WR-V-35484-0380.23
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "New");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", inactiveLoginId);
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");

		//TODO:WR-V-35484-0380.16

		//Out of Scope:WR-V-35484-0380.18


		if(accessControl.testFailure || administration.testFailure || setup.testFailure) {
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
