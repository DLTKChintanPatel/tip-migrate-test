package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_BusinessUnit;
import pages.Administration;
import pages.SupplierManagementModule.*;

public class SM_REQ_456 extends ApplicationKeywords{
	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	QueryPage queryPage;
	SurveyResultsPage surveyPage;
	AccessControl_BusinessUnit businessUnit;
	
	public SM_REQ_456(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_456()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		surveyPage= new SurveyResultsPage(obj);
		businessUnit = new AccessControl_BusinessUnit(obj);
				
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
		queryPage.verifyValuesInTableExist();
		
		queryPage.clickExportButton();
		queryPage.clickExportAllDataButton();
		
		String filePath=windowsSaveDialogPopUpWindow("Test.xlsx", false);
		deleteFile(filePath,false);
		
		if(accessControl.testFailure || queryPage.testFailure || businessUnit.testFailure) {
			this.testFailure = true;
		}
	}
}