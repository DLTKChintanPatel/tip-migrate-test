package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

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
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");	
		administration.enterDatainInputBox("Security Group",securityGroup);
		//administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		waitTime(5);
		clickOnTab("Approval Group Relation");
		administration.verifyTabMayPresent("Approval Group Relation");

		administration.deleteApprovalGroupExistingGridRow("Description","tab_secGrpToApproval", "Delete","Delete Record","Yes");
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

		//WR-V-35484-0140.12 ----------------------------------------------------------------------
		//Below code repeats from .05 and .06 above to try and add the same group a second time in a row (minus the verification steps from that test)
		testStepInfo("WR-V-35484-0140.12");
		/*clickOnConfigurationButton("New","tab_secGrpToApproval");*/
		clickOnConfigurationButton( "New","tab_secGrpToApproval");
		administration.clickonRightScopeIcon("Approval Group");
		//		administration.clickonFindFormIcon("Approval Group"); //UI was Changed Due to that we commented this code
		//		administration.clickOnApprovalGroupFindFormRadioButton("Approval Group"); //UI was Changed Due to that we commented this code
		clickOnButton("Query");
		//accessControl.clickonConfigurationButton("findAssigneeModel", "Query");

		administration.clickOnApprovalGroupFindFormRow("Appr Grp", "PURCH");
		clickOnConfigurationButtonViewPersonApprovalGroupPopupPage("findAssigneeQueryResult", "Ok");

		clickOnConfigurationButton("Save","tab_secGrpToApproval");
		//Verify that the warning message displays, then dismiss it:
		//accessControl.verifyModalWindowIsDisplayed();
		//accessControl.verifyModalWindowText("A duplicate Approval Group Relation already exists. Please re-enter.");
		//clickOnButton("Ok");
		//clickOnConfigurationButton("Cancel","tab_secGrpToApproval");
		//-----------------------------------------------------------------------------------------

		//WR-V-35484-0140.07
		testStepInfo("WR-V-35484-0140.07");
		administration.verifySecurityGroupApprovalGroupData("Approval Group", "PURCH");
		administration.verifySecurityGroupApprovalGroupData("Description", "Purchasing");

		//WR-V-35484-0140.08
		testStepInfo("WR-V-35484-0140.08");
		//Gnanasekar 
		administration.clickOnApprovalGroupFindFormRow("Appr Grp", "PURCH");
		administration.clickOnRow("Appr Grp", "PURCH");
		clickOnConfigurationButton("tab_secGrpToApproval","Delete");
		clickOnButton("Yes");


		//WR-V-35484-0140.09
		/*	testStepInfo("WR-V-35484-0140.09");
		clickOnConfigurationButton( "tab_secGrpToApproval","New");
		accessControl.buttonIsEnabled("tab_secGrpToApproval", "Save");
		accessControl.buttonIsEnabled("tab_secGrpToApproval", "Cancel");
		clickOnConfigurationButton("Cancel","tab_secGrpToApproval");

		//WR-V-35484-0140.13
		testStepInfo("WR-V-35484-0140.13");
		clickOnConfigurationButton("tab_secGrpToApproval","New");
		administration.clickonFindFormIcon("Approval Group");
		administration.clickOnApprovalGroupFindFormRadioButton("Approval Group");
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		clickOnConfigurationButton("findAssigneeQueryResult","Cancel");
		clickOnConfigurationButton("tab_secGrpToDispCd","Cancel");


		clickOnConfigurationButton("tab_secGrpToApproval","New");
		administration.clickonRightScopeIcon("Approval Group");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", "PURCH");
		clickOnButton("Query");
		administration.verifyFindFormDataNotPresent();
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
		clickOnConfigurationButton("Cancel","tab_secGrpToNcType");
*/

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
