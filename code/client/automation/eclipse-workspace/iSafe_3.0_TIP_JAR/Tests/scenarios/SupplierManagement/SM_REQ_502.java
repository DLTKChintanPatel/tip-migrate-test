package scenarios.SupplierManagement;

import java.util.Date;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.SurveyResultsPage;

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
		clickOnGridRow("smListGridContainer", "2");
		clickOnTab("Survey Results");
		navigatedTabCheck("Survey Results");
		
		surveyPage.enterValueFieldLabelsName("Survey By","Indium");
		surveyPage.enterValueFieldLabelsName("Sequence Number","2");
		surveyPage.enterValueFieldLabelsName("% of Max Weighted Score","40");
		surveyPage.enterValueFieldLabelsName("Survey Type","High");
		surveyPage.enterValueFieldLabelsName("% Quantity Passed","60");
		surveyPage.enterValueFieldLabelsName("Survey Required","Y");
		surveyPage.enterValueFieldLabelsName("Survey Approval Class","Major");
		surveyPage.enterDateinInputBox("Date Last Surveyed", "08/02/2019");
		surveyPage.enterDateinInputBox("Date Survey Due", "08/02/2019");
		surveyPage.enterDateinInputBox("Date Follow Up Due", "08/02/2019");
		surveyPage.enterDateinInputBox("Date Follow Up Completed", "08/02/2019");
		surveyPage.enterCommentTextfield("Automation Testing");
		surveyPage.checkCertifiedSupplyCheckbox();
		clickOnConfigurationButton("Save", "pageContent");
		
		if(accessControl.testFailure || queryPage.testFailure || surveyPage.testFailure) {
			this.testFailure = true;
		}
	}	
}

