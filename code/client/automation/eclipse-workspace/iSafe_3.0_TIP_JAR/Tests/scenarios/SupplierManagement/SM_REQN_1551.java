package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.*;

public class SM_REQN_1551 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	Nonconformance nonconformance;
	MasterData masterData;

	public SM_REQN_1551(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1551() {

		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		nonconformance = new Nonconformance(obj);
		supplierManagement = new SupplierManagement(obj);
		masterData = new MasterData(obj);

		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Commodity Code");
		clickOnTab("Query");
		clickOnConfigurationButton("Ok", "print-view-container");
		clickOnTab("List");
		String comCode = getGridColumnValue(masterData.divIDcommodityCodeListGridContainer, "Commodity Code");
		String comCodeDescription = getGridColumnValue(masterData.divIDcommodityCodeListGridContainer, "Description");

		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnConfigurationButton("Create", "pageContent");
		String supplierNameValue = getConfigProperty("TestDataPrefix")+getRandomString(4).toUpperCase();
		nonconformance.setValueInSpecificField("Supplier", supplierNameValue);
		selectDropDownValue("SR Category", "", true, false);
		clickOnConfigurationButton("Save", "pageContent");
		clickOnTab("Query", false);
		supplierManagement.selectSupplierFindType("Supplier Number", false);
		supplierManagement.selectSupplierFilterType("Equals", false);
		supplierMaster.enterTextData("vm.element.dataSource[vm.element.bindValue]", supplierNameValue);
		clickOnButton("Find", false);
		clickOnGridRow(supplierMaster.divIDsmListGridContainer, supplierNameValue, false);
		clickOnTab("Address", false);
		clickOnButton("New", false);
		nonconformance.setValueInSpecificField("Site Code", "100");
		clickOnConfigurationButton("Save", "pageContent");

		clickOnTab("Commodity Status");
		supplierManagement.insertOrDeleteButton("plus", "SMListParentId");
		supplierMaster.clickOnCommodityDropdownBoxIcon("dx-dropdowneditor-icon");
	    supplierMaster.selectItemFromCommodityDropdownBox("", comCode);
		clickOnGridColumnFirstRowIcon("smCommodityGridContainer", "Supplier Status", true);
		String description = getGridColumnValue("smCommodityGridContainer", "Description");
		assertEquals(description.toLowerCase(), comCodeDescription.toLowerCase(), "Both com code is not same");
		
		
		if (accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure || nonconformance.testFailure || masterData.testFailure) {
			this.testFailure = true;
		}
	}
}
