package scenarios.SupplierManagement;





import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.SupplierManagementModule.SupplierMaster;

import pages.Login_Logout;

public class SM_REQ_506  extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierMaster supplierMaster;


	public SM_REQ_506(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void SM_REQ_506() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		supplierMaster =new SupplierMaster(obj);
		
		 String siteCode = supplierMaster.getAlphaNumericString(5);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		String txt_internal = retrieve("Internal contact");
		String txt_internalValue = retrieve("Internal Value");
		
		String txt_secondary=retrieve("Secondary Contact");
		String txt_secondaryValue=retrieve("Secondary Value");
		
		String txt_siteCode=retrieve("Site Code");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");

		clickOnButton("Find");

		clickOnTab("Address");
		waitTime(5);
		supplierMaster.clickButton("New");
		supplierMaster.enterText(txt_siteCode, siteCode);
		supplierMaster.enterText(txt_internal, txt_internalValue);
		supplierMaster.enterText(txt_secondary, txt_secondaryValue);
		supplierMaster.clickButton("Save");
		supplierMaster.verifyFieldisDisabled("Site Code");		

		if (accessControl.testFailure || setup.testFailure||supplierMaster.testFailure ) {
			this.testFailure = true;
		}

	}

	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if (login_logout.testFailure) {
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
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}




