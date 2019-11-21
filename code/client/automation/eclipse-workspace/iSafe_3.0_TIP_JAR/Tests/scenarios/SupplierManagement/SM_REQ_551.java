package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.AssociatedDocumentsPage;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.RatingHistoryPage;

public class SM_REQ_551 extends ApplicationKeywords{
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	QueryPage queryPage;
	RatingHistoryPage ratingHistoryPage;
	AssociatedDocumentsPage associatedDocumentsPage;
	
	public SM_REQ_551(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	
	public void sM_REQ_551()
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
		
		int initialCount=associatedDocumentsPage.associatedDocumentsListCount();
		
		associatedDocumentsPage.clickSubmitDocuments();
		String selectedDocumentType=associatedDocumentsPage.selectFirstDropDownListDocumentType();
		associatedDocumentsPage.clickSelectFiles();
		windowsOpenDialogPopUpWindow("Automation_Test.txt");
	//	waitTime(3);
		associatedDocumentsPage.clickSubmit();
		waitTime(5);
		int finalCount=associatedDocumentsPage.associatedDocumentsListCount();
		obj.validateActualWithExpected(String.valueOf(initialCount+1), String.valueOf(finalCount));
		
		associatedDocumentsPage.clickSpecificRowDataInGridTable(finalCount);
		
		int colDmNumber=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("DM Number");
		String valDmNumber=associatedDocumentsPage.retrieveValueInAssociatedDocumentsTable("DM Number", colDmNumber);
		int colDocument=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Document");
		String valDocument=associatedDocumentsPage.retrieveValueInAssociatedDocumentsTable("Document", colDocument);
		obj.validateActualWithExpected("Automation_Test.txt", valDocument);
		int colTitle=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Title");
		String valTitle=associatedDocumentsPage.retrieveValueInAssociatedDocumentsTable("Title", colTitle);
		obj.validateActualWithExpected("Automation_Test.txt", valTitle);
		int colRevision=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Doc Revision");
		String valRevision=associatedDocumentsPage.retrieveValueInAssociatedDocumentsTable("Doc Revision", colRevision);
		int colStatus=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("DM Status");
		String valStatus=associatedDocumentsPage.retrieveValueInAssociatedDocumentsTable("DM Status", colStatus);
		obj.validateActualWithExpected(selectedDocumentType, valStatus);
		int colType=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("DM Type");
		String valType=associatedDocumentsPage.retrieveValueInAssociatedDocumentsTable("DM Type", colType);
		int colCategory=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Category");
		String valCategory=associatedDocumentsPage.retrieveValueInAssociatedDocumentsTable("Category", colCategory);
		int colDepartment=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Department");
		String valDepartment=associatedDocumentsPage.retrieveValueInAssociatedDocumentsTable("Department", colDepartment);
		int colAuthor=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Author");
		String valAuthor=associatedDocumentsPage.retrieveValueInAssociatedDocumentsTable("Author", colAuthor);
		int colOwner=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Owner");
		String valOwner=associatedDocumentsPage.retrieveValueInAssociatedDocumentsTable("Owner", colOwner);
		int colDateRevised=associatedDocumentsPage.retrieveColumnPositionInAssociatedDocuments("Date Revised");
		String valDateRevised=associatedDocumentsPage.retrieveValueInAssociatedDocumentsTable("Date Revised", colDateRevised);
		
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
