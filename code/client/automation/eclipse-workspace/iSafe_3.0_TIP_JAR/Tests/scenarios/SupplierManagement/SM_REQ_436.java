package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_BusinessUnit;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SuppilerMaster.QueryPage;
import pages.SupplierManagementModule.SuppilerMaster.RatingHistoryPage;
import pages.SupplierManagementModule.SuppilerMaster.SurveyResultsPage;

public class SM_REQ_436 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	QueryPage queryPage;
	SurveyResultsPage surveyPage;
	AccessControl_BusinessUnit businessUnit;
	RatingHistoryPage ratingHistoryPage;
	
	public SM_REQ_436(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_436()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		surveyPage= new SurveyResultsPage(obj);
		businessUnit = new AccessControl_BusinessUnit(obj);
		ratingHistoryPage= new RatingHistoryPage(obj);
		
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
		
		clickOnButton("Find");
		waitLoadingSpinExist();
		queryPage.verifyValuesInTableExist();
		clickOnTab("Rating History");
		navigatedTabCheck("Rating History");
		
		ratingHistoryPage.clickFirstDataInGridTable();
		ratingHistoryPage.verifyProcessMonthlyResultPage();
		ratingHistoryPage.retrieveCheckedInProcessType();
		ratingHistoryPage.retrieveMonthInProcessMonthly();
		ratingHistoryPage.retrieveYearInProcessMonthly();
		ratingHistoryPage.retrieveFromDateInProcessMonthly();
		ratingHistoryPage.retrieveToDateInProcessMonthly();
		
		if(accessControl.testFailure || queryPage.testFailure || businessUnit.testFailure || ratingHistoryPage.testFailure) {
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

