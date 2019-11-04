package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQ_458 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Setup setup;
	SupplierManagement supplierManagement;
	

	public SM_REQ_458(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void tC_SM_REQ_458() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		supplierManagement =new SupplierManagement(obj);
		
		String suppilerName = retrieve("SuppilerName");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");

		clickOnButton("Find");
		waitForLoadingSpinner();
		filterGridColumn("smListGridContainer", "Supplier Name", suppilerName);
		supplierManagement.clickOnSuppilerMasterExistingRow("Supplier Name", suppilerName, "smListGridContainer");
		supplierManagement.navigatedTabCheck("General");
		
		if (accessControl.testFailure || setup.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}