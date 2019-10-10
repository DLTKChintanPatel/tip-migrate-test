
package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.SupplierManagementModule.PartStatus;
import pages.SupplierManagementModule.SupplierManagement;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1567 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierManagement supplierManagement;

	public SM_REQN_1567(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void sM_REQN_1567() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);
	
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String businessUnit;

//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		supplierManagement.selectFromSettingsDropDown("Change Business Unit");
//		supplierManagement.clickOnExistingBusinessUnitRow("Business Unit", "Submit", "submitBU");
		filterGridColumn("selectBU","Default BU ?","Yes");
		businessUnit = getGridColumnValue("selectBU","Business Unit");
		clickOnGridRow("selectBU",businessUnit,false);
		clickOnConfigurationButton("Submit","selectBU");

		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		filterGridColumn("Supplier", SupplierMaster.supplier);
		clickOnGridRow("smListGridContainer", "1");
		/*waitLoadingSpinExist();*/
		clickOnTab("Part Status");
		supplierManagement.navigatedTabCheck("Part Status");
		//supplierManagement.deleteDetailsinGrid();
		supplierManagement.insertOrDeleteButton("plus", "SMPartStatusParentId");
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("findPartNumberQueryResult", "Ok");
		supplierManagement.multiselectPartyStatus();

		if (accessControl.testFailure || obj.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}
