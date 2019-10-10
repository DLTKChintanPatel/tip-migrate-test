package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1774 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;


	public SM_REQN_1774(BaseClass obj)
	{
		super(obj);
		this.obj=obj;
	}

	public void sm_REQN_1774()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String rankValue = retrieve("rankValue");
		String id="smQAContainer";
		String previousRankValue;

//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
//		supplierManagement.clickOnDropdownBox("-3");
//		supplierManagement.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
//		waitLoadingSpinExist();
//		supplierManagement.clickOnDropdownBox("-2");
//		supplierManagement.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		clickOnButton("Find");
		clickOnButton("Find");
		filterGridColumn("Supplier", "DEMO-SUPPLIER-1");
		clickOnGridRow("smListGridContainer", "1");
		clickOnTab("Qualitative Analysis");
//		supplierMaster.chgQualitativeRank(rankValue,"Rank",id);
		previousRankValue = getGridColumnValue("smQAContainer","Rank");
		setValueIntoGridColumnFirstRow("smQAContainer","Rank",rankValue);
		clickOnTab("Qualitative Analysis");
		clickOnConfigurationButton("Save","pageContent");
		setValueIntoGridColumnFirstRow("smQAContainer","Rank",previousRankValue);
		clickOnTab("Qualitative Analysis");
		clickOnConfigurationButton("Save","pageContent");

		if(supplierMaster.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}