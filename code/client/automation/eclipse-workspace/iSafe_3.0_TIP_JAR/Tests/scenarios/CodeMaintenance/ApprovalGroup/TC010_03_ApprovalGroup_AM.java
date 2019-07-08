package scenarios.CodeMaintenance.ApprovalGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC010_03_ApprovalGroup_AM extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC010_03_ApprovalGroup_AM(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void approvalGroup_AM()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String approvalGroup = retrieve("ApprovalGroup");
		String approvalGroupDescription = retrieve("Description");
		String inactiveLoginId = retrieve("InactiveLoginID");
		String loginIDMissingEmail = retrieve("LoginIDMissingEmail");
		String loginIdwithMailID = retrieve("LoginIdwithMailID");
		String multipleLoginId = retrieve("MultipleLoginId");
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
		waitTime(2);
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("AM Login ID Relation");

		//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//WR-V-35484-0330.01
		testStepInfo("WR-V-35484-0330.01");
		//administration.verifyDataIsAlreadyExist("Login ID", loginID2, "tab_secGrpToNcType", "Delete", "Delete Record","Yes");
		administration.verifyGridMayPresent("tab_secGrpToNcType");



		//WR-V-35484-0330.04
		testStepInfo("WR-V-35484-0330.04");
		clickOnConfigurationButton("New","tab_secGrpToNcType");

		//WR-V-35484-0330.07
		testStepInfo("WR-V-35484-0330.07");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID",loginID2 );
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginID2, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
	//	accessControl.checkElementMayPresentInGrid("Ok","Cancel","ncLoginIdRelationWarningModal");
		verifyRecordIsInserted("Login ID", loginID2, "gridListContainer");

		//WR-V-35484-0330.19
		testStepInfo("WR-V-35484-0330.19");
		administration.clickOnelipseIcon("Login ID", "right");
		administration.verifyDataMayPresentinElipse("Login ID",loginId);
		waitTime(2);
		administration.clickonElipseOkButton("OK");

		//WR-V-35484-0330.03
		testStepInfo("WR-V-35484-0330.03");
		administration.verifyGridContainingCheckboxDefaultValue("Primary AM Email Recipient", "false");



		//WR-V-35484-0330.06
		testStepInfo("WR-V-35484-0330.06");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginID3);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginID3, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyUserCanEditExistingRow("Login ID",loginID3, "tab_secGrpToNcType");

		//WR-V-35484-0330.15
		//WR-V-35484-0330.18
		testStepInfo("WR-V-35484-0330.15 & WR-V-35484-0330.18");
		administration.verifyElipseIcon("Login ID", "right");

		//WR-V-35484-0330.16
		testStepInfo("WR-V-35484-0330.16");
		administration.clickOnelipseIcon("Login ID", "right");
		administration.verifyDataMayPresentinElipse("Login ID",loginIdwithMailID);	
		administration.clickonElipseOkButton("OK");

		//WR-V-35484-0330.02
		testStepInfo("WR-V-35484-0330.02");
		administration.verifyApprovedGroupGridData("Login ID", loginIdwithMailID);

		//WR-V-35484-0330.20
		testStepInfo("WR-V-35484-0330.20");
		administration.verifyApprovalRevisedByField("Revised By",loginIdwithMailID);
		//WR-V-35484-0330.21
		testStepInfo("WR-V-35484-0330.21");
		administration.validateDateRevisedWithTime("Date Revised", loginIdwithMailID);

		//WR-V-35484-0330.08
		testStepInfo("WR-V-35484-0330.08");
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary AM Email Recipient");
		//WR-V-35484-0330.09
		testStepInfo("WR-V-35484-0330.09");
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary AM Email Recipient");
		clickOnConfigurationButton("Save", "tab_secGrpToNcType");
		//WR-V-35484-0330.05
		testStepInfo("WR-V-35484-0330.05");
		administration.clickOnExistingColumn("gridListContainer","Login ID",loginIdwithMailID);
		clickOnConfigurationButton("Delete","tab_secGrpToNcType");
		administration.clickonDeletePopupButtoninApprovalGroup("Delete Record","Yes");

		//WR-V-35484-0330.17	
		testStepInfo("WR-V-35484-0330.17");
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIDMissingEmail);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIDMissingEmail, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		//accessControl.verifyModalWindowIsDisplayed();
		administration.verifyEmailIdMayNotHave("Ok","Cancel","amLoginIdRelationWarningModal");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
		
		//accessControl.verifyModalWindowText("Login ID "+loginIDMissingEmail+" does not have a corresponding email address in Login ID Setup. This user will not receive email notifications until this is corrected.");
		//clickOnButton("Ok");
		//Not sure if we need below line of code for this test or not...
		//accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");

		//WR-V-35484-0310.13
		testStepInfo("WR-V-35484-0330.13");
		administration.verifyButtonisDisplayed("Insert Multiple");

		//WR-V-35484-0330.22
		testStepInfo("WR-V-35484-0330.22");
		testStepInfo("partial verification only. The 'AM Login ID Relation' sub-tab shall validate inserted Login ID's are configured to receive email notifications via the Login ID");
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginIDMissingEmail);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIDMissingEmail, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		//accessControl.verifyModalWindowIsDisplayed();
		administration.verifyEmailIdMayNotHave("Ok","Cancel","amLoginIdRelationWarningModal");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
		waitTime(2);
		/*accessControl.verifyModalWindowText("Login ID "+loginIDMissingEmail+" does not have a corresponding email address in Login ID Setup. This user will not receive email notifications until this is corrected.");
		clickOnButton("Ok");*/
		//Not sure if we need below line of code for this test or not...
		//accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");


		//WR-V-35484-0330.14
		testStepInfo("WR-V-35484-0330.14");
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


		//WR-V-35484-0330.23
		testStepInfo("WR-V-35484-0330.23");
		
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", inactiveLoginId);
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");

		//To delete all existing Rows	
		administration.deleteApprovalGroupExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");		
		
		//WR-V-35484-0310.10 - Possibly Out of Scope
		//WR-V-35484-0310.12 - Possibly Out of Scope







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
