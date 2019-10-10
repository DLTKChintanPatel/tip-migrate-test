package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_BusinessUnit;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.SurveyResultsPage;

public class SM_REQN_1541 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	QueryPage queryPage;
	SurveyResultsPage surveyPage;
	AccessControl_BusinessUnit businessUnit;
	Nonconformance nonconformance;
	
	public SM_REQN_1541(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQN_1541()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		surveyPage= new SurveyResultsPage(obj);
		businessUnit = new AccessControl_BusinessUnit(obj);
		nonconformance = new Nonconformance(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
//		clickOnSideTab("Access Control");
//		clickOnModalTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnModalTab("Business Unit");
		businessUnit.selectNavigationTab("Integration");
		businessUnit.clickActivateSupplierCheckBox();
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
		
//		queryPage.clickOnDropdownBox("-3");
//		queryPage.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
//		waitLoadingSpinExist();
//		queryPage.clickOnDropdownBox("-2");
//		queryPage.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		
		clickOnButton("Find");
		clickOnButton("Find");
		nonconformance.clickOnGridFirstRow("smListGridContainer");
		queryPage.verifyValuesInTableExist();
		
		queryPage.clickGlyphiconToOpenSiteNavigationTool();
		queryPage.validateSiteNavigationRefresh(5);
		
		
		if(queryPage.testFailure || businessUnit.testFailure) {
			this.testFailure = true;
		}
	}
}
