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
	    	    
//	    clickOnSideTab("Access Control");
//		clickOnAccessControlTab("Login Id");	
//		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
//		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		waitForLoadingSpinner();
		
		clickOnGridRow("smListGridContainer", "4");
		clickOnTab("Part Certification");
		partCertification.clickAdditionButtonAboveGrid();
		clickOnConfigurationButton("Query", "findPartQuery");
		String txt_Value = supplierMaster.getValueFromQueryList();
		clickOnFindFormQuery();
		accessControl.enterQueryDetailsofProjectAccess(tableHeader, txt_Value);
		clickOnConfigurationButton("Query", "findPartQuery");
		accessControl.selectProjectClickOK(findForm, "Ok",txt_Value);
		clickOnFindFormOK();
		
		partCertification.clickAdditionButtonAboveGrid();
		accessControl.enterQueryDetailsofProjectAccess(tableHeader, "SKG001");
		clickOnConfigurationButton("Query", "findPartQuery");
		accessControl.selectProjectClickOK(findForm, "Ok", "SKG001");
		clickOnFindFormOK();
		
		supplierMaster.selectMultipleSelectionCheckbox();
		supplierMaster.verifySelectAllColumnIsAdded();
		supplierMaster.selectMultipleCheckBox();
		
		supplierMaster.selectMassUpdate();
		supplierMaster.selectCertifiedDrpDown();
		clickOnConfigurationButton("Ok", "massUpdate");
		waitForLoadingSpinner();
		clickOnConfigurationButton("Ok", "warningMess");
		supplierMaster.verifyMultipleCertifiedColumnCheckbox();
		
		supplierMaster.selectMultipleSelectionCheckbox();
		supplierMaster.singleClickOnSuppilerMasterExistingRow(tableHeader, txt_Value, gridId);
		supplierMaster.insertOrDeleteButton(remove);
		supplierMaster.singleClickOnSuppilerMasterExistingRow(tableHeader, "SKG001", gridId);
		supplierMaster.insertOrDeleteButton(remove);
		
		if (accessControl.testFailure || supplierMaster.testFailure || partCertification.testFailure) {
			this.testFailure = true;
		}
	}
}