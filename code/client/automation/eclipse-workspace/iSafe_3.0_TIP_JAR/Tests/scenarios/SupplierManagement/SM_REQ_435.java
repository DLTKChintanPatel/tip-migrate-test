package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.RatingHistoryPage;
public class SM_REQ_435 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	QueryPage queryPage;
	RatingHistoryPage ratingHistoryPage;
	public SM_REQ_435(BaseClass obj) {
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_435()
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
		
		int columnIndexYear=ratingHistoryPage.retrieveColumnPositionInRatingHistory("Year");
		ratingHistoryPage.retrieveGroupOfValuesInRatingHistory("Year", columnIndexYear, 2);
		
		if(accessControl.testFailure || queryPage.testFailure || ratingHistoryPage.testFailure) {
			this.testFailure = true;
		}
	}
}

