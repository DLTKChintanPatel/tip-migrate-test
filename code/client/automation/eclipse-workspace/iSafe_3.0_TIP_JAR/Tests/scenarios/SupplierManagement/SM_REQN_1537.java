package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.SurveyResultsPage;
import pages.AccessControl_BusinessUnit;

public class SM_REQN_1537 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	QueryPage queryPage;
	SurveyResultsPage surveyPage;
	AccessControl_BusinessUnit businessUnit;
	Nonconformance nonconformance;
	
	public SM_REQN_1537(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQN_1537()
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

		clickOnButton("Find");
		clickOnButton("Find");
		nonconformance.clickOnGridFirstRow("smListGridContainer");
		queryPage.verifyValuesInTableExist();
		
		int columnIndexSiteCode=queryPage.retrieveColumnPositionInSupplierTable("Site Code");
		int columnIndexSupplierName=queryPage.retrieveColumnPositionInSupplierTable("Supplier Name");
		int columnIndexSupplier=queryPage.retrieveColumnPositionInSupplierTable("Supplier");
		queryPage.clickFirstDataInGridTable();
		
		String[] siteValues=queryPage.retrieveGroupOfValuesInSupplierTable("Site Code", columnIndexSiteCode, 5);
		String[] supplierNameValues=queryPage.retrieveGroupOfValuesInSupplierTable("Supplier Name", columnIndexSupplierName, 5);
		String[] supplierValues=queryPage.retrieveGroupOfValuesInSupplierTable("Supplier", columnIndexSupplier, 5);
		
//		testStepFailed("Reference");
		
		queryPage.clickGlyphiconToOpenSiteNavigationTool();
		
//		for(int iterSupplier=0;iterSupplier<1;iterSupplier++) {
			String valueSupplier=null;
			String valueSite=null;
			valueSupplier=queryPage.getSupplierInSiteNavigationTool();
		validateActualWithExpected(supplierValues[0]+" - "+supplierNameValues[0], valueSupplier);
			valueSite=queryPage.getSiteInSiteNavigationTool();
			validateActualWithExpected(siteValues[0].replace("N/A", ""), valueSite);
			queryPage.clickGlyphiconToStepRightOnce();
//			waitTime(3);
//		}
		
		if(accessControl.testFailure || queryPage.testFailure || businessUnit.testFailure) {
			this.testFailure = true;
		}
	}
}
