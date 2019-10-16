package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.Setup;

public class TC009_06_ApprovalGroupRelation extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC009_06_ApprovalGroupRelation(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void approvalGroupRelation()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String approvalGroup = retrieve("ApprovalGroup");
		String approvalGroupDescription = retrieve("ApprovalGroupDescription");
		String masterBU = retrieve("MasterBU");
		String childBU = retrieve("ChildBU");
		//String inactiveApprovalGroup = retrieve("InactiveApprovalGroup");
//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("Login ID");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		administration.enterDatainInputBox("Security Group",securityGroup);
		//administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		clickOnTab("Approval Group Relation");
		administration.verifyTabMayPresent("Approval Group Relation");

//		administration.deleteExistingApprovalGroupGridRow();
		//WR-V-35484-0130.11
		testStepInfo("WR-V-35484-0130.11");
		administration.verifyGridMayPresent("gridListContainer");

		//WR-V-35484-0140.01
		testStepInfo("WR-V-35484-0140.01");
		administration.verifySecurityGroupColumnHeader("Approval Group");

		//WR-V-35484-0140.02
		testStepInfo("WR-V-35484-0140.02");
		administration.verifySecurityGroupColumnHeader("Description");

		//WR-V-35484-0140.10
		testStepInfo("WR-V-35484-0140.10");
		administration.verifySecurityGroupColumnHeader("Revised By");

		//WR-V-35484-0140.11
		testStepInfo("WR-V-35484-0140.11");
		administration.verifySecurityGroupColumnHeader("Date Revised");

		//WR-V-35484-0140.03
		testStepInfo("WR-V-35484-0140.03");
		administration.verifySecurityGroupGridConfigurationButton("New");
		//WR-V-35484-0140.04
		testStepInfo("WR-V-35484-0140.04");
		administration.verifySecurityGroupGridConfigurationButton("Delete");

		//WR-V-35484-0140.05
		testStepInfo("WR-V-35484-0140.05");
		clickOnConfigurationButton("New","tab_secGrpToApproval");
		administration.verifyNewRowMayInserted("Approval Group");
		accessControl.clickonSaveorCancel("tab_secGrpToApproval", "Cancel");
		/*
		//WR-V-35484-0140.06 ----------------------------------------------------------------------
		testStepInfo("WR-V-35484-0140.06");
		administration.clickonFindFormIcon("Approval Group");
		administration.verifyFindFormPresent("findAssigneeModel");
		administration.clickOnApprovalGroupFindFormRadioButton("Approval Group");
		clickOnConfigurationButton("Query","findAssigneeModel");
		administration.verifyFindFormData("findAssigneeModel","Appr Grp",approvalGroup);

		//Below two lines check for master and child business unit; this will change based on the current BU + database combination the user is logged into
		administration.verifyFindFormData("findAssigneeModel","Business Unit",masterBU);
		administration.verifyFindFormData("findAssigneeModel","Business Unit",childBU);

		administration.clickOnRow("Appr Grp", approvalGroup);
		clickOnConfigurationButton("Ok","findAssigneeModel");
		clickOnConfigurationButton("Save","tab_secGrpToApproval");
		//-----------------------------------------------------------------------------------------
		 */
		clickOnConfigurationButton( "New","tab_secGrpToApproval");
		administration.clickonRightScopeIcon("Approval Group");
		clickOnButton("Query");
//		administration.clickOnApprovalGroupFindFormRow("Appr Grp", "PURCH","View Person/Approval Group");
		filterGridColumn("assigneeListGridContainer","Appr Grp","AUT");
		clickOnGridRow("assigneeListGridContainer","1");
		clickOnConfigurationButton("Ok","findAssigneeQueryResult");
		clickOnConfigurationButton("Save","tab_secGrpToApproval");

		//WR-V-35484-0140.12
		//Below code repeats from .05 and .06 above to try and add the same group a second time in a row (minus the verification steps from that test)
		testStepInfo("WR-V-35484-0140.12");
		clickOnConfigurationButton( "New","tab_secGrpToApproval");
		administration.clickonRightScopeIcon("Approval Group");
		clickOnButton("Query");
//		int ApprovalGroupIndex = getTableColumnIndex("Table Rows#xpath=//div[@id='findAssigneeQueryResult']", "Table Header#xpath=//div[@class='dx-datagrid-headers']//tr//td","Appr Grp");
//		String nameofapprovalGroup = getandreturnlistValueByIndex("assigneeListGridContainer",ApprovalGroupIndex, 1);
//		administration.clickOnApprovalGroupFindFormRow("Appr Grp", "PURCH","View Person/Approval Group");
//		clickOnConfigurationButtonViewPersonApprovalGroupPopupPage("findAssigneeQueryResult", "Ok");
//		clickOnConfigurationButton("Save","tab_secGrpToApproval");
		filterGridColumn("assigneeListGridContainer","Appr Grp","AUT");
		clickOnGridRow("assigneeListGridContainer","1");
		clickOnConfigurationButton("Ok","findAssigneeQueryResult");
		clickOnConfigurationButton("Save","tab_secGrpToApproval");
//		accessControl.verifypopupisDisplayed("A duplicate Approval Group Relation already exists. Please re-enter.");
		administration.clickOnconformationButton("A duplicate Approval Group Relation already exists. Please re-enter.", "Ok");
		clickOnConfigurationButton( "Cancel","tab_secGrpToApproval");

		//WR-V-35484-0140.07
		testStepInfo("WR-V-35484-0140.07");
		assertEquals(getGridColumnValue("gridListContainer","Approval Group"),"AUT","Approval Group grid column should contain AUT");
		assertEquals(getGridColumnValue("gridListContainer","Description"),"AUTOMATION","Description grid column should contain AUTOMATION");
//		administration.verifySecurityGroupApprovalGroupData("Description", "Purchasing");

		//WR-V-35484-0140.08
		testStepInfo("WR-V-35484-0140.08");
//		administration.clickOnExistingColumn("gridListContainer", "Approval Group", "PURCH");
		filterGridColumn("gridListContainer","Approval Group","AUT");
		clickOnGridRow("gridListContainer","1");
		clickOnConfigurationButton("Delete","tab_secGrpToApproval");
		administration.clickonDeletePopupButtoninApprovalGroup("Delete Record?","Yes");


		//WR-V-35484-0140.09
		testStepInfo("WR-V-35484-0140.09");
		clickOnConfigurationButton("New","tab_secGrpToApproval");
		accessControl.buttonIsEnabled("tab_secGrpToApproval", "Save");
		accessControl.buttonIsEnabled("tab_secGrpToApproval", "Cancel");
		clickOnConfigurationButton("Cancel","tab_secGrpToApproval");

		//WR-V-35484-0140.13
		testStepInfo("WR-V-35484-0140.13");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
//		administration.clickOnInActiveCheckboxtoMakeActive("Active");
		clickOnButton("Ok");
		filterGridColumn("approvalGroupListGridContainer","Approval Group","AUT");
		clickOnGridRow("approvalGroupListGridContainer","1");
		clickOnConfigurationButton("Delete", "pageContent");


		//div[@class='dx-datagrid-headers']/following-sibling::div[1]//td["+columnIndex+"]
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		administration.enterDatainInputBox("Security Group",securityGroup);
		clickOnButton("Ok");
		clickOnTab("Approval Group Relation");
		administration.verifyTabMayPresent("Approval Group Relation");
//		administration.deleteExistingApprovalGroupGridRow();
		clickOnConfigurationButton( "New","tab_secGrpToApproval");
		administration.clickonRightScopeIcon("Approval Group");
		clickOnButton("Query");
		filterGridColumn("assigneeListGridContainer","Appr Grp","AUT");
		assertNotEquals(getGridColumnValue("assigneeListGridContainer","Appr Grp"),"AUT","Appr Grp grid column should not contain AUT");
		clickOnConfigurationButtonViewPersonApprovalGroupPopupPage("findAssigneeQueryResult", "Cancel");
		clickOnConfigurationButton("Cancel", "tab_secGrpToApproval");

		//administration.clickOnApprovalGroupFindFormRow("Appr Grp", nameofapprovalGroup,"View Person/Approval Group");
		//clickOnConfigurationButton("Delete", "tab_secGrpToApproval");
		//Reactivating the Delete Approval group

		/* Revert back */
		reLogin();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		administration.clickOnActiveCheckboxtoMakeInactive("Active");
		clickOnButton("Ok");
		filterGridColumn("approvalGroupListGridContainer","Approval Group","AUT");
		clickOnGridRow("approvalGroupListGridContainer","1");
		clickOnButton("Reactivate");

		if(accessControl.testFailure || administration.testFailure) {
			this.testFailure = true;
		}
	}
}
