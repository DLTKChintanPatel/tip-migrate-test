package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;
import pages.Administration;

public class SM_REQN_1548 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Administration administration;
	public SM_REQN_1548(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1548() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdown1WireFrame  = retrieve("Dropdown1WireFrame");
		String dropdown2WireFrame  = retrieve("Dropdown2WireFrame");
		String suppilerName = retrieve("SuppilerName");
		String textbox = retrieve("TextBox");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
/*		selectFromSettingsDropDown("Change Business Unit");
		administration.clickOnExistingBusinessUnitRow("Business Unit","Submit","submitBU");
		*/
		supplierMaster.clickOnDropdownBox("-3");
		supplierMaster.selectDropdownValueinSuppilerManagement("-3",dropdown1WireFrame);
		supplierMaster.clickOnDropdownBox("-2");
		supplierMaster.selectDropdownValueinSuppilerManagement("-2",dropdown2WireFrame);
	    waitTime(8);
		clickOnButton("Find");
	    waitTime(5);
		supplierMaster.clickOnSuppilerMasterExistingRow("Supplier Name", suppilerName, "smListGridContainer");
		//clickOnTab("General");
		supplierMaster.verifyFieldisDisabled(textbox);


		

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
