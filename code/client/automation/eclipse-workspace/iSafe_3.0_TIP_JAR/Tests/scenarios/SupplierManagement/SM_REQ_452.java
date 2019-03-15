package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQ_452 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	public SM_REQ_452(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_452() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdown1  = retrieve("Dropdown1");
		String dropdown2  = retrieve("Dropdown2");
		String mrpDropdownvalue1 = retrieve("MRPdropdownvalue1");
		String mrpDropdownvalue2 = retrieve("MRPdropdownvalue2");
		String mrpDropdownvalue3 = retrieve("MRPdropdownvalue3");
		String moduleName = retrieve("ModuleName");
		String tabName = retrieve("TabName");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab(moduleName);
		clickOnAccessControlTab(tabName);	
		supplierManagement.selectSupplierCategory(dropdown1);
		supplierManagement.selectSupplierCategorySearchOptions(dropdown2);
		supplierMaster.verifyDropdownValueisVisible("col-xs-12");
		System.out.println("Approved".substring(0,mrpDropdownvalue1.length()-(mrpDropdownvalue1.length() - 1) ));
		supplierMaster.selectDescriptionDropDown(mrpDropdownvalue1.substring(0,mrpDropdownvalue1.length()-(mrpDropdownvalue1.length() - 1)),"col-xs-12" );
		supplierMaster.verifyDropdownValuesV2(mrpDropdownvalue1,mrpDropdownvalue1.substring(0,mrpDropdownvalue1.length()-(mrpDropdownvalue1.length() - 1) ),"col-xs-12");
		supplierMaster.selectDescriptionDropDown(mrpDropdownvalue2.substring(0,mrpDropdownvalue2.length()-(mrpDropdownvalue2.length() - 1)),"col-xs-12");
		supplierMaster.verifyDropdownValuesV2(mrpDropdownvalue2,mrpDropdownvalue2.substring(0,mrpDropdownvalue2.length()-(mrpDropdownvalue2.length() - 1) ),"col-xs-12");
		supplierMaster.selectDescriptionDropDown(mrpDropdownvalue3.substring(0,mrpDropdownvalue3.length()-(mrpDropdownvalue3.length() - 1)), "col-xs-12" );
		supplierMaster.verifyDropdownValuesV2(mrpDropdownvalue3,mrpDropdownvalue3.substring(0,mrpDropdownvalue3.length()-(mrpDropdownvalue3.length() - 1) ),"col-xs-12");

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
