package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC009_04_LoginIDListTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC009_04_LoginIDListTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void loginIDListTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String securityGroupLoginId = retrieve("SecurityGroupLoginId");
		String securityGroup2 = retrieve("SecurityGroup2");
		String newSecurityGroup=retrieve("securityGroup");

		String loginIdFieldName1 = retrieve("LoginIdFieldName1");
		String loginId1 = retrieve("LoginId1");
		//String inactiveLoginId = retrieve("InactiveLoginID");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");	
		administration.enterDatainInputBox("Security Group",securityGroup);
		administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		waitTime(7);
		clickOnTab("Login Id List");

		testStepInfo("WR-V-35484-0120.01");
		administration.verifyTabMayPresent("Login Id List");

		testStepInfo("WR-V-35484-0120.03");
		administration.verifySecurityGroupColumnHeader("Login ID");

		testStepInfo("WR-V-35484-0120.06");
		administration.verifySecurityGroupColumnHeader("Department Number");

		testStepInfo("WR-V-35484-0120.04");
		administration.verifySecurityGroupColumnHeader("First Name");

		testStepInfo("WR-V-35484-0120.05");
		administration.verifySecurityGroupColumnHeader("Last Name");

		testStepInfo("WR-V-35484-0120.07");
		administration.verifySecurityGroupColumnHeader("Supervisor");

		testStepInfo("WR-V-35484-0120.08");
		administration.verifySecurityGroupColumnHeader("Inspection Stamp");

		//TODO:WR-V-35484-0120.09
		testStepInfo("WR-V-35484-0120.09");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName1, loginId1);
		accessControl.clickOnInActiveCheckbox("Active");
		clickOnButton("Ok");
		accessControl.verifyDataAddedInGrid("Login ID", loginId1, "accessControlLoginIdListGridContainer");
		clickOnConfigurationButton("Delete","pageContent");
		accessControl.clickonPopupButton("Do you want to Delete the Record?", "Yes");
		accessControl.clickonPopupButton("Successfully Done", "Ok");
		administration.clickOnTabs("Query");
		accessControl.clickOnInActiveCheckbox("Active");
		
		clickOnButton("Ok");
		accessControl.verifyDataAddedInGrid("Login ID", loginId1, "accessControlLoginIdListGridContainer");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		accessControl.enterText("Security Group", newSecurityGroup);
		accessControl.enterText("Description","New security group");
		accessControl.clickOnActiveCheckbox("Active");
		
		clickOnButton("Ok");
		accessControl.verifyDataAddedNotInGrid("Security Group", newSecurityGroup, "acSecurityGroupGridContainer");






	/*	//WR-V-35484-0120.02
		testStepInfo("WR-V-35484-0120.02");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, securityGroupLoginId);
		clickOnButton("Ok");
		clickOnTab("Security Group List");
		accessControl.verifyDataIsAlreadyExist("Security Group", securityGroup2, "reporting", "Delete");
		clickOnConfigurationButton("Save","pageContent");
		clickOnConfigurationButton("New","reporting");
		accessControl.enterQueryDetailsofProjectAccess("Security Group", securityGroup2);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("findSecurityGroupQueryResult","Ok");
		clickOnConfigurationButton("Save","pageContent");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		administration.enterDatainInputBox("Security Group",securityGroup2);
		clickOnButton("Ok");
		clickOnTab("Login Id List");
		administration.verifySecurityGroupAssociationWithLoginID("Login ID", securityGroupLoginId,"tab_secGrpLoginId");*/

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
