package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQN_1780 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	public SM_REQN_1780(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1780() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
	
		supplierMaster = new SupplierMaster(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdown1WireFrame  = retrieve("Dropdown1WireFrame");
		String dropdown2WireFrame  = retrieve("Dropdown2WireFrame");
		String previousRankValue;

//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
//		supplierMaster.clickOnDropdownBox("-3");
//		supplierMaster.selectDropdownValueinSuppilerManagement("-3",dropdown1WireFrame);
//		supplierMaster.clickOnDropdownBox("-2");
//		supplierMaster.selectDropdownValueinSuppilerManagement("-2",dropdown2WireFrame);
		clickOnButton("Find");
		clickOnButton("Find");
		filterGridColumn("Supplier", "DEMO-SUPPLIER-1");
		clickOnGridRow("smListGridContainer", "1");
		clickOnTab("Qualitative Analysis");
//		supplierMaster.chgQualitativeRank(rankValue,"Rank",id);
		previousRankValue = getGridColumnValue("smQAContainer","Rank");
		setValueIntoGridColumnFirstRow("smQAContainer","Rank","50");
		clickOnTab("Qualitative Analysis");
		clickOnConfigurationButton("Save","pageContent");
		assertEquals(getGridColumnValue("smQAContainer","Rank"),"50","Rank grid column value should be 50");
		setValueIntoGridColumnFirstRow("smQAContainer","Rank",previousRankValue);
		clickOnTab("Qualitative Analysis");
		clickOnConfigurationButton("Save","pageContent");
		
		if (obj.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}
}
