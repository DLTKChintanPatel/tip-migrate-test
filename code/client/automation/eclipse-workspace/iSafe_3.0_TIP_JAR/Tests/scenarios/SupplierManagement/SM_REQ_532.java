package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.PartCertificationPage;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_532 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	PartCertificationPage partCertificationPage;
	
	public SM_REQ_532(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	public void sM_REQ_532() {
		
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		partCertificationPage = new PartCertificationPage(obj);
		
	    String tableHeader = retrieve("tableHeader");
	    String findForm = retrieve("findForm");
	    String remove = retrieve("remove");
	    String gridId = retrieve("Grid Id");
	    
	    clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		waitForLoadingSpinner();
		
		clickOnGridRow("smListGridContainer", "4");
		clickOnTab("Part Certification");
		partCertificationPage.clickAdditionButtonAboveGrid();
		clickOnConfigurationButton("Query", "findPartQuery");
		String txt_Value = supplierMaster.getValueFromQueryList();
		clickOnFindFormQuery();
		accessControl.enterQueryDetailsofProjectAccess(tableHeader, txt_Value);
		clickOnConfigurationButton("Query", "findPartQuery");
		accessControl.selectProjectClickOK(findForm, "Ok",txt_Value);
		clickOnFindFormOK();
		
		supplierMaster.modifyCertRevCode("4", gridId);
		
		supplierMaster.singleClickOnSuppilerMasterExistingRow(tableHeader, txt_Value, gridId);
		supplierMaster.insertOrDeleteButton(remove);
		
		if (accessControl.testFailure || supplierMaster.testFailure || partCertificationPage.testFailure) {
			this.testFailure = true;
			}
		}
}