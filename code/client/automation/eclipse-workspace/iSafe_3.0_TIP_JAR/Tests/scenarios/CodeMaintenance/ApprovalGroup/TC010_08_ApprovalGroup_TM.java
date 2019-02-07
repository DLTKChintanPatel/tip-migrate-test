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


	public void approvalGroup_TM()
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
		String loginId2 = retrieve("LoginID2");
		String loginId3 = retrieve("LoginID3");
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
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("TM Login ID Relation");

/*		//WR-V-35484-0380.01
		testStepInfo("WR-V-35484-0380.01");
		administration.verifyGridMayPresent("tab_secGrpToNcType");

		// To delete all record in a grid Rows
		//administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");


		//WR-V-35484-0380.09
		testStepInfo("WR-V-35484-0380.09");
		administration.verifyDataIsAlreadyExist("Login ID", loginIdwithMailID, "tab_secGrpToNcType", "Delete", "Delete Record","Yes");
		clickOnConfigurationButton("New","tab_secGrpToNcType");

		//WR-V-35484-0380.12
		testStepInfo("WR-V-35484-0380.12");
		waitTime(2);
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIdwithMailID);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.checkElementMayPresentInGrid("Ok","Cancel","ncLoginIdRelationWarningModal");
		verifyRecordIsInserted("Login ID", loginIdwithMailID, "gridListContainer");

		//WR-V-35484-0380.02
		testStepInfo("WR-V-35484-0380.02");
		administration.verifyApprovedGroupGridData("Login ID", loginIdwithMailID);

		//WR-V-35484-0380.03
		testStepInfo("WR-V-35484-0380.03");
		administration.verifyElipseIcon("Login ID", "right");

		//WR-V-35484-0380.04
		testStepInfo("WR-V-35484-0380.04");
		administration.clickOnelipseIcon("Login ID", "right");
		administration.verifyDataMayPresentinElipse("Login ID",loginIdwithMailID);	
		administration.clickonElipseOkButton("OK");

		//WR-V-35484-0380.05
		testStepInfo("WR-V-35484-0380.05");
		administration.verifyGridContainingCheckboxDefaultValue("Primary TM Email Recipient", "true");	

		//WR-V-35484-0380.06
		testStepInfo("WR-V-35484-0380.06");
		administration.verifyGridContainingCheckboxDefaultValue("Use for TM Escalation", "true");	

		//WR-V-35484-0380.07
		testStepInfo("WR-V-35484-0380.07");
		administration.verifyApprovalRevisedByField("Revised By",loginId);

		//WR-V-35484-0380.08
		testStepInfo("WR-V-35484-0380.08");
		administration.validateDateRevisedWithTime("Date Revised", loginIdwithMailID);

		//WR-V-35484-0380.13
		testStepInfo("WR-V-35484-0380.13");
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary TM Email Recipient");

		//WR-V-35484-0380.14
		testStepInfo("WR-V-35484-0380.14");
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary TM Email Recipient");

		//WR-V-35484-0380.15
		testStepInfo("WR-V-35484-0380.15");
		administration.verifyUserMaytoChangeGridCheckboxValue("Use for TM Escalation");


		//WR-V-35484-0380.17
		testStepInfo("WR-V-35484-0380.17");
		administration.verifyUserMaytoChangeGridCheckboxValue("Use for TM Escalation");


		//WR-V-35484-0380.11
		testStepInfo("WR-V-35484-0380.11");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId2);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginId2, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyUserCanEditExistingRow("Login ID",loginId2, "tab_secGrpToNcType");

		
		//WR-V-35484-0380.16
		testStepInfo("WR-V-35484-0380.16");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId3);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginId3, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyGridContainingApprovalCheckboxisDefaultValue(loginId3,"Use for TM Escalation", "false");

	
		//WR-V-35484-0380.10
		testStepInfo("WR-V-35484-0380.10");
		administration.clickOnExistingColumn("gridListContainer","Login ID",loginId3);
		clickOnConfigurationButton("Delete","tab_secGrpToNcType");
		administration.clickonDeletePopupButtoninApprovalGroup("Delete Record","Yes");

		//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//WR-V-35484-0380.19
		testStepInfo("WR-V-35484-0380.19");
		accessControl.isInsertMultipleButtonPresent("tab_secGrpToNcType");*/

		//WR-V-35484-0380.20
		testStepInfo("WR-V-35484-0380.20");
		administration.clickonGridButton("tab_secGrpToNcType","Insert Multiple");
		administration.verifyFindFormPresent("findLoginIdQuery");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", "");
		clickOnButton("Query");
		administration.clickOnfindFormCheckBox("Select all");
		administration.clickOnfindFormCheckBox("Select all");
		administration.selectMultipleFindFormdata("findLoginIdQueryResult","Login Id",multipleLoginId,"findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyApprovedGroupGridData("Login ID", multipleLoginId);

		/*//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//WR-V-35484-0380.21
		testStepInfo("WR-V-35484-0380.21");
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIDMissingEmail);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIDMissingEmail, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.verifyModalWindowIsDisplayed();
		administration.verifyEmailIdMayNotHave("Ok","Cancel","ncLoginIdRelationWarningModal");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
		accessControl.verifyModalWindowText("The following Login ID(s) do not have a corresponding email address and/or are not setup to receive document assignment emails from the (TM) Module: "+loginIDMissingEmail+"");
		clickOnButton("Ok");
		//Not sure if we need below line of code for this test or not...
		//accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");

		//WR-V-35484-0380.22
		testStepInfo("WR-V-35484-0380.22");
		testStepInfo("partial verification only. The 'TM Login ID Relation' sub-tab shall validate inserted Login ID's are configured to receive email notifications via the Login ID");
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/30/2018) the below test is complete.
		clickOnConfigurationButton( "New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIDMissingEmail);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.verifyModalWindowIsDisplayed();
		//Unsure on module name/code that should be used for below message like "from this module CA". The requirements have it as "<module>", indicating it is a variable the application will fill in.
		administration.verifyEmailIdMayNotHave("Ok","Cancel","ncLoginIdRelationWarningModal");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");


		//WR-V-35484-0380.23
		testStepInfo("WR-V-35484-0380.23");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", inactiveLoginId);
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");

*/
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
