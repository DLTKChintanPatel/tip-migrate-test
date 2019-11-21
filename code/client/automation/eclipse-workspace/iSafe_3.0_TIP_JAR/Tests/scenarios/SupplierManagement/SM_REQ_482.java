package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.*;;

public class SM_REQ_482  extends ApplicationKeywords {

		BaseClass obj;
		AccessControl accessControl;
		SupplierManagement	supplierManagement;
		MasterData masterData;
		Nonconformance nonConformance;

		public SM_REQ_482(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;
		}
		
		public void sM_REQ_482()
		{
			obj.driver = driver;
			accessControl = new AccessControl(obj);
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
			clickOnButton("Find");
			clickOnButton("Find");
			clickOnGridRow("smListGridContainer", "5");
			clickOnTab("Commodity Status");
			supplierManagement.deleteExistingGridRows("smCommodityGridContainer");
			supplierManagement.Addcomoditydropdownandsupplierstatus(commoditydrpdown, CommodityHeaderName, Approvalstatus, Approvalheader);
			supplierManagement.Editcomoditydropdownandsupplierstatus(commoditydrpdown, CommodityHeaderName, Approvalstatus, Approvalheader, anothercommoditydrpdown);
			supplierManagement.delete(CommodityHeaderName, commoditydrpdown);
		
			if(accessControl.testFailure || supplierManagement.testFailure || masterData.testFailure || nonConformance.testFailure) {
				this.testFailure = true;
			}
	}
}
