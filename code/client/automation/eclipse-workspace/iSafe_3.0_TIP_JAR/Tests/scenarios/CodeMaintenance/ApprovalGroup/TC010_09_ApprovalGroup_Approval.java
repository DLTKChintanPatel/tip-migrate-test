package scenarios.CodeMaintenance.ApprovalGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.Setup;

public class TC010_09_ApprovalGroup_Approval extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC010_09_ApprovalGroup_Approval(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void ApprovalGroup_Approval()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String approvalGroup = retrieve("ApprovalGroup");
		String approvalGroupDescription = retrieve("Description");
		String loginIdForCheckinginGrid = retrieve("LoginIdForCheckinginGrid");
		String firstName = retrieve("FirstName");
		String lastName = retrieve("LastName");
		String titleOccupation = retrieve("Title/Occupation");
		String phoneNumber = retrieve("PhoneNumber");
		String email = retrieve("Email");
		String securityGroup = retrieve("SecurityGroup");
		String businessUnit = retrieve("BusinessUnit");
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
		clickOnTab("Approval Group Relation Overview");
		
		//WR-V-35484-0360.01
		administration.verifyGridMayPresent("tab_secGrpToNcType");

		//WR-V-35484-0360.02
		administration.verifyApprovedGroupRelationGridData("Login ID",loginIdForCheckinginGrid,"Login ID",loginIdForCheckinginGrid);

		//WR-V-35484-0360.03
		administration.verifyApprovedGroupRelationGridData("Login ID",loginIdForCheckinginGrid,"First Name",firstName);

		//WR-V-35484-0360.04
		administration.verifyApprovedGroupRelationGridData("Login ID",loginIdForCheckinginGrid,"Last Name",lastName);

		//WR-V-35484-0360.05
		administration.verifyApprovedGroupRelationGridData("Login ID",loginIdForCheckinginGrid,"Title / Occupation",titleOccupation);

		//WR-V-35484-0360.06
		administration.verifyApprovedGroupRelationGridData("Login ID",loginIdForCheckinginGrid,"Phone Number",phoneNumber);

		//WR-V-35484-0360.07
		administration.verifyApprovedGroupRelationGridData("Login ID",loginIdForCheckinginGrid,"Email",email);

		//WR-V-35484-0360.09
		administration.verifyApprovedGroupRelationGridData("Login ID",loginIdForCheckinginGrid,"Security Group",securityGroup);

		//WR-V-35484-0360.13
		administration.verifyApprovedGroupRelationGridData("Login ID",loginIdForCheckinginGrid,"Business Unit",businessUnit);

		//WR-V-35484-0360.08
		administration.verifyGridContainingCheckbox("Security Group Relation");
		//WR-V-35484-0360.10
		administration.verifyGridContainingCheckbox("Approval Group Relation");
		//WR-V-35484-0360.11
		administration.verifyGridContainingCheckbox("Applies To CA");
		//WR-V-35484-0360.12
		administration.verifyGridContainingCheckbox("Applies To NC");

		//WR-V-35484-0360.14
		//WR-V-35484-0360.15
		//WR-V-35484-0360.16
		//WR-V-35484-0360.17
		//WR-V-35484-0360.18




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
