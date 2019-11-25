
package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.PartStatus;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1566 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierManagement supplierManagement;
	Administration administration;
	SupplierMaster supplierMaster;	
	PartStatus partstatus;

	public SM_REQN_1566(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQN_1566() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);
		administration = new Administration(obj);
		supplierMaster = new SupplierMaster(obj);	
		partstatus = new PartStatus(obj);
		String businessUnit;
		
//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
//		clickOnButton("Ok");
		supplierManagement.selectFromSettingsDropDown("Change Business Unit");
		filterGridColumn("selectBU","Default BU ?","Yes");
		businessUnit = getGridColumnValue("selectBU","Business Unit");
		clickOnGridRow("selectBU",businessUnit,false);
		administration.popupOkAndCancelButton("Select data to change the Business Unit", "Submit");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "1");
		clickOnTab("Part Status");
		supplierManagement.navigatedTabCheck("Part Status");
		//supplierManagement.deleteDetailsinGrid();
		supplierManagement.insertOrDeleteButton("plus", "SMPartStatusParentId");
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("findPartNumberQueryResult", "Ok");
		if(waitForElementToBeVisible(supplierMaster.warningMessageOkButtonXpath, 10)) {
			clickOnConfigurationButton("Ok", "warningMess");
		}
		supplierManagement.headerValueChecksPartStatusSection("BU",businessUnit);
		
		if (obj.testFailure || accessControl.testFailure || supplierManagement.testFailure || administration.testFailure) {
			this.testFailure = true;
		}
	}
}