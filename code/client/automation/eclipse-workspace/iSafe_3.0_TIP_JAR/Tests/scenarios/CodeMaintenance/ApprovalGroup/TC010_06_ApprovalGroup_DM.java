package scenarios.CodeMaintenance.ApprovalGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC010_06_ApprovalGroup_DM extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC010_06_ApprovalGroup_DM(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void approvalGroup_DM()
	{
		try {
			
			obj.driver = driver;
			accessControl = new AccessControl(obj);
			administration = new Administration(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			String approvalGroup = retrieve("ApprovalGroup");
			String approvalGroupDescription = retrieve("Description");
			String loginIdMissingEmail = retrieve("LoginIDMissingEmail");
			String loginIdEmailNotConfigured = retrieve("LoginIDEmailNotConfigured");
			String loginId3 = retrieve("LoginID3");
			String loginId4 = retrieve("LoginID4");
			String login_IDs = retrieve("LoginIDs");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login ID");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Approval Group");
			administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
			administration.enterDatainInputBox("Description",approvalGroupDescription,"reporting");
			clickOnButton("Ok");
			administration.clickOnApprovalGroupTab("Approval Group");
			clickOnTab("DM Login ID Relation");

			//WR-V-35484-0360.01
			testStepInfo("WR-V-35484-0360.01");
			administration.verifyGridMayPresent("tab_secGrpToNcType");
		
			//WR-V-35484-0360.09
			testStepInfo("WR-V-35484-0360.09");
			clickOnConfigurationButton("New","tab_secGrpToNcType");

			//WR-V-35484-0360.03
			testStepInfo("WR-V-35484-0360.03");
			administration.verifyElipseIcon("Login ID", "right");

			//WR-V-35484-0360.12
			testStepInfo("WR-V-35484-0360.12");
			administration.clickonRightScopeIcon("Login ID");
				//WR-V-35484-0360.04 -------------------------------------
			testStepInfo("WR-V-35484-0360.04");
			administration.verifyFindFormPresent("loginIdQuery");
				//--------------------------------------------------------
			accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId);
			clickOnButton("Query");
			accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
			clickOnConfigurationButton("Save","tab_secGrpToNcType");
			
			//WR-V-35484-0360.07
			testStepInfo("WR-V-35484-0360.07");
			administration.verifyApprovalRevisedByField("Revised By",loginId);
			
			//WR-V-35484-0360.02
			testStepInfo("WR-V-35484-0360.02");
			administration.verifyApprovedGroupGridData("Login ID", loginId);
			
			//WR-V-35484-0360.05
			testStepInfo("WR-V-35484-0360.05");
			administration.verifyGridContainingCheckboxDefaultValue("Primary DM Email Recipient", "true");
			clickOnConfigurationButton("New","tab_secGrpToNcType");
			administration.verifyGridContainingCheckboxDefaultValue("Primary DM Email Recipient", "false");
			clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
			//WR-V-35484-0360.13
			testStepInfo("WR-V-35484-0360.13");
			administration.verifyUserMaytoChangeGridCheckboxValue("Primary DM Email Recipient");
			//WR-V-35484-0360.14
			testStepInfo("WR-V-35484-0360.14");
			administration.verifyUserMaytoChangeGridCheckboxValue("Primary DM Email Recipient");

			//WR-V-35484-0360.06
			testStepInfo("WR-V-35484-0360.06");
			administration.verifyGridContainingCheckboxDefaultValue("Use for DM Escalation", "true");
			clickOnConfigurationButton("New","tab_secGrpToNcType");
			administration.verifyGridContainingCheckboxDefaultValue("Use for DM Escalation", "false");
			clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
			//WR-V-35484-0360.15
			testStepInfo("WR-V-35484-0360.15");
			administration.verifyUserMaytoChangeGridCheckboxValue("Use for DM Escalation");
			//WR-V-35484-0360.17
			testStepInfo("WR-V-35484-0360.17");
			administration.verifyUserMaytoChangeGridCheckboxValue("Use for DM Escalation");

			//WR-V-35484-0360.11
			testStepInfo("WR-V-35484-0360.11");
			administration.clickonRightScopeIcon("Login ID");
			accessControl.enterQueryDetailsofProjectAccess("Login ID", "bjh");
			clickOnButton("Query");
			accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
			clickOnConfigurationButton("Save","tab_secGrpToNcType");
			administration.verifyUserCanEditExistingRow("Login ID","bjh", "tab_secGrpToNcType");

			//WR-V-35484-0360.10
			testStepInfo("WR-V-35484-0360.10");
			administration.clickOnExistingColumn("gridListContainer","Login Id",loginId);
			clickOnConfigurationButton("Delete","tab_secGrpToNcType");
			administration.clickonDeletePopupButton("Delete Record","Yes");
			
			//WR-V-35484-0360.19
			testStepInfo("WR-V-35484-0360.19");
			accessControl.isInsertMultipleButtonPresent("tab_secGrpToNcType");
			

			//WR-V-35484-360.20
			testStepInfo("WR-V-35484-0360.20");
			clickOnConfigurationButton("Insert Multiple","tab_secGrpToNcType");
			administration.verifyFindFormPresent("loginIdQuery");
			clickOnButton("Query");
			administration.selectMultipleFindFormdata("findLoginIdQueryResult","Login Id",login_IDs,"findLoginIdQueryResult");
			clickOnButton("OK");
			administration.verifyApprovedGroupGridData("Login ID", loginId3);
			administration.verifyApprovedGroupGridData("Login ID", loginId4);
			
			
			//WR-V-35484-0360.21
			testStepInfo("WR-V-35484-0360.21");
			//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
			clickOnConfigurationButton("New","tab_secGrpToNcType");
			administration.clickonRightScopeIcon("Login ID");
			accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIdMissingEmail);
			clickOnButton("Query");
			accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
			clickOnConfigurationButton("Save","tab_secGrpToNcType");
			//accessControl.verifyModalWindowIsDisplayed();
			//accessControl.verifyModalWindowText("Login ID "+loginIdMissingEmail+" does not have a corresponding email address in Login ID Setup. This user will not receive email notifications until this is corrected.");
			clickOnButton("Ok");
			//Not sure if we need below line of code for this test or not...
			//accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");
			
			//WR-V-35484-0360.22
			testStepInfo("WR-V-35484-0360.22");
			//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
			clickOnConfigurationButton( "New","tab_secGrpToNcType");
			administration.clickonRightScopeIcon("Login ID");
			accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIdEmailNotConfigured);
			clickOnButton("Query");
			accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
			clickOnConfigurationButton("Save","tab_secGrpToNcType");
			//accessControl.verifyModalWindowIsDisplayed();
			//Unsure on module name/code that should be used for below message like "from this module CA". The requirements have it as "<module>", indicating it is a variable the application will fill in.
			//accessControl.verifyModalWindowText("Login ID "+loginIdEmailNotConfigured+" Is not configured to receive emails from this module DM. This user will not receive email notifications from DM until this is corrected.");
			clickOnButton("Ok");
			//Not sure if we need below line of code for this test or not...
			//accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");
			
			
			
			//Out of Scope WR-V-35484-0360.18
			
			//WR-V-35484-0360.08
			testStepInfo("WR-V-35484-0360.08");
			administration.validateDateRevisedWithTime("Date Revised", loginId);

			
			
			//TODO:WR-V-35484-0360.16
			//TODO:WR-V-35484-0360.23

			
		} finally {
			administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		}
		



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
