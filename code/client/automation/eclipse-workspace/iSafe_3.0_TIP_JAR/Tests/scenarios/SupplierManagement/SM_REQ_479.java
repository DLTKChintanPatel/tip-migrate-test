package scenarios.SupplierManagement;



import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQ_479 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	SupplierManagement	supplierManagement;

	public SM_REQ_479(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void sM_REQ_479()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		supplierManagement = new SupplierManagement(obj);
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab(" Supplier Master ");
		clickOnButton("Find");
		waitForLoadingSpinner();
		clickOnTab("Commodity Status");
		supplierManagement.verifyGridColumn("Commodity Code","Commodity Code");
		supplierManagement.verifyGridColumn("Supplier Status","Supplier Status");
		supplierManagement.verifyGridColumn("Revised By","Revised By");
		supplierManagement.verifyGridColumn("Business Unit","Business Unit");
		
	
		if(accessControl.testFailure || administration.testFailure||supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}
