package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQN_1544 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierManagement	supplierManagement;

	public SM_REQN_1544(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}
	
	public void sM_REQN_1544() {
		
		try {
			obj.driver = driver;

			accessControl = new AccessControl(obj);
			supplierManagement = new SupplierManagement(obj);
			administration = new Administration(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");	
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("SR");
			clickOnTab("Menu Item Access");
			
			administration.clickonMenuItemAccessDropdownIcon("Access Type","General Information","tab_identification","Tabsheet");
			administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
			administration.scrollUpMenuItemAccess();
			administration.clickOnTabs("Menu Item Access");
			clickOnAccessControlButton("Save","tab_identification");
			
			logout();
			login();
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			
			clickOnSideTab("Supplier Management");
			clickOnAccessControlTab("Supplier Master");
			clickOnTab("General");
			waitTime(5);
			supplierManagement.addCheck();

	
			
		} catch (Exception e) {
			e.printStackTrace();
		}
		
		if(accessControl.testFailure || supplierManagement.testFailure || administration.testFailure) {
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
