package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.RatingHistoryPage;

public class SM_REQ_436 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	QueryPage queryPage;
	RatingHistoryPage ratingHistoryPage;
	
	public SM_REQ_436(BaseClass obj) {
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_436()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		ratingHistoryPage= new RatingHistoryPage(obj);
		
		clickOnSideTab("Access Control");
		clickOnModalTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
		waitLoadingSpinExist();
		clickOnButton("Find");
		waitLoadingSpinExist();
		queryPage.verifyValuesInTableExist();
		accessControl.clickOnExistingGridColumn("Supplier","DEMO-SUPPLIER-1","smListGridContainer");
		clickOnTab("Rating History");
		navigatedTabCheck("Rating History");
		
		ratingHistoryPage.clickFirstDataInGridTable();
		ratingHistoryPage.verifyProcessMonthlyResultPage();
		ratingHistoryPage.retrieveCheckedInProcessType();
		ratingHistoryPage.retrieveMonthInProcessMonthly();
		ratingHistoryPage.retrieveYearInProcessMonthly();
		ratingHistoryPage.retrieveFromDateInProcessMonthly();
		ratingHistoryPage.retrieveToDateInProcessMonthly();
		
		if(accessControl.testFailure || queryPage.testFailure || obj.testFailure || ratingHistoryPage.testFailure) {
			this.testFailure = true;
		}
	}
}