package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.*;

public class SM_REQ_519 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Nonconformance nonConformance;

	public SM_REQ_519(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void sM_REQ_519()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =  new SupplierMaster(obj);
		nonConformance = new Nonconformance(obj);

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
			if (!verifyGridIsEmpty("SMRatingHistoryParentId")) {
				clickOnGridRow("SMRatingHistoryParentId", "1");
				supplierMaster.clickOnTab("Receiving Delivery");
				supplierMaster.TabCheck("Receiving Delivery");
				supplierMaster.clickOnTab("Receiving Quality");
				supplierMaster.TabCheck("Receiving Quality");
				supplierMaster.clickOnTab("PO Delivery");
				supplierMaster.TabCheck("PO Delivery");
				supplierMaster.clickOnTab("Corrective Action");
				supplierMaster.TabCheck("Corrective Action");
				supplierMaster.clickOnTab("Nonconformance");
				supplierMaster.TabCheck("Nonconformance");
				supplierMaster.clickOnTab("Qualitative");
				supplierMaster.TabCheck("Qualitative");
				supplierMaster.clickOnTab("1 Month");
				supplierMaster.TabCheck("1 Month");
				assertEquals(nonConformance.getTextFromLabel("Blended Rating"), "Blended Rating", "Title doesn't match as expected.");
				supplierMaster.clickOnTab("3 Month");
				supplierMaster.TabCheck("3 Month");
				assertEquals(nonConformance.getTextFromLabel("Blended Rating"), "Blended Rating", "Title doesn't match as expected.");
				supplierMaster.clickOnTab("6 Month");
				supplierMaster.TabCheck("6 Month");
				assertEquals(nonConformance.getTextFromLabel("Blended Rating"), "Blended Rating", "Title doesn't match as expected.");
				supplierMaster.clickOnTab("12 Month");
				supplierMaster.TabCheck("12 Month");
				assertEquals(nonConformance.getTextFromLabel("Blended Rating"), "Blended Rating", "Title doesn't match as expected.");
			}
		}
		
		if(accessControl.testFailure || supplierMaster.testFailure || nonConformance.testFailure) {
			this.testFailure = true;
		}
	}
}
