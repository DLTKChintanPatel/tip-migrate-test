package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.*;

public class SM_REQ_449 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	public SM_REQ_449(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_449() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);

		String dropdown1  = retrieve("Dropdown1WireFrame");
		String dropdown2  = retrieve("Dropdown2WireFrame");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");	
		supplierManagement.selectSupplierCategory(dropdown1);
		supplierManagement.selectSupplierCategorySearchOptions(dropdown2);
		supplierMaster.enterDatainInputBox("queryFind", "_");
		clickOnButton("Find");
		waitForLoadingSpinner();
		supplierMaster.verifyGridContainingData("_");
		if (accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}

	}
}
