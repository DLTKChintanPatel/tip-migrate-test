package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.PartStatus;

public class SM_REQ_550 extends ApplicationKeywords {
	
	BaseClass obj;
	AccessControl accessControl;
	SupplierManagement supplierManagement;
	
	PartStatus partstatus;

	public SM_REQ_550(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	public void sM_REQ_550() {

		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);

		obj.clickOnSideTab("Access Control");
		obj.clickOnAccessControlTab("Login Id");
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		obj.clickOnButton("Ok");
		obj.clickOnSideTab("Supplier Management");
		obj.clickOnAccessControlTab("Supplier Master");
		obj.clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "2");
		obj.clickOnTab("Part Status");
		supplierManagement.navigatedTabCheck("Part Status");
		supplierManagement.manipulation();
		supplierManagement.selectpartPopUpValue("Query");
		supplierManagement.selectPartStatusMultipleQuery();
		supplierManagement.verifyPartStatusOutbound();
		supplierManagement.removeManipulation();
		
		if (accessControl.testFailure || obj.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}
