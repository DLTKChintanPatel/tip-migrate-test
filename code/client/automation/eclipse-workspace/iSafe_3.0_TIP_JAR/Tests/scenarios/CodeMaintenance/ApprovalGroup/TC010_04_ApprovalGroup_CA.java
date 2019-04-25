package scenarios.CodeMaintenance.ApprovalGroup;

import java.util.Properties;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC010_04_ApprovalGroup_CA extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC010_04_ApprovalGroup_CA(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void approvalGroup_CA()
	{
		try {
			
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		Properties prop = new Properties();
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String approvalGroup = retrieve("ApprovalGroup");
		String approvalGroupDescription = retrieve("Description");
		String currentBU = retrieve("CurrentBU");
		String loginIdMissingEmail = retrieve("LoginIDMissingEmail");
		String loginIdEmailNotConfigured = retrieve("LoginIDEmailNotConfigured");
		String loginId2 = retrieve("LoginID2");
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
		waitTime(5);
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("CA Login ID Relation");

		//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//WR-V-35484-0340.01
		testStepInfo("WR-V-35484-0340.01");
		administration.verifyGridMayPresent("tab_secGrpToNcType");

		//WR-V-35484-0340.09
		testStepInfo("WR-V-35484-0340.09");
		clickOnConfigurationButton( "New","tab_secGrpToNcType");

		//WR-V-35484-0340.25
		testStepInfo("WR-V-35484-0340.25");
		administration.verifyElipseIcon("Login ID", "right");


		//WR-V-35484-0340.13
		testStepInfo("WR-V-35484-0340.13");
		administration.clickonRightScopeIcon("Login ID");

		administration.verifyFindFormPresent("loginIdQuery");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		
		//WR-V-35484-0340.26 
		testStepInfo("WR-V-35484-0340.26");
		administration.clickOnelipseIcon("Login ID", "right");
		administration.verifyDataMayPresentinElipse("Login ID",loginId);
		waitTime(2);
		administration.clickonElipseOkButton("OK");

		//WR-V-35484-0340.06
		testStepInfo("WR-V-35484-0340.06");
		administration.verifyApprovedGroupGridData("Revised By", loginId);

		//WR-V-35484-0340.07
		testStepInfo("WR-V-35484-0340.07");
		administration.validateDateRevisedWithTime("Date Revised", loginId);

		//WR-V-35484-0340.02
		testStepInfo("WR-V-35484-0340.02");
		administration.verifyApprovedGroupGridData("Login ID", loginId);

		//WR-V-35484-0340.03
		testStepInfo("WR-V-35484-0340.03");
		administration.verifyGridContainingCheckboxDefaultValue("Primary CA Email Recipient", "true");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.verifyGridContainingNewCheckboxDefaultValue("Primary CA Email Recipient", "false");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
		//WR-V-35484-0340.04
		testStepInfo("WR-V-35484-0340.04");
		administration.verifyGridContainingCheckboxDefaultValue("Use for CA Escalation", "true");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.verifyGridContainingNewCheckboxDefaultValue("Use for CA Escalation", "false");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
		//WR-V-35484-0340.05
		testStepInfo("WR-V-35484-0340.05");
		administration.clickOnExistingRow("Revised By", loginId, "tab_secGrpToNcType");
		administration.verifyGridContainingCheckboxDefaultValue("Applies To Approvals", "true");

		//WR-V-35484-0340.08
		testStepInfo("WR-V-35484-0340.08");
		administration.verifyApprovedGroupGridData("Business Unit", currentBU);

		//WR-V-35484-0340.14
		testStepInfo("WR-V-35484-0340.14");
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary CA Email Recipient");
		//WR-V-35484-0340.15
		testStepInfo("WR-V-35484-0340.15");
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary CA Email Recipient");
		//WR-V-35484-0340.16
		testStepInfo("WR-V-35484-0340.16");
		administration.verifyUserMaytoChangeGridCheckboxValue("Use for CA Escalation");




		//WR-V-35484-0340.18
		testStepInfo("WR-V-35484-0340.18");
		administration.verifyUserMaytoChangeGridCheckboxValue("Use for CA Escalation");
		//WR-V-35484-0340.19
		testStepInfo("WR-V-35484-0340.19");
		administration.verifyUserMaytoChangeGridCheckboxValue("Applies To Approvals");
		//WR-V-35484-0340.20
		testStepInfo("WR-V-35484-0340.20");
		administration.verifyUserMaytoChangeGridCheckboxValue("Applies To Approvals");

		//WR-V-35484-0340.12
		testStepInfo("WR-V-35484-0340.12");
		//administration.clickOnExistingColumn("gridListContainer","Login ID",loginId);
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId3);
		clickOnButton("Query");
		waitTime(4);
		administration.clickOnApprovalGroupExistingRow("Login Id", loginId3, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyUserCanEditExistingRow("Login ID",loginId3, "tab_secGrpToNcType");

		//WR-V-35484-0340.17
		testStepInfo("WR-V-35484-0340.17");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId4);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginId4, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyGridContainingApprovalCheckboxisDefaultValue(loginId4,"Use for CA Escalation", "false");

		//WR-V-35484-0340.11
		testStepInfo("WR-V-35484-0340.11");
		administration.clickOnExistingColumn("gridListContainer","Login ID",loginId);
		clickOnConfigurationButton("Delete","tab_secGrpToNcType");
		administration.clickonDeletePopupButton("Delete Record","Yes");
		waitTime(2);
		//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//WR-V-35484-0340.10
		testStepInfo("WR-V-35484-0340.10");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIdMissingEmail);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIdMissingEmail, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.verifyModalWindowText("The following Login ID(s) do not have a corresponding email address and/or are not setup to receive document assignment emails from the (CA) Module: "+loginIdEmailNotConfigured,"caLoginIdRelationWarningModal");
		accessControl.verifyModalWindowIsDisplayed("caLoginIdRelationWarningModal");
		administration.verifyEmailIdMayNotHave("Ok","Cancel","caLoginIdRelationWarningModal");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");

		//WR-V-35484-0340.23
		testStepInfo("WR-V-35484-0340.23");
		accessControl.isInsertMultipleButtonPresent("tab_secGrpToNcType");

		//WR-V-35484-0340.27
		testStepInfo("WR-V-35484-0340.27");
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
		testStepInfo("partial verification only. The 'AM Login ID Relation' sub-tab shall validate inserted Login ID's are configured to receive email notifications via the Login ID");
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIdEmailNotConfigured);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIdEmailNotConfigured, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.verifyModalWindowIsDisplayed("caLoginIdRelationWarningModal");
		administration.verifyEmailIdMayNotHave("Ok","Cancel","caLoginIdRelationWarningModal");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");

		//WR-V-35484-0340.24
		testStepInfo("WR-V-35484-0340.24");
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

		//WR-V-35484-0340.28
		testStepInfo("WR-V-35484-0340.28");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", inactiveLoginId);
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
	


		//WR-V-35484-0340.21 - Possibly Out of Scope
		//WR-V-35484-0340.22 - Possibly Out of Scope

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