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
	public SM_REQ_452(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_452() {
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
		supplierMaster.verifyDropdownValueisVisible("col-xs-12");
		System.out.println("Approved".substring(0,"Approved".length()-("Approved".length() - 1) ));
		supplierMaster.selectDescriptionDropDown("Approved".substring(0,"Approved".length()-("Approved".length() - 1)),"col-xs-12" );
		supplierMaster.verifyDropdownValuesV2("Approved","Approved".substring(0,"Approved".length()-("Approved".length() - 1) ),"col-xs-12");
		supplierMaster.selectDescriptionDropDown("Disapproved".substring(0,"Disapproved".length()-("Disapproved".length() - 1)),"col-xs-12");
		supplierMaster.verifyDropdownValuesV2("Disapproved","Disapproved".substring(0,"Disapproved".length()-("Disapproved".length() - 1) ),"col-xs-12");
		supplierMaster.selectDescriptionDropDown("Unapproved".substring(0,"Unapproved".length()-("Unapproved".length() - 1)), "col-xs-12" );
		supplierMaster.verifyDropdownValuesV2("Unapproved","Unapproved".substring(0,"Unapproved".length()-("Unapproved".length() - 1) ),"col-xs-12");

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
