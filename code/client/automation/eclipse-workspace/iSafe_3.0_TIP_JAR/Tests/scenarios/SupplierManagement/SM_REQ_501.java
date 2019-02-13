package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SuppilerMaster.QueryPage;
import pages.SupplierManagementModule.SuppilerMaster.SurveyResultsPage;

public class SM_REQ_501 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	QueryPage queryPage;
	SurveyResultsPage surveyPage;
	
	public SM_REQ_501(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_501()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		surveyPage= new SurveyResultsPage(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		clickOnSideTab("Access Control");
		clickOnModalTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");	
		
		queryPage.clickOnDropdownBox("-3");
		queryPage.selectDropdownValueinSuppilerManagement("-3","SR Category");
		waitLoadingSpinExist();
		queryPage.clickOnDropdownBox("-2");
		queryPage.selectDropdownValueinSuppilerManagement("-2","Contained in List");
		queryPage.selectDescriptionDropDownForSRCategory("MACHINE SHOPS");
		
		clickOnButton("Find");
		waitLoadingSpinExist();
		clickOnTab("Survey Results");
		navigatedTabCheck("Survey Results");
		
		surveyPage.retrieveValueFieldLabelsName("Sequence Number");
		surveyPage.retrieveValueFieldLabelsName("% of Max Weighted Score");
		surveyPage.retrieveValueFieldLabelsName("% of Quality Passed");
		
		if(accessControl.testFailure || queryPage.testFailure || surveyPage.testFailure) {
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
