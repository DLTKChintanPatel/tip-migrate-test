package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.*;

public class SM_REQ_522 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;

	public SM_REQ_522(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void sM_REQ_522()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =  new SupplierMaster(obj);

		String SupplierName= retrieve("SupplierName");

		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");

//		This test case is test data dependent, as we are not being able to generate data in Rating History grid
		filterGridColumn("smListGridContainer", "Supplier", SupplierName);
		if(!verifyGridIsEmpty("smListGridContainer")) {
			clickOnGridRow("smListGridContainer", "1");
			clickOnTab("Rating History");
			if(!verifyGridIsEmpty("SMRatingHistoryParentId")) {
				clickOnGridRow("SMRatingHistoryParentId","1");
				clickOnTab("Receiving Delivery");
				supplierMaster.verifyFieldisDisabled("Allowable days late");
			}
		}
		
		if(accessControl.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}
}
