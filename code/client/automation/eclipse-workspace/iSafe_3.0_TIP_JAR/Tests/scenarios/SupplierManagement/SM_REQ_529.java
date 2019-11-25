package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.PartCertificationPage;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_529 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Administration administration;
	PartCertificationPage partCertificationPage;
	
	public SM_REQ_529(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	public void sM_REQ_529() {
		
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		administration = new Administration(obj);
		partCertificationPage = new PartCertificationPage(obj);

	    String tableHeader = retrieve("tableHeader");
	    String findForm = retrieve("findForm");
	    String gridId = retrieve("Grid Id");
	    String remove = retrieve("remove");

		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		accessControl.clickOnExistingGridColumn("Supplier","DEMO-SUPPLIER-1","smListGridContainer");
		clickOnTab("Part Certification");
		partCertificationPage.clickAdditionButtonAboveGrid();
		clickOnConfigurationButton("Query", "findPartQuery");
		String txt_Value = supplierMaster.getValueFromQueryList();
		clickOnFindFormQuery();
		accessControl.enterQueryDetailsofProjectAccess(tableHeader, txt_Value);
		clickOnConfigurationButton("Query", "findPartQuery");
		accessControl.selectProjectClickOK(findForm, "Ok",txt_Value);
		selectDropDownValue("Certified", "T", true, true);
		selectDropDownValue("Host Organization", "", true, true);
		clickOnConfigurationButton("Ok", "massUpdate");

		supplierMaster.singleClickOnSuppilerMasterExistingRow(tableHeader, txt_Value, gridId);
		supplierMaster.insertOrDeleteButton(remove);	
	
		if (administration.testFailure || accessControl.testFailure || supplierMaster.testFailure || partCertificationPage.testFailure) {
			this.testFailure = true;
		}
	}
}
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
