package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.*;

public class SM_REQ_490 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	MasterData masterData;
	Nonconformance nonConformance;
	SupplierManagement supplierManagement;

	public SM_REQ_490(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_490() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		masterData = new MasterData(obj);
		nonConformance = new Nonconformance(obj);
		supplierManagement = new SupplierManagement(obj);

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

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Business Unit");
		clickOnTab("Integration");
		supplierMaster.toCheckEnabled("Activate Supplier Management By Site Code");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
		supplierMaster.selectDropdownValueinSuppilerManagement("-3", "Supplier Number");
		supplierMaster.selectDropdownValueinSuppilerManagement("-2", "Which is not blank");
		clickOnButton("Find");
		clickOnButton("Find");
		clickOnTab("Commodity Status");
		supplierManagement.Addcomoditydropdownandsupplierstatus(commoditydrpdown, CommodityHeaderName, Approvalstatus, Approvalheader);
		supplierMaster.getCommodityGridElements("dx-datagrid-text-content dx-text-content-alignment-left dx-text-content-alignment-right dx-header-filter-indicator");

		if (accessControl.testFailure || supplierMaster.testFailure || masterData.testFailure || nonConformance.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}
