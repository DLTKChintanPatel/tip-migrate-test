package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1575 extends ApplicationKeywords {


	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierMaster supplierMaster;
	SupplierManagement SupplierManagement;


	public SM_REQN_1575(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQN_1575() 
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		supplierMaster =new SupplierMaster(obj);
		SupplierManagement = new SupplierManagement(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdown1WireFrame = retrieve("dropdown1WireFrame");
		String dropdown2WireFrame = retrieve("dropdown2WireFrame");
		//String suppilerName = retrieve("SuppilerName");
		
		clickOnSideTab("Access Control");
		
		clickOnAccessControlTab("LogIn Id");
		
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		
		clickOnButton("Ok");
		
		clickOnSideTab("Supplier Management");
		
		clickOnAccessControlTab("Supplier Master");
		
		waitForElementFast2("(//div[contains(@id,'queryFind')]//div[contains(@*,'QBdropdown')]//select)[1]", 20);
		
		//waitTime(20);
		
		SupplierManagement.selectSupplierCategory("Supplier Name");
		
		SupplierManagement.selectSupplierCategorySearchOptions("Which contains");
		
		waitTime(2);
		
		SupplierManagement.enterSupplierCategorySearchKeyword("Norris Precision Manufacturing");
		
		clickOnButton("Find");
		
		//SupplierManagement.verifyitNavigatedTocorrespondingSupplierSubTiers();
		
		SupplierManagement.verifySupplierResultsRowisSelected(1);
		
		
		if ( accessControl.testFailure || SupplierManagement.testFailure) {
			this.testFailure = true;
		}
	}	
	
	public void login() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

}
}
