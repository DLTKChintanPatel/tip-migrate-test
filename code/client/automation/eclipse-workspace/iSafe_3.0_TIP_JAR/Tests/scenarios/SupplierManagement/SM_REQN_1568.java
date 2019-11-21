package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.*;
import pages.Setup;

public class SM_REQN_1568 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Setup setup;
	SupplierManagement supplierManagement;
	PartStatus partstatus;
	SupplierMaster supplierMaster;

	public SM_REQN_1568(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void sM_REQ_1568() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj);
		supplierManagement =new SupplierManagement(obj);
		partstatus = new PartStatus(obj);
		supplierMaster =new SupplierMaster(obj);
	    
	    clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
		clickOnButton("Find");
		clickOnTab("Part Status");
		supplierManagement.navigatedTabCheck("Part Status");
		
		supplierManagement.deleteDetailsinGrid();	
		supplierManagement.insertOrDeleteButton("plus", "SMPartStatusParentId");
		clickOnButton("Query");
		supplierManagement.multiselectPartyStatus(2);
		clickOnConfigurationButton("Ok", "partNumberQuery");
	
		supplierManagement.multiselectPartyStatus();
		supplierMaster.selectMassUpdate();

		supplierManagement.massupdateDropDown();
		supplierManagement.statusconfirmation("Ok");
		
		clickOnConfigurationButton("Cancel","pageContent");

		clickOnTab("General");
		clickOnTab("Part Status");
		
		supplierManagement.deleteDetailsinGrid();		
		
		clickOnTab("General");
		clickOnTab("Part Status");

		if (accessControl.testFailure || setup.testFailure || supplierManagement.testFailure||supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}
}

