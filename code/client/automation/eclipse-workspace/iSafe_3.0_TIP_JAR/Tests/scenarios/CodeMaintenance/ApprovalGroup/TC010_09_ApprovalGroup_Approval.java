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


	public void approvalGroup_Approval()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String approvalGroup = retrieve("ApprovalGroup");
		String loginIdForCheckinginGrid = retrieve("LoginIdForCheckinginGrid");
		String firstName = retrieve("FirstName");
		String lastName = retrieve("LastName");
		String titleOccupation = retrieve("Title/Occupation");
		String phoneNumber = retrieve("PhoneNumber");
		String email = retrieve("Email");
		String securityGroup = retrieve("SecurityGroup");
		String businessUnit = retrieve("BusinessUnit");
		String caLoginID = retrieve("CAloginID");
		String ncLoginID = retrieve("NCloginID");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		administration.clickOnApprovalGroupTab("Query");
		administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
		clickOnButton("Ok");
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("Approval Group Relation Overview");
		
		//WR-V-35484-0360.01
		testStepInfo("WR-V-35484-0360.01");
		administration.verifyGridMayPresent("tab_secGrpToNcType");

		//WR-V-35484-0360.02
		testStepInfo("WR-V-35484-0360.02");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login ID",loginIdForCheckinginGrid,"Login ID",loginIdForCheckinginGrid);

		//WR-V-35484-0360.03
		testStepInfo("WR-V-35484-0360.03");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login ID",loginIdForCheckinginGrid,"First Name",firstName);

		//WR-V-35484-0360.04
		testStepInfo("WR-V-35484-0360.04");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login ID",loginIdForCheckinginGrid,"Last Name",lastName);

		//WR-V-35484-0360.05
		testStepInfo("WR-V-35484-0360.05");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login ID",loginIdForCheckinginGrid,"Title / Occupation",titleOccupation);

		//WR-V-35484-0360.06
		testStepInfo("WR-V-35484-0360.06");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login ID",loginIdForCheckinginGrid,"Phone Number",phoneNumber);

		//WR-V-35484-0360.07
		testStepInfo("WR-V-35484-0360.07");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login ID",loginIdForCheckinginGrid,"Email",email);

		//WR-V-35484-0360.09
		testStepInfo("WR-V-35484-0360.09");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login ID",loginIdForCheckinginGrid,"Security Group",securityGroup);

		//WR-V-35484-0360.13
		testStepInfo("WR-V-35484-0360.13");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login ID",loginIdForCheckinginGrid,"Business Unit",businessUnit);

		//WR-V-35484-0360.08
		testStepInfo("WR-V-35484-0360.08");
		administration.verifyGridContainingCheckbox("tab_secGrpToNcType","Security Group Relation");
		//WR-V-35484-0360.10
		testStepInfo("WR-V-35484-0360.10");
		administration.verifyGridContainingCheckbox("tab_secGrpToNcType","Approval Group Relation");
		//WR-V-35484-0360.11
		testStepInfo("WR-V-35484-0360.11");
		administration.verifyGridContainingCheckbox("tab_secGrpToNcType","Applies To CA");
		//WR-V-35484-0360.12
		testStepInfo("WR-V-35484-0360.12");
		administration.verifyGridContainingCheckbox("tab_secGrpToNcType","Applies To NC");
		administration.scrollUp("Save");

		//WR-V-35484-0360.16 
		testStepInfo("WR-V-35484-0360.16 ");
		clickOnTab("CA Login ID Relation");
		administration.verifyDataIsAlreadyExist("Login ID", caLoginID, "tab_secGrpToNcType", "Delete", "Delete Record","Yes");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		waitTime(2);
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", caLoginID);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.checkElementMayPresentInGrid("Ok","Cancel","ncLoginIdRelationWarningModal");
		verifyRecordIsInserted("Login ID", caLoginID, "gridListContainer");
		clickOnTab("Approval Group Relation Overview");
		administration.verifyCheckboxFieldValue("tab_secGrpToNcType","Login ID",caLoginID,"Approval Group Relation");

		//WR-V-35484-0360.17
		testStepInfo("WR-V-35484-0360.17");
		administration.verifyCheckboxFieldValue("tab_secGrpToNcType","Login ID",caLoginID,"Applies To CA");
		administration.scrollUp("Save");

		//WR-V-35484-0360.18
		testStepInfo("WR-V-35484-0360.18 ");
		clickOnTab("CA Login ID Relation");
		administration.verifyDataIsAlreadyExist("Login ID", ncLoginID, "tab_secGrpToNcType", "Delete", "Delete Record","Yes");
		clickOnConfigurationButton("New","tab_secGrpToNcType");
		waitTime(2);
		administration.clickonRightScopeIcon("Login ID");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", ncLoginID);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","tab_secGrpToNcType");
		accessControl.checkElementMayPresentInGrid("Ok","Cancel","ncLoginIdRelationWarningModal");
		verifyRecordIsInserted("Login ID", ncLoginID, "gridListCont	ainer");
		clickOnTab("Approval Group Relation Overview");
		administration.verifyCheckboxFieldValue("tab_secGrpToNcType","Login ID",ncLoginID,"Applies To NC");

		//WR-V-35484-0360.14 - On hold due to complexity of accurately testing this requirement.
		//WR-V-35484-0360.15 - On hold due to complexity of accurately testing this requirement.
		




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
