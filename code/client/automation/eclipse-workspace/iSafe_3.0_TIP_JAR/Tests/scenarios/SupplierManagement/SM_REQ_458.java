package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_458 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierManagement supplierManagement;
	Nonconformance nonconformance;

	public SM_REQ_458(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void tC_SM_REQ_458() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);
		nonconformance = new Nonconformance(obj);

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");

		clickOnConfigurationButton("Create", "pageContent");
		String supplier = getConfigProperty("TestDataPrefix")+getRandomString(4);
		nonconformance.setValueInSpecificField("Supplier", supplier.toUpperCase());
		nonconformance.setValueInSpecificField("Parent Supplier ID",getConfigProperty("TestDataPrefix")+getRandomString(4));
		nonconformance.selectDropDownValue("SR Category",null,true);
		clickOnConfigurationButton("Save", "pageContent");

		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		filterGridColumn("smListGridContainer", "Supplier", supplier.toUpperCase());
		supplierManagement.clickOnSuppilerMasterExistingRow("Supplier", supplier.toUpperCase(), "smListGridContainer");
		supplierManagement.navigatedTabCheck("General");
		
		if (accessControl.testFailure || supplierManagement.testFailure || nonconformance.testFailure) {
			this.testFailure = true;
		}
	}
}