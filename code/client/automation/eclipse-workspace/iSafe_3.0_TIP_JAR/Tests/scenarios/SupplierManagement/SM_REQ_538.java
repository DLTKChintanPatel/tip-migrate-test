package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_538 extends ApplicationKeywords {

	BaseClass obj;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	Nonconformance nonconformance;
	
	public SM_REQ_538(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	public void sM_REQ_538() {

		obj.driver = driver;
		supplierMaster = new SupplierMaster(obj);
		nonconformance = new Nonconformance(obj);
		supplierManagement = new SupplierManagement(obj);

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
		clickOnTab("Part Certification");
		supplierManagement.insertOrDeleteButton("plus", "SMListParentId");
		clickOnButton("Query");
		String txt_Value = supplierMaster.getValueFromQueryList();
		clickOnGridRow(supplierMaster.divIDpartListGridContainer, txt_Value, true);
		clickOnConfigurationButton("Ok", "partNumberFindForm");
		selectDropDownValue("Host Organization", "", true, true);
		clickOnConfigurationButton("Ok", "massUpdate");
		if(waitForElementToBeVisible(supplierMaster.warningMessageOkButtonXpath, 10)) {
			clickOnConfigurationButton("Ok", "warningMess");
		}

		supplierMaster.selectMultipleSelectionCheckbox();
		supplierMaster.verifySelectAllColumnIsAdded();
		selectDeselectGridColumnAllRowCheckbox(supplierMaster.divIDsmPartCertificationGridContainer, true);
		clickOnConfigurationButton("Mass Update", "SMListParentId");
		nonconformance.setValueInSpecificField("Cert Rev Code", supplierNameValue, true);
		clickOnConfigurationButton("Ok", "massUpdate");
		if(waitForElementToBeVisible(supplierMaster.warningMessageOkButtonXpath, 10)) {
			clickOnConfigurationButton("Ok", "warningMess");
		}
		supplierMaster.insertOrDeleteButton("minus", "SMListParentId");


		if (supplierMaster.testFailure || supplierManagement.testFailure || nonconformance.testFailure) {
			this.testFailure = true;
		}
    }
}
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
