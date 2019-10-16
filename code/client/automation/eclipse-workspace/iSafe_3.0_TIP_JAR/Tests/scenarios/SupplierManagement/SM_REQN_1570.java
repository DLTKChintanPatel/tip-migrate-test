package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.PartStatus;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1570 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierManagement supplierManagement;
	PartStatus partstatus;
	SupplierMaster supplierMaster;

	public SM_REQN_1570(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void sM_REQN_1570() {

		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj);
		supplierManagement =new SupplierManagement(obj);
		partstatus = new PartStatus(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");

//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");

		clickOnButton("Find");
		clickOnButton("Find");
//		filterGridColumn("Supplier", SupplierMaster.supplier);
		filterGridColumn("Supplier", SupplierMaster.supplier);
		clickOnGridRow("smListGridContainer", "1");
		clickOnTab("Part Status");
		supplierManagement.navigatedTabCheck("Part Status");
		supplierManagement.insertOrDeleteButton("plus", "SMPartStatusParentId");
		clickOnButton("Query");
		clickOnGridRow("partNumberListGridContainer","2");
		accessControl.clickOnOkButtonForFindProject("findPartNumberQueryResult", "Ok");
		supplierManagement.multiselectPartyStatus();
		supplierManagement.selectbytext("Mass Update");
		supplierManagement.massupdateDropDown();
		supplierManagement.statusconfirmation("Ok");
//		supplierManagement.headerValueChecksPartStatusSection("Supplier Status","APPROVED");
//		supplierManagement.addDropdownandsupplierstatus("APPROVED", "Supplier Status","Part Number", "SMPartStatusParentId", "MBUTESTPART");
//		supplierManagement.headerValueChecksdrpValueChanged("Supplier Status", "MBUTESTPART", "APPROVED");
//		selectDropdownValueIntoGridColumnFirstRow("smPartStatusGridContainer","Supplier Status","APPROVED");
		assertEquals(getGridColumnValue("smPartStatusGridContainer","Supplier Status"),"UNAPPROVED","Column value should be APPROVED");
		clickOnTab("Part Status");
		clickOnConfigurationButton("Save", "pageContent");

		if (accessControl.testFailure|| supplierManagement.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}


