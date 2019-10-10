package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_469 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	public SM_REQ_469(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQ_469()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);

		String status= "readonly";
		String id= "smProcessCapabilityGridContainer";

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
		
		int columnPosi=supplierMaster.retrieveColumnPositionINTable("Process Code",id);
		supplierMaster.retrieveStatusInTable("Process Code",columnPosi,status,id);
		
	     columnPosi=supplierMaster.retrieveColumnPositionINTable("Process Description",id);
		supplierMaster.retrieveStatusInTable("Process Description",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Capability Description",id);
		supplierMaster.retrieveStatusInTable("Capability Description",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Specification",id);
		supplierMaster.retrieveStatusInTable("Specification",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Category Code",id);
		supplierMaster.retrieveStatusInTable("Category Code",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Internal Specification",id);
		supplierMaster.retrieveStatusInTable("Internal Specification",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Revision",id);
		supplierMaster.retrieveStatusInTable("Revision",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Revised By",id);
		supplierMaster.retrieveStatusInTable("Revised By",columnPosi,status,id);

		columnPosi=supplierMaster.retrieveColumnPositionINTable("Date Revised",id);
		supplierMaster.retrieveStatusInTable("Date Revised",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Originating Business Unit",id);
		supplierMaster.retrieveStatusInTable("Orginating Business Unit",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Host Organization",id);
		supplierMaster.retrieveStatusInTable("Host Organization",columnPosi,status,id);
		
		if(accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}