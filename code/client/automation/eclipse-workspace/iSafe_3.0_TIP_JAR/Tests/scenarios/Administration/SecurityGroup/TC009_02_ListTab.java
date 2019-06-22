package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC009_02_ListTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC009_02_ListTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void listTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		administration.enterDatainInputBox("Security Group",securityGroup);
		administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		waitTime(5);

		//WR-V-35484-0100.41
		testStepInfo("WR-V-35484-0100.41");
		administration.verifyTabMayPresent("List");

		//WR-V-35484-0100.42
		testStepInfo("WR-V-35484-0100.42");
		administration.verifyListTabisDisplayed("acSecurityGroupGridContainer","Security Group");

		//WR-V-35484-0100.43
		testStepInfo("WR-V-35484-0100.43");
		administration.verifyScreenHeader("vm.domain.currentSelectedRecord.securityGroup",securityGroup,"Security Group");
		administration.verifyScreenHeader("vm.domain.currentSelectedRecord.securityDesc",securityGroupDescription,"Description");

		//WR-V-35484-0100.45
		testStepInfo("WR-V-35484-0100.45");
		administration.verifySecurityGroupListColumnHeader("Security Group");

		//WR-V-35484-0100.46
		testStepInfo("WR-V-35484-0100.46");
		administration.verifySecurityGroupListColumnHeader("Description");

		//WR-V-35484-0100.44
		testStepInfo("WR-V-35484-0100.44");
		administration.verifyQueryDataisSameasinListTab("Security Group", securityGroup,"acSecurityGroupGridContainer");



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
