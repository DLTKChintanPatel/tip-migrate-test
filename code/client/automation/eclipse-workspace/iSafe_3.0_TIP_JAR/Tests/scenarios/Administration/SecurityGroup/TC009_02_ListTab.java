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


	public void ListTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Security Group");
		administration.enterDatainInputBox("Security Group",securityGroup);
		administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		administration.verifyTabMayPresent("List");
		administration.verifyListTabisDisplayed("acSecurityGroupGridContainer","Security Group");
		administration.verifyScreenHeaderData("col-md-4", securityGroup);
		administration.verifyScreenHeaderData("col-md-6", securityGroupDescription);
		administration.verifySecurityGroupListColumnHeader("Security Group");
		administration.verifySecurityGroupListColumnHeader("Description");
		administration.verifySecurityGroupListColumnHeader("Allow Security Group to Use the Part Number Function");
		administration.verifySecurityGroupListColumnHeader("Allow Security Group to Use the Process Code Function");
		administration.verifySecurityGroupListColumnHeader("Business Unit");
		administration.verifyQueryDataisSameasinListTab("Security Group", securityGroup);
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
