package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_BusinessUnit;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.RatingHistoryPage;
import pages.SupplierManagementModule.SurveyResultsPage;
import pages.SupplierManagementModule.SupplierMaster;
public class SM_REQ_435 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	QueryPage queryPage;
	SurveyResultsPage surveyPage;
	AccessControl_BusinessUnit businessUnit;
	RatingHistoryPage ratingHistoryPage;
	SupplierMaster supplierMaster;
	public SM_REQ_435(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_435()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		surveyPage= new SurveyResultsPage(obj);
		businessUnit = new AccessControl_BusinessUnit(obj);
		ratingHistoryPage= new RatingHistoryPage(obj);
		supplierMaster = new SupplierMaster(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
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
		waitTime(5);
		//supplierMaster.clickOnSuppilerMasterExistingRow("Supplier Name", "Norris Precision Manufacturing", "smListGridContainer");
		clickOnButton("Find");
		waitLoadingSpinExist();
		queryPage.verifyValuesInTableExist();
		clickOnTab("Rating History");
		navigatedTabCheck("Rating History");
		
		int columnIndexYear=ratingHistoryPage.retrieveColumnPositionInRatingHistory("Year");
		ratingHistoryPage.retrieveGroupOfValuesInRatingHistory("Year", columnIndexYear, 5);
		
		if(accessControl.testFailure || queryPage.testFailure || businessUnit.testFailure || supplierMaster.testFailure || ratingHistoryPage.testFailure) {
			this.testFailure = true;
		}
	}
	
	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if(login_logout.testFailure) {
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
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}
}

