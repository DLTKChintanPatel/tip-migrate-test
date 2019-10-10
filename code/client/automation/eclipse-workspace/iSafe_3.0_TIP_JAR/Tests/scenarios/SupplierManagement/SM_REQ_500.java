package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.SurveyResultsPage;

public class SM_REQ_500 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	QueryPage queryPage;
	SurveyResultsPage surveyPage;
	
	public SM_REQ_500(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_500()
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
		queryPage.selectDropdownValueinSuppilerManagement("-3","SR Category");
		queryPage.clickOnDropdownBox("-2");
		queryPage.selectDropdownValueinSuppilerManagement("-2","Contained in List");
		queryPage.selectDescriptionDropDownForSRCategory("DEFAULT");
		
		clickOnButton("Find");
		clickOnTab("Survey Results");
		navigatedTabCheck("Survey Results");
		
		surveyPage.validateFieldLabelsName("Date Last Surveyed");
		surveyPage.validateFieldLabelsName("Survey By");
		surveyPage.validateFieldLabelsName("Sequence Number");
		surveyPage.validateFieldLabelsName("Date Survey Due");
		surveyPage.validateFieldLabelsName("Date Follow Up Due");
		surveyPage.validateFieldLabelsName("% of Max Weighted Score");
		surveyPage.validateFieldLabelsName("Date Follow Up Completed");
		surveyPage.validateFieldLabelsName("% Quantity Passed");
		surveyPage.validateFieldLabelsName("Survey Required");
		surveyPage.validateFieldLabelsName("Survey Approval Class");
		surveyPage.validateFieldLabelsName("Certified Supplier");
		surveyPage.validateCommentFieldLabelName();
		surveyPage.validateAttachmentButtonIcon();
		
		if(accessControl.testFailure || queryPage.testFailure || surveyPage.testFailure) {
			this.testFailure = true;
		}
	}
	
}
