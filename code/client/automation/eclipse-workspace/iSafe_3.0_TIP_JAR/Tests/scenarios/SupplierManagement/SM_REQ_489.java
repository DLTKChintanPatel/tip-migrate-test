package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQ_489 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	public SM_REQ_489(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_489() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
	
		supplierMaster = new SupplierMaster(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		//String suppilerQuery  = retrieve("SuppilerQuery");
		String dropdown1WireFrame  = retrieve("Dropdown1WireFrame");
		String dropdown2WireFrame  = retrieve("Dropdown2WireFrame");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
		supplierMaster.clickOnDropdownBox("-3");
		supplierMaster.selectDropdownValueinSuppilerManagement("-3",dropdown1WireFrame);
		supplierMaster.clickOnDropdownBox("-2");
		supplierMaster.selectDropdownValueinSuppilerManagement("-2",dropdown2WireFrame);
		clickOnButton("Find");
		clickOnTab("Commodity Status");
		supplierMaster.insertOrDeleteButton("plus");
	    supplierMaster.clickOnCommodityDropdownBoxIcon("dx-dropdowneditor-icon");
	    supplierMaster.clickOnCommodityDropdownBox("2");
	    supplierMaster.clickOnCommodityTab("4" );
	    supplierMaster.clickOnCommodityDropdownBoxIcon("dx-dropdowneditor-icon");
		supplierMaster.clickOnCommodityDropdownBox("1");
		supplierMaster.clickOnCommodityTab("3" );
		
	 
		
		supplierMaster.verifyDupCommodityCode("dx-overlay-wrapper dx-invalid-message dx-invalid-message-always dx-datagrid-invalid-message");

		if (login_logout.testFailure || accessControl.testFailure || supplierMaster.testFailure) {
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
