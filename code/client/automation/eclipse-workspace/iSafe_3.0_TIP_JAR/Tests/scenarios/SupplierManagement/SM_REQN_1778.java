package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1778 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;


	public SM_REQN_1778(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQN_1778()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);
		supplierManagement = new SupplierManagement(obj);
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
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");	
		supplierManagement.clickOnDropdownBox("-3");
		supplierManagement.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
		waitLoadingSpinExist();
		supplierManagement.clickOnDropdownBox("-2");
		supplierManagement.selectDropdownValueinSuppilerManagement("-2","Equals");
		supplierMaster.enterTextData("vm.element.dataSource[vm.element.bindValue]", "1");
		clickOnButton("Find");
<<<<<<< HEAD
		clickOnTab("Part Status");
	   accessControl.verifyButtonisDisabledInSM();
		//waitTime(10);
		//waitLoadingSpinExist();
=======
>>>>>>> 7be2c74997aabffe9cf0d11509b4df0784e67722
		clickOnTab("Part Status");
	   accessControl.verifyButtonisDisabledInSM();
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
	  
	   

						if(accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure) {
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