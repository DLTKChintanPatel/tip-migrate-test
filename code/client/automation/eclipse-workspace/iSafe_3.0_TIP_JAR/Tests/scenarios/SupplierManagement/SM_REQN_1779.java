package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1779 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierMaster supplierMaster;

	public SM_REQN_1779(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQN_1779()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("SR");
		clickOnTab("Menu Item Access");
		//administration.clickonMenuItemAccessDropdownIcon("Access Type","Security Group","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		clickOnButton("Default All");
		//administration.scrollUpMenuItemAccess();
		//.clickOnTab("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		administration.verifySideTabNotPresent("Supplier Management");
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
