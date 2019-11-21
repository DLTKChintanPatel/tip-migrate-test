package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;
import pages.Administration;

public class SM_REQN_1580 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Administration administration;

	public SM_REQN_1580(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1580() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");

		testStepInfo("The Application shall allow the internal user with edit capability to insert a new supplier master record");
//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
//		selectFromSettingsDropDown("Change Business Unit");
//		administration.clickOnExistingBusinessUnitRow("Business Unit", "Submit", "submitBU");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "1");
		supplierMaster.generalTabFieldValidation();
		clickOnConfigurationButton("Cancel","pageContent");
		supplierMaster.addressTabFieldValidation();
		clickOnConfigurationButton("Cancel","pageContent");
		supplierMaster.surveyResultTabFieldValidation();
		clickOnConfigurationButton("Cancel","pageContent");
		supplierMaster.reportSetupTabFieldValidation();
		clickOnConfigurationButton("Cancel","pageContent");

		if (obj.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}
}
