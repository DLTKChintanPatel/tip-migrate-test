package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;
import pages.Administration;

public class SM_REQN_1549 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Administration administration;

	public SM_REQN_1549(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1549() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdown1WireFrame = retrieve("Dropdown1WireFrame");
		String dropdown2WireFrame = retrieve("Dropdown2WireFrame");

		testStepInfo("The Application shall present MBU records only when the user is logged into a MBU for all tabs");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		selectFromSettingsDropDown("Change Business Unit");
		administration.clickOnExistingBusinessUnitRow("Business Unit", "Submit", "submitBU");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		supplierMaster.clickOnDropdownBox("-3");
		supplierMaster.selectDropdownValueinSuppilerManagement("-3", dropdown1WireFrame);
		supplierMaster.clickOnDropdownBox("-2");
		supplierMaster.selectDropdownValueinSuppilerManagement("-2", dropdown2WireFrame);
		waitTime(5);
		clickOnButton("Find");
		supplierMaster.listedOnlyMBURecords();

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
