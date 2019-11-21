package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.SupplierMaster;
import pages.SupplierManagementModule.PartCertificationPage;

public class SM_REQ_535 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	PartCertificationPage partCertification;
	
	public SM_REQ_535(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	public void sM_REQ_535() {
		
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		partCertification= new PartCertificationPage(obj);
		
	    String tableHeader = retrieve("tableHeader");
	    String findForm = retrieve("findForm");
	    String remove = retrieve("remove");
	    String gridId = retrieve("Grid Id");

		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		accessControl.clickOnExistingGridColumn("Supplier","DEMO-SUPPLIER-1","smListGridContainer");
		clickOnTab("Part Certification");
		partCertification.clickAdditionButtonAboveGrid();
		clickOnConfigurationButton("Query", "findPartQuery");
		String txt_Value = supplierMaster.getValueFromQueryList();
		clickOnFindFormQuery();
		accessControl.enterQueryDetailsofProjectAccess(tableHeader, txt_Value);
		clickOnConfigurationButton("Query", "findPartQuery");
		accessControl.selectProjectClickOK(findForm, "Ok",txt_Value);
		selectDropDownValue("Certified", "T", true, true);
		selectDropDownValue("Host Organization", "", true, true);
		clickOnConfigurationButton("Ok", "massUpdate");

		partCertification.clickAdditionButtonAboveGrid();
		accessControl.enterQueryDetailsofProjectAccess(tableHeader, "");
		clickOnConfigurationButton("Query", "findPartQuery");
		String txt_Value1 = supplierMaster.getValueFromQueryList("2");
		clickOnFindFormQuery();
		accessControl.enterQueryDetailsofProjectAccess(tableHeader, txt_Value1);
		clickOnConfigurationButton("Query", "findPartQuery");
		accessControl.selectProjectClickOK(findForm, "Ok",txt_Value1);
		selectDropDownValue("Certified", "T", true, true);
		selectDropDownValue("Host Organization", "", true, true);
		clickOnConfigurationButton("Ok", "massUpdate");
		
		supplierMaster.selectMultipleSelectionCheckbox();
		supplierMaster.verifySelectAllColumnIsAdded();
		supplierMaster.selectMultipleCheckBox();
		
		supplierMaster.selectMassUpdate();
		supplierMaster.selectCertifiedDrpDown();
		clickOnConfigurationButton("Ok", "massUpdate");
		if(waitForElementToBeVisible(supplierMaster.warningMessageOkButtonXpath, 5)) {
			clickOnConfigurationButton("Ok", "warningMess");
		}
		supplierMaster.verifyMultipleCertifiedColumnCheckbox();
		
		supplierMaster.selectMultipleSelectionCheckbox();
		supplierMaster.singleClickOnSuppilerMasterExistingRow(tableHeader, txt_Value, gridId);
		supplierMaster.insertOrDeleteButton(remove);
		supplierMaster.singleClickOnSuppilerMasterExistingRow(tableHeader, txt_Value1, gridId);
		supplierMaster.insertOrDeleteButton(remove);
		
		if (accessControl.testFailure || supplierMaster.testFailure || partCertification.testFailure) {
			this.testFailure = true;
		}
	}
}