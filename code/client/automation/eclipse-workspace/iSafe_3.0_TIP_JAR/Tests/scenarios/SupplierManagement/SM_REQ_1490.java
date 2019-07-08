package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;


public class SM_REQ_1490 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierManagement	supplierManagement;

	public SM_REQ_1490(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}
	
	public void sM_REQ_1490() {

		try {
			
			obj.driver = driver;

			accessControl = new AccessControl(obj);
			supplierManagement = new SupplierManagement(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			String approvalist= retrieve("approvalist");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Approval Group");
			supplierManagement.approvalGroups();
			clickOnSideTab("Supplier Management");
			clickOnAccessControlTab("Supplier Master");
			waitTime(5);
			clickOnTab("Address");
			supplierManagement.primary_Internal_Contact(approvalist);
			
			if(accessControl.testFailure || supplierManagement.testFailure || obj.testFailure || login_logout.testFailure) {
				this.testFailure = true;
			}
			
			
		} catch (Exception e) {
			e.printStackTrace();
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