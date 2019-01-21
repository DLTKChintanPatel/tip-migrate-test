package scenarios.CodeMaintenance.ApprovalGroup;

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
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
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
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("CA Login ID Relation");

		//WR-V-35484-0340.01
		testStepInfo("WR-V-35484-0340.01");
		administration.verifyGridMayPresent("tab_secGrpToNcType");

		//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");
		
		//WR-V-35484-0340.09
		testStepInfo("WR-V-35484-0340.09");
		clickOnConfigurationButton( "New","tab_secGrpToNcType");

		//WR-V-35484-0340.25
		testStepInfo("WR-V-35484-0340.25");
		administration.verifyElipseIcon("Login ID", "right");


		//WR-V-35484-0340.13
		administration.clickonRightScopeIcon("Login ID");
		//WR-V-35484-0340.26 -------------------------------------
		testStepInfo("WR-V-35484-0340.26");
		administration.verifyFindFormPresent("loginIdQuery");
		//--------------------------------------------------------
		testStepInfo("WR-V-35484-0340.13");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");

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
		administration.verifyGridContainingCheckboxisDefaultValue("Primary CA Email Recipient", "false");
		//WR-V-35484-0340.04
		testStepInfo("WR-V-35484-0340.04");
		administration.verifyGridContainingCheckboxisDefaultValue("Use For CA Escalation", "true");
		//WR-V-35484-0340.05
		testStepInfo("WR-V-35484-0340.05");
		administration.verifyGridContainingCheckboxisDefaultValue("Applies To Approvals", "false");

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

		//WR-V-35484-0340.11
		testStepInfo("WR-V-35484-0340.11");
		administration.clickOnExistingColumn("Login ID",loginId);
		clickOnConfigurationButton("Delete","tab_secGrpToNcType");
		administration.clickonDeletePopupButton("Delete Record","Yes");
		
		//WR-V-35484-0340.17
		testStepInfo("WR-V-35484-0340.17");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId3);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyGridContainingApprovalCheckboxisDefaultValue(loginId3,"Use for CA Escalation", "false");

//		//To delete all existing Rows	
//		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//WR-V-35484-0340.10
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
		testStepInfo("WR-V-35484-0340.10");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIdMissingEmail);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.verifyModalWindowIsDisplayed();
		accessControl.verifyModalWindowText("Login ID "+loginIdMissingEmail+" does not have a corresponding email address in Login ID Setup. This user will not receive email notifications until this is corrected.");
		clickOnButton("Ok");
		//Not sure if we need below line of code for this test or not...
		//accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");




		//WR-V-35484-0340.12
		testStepInfo("WR-V-35484-0340.12");
		administration.clickOnExistingColumn("Login ID",loginId3);
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId2);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyUserCanEditExistingRow("Login ID",loginId2, "tab_secGrpToNcType");


		//WR-V-35484-0340.23	
		testStepInfo("WR-V-35484-0340.23");
		accessControl.isInsertMultipleButtonPresent("tab_secGrpToNcType");


		//WR-V-35484-0340.24
		testStepInfo("WR-V-35484-0340.24");
		clickOnConfigurationButton("Insert Multiple","tab_secGrpToNcType");
		administration.verifyFindFormPresent("loginIdQuery");
		clickOnButton("Query");
		administration.selectMultipleFromFindForm("findLoginIdQueryResult","Login Id",login_IDs,"findLoginIdQueryResult");
		clickOnButton("OK");
		administration.verifyApprovedGroupGridData("Login ID", loginId3);
		administration.verifyApprovedGroupGridData("Login ID", loginId4);

		//WR-V-35484-0340.27
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
		testStepInfo("WR-V-35484-0340.27");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIdEmailNotConfigured);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.verifyModalWindowIsDisplayed();
		//Unsure on module name/code that should be used for below message like "from this module CA". The requirements have it as "<module>", indicating it is a variable the application will fill in.
		accessControl.verifyModalWindowText("Login ID "+loginIdEmailNotConfigured+" Is not configured to receive emails from this module CA. This user will not receive email notifications from CA until this is corrected.");
		administration.clickOnOkButton("Ok","caLoginIdRelationWarningModal");
		//Not sure if we need below line of code for this test or not...
		//accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");


		//WR-V-35484-0340.28
		testStepInfo("WR-V-35484-0340.28");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonFindFormIcon("Login ID");
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		clickOnConfigurationButton("Cancel","findDispositionCodeQueryResult");
		clickOnConfigurationButton("Cancel","tab_secGrpToDispCd");		

		//WR-V-35484-0340.21 - Possibly Out of Scope
		//WR-V-35484-0340.22 - Possibly Out of Scope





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
