package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.AssociatedDocumentsPage;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.RatingHistoryPage;

public class SM_REQ_552 extends ApplicationKeywords{
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	QueryPage queryPage;
	RatingHistoryPage ratingHistoryPage;
	AssociatedDocumentsPage associatedDocumentsPage;
	
	public SM_REQ_552(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	
	public void sM_REQ_552()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		ratingHistoryPage= new RatingHistoryPage(obj);
		associatedDocumentsPage=new AssociatedDocumentsPage(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		int columnIndex=0;
		
		clickOnSideTab("Access Control");
		clickOnModalTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
		
		queryPage.clickOnDropdownBox("-3");
		queryPage.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
		waitLoadingSpinExist();
		queryPage.clickOnDropdownBox("-2");
		queryPage.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		
		clickOnButton("Find");
		waitLoadingSpinExist();
		
		queryPage.getSupplierInSiteNavigationTool();
		queryPage.getSiteInSiteNavigationTool();
		
		clickOnTab("Associated Documents");
		navigatedTabCheck("Associated Documents");
		
		int colDmNumber=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("DM Number");
		
		int colDocument=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Document");
		
		int colTitle=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Title");
		
		int colRevision=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Doc Revision");
		
		int colStatus=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("DM Status");
		
		int colType=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("DM Type");
		
		int colCategory=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Category");
		
		int colDepartment=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Department");
		
		int colAuthor=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Author");
		
		int colOwner=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Owner");
		
		int colDateRevised=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Date Revised");
		
		
		if (accessControl.testFailure ||  obj.testFailure || associatedDocumentsPage.testFailure || queryPage.testFailure) {
			this.testFailure = true;
		}
	}
	
	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}
}
