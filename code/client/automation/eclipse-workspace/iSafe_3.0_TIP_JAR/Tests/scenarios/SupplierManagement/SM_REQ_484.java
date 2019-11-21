package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.GeneralTabPage;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQ_484 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierManagement supplierManagement;
	GeneralTabPage gt;
	GeneralTabPage generalTab;

	public SM_REQ_484(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_484()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);
		gt = new GeneralTabPage(obj);
		generalTab=new GeneralTabPage(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		//String suppilerName = retrieve("SuppilerName");
		String loginId = retrieve("LoginId");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		waitTime(5);
		clickOnButton("Find");
		waitLoadingSpinExist();
		clickOnTab("General");
		supplierManagement.navigatedTabCheck("General");  
		gt.verifyLabelField("comments");
        gt.fieldEntry("comments","Testing","value");
        generalTab.uploadAttachment("Insert File", "Ok", "Yes","Automation_Test.txt");


		if(accessControl.testFailure || login_logout.testFailure || supplierManagement.testFailure || gt.testFailure) {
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