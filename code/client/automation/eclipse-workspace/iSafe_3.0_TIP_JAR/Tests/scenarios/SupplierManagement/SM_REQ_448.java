package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQ_448 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	public SM_REQ_448(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void tC_SM_REQ_448() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String supplierQuery  = retrieve("SupplierQuery");
		String dropdown1  = retrieve("Dropdown1");
		String dropdown2  = retrieve("Dropdown2");
		String moduleName = retrieve("ModuleName");
		String tabName = retrieve("TabName");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab(moduleName);
		clickOnAccessControlTab(tabName);	
		//supplierMaster.clickOnDropdownBox("-3");
		supplierManagement.selectSupplierCategory(dropdown1);
		//supplierMaster.clickOnDropdownBox("-2");
		supplierManagement.selectSupplierCategorySearchOptions(dropdown2);
		supplierMaster.enterDatainInputBox("queryFind", supplierQuery);
	    waitTime(5);
		clickOnButton("Find");
		//waitLoadingSpinExist();
		supplierMaster.verifyGridContainingData(supplierQuery);
		if (login_logout.testFailure || accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}

	}

	public void login() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}
}
