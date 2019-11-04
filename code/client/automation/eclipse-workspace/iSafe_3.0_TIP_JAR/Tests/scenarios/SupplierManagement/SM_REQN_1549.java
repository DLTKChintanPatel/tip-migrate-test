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
		String businessUnit;

		testStepInfo("The Application shall present MBU records only when the user is logged into a MBU for all tabs");
//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		selectFromSettingsDropDown("Change Business Unit");
//		administration.clickOnExistingBusinessUnitRow("Business Unit", "Submit", "submitBU");
		filterGridColumn("selectBU","Default BU ?","Yes");
		businessUnit = getGridColumnValue("selectBU","Business Unit");
		clickOnGridRow("selectBU",businessUnit,false);
		clickOnConfigurationButton("Submit","selectBU");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
//		supplierMaster.clickOnDropdownBox("-3");
//		supplierMaster.selectDropdownValueinSuppilerManagement("-3", dropdown1WireFrame);
//		supplierMaster.clickOnDropdownBox("-2");
//		supplierMaster.selectDropdownValueinSuppilerManagement("-2", dropdown2WireFrame);
		clickOnButton("Find");
		clickOnButton("Find");
		assertEquals(getGridColumnValue("smListGridContainer","Business Unit"),businessUnit,"Business Unit column value shoult be "+businessUnit);

		if (obj.testFailure || accessControl.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}

	}
}
