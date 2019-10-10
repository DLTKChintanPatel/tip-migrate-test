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
		String suppilerName = "Supplier 1";
		String textbox = retrieve("TextBox");
//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
/*		selectFromSettingsDropDown("Change Business Unit");
		administration.clickOnExistingBusinessUnitRow("Business Unit","Submit","submitBU");
		*/
//		supplierMaster.clickOnDropdownBox("-3");
//		supplierMaster.selectDropdownValueinSuppilerManagement("-3",dropdown1WireFrame);
//		supplierMaster.clickOnDropdownBox("-2");
//		supplierMaster.selectDropdownValueinSuppilerManagement("-2",dropdown2WireFrame);
		clickOnButton("Find");
		clickOnButton("Find");
//		nonconformance.clickOnGridFirstRow("smListGridContainer");
		clickOnGridRow("smListGridContainer", "1");
		//clickOnTab("General");
		supplierMaster.verifyFieldisDisabled(textbox);


		

		if (obj.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}

	}
}
