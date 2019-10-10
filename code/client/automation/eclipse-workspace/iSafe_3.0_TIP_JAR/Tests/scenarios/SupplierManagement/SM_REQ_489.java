package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;


public class SM_REQ_489 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;
	SupplierMaster supplierMaster;
	SupplierManagement	supplierManagement;
	MasterData masterData;

	public SM_REQ_489(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void sM_REQ_489()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);
		masterData = new MasterData(obj);

		String loginId = retrieve("LoginId");
		String commodityCode = "COM1";
		int iterations = 0;

		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Commodity Code");

		clickOnTab("Query");
		masterData.selectDeselectCheckboxInMasterData("","Active", true);
		nonconformance.setValueInSpecificField("print-view-container", "Commodity Code", commodityCode, false);
		clickOnConfigurationButton("Ok", "print-view-container");
		clickOnTab("List");
		if (verifyGridIsEmpty(masterData.divIDcommodityCodeListGridContainer) || !commodityCode.equals(getGridColumnValue(masterData.divIDcommodityCodeListGridContainer, "Commodity Code", 10))){
			clickOnTab("Query");
			masterData.selectDeselectCheckboxInMasterData("","Active", false);
			nonconformance.setValueInSpecificField("print-view-container", "Commodity Code", commodityCode, false);
			clickOnConfigurationButton("Ok", "print-view-container");
			clickOnTab("List");
			if (verifyGridIsEmpty(masterData.divIDcommodityCodeListGridContainer) || !commodityCode.equals(getGridColumnValue(masterData.divIDcommodityCodeListGridContainer, "Commodity Code", 10))){
				clickOnConfigurationButton("New", "pageContent");
				masterData.setValueInSpecificField("print-view-container", "Commodity Code", commodityCode, false);
				clickOnConfigurationButton("Save", "pageContent");
			}else{
				clickOnButton("Reactivate");
			}
		}

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails("LogIn Id", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		nonconformance.selectQueryOption("Supplier Number");
		nonconformance.selectQueryConditionOption("Equals");
		nonconformance.insertDataInSearchField(supplierMaster.supplier.toUpperCase());
		clickOnButton("Find");
		clickOnButton("Find");
		clickOnTab("Commodity Status");
		if(verifyGridIsEmpty("smCommodityGridContainer")){
			iterations = 2;
		}else{
			iterations = 1;
		}
		for(int iteration=1; iteration<=iterations; iteration++){
			supplierManagement.clickOnPlusInSm();
			selectDropdownValueIntoGridColumnFirstRow("smCommodityGridContainer", "Commodity Code", commodityCode);
			clickOnButton("Save");
		}
		nonconformance.clickInWarningMessageButton("Ok", null);

		if(accessControl.testFailure || supplierManagement.testFailure || supplierMaster.testFailure || masterData.testFailure || obj.testFailure || nonconformance.testFailure) {
			this.testFailure = true;
		}
	}
}
