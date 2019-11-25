package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.PartStatus;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_545 extends ApplicationKeywords {

	BaseClass obj;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	Nonconformance nonconformance;

	public SM_REQ_545(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void tC_SM_REQ_545() {

		obj.driver = driver;
		supplierMaster = new SupplierMaster(obj);
		nonconformance = new Nonconformance(obj);
		supplierManagement = new SupplierManagement(obj);

        clickOnSideTab("Supplier Management");
        clickOnAccessControlTab("Supplier Master");
        clickOnConfigurationButton("Create", "pageContent");
        String supplierNameValue = getConfigProperty("TestDataPrefix") + getRandomString(4).toUpperCase();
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
		clickOnTab("Part Status");
		supplierManagement.insertOrDeleteButton("plus", "SMPartStatusParentId");
		clickOnButton("Query");
		String txt_Value = getGridColumnValue(supplierMaster.divIDpartNumberListGridContainer,"Part Number");
		clickOnGridRow(supplierMaster.divIDpartNumberListGridContainer, txt_Value, true);
		clickOnGridRow(supplierMaster.divIDpartNumberListGridContainer, "2");
		clickOnConfigurationButton("Ok", "findPartNumberQueryResult");


		supplierMaster.selectMultipleSelectionCheckbox();
		supplierMaster.verifySelectAllColumnIsAdded();
		selectDeselectGridColumnAllRowCheckbox(supplierMaster.divIDsmPartStatusGridContainer, true);
		clickOnConfigurationButton("Mass Update", "SMPartStatusParentId");
		selectDropDownValue("Status", "APPROVED", false, true);
		clickOnConfigurationButton("Ok", "massUpdate");
		supplierMaster.selectMultipleSelectionCheckbox();
		selectDeselectGridColumnAllRowCheckbox(supplierMaster.divIDsmPartStatusGridContainer, true);
		clickOnConfigurationButton("Mass Update", "SMPartStatusParentId");
		selectDropDownValue("Status", "UNAPPROVED", false, true);
		clickOnConfigurationButton("Ok", "massUpdate");
		clickOnConfigurationButton("Cancel", "pageContent");
		supplierMaster.selectMultipleSelectionCheckbox();
		selectDeselectGridColumnAllRowCheckbox(supplierMaster.divIDsmPartStatusGridContainer, true);
		supplierMaster.insertOrDeleteButton("minus", "SMPartStatusParentId");



		if (supplierMaster.testFailure || supplierManagement.testFailure || nonconformance.testFailure) {
			this.testFailure = true;
		}
	}
}