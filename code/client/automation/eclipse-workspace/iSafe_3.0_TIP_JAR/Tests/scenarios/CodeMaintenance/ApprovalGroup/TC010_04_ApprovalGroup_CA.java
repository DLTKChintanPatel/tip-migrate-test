package scenarios.CodeMaintenance.ApprovalGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class TC010_04_ApprovalGroup_CA extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Nonconformance nonConformance;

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
		nonConformance = new Nonconformance(obj);
		String currentDate, futureDateValue, gridValue;
				
		String approvalGroup = retrieve("ApprovalGroup");
		String approvalGroupDescription = retrieve("Description");
		String currentBU = retrieve("CurrentBU");
		String loginIdMissingEmail = retrieve("LoginIDMissingEmail");
		String loginIdEmailNotConfigured = retrieve("LoginIDMissingEmail");
		String testUser = retrieve("testUser");
		String inactiveLoginId = retrieve("InactiveLoginID");
				
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		administration.enterDatainInputBox("Approval Group", approvalGroup,"reporting");
		administration.enterDatainInputBox("Description", approvalGroupDescription,"reporting");
		clickOnButton("Ok");
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("CA Login ID Relation");

		//To delete all existing Rows	
		administration.deleteExistingApprovalGroupGridRow();

		//WR-V-35484-0340.01
		testStepInfo("WR-V-35484-0340.01");
		administration.verifyGridMayPresent("tab_secGrpToNcType");
		
		//WR-V-35484-0340.09
		testStepInfo("WR-V-35484-0340.09");
		clickOnConfigurationButton( "New","tab_secGrpToNcType");

		//WR-V-35484-0340.25
		testStepInfo("WR-V-35484-0340.25");
		administration.verifyElipseIcon("Login Id", "right");


		//WR-V-35484-0340.13
		testStepInfo("WR-V-35484-0340.13");
		administration.clickonRightScopeIcon("Login Id");

		administration.verifyFindFormPresent("loginIdQuery");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", getConfigProperty("UserName"));
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		
		//WR-V-35484-0340.26 
		testStepInfo("WR-V-35484-0340.26");
		administration.clickOnelipseIcon("Login Id", "right");
		administration.verifyDataMayPresentinElipse("Login Id", getConfigProperty("UserName"));
		waitTime(2);
		administration.clickonElipseOkButton("OK");

		//WR-V-35484-0340.06
		testStepInfo("WR-V-35484-0340.06");
		administration.verifyApprovedGroupGridData("Revised By", getConfigProperty("UserName"));

		//WR-V-35484-0340.07
		testStepInfo("WR-V-35484-0340.07");
			gridValue = getGridColumnValue("gridListContainer", "Date Revised");
			currentDate = nonConformance.getCurrentDate("MM/dd/yyyy");
			futureDateValue = getFutureDate(1, "MM/dd/yyyy");
			if (gridValue.contains(futureDateValue) || gridValue.contains(currentDate)){
				testStepPassed("'Date Revised' value is same as expected one");
			}else{
				testStepFailed("Date Revised: " + gridValue + " is not same as expected date: '" + currentDate+"' or '"+ futureDateValue+"'");
			}
		//administration.validateDateRevisedWithTime("Date Revised", getConfigProperty("UserName"));

		//WR-V-35484-0340.02
		testStepInfo("WR-V-35484-0340.02");
		administration.verifyApprovedGroupGridData("Login Id", getConfigProperty("UserName"));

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
		administration.clickOnExistingRow("Revised By", getConfigProperty("UserName"), "tab_secGrpToNcType");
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
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", getConfigProperty("secondUsername"));
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", getConfigProperty("secondUsername"), "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyUserCanEditExistingRow("Login Id", getConfigProperty("secondUsername"), "tab_secGrpToNcType");

		//WR-V-35484-0340.17
		testStepInfo("WR-V-35484-0340.17");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", testUser);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", testUser, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyGridContainingApprovalCheckboxisDefaultValue(testUser, "Use for CA Escalation", "false");

		//WR-V-35484-0340.11
		testStepInfo("WR-V-35484-0340.11");
		administration.clickOnExistingRow("Login Id", getConfigProperty("secondUsername"), "tab_secGrpToNcType");
		administration.deleteExistingApprovalGroupGridRow();

		//WR-V-35484-0340.10
		testStepInfo("WR-V-35484-0340.10");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", loginIdMissingEmail);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIdMissingEmail, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.verifyModalWindowText("The following Login ID(s) do not have a corresponding email address and/or are not setup to receive document assignment emails from the (CA) Module: "+loginIdEmailNotConfigured,"caLoginIdRelationWarningModal");
		accessControl.verifyModalWindowIsDisplayed("caLoginIdRelationWarningModal");
		administration.verifyEmailIdMayNotHave("Ok","Cancel","caLoginIdRelationWarningModal");

		//WR-V-35484-0340.23
		testStepInfo("WR-V-35484-0340.23");
		accessControl.isInsertMultipleButtonPresent("tab_secGrpToNcType");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		administration.enterDatainInputBox("Approval Group", approvalGroup,"reporting");
		administration.enterDatainInputBox("Description", approvalGroupDescription,"reporting");
		clickOnButton("Ok");
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("CA Login ID Relation");

		//WR-V-35484-0340.27
		testStepInfo("WR-V-35484-0340.27");
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
		testStepInfo("partial verification only. The 'AM Login ID Relation' sub-tab shall validate inserted Login ID's are configured to receive email notifications via the Login ID");
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", loginIdEmailNotConfigured);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIdEmailNotConfigured, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.verifyModalWindowIsDisplayed("caLoginIdRelationWarningModal");
		administration.verifyEmailIdMayNotHave("Ok","Cancel","caLoginIdRelationWarningModal");

		//WR-V-35484-0340.24
		testStepInfo("WR-V-35484-0340.24");
		administration.deleteExistingApprovalGroupGridRow();
		administration.clickonGridButton("tab_secGrpToNcType","Insert Multiple");
		administration.verifyFindFormPresent("findLoginIdQuery");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", "");
		clickOnButton("Query");
		administration.clickOnfindFormCheckBox("Select all");
		administration.clickOnfindFormCheckBox("Select all");
		administration.clickOnFindFormelipseIcon("Login Id", "right");
		administration.enterDatainElipseForm("indium,indium1");
		administration.clickOnfindFormCheckBox("Select all");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyApprovedGroupGridData("Login Id", "indium,indium1");

		//WR-V-35484-0340.28
		testStepInfo("WR-V-35484-0340.28");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", inactiveLoginId);
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");

		//WR-V-35484-0340.21 - Possibly Out of Scope
		//WR-V-35484-0340.22 - Possibly Out of Scope

	} finally {
			clickOnGridRow("gridListContainer", "", true);
//			administration.clickOnExistingRow("Login Id", "indium", "tab_secGrpToNcType");
			administration.deleteExistingApprovalGroupGridRow();

	}

		if(accessControl.testFailure || administration.testFailure) {
			this.testFailure = true;
		}

	}
}