package scenarios.CodeMaintenance.ApprovalGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.Setup;

public class TC010_07_ApprovalGroup_NC extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC010_07_ApprovalGroup_NC(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void approvalGroup_NC()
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
		String loginID2 = retrieve("LoginID2");
		String loginID3 = retrieve("LoginID3");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		administration.clickOnApprovalGroupTab("Query");
		administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
		administration.enterDatainInputBox("Description",approvalGroupDescription,"reporting");
		clickOnButton("Ok");
		waitTime(5);
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("NC Login ID Relation");

		//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");
		//WR-V-35484-0370.01
		testStepInfo("WR-V-35484-0370.01");
		administration.verifyGridMayPresent("tab_secGrpToNcType");


		//WR-V-35484-0370.09
		testStepInfo("WR-V-35484-0370.09");
		administration.verifyDataIsAlreadyExist("Login ID", loginIdwithMailID, "tab_secGrpToNcType", "Delete", "Delete Record","Yes");
		clickOnConfigurationButton("New","tab_secGrpToNcType");


		//WR-V-35484-0370.13
		testStepInfo("WR-V-35484-0370.13");
		waitTime(2);
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIdwithMailID);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.checkElementMayPresentInGrid("Ok","Cancel","ncLoginIdRelationWarningModal");
		verifyRecordIsInserted("Login ID", loginIdwithMailID, "gridListContainer");

		//WR-V-35484-0370.02
		testStepInfo("WR-V-35484-0370.02");
		administration.verifyApprovedGroupGridData("Login ID", loginIdwithMailID);

		//WR-V-35484-0370.03
		testStepInfo("WR-V-35484-0370.03");
		administration.verifyGridContainingCheckboxDefaultValue("Primary NC Email Recipient", "true");	
		//WR-V-35484-0370.04
		testStepInfo("WR-V-35484-0370.04");
		administration.verifyGridContainingCheckboxDefaultValue("Use for NC Escalation", "true");	
		//WR-V-35484-0370.05
		testStepInfo("WR-V-35484-0370.05");
		administration.verifyGridContainingCheckboxDefaultValue("Applies To Approvals", "true");	

		//WR-V-35484-0370.08
		testStepInfo("WR-V-35484-0370.08");
		administration.verifyApprovedGroupGridData("Business Unit", "PRD");



		//WR-V-35484-0370.14
		testStepInfo("WR-V-35484-0370.14");
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary NC Email Recipient");
		//WR-V-35484-0370.15
		testStepInfo("WR-V-35484-0370.15");
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary NC Email Recipient");
		//WR-V-35484-0370.16
		testStepInfo("WR-V-35484-0370.16");
		administration.verifyUserMaytoChangeGridCheckboxValue("Use for NC Escalation");



		//WR-V-35484-0370.18
		testStepInfo("WR-V-35484-0370.18");
		administration.verifyUserMaytoChangeGridCheckboxValue("Use for NC Escalation");
		//WR-V-35484-0370.19
		testStepInfo("WR-V-35484-0370.19");
		administration.verifyUserMaytoChangeGridCheckboxValue("Applies To Approvals");
		//WR-V-35484-0370.20
		testStepInfo("WR-V-35484-0370.20");
		administration.verifyUserMaytoChangeGridCheckboxValue("Applies To Approvals");


		//WR-V-35484-0370.06
		testStepInfo("WR-V-35484-0370.06");
		administration.verifyApprovalRevisedByField("Revised By",loginId);

		//WR-V-35484-0370.07
		testStepInfo("WR-V-35484-0370.07");
		administration.validateDateRevisedWithTime("Date Revised", loginIdwithMailID);

		//WR-V-35484-0370.25
		testStepInfo("WR-V-35484-0370.25");
		administration.verifyElipseIcon("Login ID", "right");

		//WR-V-35484-0370.26
		testStepInfo("WR-V-35484-0370.26");
		administration.clickOnelipseIcon("Login ID", "right");
		administration.verifyDataMayPresentinElipse("Login ID",loginIdwithMailID);	
		waitTime(5);
		administration.clickonElipseOkButton("OK");

		//WR-V-35484-0370.12
		testStepInfo("WR-V-35484-0370.12");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginID2);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginID2, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyUserCanEditExistingRow("Login ID",loginID2, "tab_secGrpToNcType");


		//WR-V-35484-0370.17
		testStepInfo("WR-V-35484-0370.17");
		clickOnConfigurationButton("New","tab_secGrpToNcType");

		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginID3);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginID3, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyGridContainingApprovalCheckboxisDefaultValue(loginID3,"Use for NC Escalation", "false");

		//WR-V-35484-0370.10
		testStepInfo("WR-V-35484-0370.10");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		waitTime(2);
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIDMissingEmail);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIDMissingEmail, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyEmailIdMayNotHave("Ok","Cancel","ncLoginIdRelationWarningModal");


		//WR-V-35484-0370.11
		testStepInfo("WR-V-35484-0370.11");
		administration.clickOnExistingColumn("gridListContainer","Login ID",loginID3);
		clickOnConfigurationButton("Delete","tab_secGrpToNcType");
		administration.clickonDeletePopupButtoninApprovalGroup("Delete Record","Yes");

		waitTime(5);
		//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//WR-V-35484-0370.23	
		testStepInfo("WR-V-35484-0370.23");
		accessControl.isInsertMultipleButtonPresent("tab_secGrpToNcType");

		//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//WR-V-35484-0370.27
		testStepInfo("WR-V-35484-0370.27");
		testStepInfo("partial verification only. The 'NC Login ID Relation' sub-tab shall validate inserted Login ID's are configured to receive email notifications via the Login ID");
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/30/2018) the below test is complete.
		clickOnConfigurationButton( "New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIDMissingEmail);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIDMissingEmail, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		//accessControl.verifyModalWindowIsDisplayed();
		administration.verifyEmailIdMayNotHave("Ok","Cancel","ncLoginIdRelationWarningModal");
		//accessControl.verifyModalWindowText("Login ID "+loginIDMissingEmail+" Is not configured to receive emails from this module DM. This user will not receive email notifications from DM until this is corrected.");
		clickOnButton("Ok");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");

		//WR-V-35484-0370.24
		testStepInfo("WR-V-35484-0370.24");
		administration.clickonGridButton("tab_secGrpToNcType","Insert Multiple");
		administration.verifyFindFormPresent("findLoginIdQuery");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", "");
		clickOnButton("Query");
		administration.clickOnfindFormCheckBox("Select all");
		administration.clickOnfindFormCheckBox("Select all");
		administration.clickOnFindFormelipseIcon("Login Id", "right");
		administration.enterDatainElipseForm("indium,indium1");
		administration.clickOnfindFormCheckBox("Select all");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyApprovedGroupGridData("Login ID", "indium,indium1");
		
		//WR-V-35484-0370.28	
		testStepInfo("WR-V-35484-0370.28");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", inactiveLoginId);
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
		clickOnConfigurationButton( "Cancel","tab_secGrpToNcType");

		//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//Out of Scope:WR-V-35484-0370.21
		//Out of Scope:WR-V-35484-0370.22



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
