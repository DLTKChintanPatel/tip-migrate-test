package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQ_568 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierManagement SupplierManagement;

	public SM_REQ_568(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_568() 
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		SupplierManagement = new SupplierManagement(obj);

		String username = getConfigProperty("UserName"); 
		String password = getConfigProperty("Password");
		String loginId = retrieve("LoginId");

		login(username,password);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails("LogIn Id", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		SupplierManagement.selectSupplierCategory("Supplier Number");
		SupplierManagement.selectSupplierCategorySearchOptions("Which is not blank");
		clickOnButton("Find");
		clickOnButton("Find");
		SupplierManagement.verifyitNavigatedTocorrespondingSupplierSubTiers();
		SupplierManagement.verifyValuesareDisplayedforSupplierSubTiersTable();

		if ( accessControl.testFailure || SupplierManagement.testFailure) {
			this.testFailure = true;
		}
	}	
}
