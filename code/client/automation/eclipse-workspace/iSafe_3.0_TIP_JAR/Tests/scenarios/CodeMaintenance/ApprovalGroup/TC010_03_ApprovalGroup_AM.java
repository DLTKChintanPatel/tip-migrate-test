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


	public void ApprovalGroup_AM()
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
		clickOnTab("AM Login ID Relation");

		//To delete all existing Rows	
		administration.deleteExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//WR-V-35484-0330.01
		administration.verifyGridMayPresent("tab_secGrpToNcType");



		//WR-V-35484-0330.04
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "New");

		//WR-V-35484-0330.07
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", "full");
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType","Save");



		//WR-V-35484-0330.03
		administration.verifyGridContainingCheckboxisDefaultValue("Primary AM Email Recipient", "false");



		//WR-V-35484-0330.06
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", "nischal");
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType","Save");
		administration.verifyUserCanEditExistingRow("Login ID","nischal", "tab_secGrpToNcType");

		//WR-V-35484-0330.15
		//WR-V-35484-0330.18
		administration.verifyElipseIcon("Login ID", "right");

		//WR-V-35484-0330.16
		administration.clickOnelipseIcon("Login ID", "right");
		administration.verifyDataMayPresentinElipse("Login ID",loginIdwithMailID);	
		administration.clickonElipseOkButton("OK");

		//WR-V-35484-0330.02
		administration.verifyApprovedGroupGridData("Login ID", loginIdwithMailID);

		//WR-V-35484-0330.20
		administration.verifyApprovalRevisedByField("Revised By",loginIdwithMailID);
		//WR-V-35484-0330.21
		administration.validateDateRevisedWithTime("Date Revised", loginIdwithMailID);

		//WR-V-35484-0330.08
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary AM Email Recipient");
		//WR-V-35484-0330.09
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary AM Email Recipient");

		//WR-V-35484-0330.05
		administration.clickOnExistingColumn("Revised By");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Delete");
		administration.clickonDeletePopupButton("Delete Record","Yes");

		//WR-V-35484-0330.17	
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

		//WR-V-35484-0310.13
		administration.verifyButtonisDisplayed("Insert Multiple");


		//TODO: WR-V-35484-0330.14
		administration.clickonGridButton("tab_secGrpToNcType","Insert Multiple");
		administration.verifyFindFormPresent("findLoginIdQuery");
		clickOnButton("Query");
		administration.clickOnfindFormCheckBox("Select all");
		administration.clickOnfindFormCheckBox("Select all");
		administration.selectMultipleFromFindForm("findLoginIdQueryResult","Login Id",multipleLoginId,"findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		administration.verifyApprovedGroupGridData("Login ID", multipleLoginId);

		//To delete all existing Rows	
		administration.deleteExistingGridRow("Login ID","tab_secGrpToNcType", "Delete","Delete Record","Yes");

		//WR-V-35484-0330.22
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



		//WR-V-35484-0330.23	
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "New");
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", inactiveLoginId);
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
		accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");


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
