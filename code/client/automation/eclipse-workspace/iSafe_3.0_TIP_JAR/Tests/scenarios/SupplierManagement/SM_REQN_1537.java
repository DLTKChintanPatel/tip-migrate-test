package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SuppilerMaster.QueryPage;
import pages.SupplierManagementModule.SuppilerMaster.SurveyResultsPage;
import pages.AccessControl_BusinessUnit;

public class SM_REQN_1537 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	QueryPage queryPage;
	SurveyResultsPage surveyPage;
	AccessControl_BusinessUnit businessUnit;
	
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
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		clickOnSideTab("Access Control");
		clickOnModalTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnModalTab("Business Unit");
		businessUnit.selectNavigationTab("Integration");
		businessUnit.clickActivateSupplierCheckBox();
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
		
		int columnIndexSiteCode=queryPage.retrieveColumnPositionInSupplierTable("Site Code");
		int columnIndexSupplierName=queryPage.retrieveColumnPositionInSupplierTable("Supplier Name");
		int columnIndexSupplier=queryPage.retrieveColumnPositionInSupplierTable("Supplier");
		queryPage.clickFirstDataInGridTable();
		
		String[] siteValues=queryPage.retrieveGroupOfValuesInSupplierTable("Site Code", columnIndexSiteCode, 5);
		String[] supplierNameValues=queryPage.retrieveGroupOfValuesInSupplierTable("Supplier Name", columnIndexSupplierName, 5);
		String[] supplierValues=queryPage.retrieveGroupOfValuesInSupplierTable("Supplier", columnIndexSupplier, 5);
		
		testStepFailed("Reference");
		
		queryPage.clickGlyphiconToOpenSiteNavigationTool();
		
		for(int iterSupplier=0;iterSupplier<5;iterSupplier++) {
			String valueSupplier=null;
			String valueSite=null;
			valueSupplier=queryPage.getSupplierInSiteNavigationTool();
			validateActualWithExpected(supplierValues[iterSupplier]+" - "+supplierNameValues[iterSupplier], valueSupplier);
			valueSite=queryPage.getSiteInSiteNavigationTool();
			validateActualWithExpected(siteValues[iterSupplier].replace("N/A", ""), valueSite);
			queryPage.clickGlyphiconToStepRightOnce();
			waitTime(3);
		}
		
		if(accessControl.testFailure || queryPage.testFailure || businessUnit.testFailure) {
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
