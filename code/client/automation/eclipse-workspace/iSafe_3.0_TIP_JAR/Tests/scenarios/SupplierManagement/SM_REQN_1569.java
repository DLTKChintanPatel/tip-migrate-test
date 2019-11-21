package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1569 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierManagement supplierManagement;

	public SM_REQN_1569(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void sM_REQN_1569() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);

//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "1");
		clickOnTab("Part Status");
		supplierManagement.navigatedTabCheck("Part Status");
		supplierManagement.deleteDetailsinGrid();	
		supplierManagement.insertOrDeleteButton("plus", "SMPartStatusParentId");
		clickOnButton("Query");
		clickOnGridRow("partNumberListGridContainer","2");
		accessControl.clickOnOkButtonForFindProject("findPartNumberQueryResult", "Ok");
//		supplierManagement.multiselectPartyStatus();
//		supplierManagement.selectbytext("Mass Update");
//		supplierManagement.massupdateDropDown();
//		supplierManagement.statusconfirmation("Ok");
//		supplierManagement.headerValueChecksPartStatusSection("Supplier Status","UNAPPROVED");
//		supplierManagement.addDropdownandsupplierstatus("APPROVED", "Supplier Status","Part Number", "SMPartStatusParentId", "MBUTESTPART");
//		supplierManagement.headerValueChecksdrpValueChanged("Supplier Status", "MBUTESTPART", "APPROVED");
		selectDropdownValueIntoGridColumnFirstRow("smPartStatusGridContainer","Supplier Status","APPROVED");
		assertEquals(getGridColumnValue("smPartStatusGridContainer","Supplier Status"),"APPROVED","Column value should be APPROVED");
        clickOnConfigurationButton("Cancel", "pageContent");

		if (accessControl.testFailure || obj.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}
