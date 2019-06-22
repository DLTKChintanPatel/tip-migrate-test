package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;
import pages.Administration;

public class SM_REQN_1550 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Administration administration;

	public SM_REQN_1550(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1550() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");

		testStepInfo("The Application shall allow the user to edit records for the currently logged in Business Unit for available tabs");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		selectFromSettingsDropDown("Change Business Unit");
		administration.clickOnExistingBusinessUnitRow("Business Unit", "Submit", "submitBU");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		waitTime(5);
		clickOnButton("Find");
		waitTime(3);
		supplierMaster.generalTabFieldValidation();
		supplierMaster.addressTabFieldValidation();
		supplierMaster.surveyResultTabFieldValidation();
		supplierMaster.reportSetupTabFieldValidation();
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
