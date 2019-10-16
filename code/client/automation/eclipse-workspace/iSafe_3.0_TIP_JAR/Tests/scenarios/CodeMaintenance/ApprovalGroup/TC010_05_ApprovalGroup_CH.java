package scenarios.CodeMaintenance.ApprovalGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;

public class TC010_05_ApprovalGroup_CH extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Setup setup;

	public TC010_05_ApprovalGroup_CH(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void approvalGroup_CH()
	{
		try {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		
		String approvalGroup = retrieve("ApprovalGroup");
		String approvalGroupDescription = retrieve("Description");
		String inactiveLoginId = retrieve("InactiveLoginID");
		String loginIDMissingEmail = retrieve("LoginIDMissingEmail");
		String loginIdEmailNotConfigured = retrieve("LoginIDMissingEmail");
		String loginIdwithMailID = retrieve("LoginIdwithMailID");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
		administration.enterDatainInputBox("Description",approvalGroupDescription,"reporting");
		clickOnButton("Ok");
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("CH Login ID Relation");

		//To delete all existing Rows	
		administration.deleteExistingApprovalGroupGridRow();
		
		//WR-V-35484-0350.01
		testStepInfo("WR-V-35484-0350.01");
		administration.verifyGridMayPresent("tab_secGrpToNcType");

		//WR-V-35484-0350.03
		testStepInfo("WR-V-35484-0350.03");
		administration.verifyElipseIcon("Login Id", "right");

		//WR-V-35484-0350.19
		testStepInfo("WR-V-35484-0350.19");
		accessControl.isInsertMultipleButtonPresent("tab_secGrpToNcType");

		//WR-V-35484-0350.09
		testStepInfo("WR-V-35484-0350.09");
		clickOnConfigurationButton("New","tab_secGrpToNcType");

		//WR-V-35484-0350.12
		testStepInfo("WR-V-35484-0350.12");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id",loginIdwithMailID);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		
		//WR-V-35484-0350.02
		testStepInfo("WR-V-35484-0350.02");
		administration.verifyApprovedGroupGridData("Login Id", loginIdwithMailID);
		
		//WR-V-35484-0350.04
		testStepInfo("WR-V-35484-0350.04");
		administration.clickOnelipseIcon("Login Id", "right");
		administration.verifyDataMayPresentinElipse("Login Id",loginIdwithMailID);
		waitTime(2);
		administration.clickonElipseOkButton("OK");

		//WR-V-35484-0350.07
		testStepInfo("WR-V-35484-0350.07");
		administration.verifyApprovalRevisedByField("Revised By", getConfigProperty("UserName"));

		//WR-V-35484-0350.08
		testStepInfo("WR-V-35484-0350.08");
		administration.validateDateRevisedWithTime("Date Revised", loginIdwithMailID);

		//WR-V-35484-0350.05
		testStepInfo("WR-V-35484-0350.05");
		administration.verifyGridContainingCheckboxDefaultValue("Primary CH Email Recipient", "true");	
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.verifyGridContainingNewCheckboxDefaultValue("Primary CH Email Recipient", "false");
		clickOnConfigurationButton("Cancel", "tab_secGrpToNcType");
		//WR-V-35484-0350.13
		testStepInfo("WR-V-35484-0350.13");
		administration.clickOnExistingRow("Revised By", getConfigProperty("UserName"), "tab_secGrpToNcType");
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary CH Email Recipient");
		//WR-V-35484-0350.14
		testStepInfo("WR-V-35484-0350.14");
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary CH Email Recipient");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");

		//WR-V-35484-0350.06
		testStepInfo("WR-V-35484-0350.06");
		administration.verifyGridContainingCheckboxDefaultValue("Use for CH Escalation", "true");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.verifyGridContainingNewCheckboxDefaultValue("Use for CH Escalation", "false");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
		//WR-V-35484-0350.15
		testStepInfo("WR-V-35484-0350.15");
		administration.clickOnExistingRow("Revised By", getConfigProperty("UserName"), "tab_secGrpToNcType");
		administration.verifyUserMaytoChangeGridCheckboxValue("Use for CH Escalation");
		//WR-V-35484-0350.17
		testStepInfo("WR-V-35484-0350.17");
		administration.verifyUserMaytoChangeGridCheckboxValue("Use for CH Escalation");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");


		//WR-V-35484-0350.11
		testStepInfo("WR-V-35484-0350.11");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", getConfigProperty("secondUsername"));
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", getConfigProperty("secondUsername"), "loginIdQuery");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyUserCanEditExistingRow("Login Id", getConfigProperty("secondUsername"), "tab_secGrpToNcType");

		//WR-V-35484-0350.16
		testStepInfo("WR-V-35484-0350.16");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", getConfigProperty("UserName"));
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", getConfigProperty("UserName"), "loginIdQuery");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyGridContainingApprovalCheckboxisDefaultValue(getConfigProperty("UserName"), "Use for CH Escalation", "false");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
		administration.enterDatainInputBox("Description",approvalGroupDescription,"reporting");
		clickOnButton("Ok");
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("CH Login ID Relation");

		//WR-V-35484-0350.10
		testStepInfo("WR-V-35484-0350.10");
		administration.clickOnExistingColumn("gridListContainer", "Login Id", getConfigProperty("UserName"));
		clickOnConfigurationButton("Delete","tab_secGrpToNcType");
		administration.clickonDeletePopupButton("Delete Record","Yes");
		
		//To delete all existing Rows	
		administration.deleteExistingApprovalGroupGridRow();


		//WR-V-35484-0350.21
		testStepInfo("WR-V-35484-0350.21");
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/30/2018) the below test is complete.
		clickOnConfigurationButton( "New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", loginIDMissingEmail);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIDMissingEmail, "loginIdQuery");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.verifyModalWindowIsDisplayed("chLoginIdRelationWarningModal");
		//Unsure on module name/code that should be used for below message like "from this module CA". The requirements have it as "<module>", indicating it is a variable the application will fill in.
		administration.verifyEmailIdMayNotHave("Ok","Cancel","chLoginIdRelationWarningModal");

		//WR-V-35484-0350.22
		testStepInfo("WR-V-35484-0350.22");
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
		clickOnConfigurationButton( "New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", loginIdEmailNotConfigured);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIdEmailNotConfigured, "loginIdQuery");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.verifyModalWindowIsDisplayed("chLoginIdRelationWarningModal");
		//Unsure on module name/code that should be used for below message like "from this module CA". The requirements have it as "<module>", indicating it is a variable the application will fill in.
		accessControl.verifyModalWindowText("The following Login ID(s) do not have a corresponding email address and/or are not setup to receive document assignment emails from the (CH) Module: "+loginIdEmailNotConfigured,"chLoginIdRelationWarningModal");
		administration.verifyEmailIdMayNotHave("Ok","Cancel","chLoginIdRelationWarningModal");
		
		//WR-V-35484-0350.20
		testStepInfo("WR-V-35484-0350.20");
		administration.clickonGridButton("tab_secGrpToNcType","Insert Multiple");
		administration.verifyFindFormPresent("findLoginIdQuery");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", "");
		clickOnButton("Query");
		administration.clickOnfindFormCheckBox("Select all");
		waitTime(2);
		administration.clickOnfindFormCheckBox("Select all");
		waitTime(2);
		administration.clickOnFindFormelipseIcon("Login Id", "right");
		administration.enterDatainElipseForm("indium,indium1");
		waitTime(2);
		administration.clickOnfindFormCheckBox("Select all");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyApprovedGroupGridData("Login Id", "indium,indium1");

		//TODO:WR-V-35484-0350.23
		testStepInfo("WR-V-35484-0350.23");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", inactiveLoginId);
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");

		//Out of Scope WR-V-35484-0350.18
	} finally {
		administration.clickOnExistingRow("Login Id", "indium", "tab_secGrpToNcType");
		administration.deleteExistingApprovalGroupGridRow();

	}

		if(accessControl.testFailure || administration.testFailure || setup.testFailure) {
			this.testFailure = true;
		}
	}
}
