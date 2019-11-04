package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl_BusinessUnit;
import pages.SupplierManagementModule.QueryPage;

public class SM_REQN_1538 extends ApplicationKeywords{
	
	BaseClass obj;
	QueryPage queryPage;
	AccessControl_BusinessUnit businessUnit;
	
	public SM_REQN_1538(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQN_1538()
	{
		queryPage = new QueryPage(obj);
		businessUnit = new AccessControl_BusinessUnit(obj);
		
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
		queryPage.verifyValuesInTableExist();
		
		queryPage.clickGlyphiconToOpenSiteNavigationTool();
		queryPage.verifySiteNavigationPresent();
		
		if(queryPage.testFailure || businessUnit.testFailure) {
			this.testFailure = true;
		}
	}
}