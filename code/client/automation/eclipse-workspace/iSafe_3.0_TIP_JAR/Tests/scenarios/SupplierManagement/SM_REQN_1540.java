package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl_BusinessUnit;
import pages.SupplierManagementModule.QueryPage;

public class SM_REQN_1540 extends ApplicationKeywords{
	

	BaseClass obj;
	QueryPage queryPage;
	AccessControl_BusinessUnit businessUnit;
	
	public SM_REQN_1540(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQN_1540()
	{
		obj.driver = driver;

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
		
//		queryPage.clickOnDropdownBox("-3");
//		queryPage.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
//		waitLoadingSpinExist();
//		queryPage.clickOnDropdownBox("-2");
//		queryPage.selectDropdownValueinSuppilerManagement("-2","Which is not blank");

		clickOnButton("Find");
		queryPage.verifyValuesInTableExist();
		
		queryPage.clickGlyphiconToOpenSiteNavigationTool();
		queryPage.verifySupplierWithIconInSiteNavigationPresent();
		
		
		if( queryPage.testFailure || businessUnit.testFailure) {
			this.testFailure = true;
		}
	}
}