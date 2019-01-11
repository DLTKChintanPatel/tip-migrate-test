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


	public void ApprovalGroup_NC()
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
		clickOnTab("NC Login ID Relation");

		//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");
		//WR-V-35484-0370.01
		administration.verifyGridMayPresent("tab_secGrpToNcType");
	

		//WR-V-35484-0370.09
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "New");


		//WR-V-35484-0370.13
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIdwithMailID);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType","Save");
		accessControl.checkElementMayPresentInGrid("Ok","Cancel","ncLoginIdRelationWarningModal");
		
		//WR-V-35484-0370.02
		administration.verifyApprovedGroupGridData("Login ID", loginIdwithMailID);
		
		//WR-V-35484-0370.03
		administration.verifyGridContainingCheckboxisDefaultValue("Primary NC Email Recipient", "true");	
		//WR-V-35484-0370.04
		administration.verifyGridContainingCheckboxisDefaultValue("Use for NC Escalation", "true");	
		//WR-V-35484-0370.05
		administration.verifyGridContainingCheckboxisDefaultValue("Applies To Approvals", "true");	

		//WR-V-35484-0370.08
		administration.verifyApprovedGroupGridData("Business Unit", "ORA");



		//WR-V-35484-0370.14
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary NC Email Recipient");
		//WR-V-35484-0370.15
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary NC Email Recipient");
		//WR-V-35484-0370.16
		administration.verifyUserMaytoChangeGridCheckboxValue("Use for NC Escalation");



		//WR-V-35484-0370.18
		administration.verifyUserMaytoChangeGridCheckboxValue("Use for NC Escalation");
		//WR-V-35484-0370.19
		administration.verifyUserMaytoChangeGridCheckboxValue("Applies To Approvals");
		//WR-V-35484-0370.20
		administration.verifyUserMaytoChangeGridCheckboxValue("Applies To Approvals");


		//WR-V-35484-0370.06
		administration.verifyApprovalRevisedByField("Revised By",loginId);

		//WR-V-35484-0370.07
		administration.validateDateRevisedWithTime("Date Revised", loginIdwithMailID);

		//WR-V-35484-0370.25
		administration.verifyElipseIcon("Login ID", "right");

		//WR-V-35484-0370.26
		administration.clickOnelipseIcon("Login ID", "right");
		administration.verifyDataMayPresentinElipse("Login ID",loginIdwithMailID);	
		administration.clickonElipseOkButton("OK");

		//WR-V-35484-0370.12
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginID2);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType","Save");
		administration.verifyUserCanEditExistingRow("Login ID","nischal", "tab_secGrpToNcType");
	
		//WR-V-35484-0370.10
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "New");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType","Save");
		administration.verifyEmailIdMayNotHave("Ok","Cancel","ncLoginIdRelationWarningModal");


		//WR-V-35484-0370.11
		administration.clickOnExistingColumn("Login ID");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Delete");
		administration.clickonDeletePopupButton("Delete Record","Yes");

		//WR-V-35484-0370.23	
		accessControl.isInsertMultipleButtonPresent("tab_secGrpToNcType");



	
		//WR-V-35484-0370.24
		administration.clickonGridButton("tab_secGrpToNcType","Insert Multiple");
		administration.verifyFindFormPresent("findLoginIdQuery");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", "");
		clickOnButton("Query");
		administration.clickOnfindFormCheckBox("Select all");
		administration.clickOnfindFormCheckBox("Select all");
		administration.selectMultipleFromFindForm("findLoginIdQueryResult","Login Id",multipleLoginId,"findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType","Save");
		administration.verifyApprovedGroupGridData("Login ID", multipleLoginId);

		//TODO: WR-V-35484-0340.17
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginID3);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType","Save");
		administration.verifyGridContainingApprovalCheckboxisDefaultValue(loginID3,"Use For CA Escalation", "false");
		
		//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//WR-V-35484-0370.27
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


		//WR-V-35484-0370.28	
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "New");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", inactiveLoginId);
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");

		//TODO:WR-V-35484-0370.17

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
