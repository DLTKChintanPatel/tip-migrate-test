package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.*;
import pages.Administration;

public class SM_REQN_1550 extends ApplicationKeywords {

	BaseClass obj;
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
		String loginId = retrieve("LoginId");
		String businessUnit;

		testStepInfo("The Application shall allow the user to edit records for the currently logged in Business Unit for available tabs");
//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails("LogIn Id", loginId);
//		clickOnButton("Ok");
//		selectFromSettingsDropDown("Change Business Unit");
//		filterGridColumn("selectBU","Default BU ?","Yes");
//		businessUnit = getGridColumnValue("selectBU","Business Unit");
//		clickOnGridRow("selectBU",businessUnit,false);
//		clickOnConfigurationButton("Submit","selectBU");

		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		filterGridColumn("Supplier", supplierMaster.supplier);
		clickOnGridRow("smListGridContainer", "1");
		supplierMaster.generalTabFieldValidation();
		clickOnConfigurationButton("Cancel","pageContent");
		supplierMaster.addressTabFieldValidation();
		clickOnConfigurationButton("Cancel","pageContent");
		supplierMaster.surveyResultTabFieldValidation();
		clickOnConfigurationButton("Cancel","pageContent");
		supplierMaster.reportSetupTabFieldValidation();
		clickOnConfigurationButton("Cancel","pageContent");

		if (accessControl.testFailure || supplierMaster.testFailure || administration.testFailure) {
			this.testFailure = true;
		}
	}
}
