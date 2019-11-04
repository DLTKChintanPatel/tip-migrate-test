package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.*;

public class SM_REQ_453 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	QueryPage queryPage;

	public SM_REQ_453(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQ_453()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		
		clickOnSideTab("Access Control");
		clickOnModalTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");	
		
		queryPage.clickOnDropdownBox("-3");
		queryPage.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
		queryPage.clickOnDropdownBox("-2");
		queryPage.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		
		clickOnButton("Find");
		waitForLoadingSpinner();
		queryPage.verifyValuesInTableExist();
		
		int columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Supplier");
		queryPage.retrieveValueInSupplierTable("Supplier", columnPosi);
		
		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Site Code");
		queryPage.retrieveValueInSupplierTable("Site Code", columnPosi);
		
		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Supplier Name");
		queryPage.retrieveValueInSupplierTable("Supplier Name", columnPosi);
		
		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Parent Supplier ID");
		queryPage.retrieveValueInSupplierTable("Parent Supplier ID", columnPosi);
		
		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Overall 1 Month");
		queryPage.retrieveValueInSupplierTable("Overall 1 Month", columnPosi);
		
		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Overall 3 Month");
		queryPage.retrieveValueInSupplierTable("Overall 3 Month", columnPosi);
		
		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Overall 6 Month");
		queryPage.retrieveValueInSupplierTable("Overall 6 Month", columnPosi);

		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Overall 12 Month");
		queryPage.retrieveValueInSupplierTable("Overall 12 Month", columnPosi);
		
		
		if(accessControl.testFailure || queryPage.testFailure) {
			this.testFailure = true;
		}
	}
}
