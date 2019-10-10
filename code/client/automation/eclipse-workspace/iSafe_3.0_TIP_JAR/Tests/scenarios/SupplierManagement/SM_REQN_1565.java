package scenarios.SupplierManagement;


import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.SupplierManagement;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1565 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;
	SupplierManagement supplierManagement;
    SupplierMaster supplierMaster;


	public SM_REQN_1565(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	public void sM_REQN_1565() {

		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);
		nonconformance = new Nonconformance(obj);
        supplierMaster = new SupplierMaster(obj);
		String loginIDList;

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		nonconformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), false);
		clickOnConfigurationButton("Ok", "reporting");
		clickOnTab("List", false);
		loginIDList = getGridColumnValue(accessControl.divIDaccessControlLoginIdListGridContainer, "Business Unit");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Business Unit");
        accessControl.clickOnBusinessUnitSetupGridRow(loginIDList, false);
		clickOnTab("Interface", false);
		accessControl.selectDeselectHostOrganizationCheckbox( true);
		nonconformance.setValueInSpecificField("Default Host Organization for ASL Management", "INV", true);
		nonconformance.setValueInSpecificField("Allowed Host Organizations for ASL Management", "INV;MCA", true);
		clickOnConfigurationButton("Save", "pageContent");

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
		supplierManagement.verifyBlankHostErrorMsg();

		//Revert back Host Organization Settings
        reLogin();
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Business Unit");
        accessControl.clickOnBusinessUnitSetupGridRow(loginIDList, false);
        clickOnTab("Interface", false);
        accessControl.selectDeselectHostOrganizationCheckbox( false);
        clickOnConfigurationButton("Save", "pageContent");
		
		if (accessControl.testFailure || supplierManagement.testFailure || nonconformance.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}

	}

}
