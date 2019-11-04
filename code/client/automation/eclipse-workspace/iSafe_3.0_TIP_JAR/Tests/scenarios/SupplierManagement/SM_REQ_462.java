package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_462 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;

	public SM_REQ_462(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQ_462()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);

		String id="smProcessCapabilityGridContainer";
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");	
		supplierManagement.clickOnDropdownBox("-3");
		supplierManagement.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
		supplierManagement.clickOnDropdownBox("-2");
		supplierManagement.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		clickOnButton("Find");
		waitForLoadingSpinner();
		clickOnTab("Process Capability");
		supplierMaster.retrieveColumnPositionINTable("Process Code",id);
		supplierMaster.retrieveColumnPositionINTable("Process Description", id);
		supplierMaster.retrieveColumnPositionINTable("Capability",id);
		supplierMaster.retrieveColumnPositionINTable("Capability Description",id);
		supplierMaster.retrieveColumnPositionINTable("Specification",id);
		supplierMaster.retrieveColumnPositionINTable("Revision",id);
		supplierMaster.retrieveColumnPositionINTable("Category Code",id);
		supplierMaster.retrieveColumnPositionINTable("Internal Specification",id);
		supplierMaster.retrieveColumnPositionINTable("Revision",id);
		supplierMaster.retrieveColumnPositionINTable("Revised By",id);
		supplierMaster.retrieveColumnPositionINTable("Date Revised",id);
		supplierMaster.retrieveColumnPositionINTable("Originating Business Unit",id);
		supplierMaster.retrieveColumnPositionINTable("Host Organization",id);
			
		if(accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}