package scenarios.SupplierManagement;

import java.util.Date;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SuppilerMaster.QueryPage;
import pages.SupplierManagementModule.SuppilerMaster.SurveyResultsPage;

public class SM_REQ_502 extends ApplicationKeywords{
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	QueryPage queryPage;
	SurveyResultsPage surveyPage;
	
	public SM_REQ_502
	(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_502()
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
		
		surveyPage.enterValueFieldLabelsName("Survey By","Indium");
		surveyPage.enterValueFieldLabelsName("Sequence Number","2");
		surveyPage.enterValueFieldLabelsName("% of Max Weighted Score","40");
		surveyPage.enterValueFieldLabelsName("Survey Type","High");
		surveyPage.enterValueFieldLabelsName("% of Quality Passed","60");
		surveyPage.enterValueFieldLabelsName("Survey Required","Y");
		surveyPage.enterValueFieldLabelsName("Survey Approval Class","Major");
		surveyPage.enterDateinInputBox("Date Last Surveyed", "08/02/2019");
		surveyPage.enterDateinInputBox("Date Survey Due", "08/02/2019");
		surveyPage.enterDateinInputBox("Date Follow Up Due", "08/02/2019");
		surveyPage.enterDateinInputBox("Date Follow Up Completed", "08/02/2019");
		surveyPage.enterCommentTextfield("Automation Testing");
		surveyPage.checkCertifiedSupplyCheckbox();
		surveyPage.clickSaveButton();
		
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

