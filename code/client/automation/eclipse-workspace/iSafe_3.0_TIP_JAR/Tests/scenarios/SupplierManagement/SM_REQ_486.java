package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQ_486 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	SupplierManagement	supplierManagement;

	public SM_REQ_486(BaseClass obj) 
	{
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_486()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		supplierManagement = new SupplierManagement(obj);
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnTab("Commodity Status");
		supplierManagement.clickOnCommodityDropdownBox("dx-dropdowneditor-icon");
		supplierManagement.clickOnCommodityBox("4");
		supplierManagement.selectDropdownValueinCommodityStatus("APPROVED","APPROVED");
		clickOnButton("Save");
		
		if(accessControl.testFailure || administration.testFailure||supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}
