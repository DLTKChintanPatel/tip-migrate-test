package scenarios.SupplierManagement;

import iSAFE.ApplicationKeywords;
import baseClass.BaseClass;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SupplierManagement;


public class SM_REQN_1463 extends ApplicationKeywords {

	BaseClass obj;
	SupplierManagement supplierManagement;
	Nonconformance nonconformance;

	public SM_REQN_1463(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void tC_SM_REQN_1463() {
		obj.driver = driver;
		supplierManagement =new SupplierManagement(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String suppilerName = retrieve("SuppilerName");
		String loginId = retrieve("LoginId");

		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		filterGridColumn("Supplier Name","Supplier 1");
		nonconformance.clickOnGridFirstRow("smListGridContainer");
		clickOnTab("Supplier Recovery");
		supplierManagement.navigatedTabCheck("Supplier Recovery");  
		supplierManagement.clickOnelipseIcon("CA Number", "right","gridContainer");

		if (supplierManagement.testFailure || obj.testFailure || nonconformance.testFailure) {
			this.testFailure = true;
		}
	}
}

