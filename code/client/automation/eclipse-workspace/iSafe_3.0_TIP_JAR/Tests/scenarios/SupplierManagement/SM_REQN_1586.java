package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.GeneralTabPage;

public class SM_REQN_1586 extends ApplicationKeywords{
	
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierManagement supplierManagement;
	GeneralTabPage gt;

	public SM_REQN_1586(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void tC_SM_REQN_1586() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);
		gt = new GeneralTabPage(obj);
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		waitForLoadingSpinner();
		clickOnTab("General");
		supplierManagement.navigatedTabCheck("General");  
		clickOnConfigurationButton("Create", "pageContent");
        gt.labelsCheck("Sub-tier Type;");
        gt.verifyDropdownValueisVisible("subtierType");
        gt.selectDropdownValueinSuppilerManagement("subtierType", "Sub-tier");
        gt.selectDropdownValueinSuppilerManagement("subtierType", "Primary");
        gt.selectDropdownValueinSuppilerManagement("subtierType", "Both");

		if (accessControl.testFailure || supplierManagement.testFailure || gt.testFailure) {
			this.testFailure = true;
		}
	}
}
