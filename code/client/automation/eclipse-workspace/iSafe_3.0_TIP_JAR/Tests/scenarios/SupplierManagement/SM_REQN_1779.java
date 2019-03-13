package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQN_1779 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
<<<<<<< HEAD
	SuppilerManagement supplierManagement;
=======
	SupplierManagement supplierManagement;
>>>>>>> 7be2c74997aabffe9cf0d11509b4df0784e67722
	public SM_REQN_1779(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void sm_REQN_1779()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
<<<<<<< HEAD
		supplierManagement = new SuppilerManagement(obj);
=======
		supplierManagement = new SupplierManagement(obj);
>>>>>>> 7be2c74997aabffe9cf0d11509b4df0784e67722
		administration=new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdownOption=retrieve("dropdownOption");
		String dropdownOption1=retrieve("dropdownOption1");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("SR");
		clickOnTab("Menu Item Access");
		supplierManagement.clickonAccessDropdownOption(dropdownOption);
		clickOnButton("Default All");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		administration.verifySideTabNotPresent("Supplier Management");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("SR");
		clickOnTab("Menu Item Access");
		supplierManagement.clickonAccessDropdownOption(dropdownOption1);
		clickOnButton("Default All");
		clickOnAccessControlButton("Save","tab_identification");
<<<<<<< HEAD
		
		
		
//				clickOnSideTab("Access Control");
//		   clickOnAccessControlTab("Menu Item Access");
//		   accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
//		   accessControl.selectDropdownMenuItemAccessValue("SR");
//		   clickOnTab("Menu Item Access");
//		   supplierManagement.clickonAccessDropdownOption(dropdownOption1);
//		   clickOnButton("Default All");
//		   clickOnAccessControlButton("Save","tab_identification");
		   
		   
		if(accessControl.testFailure || supplierManagement.testFailure ||administration.testFailure) {
			this.testFailure = true;
			}
		
=======



		//				clickOnSideTab("Access Control");
		//		   clickOnAccessControlTab("Menu Item Access");
		//		   accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		//		   accessControl.selectDropdownMenuItemAccessValue("SR");
		//		   clickOnTab("Menu Item Access");
		//		   supplierManagement.clickonAccessDropdownOption(dropdownOption1);
		//		   clickOnButton("Default All");
		//		   clickOnAccessControlButton("Save","tab_identification");


		if(accessControl.testFailure || supplierManagement.testFailure ||administration.testFailure) {
			this.testFailure = true;
		}

>>>>>>> 7be2c74997aabffe9cf0d11509b4df0784e67722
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
