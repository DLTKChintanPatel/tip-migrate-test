package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.*;

public class SM_REQ_495 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	MasterData masterData;
	Nonconformance nonConformance;

	public SM_REQ_495(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_495() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);
		masterData = new MasterData(obj);
		nonConformance = new Nonconformance(obj);

		String CommodityHeaderName= retrieve("CommodityHeaderName");
		String Approvalstatus= retrieve("Approvalstatus");
		String Approvalheader=retrieve("Approvalheader");
		String commoditydrpdown = retrieve("commoditydrpdown");
		String anothercommoditydrpdown= retrieve("anothercommoditydrpdown");

		String[] commodityCodeList = {commoditydrpdown, anothercommoditydrpdown};

		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Commodity Code");
		for (String commodityCode: commodityCodeList) {
			clickOnTab("Query");
			masterData.selectDeselectCheckboxInMasterData("", "Active", true);
			nonConformance.setValueInSpecificField("print-view-container", "Commodity Code", commodityCode, false);
			clickOnConfigurationButton("Ok", "print-view-container");
			clickOnTab("List");
			if (verifyGridIsEmpty(masterData.divIDcommodityCodeListGridContainer) || !commodityCode.equalsIgnoreCase(getGridColumnValue(masterData.divIDcommodityCodeListGridContainer, "Commodity Code", 10))) {
				clickOnTab("Query");
				masterData.selectDeselectCheckboxInMasterData("", "Active", false);
				nonConformance.setValueInSpecificField("print-view-container", "Commodity Code", commodityCode, false);
				clickOnConfigurationButton("Ok", "print-view-container");
				clickOnTab("List");
				if (verifyGridIsEmpty(masterData.divIDcommodityCodeListGridContainer) || !commodityCode.equalsIgnoreCase(getGridColumnValue(masterData.divIDcommodityCodeListGridContainer, "Commodity Code", 10))) {
					clickOnConfigurationButton("New", "pageContent");
					masterData.setValueInSpecificField("print-view-container", "Commodity Code", commodityCode, false);
					clickOnConfigurationButton("Save", "pageContent");
				} else {
					clickOnButton("Reactivate");
				}
			}
		}

		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		supplierMaster.selectDropdownValueinSuppilerManagement("-3", "Commodity Code");
		supplierMaster.selectDropdownValueinSuppilerManagement("-2", "Which is not blank");
		clickOnButton("Find");
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "5");
		clickOnTab("Commodity Status");
		supplierManagement.deleteExistingGridRows("smCommodityGridContainer");

		int noOfRecords=2;
		for(String commodity : commodityCodeList)
		{
			supplierManagement.Addcomoditydropdownandsupplierstatus(commodity, CommodityHeaderName, Approvalstatus, Approvalheader);
		}
		String[] gridcolumnValue = getAllGridColumnValue("smCommodityGridContainer", "Commodity Code");
		assertEquals(String.valueOf(gridcolumnValue.length), "2", "Commodity status grid should contains two rows");

		if (accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure || masterData.testFailure) {
			this.testFailure = true;
		}
	}
}