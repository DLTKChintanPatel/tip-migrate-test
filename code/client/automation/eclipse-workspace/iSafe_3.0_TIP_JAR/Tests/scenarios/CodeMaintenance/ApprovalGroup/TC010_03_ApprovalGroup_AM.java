package scenarios.CodeMaintenance.ApprovalGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class TC010_03_ApprovalGroup_AM extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Nonconformance nonConformance;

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
		nonConformance = new Nonconformance(obj);
		String currentDate, futureDateValue, gridValue;
		
		String approvalGroup = retrieve("ApprovalGroup");
		String approvalGroupDescription = retrieve("Description");
		String inactiveLoginId = retrieve("InactiveLoginID");
		String loginIDMissingEmail = retrieve("LoginIDMissingEmail");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");	
		nonConformance.setValueInSpecificField("Login Id", getConfigProperty("UserName"));
        nonConformance.clickOnAccessControlButton("Ok","reporting");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		administration.clickOnApprovalGroupTab("Query");
		administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
		administration.enterDatainInputBox("Description",approvalGroupDescription,"reporting");
		clickOnButton("Ok");
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("AM Login ID Relation");

		//To delete all existing Rows	
		administration.deleteExistingApprovalGroupGridRow();

		//WR-V-35484-0330.01
		testStepInfo("WR-V-35484-0330.01");
		//administration.verifyDataIsAlreadyExist("Login ID", loginID2, "tab_secGrpToNcType", "Delete", "Delete Record","Yes");
		administration.verifyGridMayPresent("tab_secGrpToNcType");

		//WR-V-35484-0330.04
		testStepInfo("WR-V-35484-0330.04");
		clickOnConfigurationButton("New","tab_secGrpToNcType");

		//WR-V-35484-0330.07
		testStepInfo("WR-V-35484-0330.07");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", getConfigProperty("UserName"));
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", getConfigProperty("UserName"), "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		verifyRecordIsInserted("Login Id", getConfigProperty("UserName"), "gridListContainer");

		//WR-V-35484-0330.19
		testStepInfo("WR-V-35484-0330.19");
		administration.clickOnelipseIcon("Login Id", "right");
		administration.verifyDataMayPresentinElipse("Login Id", getConfigProperty("UserName"));
		administration.clickonElipseOkButton("OK");

		//WR-V-35484-0330.03
		testStepInfo("WR-V-35484-0330.03");
		administration.verifyGridContainingCheckboxDefaultValue("Primary AM Email Recipient", "false");



		//WR-V-35484-0330.06
		testStepInfo("WR-V-35484-0330.06");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", getConfigProperty("secondUsername"));
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", getConfigProperty("secondUsername"), "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		administration.verifyUserCanEditExistingRow("Login Id", getConfigProperty("secondUsername"), "tab_secGrpToNcType");

		//WR-V-35484-0330.15
		//WR-V-35484-0330.18
		testStepInfo("WR-V-35484-0330.15 & WR-V-35484-0330.18");
		administration.verifyElipseIcon("Login Id", "right");

		//WR-V-35484-0330.16
		testStepInfo("WR-V-35484-0330.16");
		administration.clickOnelipseIcon("Login Id", "right");
		administration.verifyDataMayPresentinElipse("Login Id", getConfigProperty("secondUsername"));	
		administration.clickonElipseOkButton("OK");

		//WR-V-35484-0330.02
		testStepInfo("WR-V-35484-0330.02");
		administration.verifyApprovedGroupGridData("Login Id", getConfigProperty("secondUsername"));

		//WR-V-35484-0330.20
		testStepInfo("WR-V-35484-0330.20");
		administration.verifyApprovalRevisedByField("Revised By", getConfigProperty("UserName"));
		//WR-V-35484-0330.21
		testStepInfo("WR-V-35484-0330.21");
		gridValue = getGridColumnValue("gridListContainer", "Date Revised");
		currentDate = nonConformance.getCurrentDate("MM/dd/yyyy");
		futureDateValue = getFutureDate(1, "MM/dd/yyyy");
		if (gridValue.contains(futureDateValue) || gridValue.contains(currentDate)){
			testStepPassed("'Date Revised' value is same as expected one");
		}else{
			testStepFailed("Date Revised: " + gridValue + " is not same as expected date: '" + currentDate+"' or '"+ futureDateValue+"'");
		}
		//administration.validateDateRevisedWithTime("Date Revised", getConfigProperty("UserName"));

		//WR-V-35484-0330.08
		testStepInfo("WR-V-35484-0330.08");
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary AM Email Recipient");
		//WR-V-35484-0330.09
		testStepInfo("WR-V-35484-0330.09");
		administration.verifyUserMaytoChangeGridCheckboxValue("Primary AM Email Recipient");
		clickOnConfigurationButton("Save", "tab_secGrpToNcType");
		//WR-V-35484-0330.05
		testStepInfo("WR-V-35484-0330.05");
		administration.clickOnExistingColumn("gridListContainer","Login Id", getConfigProperty("secondUsername"));
		clickOnConfigurationButton("Delete","tab_secGrpToNcType");
		administration.clickonDeletePopupButtoninApprovalGroup("Delete Record","Yes");

		//WR-V-35484-0330.17	
		testStepInfo("WR-V-35484-0330.17");
		//TODO: Wait and see if this requirement is staying as is or if the message is changing. But, for the requirement as-written currently (11/20/2018) the below test is complete.
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", loginIDMissingEmail);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIDMissingEmail, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		//accessControl.verifyModalWindowIsDisplayed();
		administration.verifyEmailIdMayNotHave("Ok","Cancel","amLoginIdRelationWarningModal");
		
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
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", loginIDMissingEmail);
		clickOnButton("Query");
		administration.clickOnApprovalGroupExistingRow("Login Id", loginIDMissingEmail, "findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		//accessControl.verifyModalWindowIsDisplayed();
		administration.verifyEmailIdMayNotHave("Ok","Cancel","amLoginIdRelationWarningModal");
		/*accessControl.verifyModalWindowText("Login ID "+loginIDMissingEmail+" does not have a corresponding email address in Login ID Setup. This user will not receive email notifications until this is corrected.");
		clickOnButton("Ok");*/
		//Not sure if we need below line of code for this test or not...
		//accessControl.clickonConfigurationButton("tab_secGrpToNcType", "Cancel");


		//WR-V-35484-0330.14
		testStepInfo("WR-V-35484-0330.14");
		administration.clickonGridButton("tab_secGrpToNcType","Insert Multiple");
		administration.verifyFindFormPresent("findLoginIdQuery");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", "");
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
		administration.verifyApprovedGroupGridData("Login Id", "indium,indium1");


		//WR-V-35484-0330.23
		testStepInfo("WR-V-35484-0330.23");
		
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		administration.clickonRightScopeIcon("Login Id");
		accessControl.enterQueryDetailsofProjectAccess("Login Id", inactiveLoginId);
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");

		//To delete all existing Rows
		clickOnGridRow("gridListContainer", "", true);
		//administration.clickOnApprovalGroupExistingRow("Login Id", "indium", "findLoginIdQueryResult");
		administration.deleteExistingApprovalGroupGridRow();		
		
		//WR-V-35484-0310.10 - Possibly Out of Scope
		//WR-V-35484-0310.12 - Possibly Out of Scope

		if(accessControl.testFailure || administration.testFailure || nonConformance.testFailure) {
			this.testFailure = true;
		}
	}
}
