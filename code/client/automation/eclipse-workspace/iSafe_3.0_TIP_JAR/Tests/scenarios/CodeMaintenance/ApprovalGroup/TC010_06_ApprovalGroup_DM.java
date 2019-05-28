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
			String inactiveLoginId = retrieve("InactiveLoginID");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login ID");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Approval Group");
			administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
			administration.enterDatainInputBox("Description",approvalGroupDescription,"reporting");
			clickOnButton("Ok");
			waitTime(2);
			administration.clickOnApprovalGroupTab("Approval Group");
			clickOnTab("DM Login ID Relation");

			//To delete all existing Rows	
			administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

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

			administration.verifyFindFormPresent("loginIdQuery");
			accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId);
			clickOnButton("Query");
			accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
			clickOnConfigurationButton("Save","tab_secGrpToNcType");
			
			//WR-V-35484-0360.04
			testStepInfo("WR-V-35484-0360.04");
			administration.clickOnelipseIcon("Login ID", "right");
			administration.verifyDataMayPresentinElipse("Login ID",loginId);
			waitTime(2);
			administration.clickonElipseOkButton("OK");
						
			//WR-V-35484-0360.07
			testStepInfo("WR-V-35484-0360.07");
			administration.verifyApprovalRevisedByField("Revised By",loginId);
			
			//WR-V-35484-0360.08
			testStepInfo("WR-V-35484-0360.08");
			administration.validateDateRevisedWithTime("Date Revised", loginId);
			
			//WR-V-35484-0360.02
			testStepInfo("WR-V-35484-0360.02");
			administration.verifyApprovedGroupGridData("Login ID", loginId);
			
			//WR-V-35484-0360.05
			testStepInfo("WR-V-35484-0360.05");
			administration.verifyGridContainingCheckboxDefaultValue("Primary DM Email Recipient", "true");
			clickOnConfigurationButton("New","tab_secGrpToNcType");
			administration.verifyGridContainingNewCheckboxDefaultValue("Primary DM Email Recipient", "false");
			clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
			//WR-V-35484-0360.14
			testStepInfo("WR-V-35484-0360.14");
			administration.clickOnExistingRow("Revised By", loginId, "tab_secGrpToNcType");
			administration.verifyUserMaytoChangeGridCheckboxValue("Primary DM Email Recipient");
			//WR-V-35484-0360.13
			testStepInfo("WR-V-35484-0360.13");
			administration.verifyUserMaytoChangeGridCheckboxValue("Primary DM Email Recipient");
			clickOnConfigurationButton("Save","tab_secGrpToNcType");

			//WR-V-35484-0360.06
			testStepInfo("WR-V-35484-0360.06");
			administration.verifyGridContainingCheckboxDefaultValue("Use for DM Escalation", "true");
			clickOnConfigurationButton("New","tab_secGrpToNcType");
			administration.verifyGridContainingNewCheckboxDefaultValue("Use for DM Escalation", "false");
			clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
			//WR-V-35484-0360.17
			testStepInfo("WR-V-35484-0360.17");
			administration.clickOnExistingRow("Revised By", loginId, "tab_secGrpToNcType");
			administration.verifyUserMaytoChangeGridCheckboxValue("Use for DM Escalation");
			//WR-V-35484-0360.15
			testStepInfo("WR-V-35484-0360.15");
			administration.verifyUserMaytoChangeGridCheckboxValue("Use for DM Escalation");
			clickOnConfigurationButton("Save","tab_secGrpToNcType");

			//WR-V-35484-0360.11
			testStepInfo("WR-V-35484-0360.11");
			administration.clickonRightScopeIcon("Login ID");
			accessControl.enterQueryDetailsofProjectAccess("Login ID", "indium1");
			clickOnButton("Query");
			administration.clickOnApprovalGroupExistingRow("Login Id", "indium1", "loginIdQuery");
			accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
			clickOnConfigurationButton("Save","tab_secGrpToNcType");
			administration.verifyUserCanEditExistingRow("Login ID","indium1", "tab_secGrpToNcType");
			
			//WR-V-35484-0360.16
			testStepInfo("WR-V-35484-0360.16");
			clickOnConfigurationButton("New","tab_secGrpToNcType");
			administration.clickonRightScopeIcon("Login ID");
			accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId3);
			clickOnButton("Query");
			administration.clickOnApprovalGroupExistingRow("Login Id", loginId3, "loginIdQuery");
			accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
			clickOnConfigurationButton("Save","tab_secGrpToNcType");
			administration.verifyGridContainingApprovalCheckboxisDefaultValue(loginId3,"Use for DM Escalation", "false");
			

			//WR-V-35484-0360.10
			testStepInfo("WR-V-35484-0360.10");
			administration.clickOnExistingColumn("gridListContainer","Login ID","indium1");
			clickOnConfigurationButton("Delete","tab_secGrpToNcType");
			administration.clickonDeletePopupButton("Delete Record","Yes");
			
			//To delete all existing Rows	
			waitTime(2);
			administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

			
			//WR-V-35484-0360.19
			testStepInfo("WR-V-35484-0360.19");
			accessControl.isInsertMultipleButtonPresent("tab_secGrpToNcType");
					
			//WR-V-35484-0360.21
			testStepInfo("WR-V-35484-0360.21");
			clickOnConfigurationButton( "New","tab_secGrpToNcType");
			administration.clickonRightScopeIcon("Login ID");
			accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIdMissingEmail);
			clickOnButton("Query");
			administration.clickOnApprovalGroupExistingRow("Login Id", loginIdMissingEmail, "loginIdQuery");
			accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
			clickOnConfigurationButton("Save","tab_secGrpToNcType");
			accessControl.verifyModalWindowIsDisplayed("dmLoginIdRelationWarningModal");
			//Unsure on module name/code that should be used for below message like "from this module CA". The requirements have it as "<module>", indicating it is a variable the application will fill in.
			administration.verifyEmailIdMayNotHave("Ok","Cancel","dmLoginIdRelationWarningModal");
			clickOnConfigurationButton("Cancel","tab_secGrpToNcType");

			
			//WR-V-35484-0360.22
			testStepInfo("WR-V-35484-0360.22");
			clickOnConfigurationButton( "New","tab_secGrpToNcType");
			administration.clickonRightScopeIcon("Login ID");
			accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIdEmailNotConfigured);
			clickOnButton("Query");
			administration.clickOnApprovalGroupExistingRow("Login Id", loginIdMissingEmail, "loginIdQuery");
			accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
			clickOnConfigurationButton("Save","tab_secGrpToNcType");
			accessControl.verifyModalWindowIsDisplayed("dmLoginIdRelationWarningModal");
			//Unsure on module name/code that should be used for below message like "from this module CA". The requirements have it as "<module>", indicating it is a variable the application will fill in.
			accessControl.verifyModalWindowText("The following Login ID(s) do not have a corresponding email address and/or are not setup to receive document assignment emails from the (DM) Module: "+loginIdEmailNotConfigured,"dmLoginIdRelationWarningModal");
			administration.verifyEmailIdMayNotHave("Ok","Cancel","dmLoginIdRelationWarningModal");
			clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
						
			testStepInfo("WR-V-35484-0360.20");
			administration.clickonGridButton("tab_secGrpToNcType","Insert Multiple");
			administration.verifyFindFormPresent("findLoginIdQuery");
			accessControl.enterQueryDetailsofProjectAccess("Login ID", "");
			clickOnButton("Query");
			administration.clickOnfindFormCheckBox("Select all");
			administration.clickOnfindFormCheckBox("Select all");
			waitTime(2);
			administration.clickOnFindFormelipseIcon("Login Id", "right");
			administration.enterDatainElipseForm("indium,indium1");
			waitTime(2);
			administration.clickOnfindFormCheckBox("Select all");
			accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
			clickOnConfigurationButton("Save","tab_secGrpToNcType");
			administration.verifyApprovedGroupGridData("Login ID", "indium,indium1");
			
			//WR-V-35484-0360.23
			testStepInfo("WR-V-35484-0360.23");
			clickOnConfigurationButton("New","tab_secGrpToNcType");
			administration.clickonRightScopeIcon("Login ID");
			accessControl.enterQueryDetailsofProjectAccess("Login ID", inactiveLoginId);
			clickOnButton("Query");
			administration.verifyFindFormDataNotPresent();
			accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
			clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
			
			//Out of Scope WR-V-35484-0360.18
					


			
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
