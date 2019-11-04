package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.GeneralTabPage;

public class SM_REQN_1582 extends ApplicationKeywords{


	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierManagement supplierManagement;
	GeneralTabPage gt;

	public SM_REQN_1582(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void tC_SM_REQN_1582() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);
		gt = new GeneralTabPage(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String suppilerName = retrieve("SuppilerName");
		String loginId = retrieve("LoginId");

//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		clickOnTab("General");
		supplierManagement.navigatedTabCheck("General");  
		gt.labelsCheck("Supplier Type;");
		gt.verifyDropdownValueisVisible("supplierType");
		gt.clickOnDropdownBox("supplierType");
//		gt.selectDropdownValueinSuppilerManagement("supplierType", "TYPE2");
		selectDropDownValue("Supplier Type",null,true);

		if (obj.testFailure || supplierManagement.testFailure || gt.testFailure) {
			this.testFailure = true;
		}
	}
}
