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

		administration.deleteApprovalGroupExistingGridRow("Description","tab_secGrpToApproval", "Delete","Delete Record?","Yes");
		//WR-V-35484-0130.11
		testStepInfo("WR-V-35484-0130.11");
		administration.verifyGridMayPresent("gridListContainer");

		//WR-V-35484-0140.01
		testStepInfo("WR-V-35484-0140.01");
		administration.verifySecurityGroupColumnHeader("Approval Group");

		//WR-V-35484-0140.02
		testStepInfo("WR-V-35484-0140.02");
		administration.verifySecurityGroupColumnHeader("Description");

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
	
		clickOnConfigurationButton( "New","tab_secGrpToApproval");
		administration.clickonRightScopeIcon("Approval Group");
		clickOnButton("Query");
		administration.clickOnApprovalGroupFindFormRow("Appr Grp", "PURCH","View Person/Approval Group");
		clickOnConfigurationButtonViewPersonApprovalGroupPopupPage("findAssigneeQueryResult", "Ok");
		clickOnConfigurationButton("Save","tab_secGrpToApproval");

		
		//WR-V-35484-0140.07
		testStepInfo("WR-V-35484-0140.07");
		administration.verifySecurityGroupApprovalGroupData("Approval Group", "PURCH");
		administration.verifySecurityGroupApprovalGroupData("Description", "Purchasing");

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
