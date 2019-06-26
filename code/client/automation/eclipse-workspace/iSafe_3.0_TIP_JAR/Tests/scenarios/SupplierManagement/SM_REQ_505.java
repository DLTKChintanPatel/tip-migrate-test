package scenarios.SupplierManagement;


import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.SupplierManagementModule.SupplierMaster;

import pages.Login_Logout;

public class SM_REQ_505   extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierMaster supplierMaster;
	

	public SM_REQ_505(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQ_505() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		supplierMaster =new SupplierMaster(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		String txt_internal = retrieve("Internal contact");
		String txt_internalValue = retrieve("Internal Value");
		
		String txt_secondary=retrieve("Secondary Contact");
		String txt_secondaryValue=retrieve("Secondary Value");
		
		String txt_host= retrieve("Host Site");
		String txt_hostValue=retrieve("Host Value");
		
		String txt_phone=retrieve("Phone");
		String txt_phoneValue=retrieve("Phone Value");
		
		String txt_ld=retrieve("Ld");
		String txt_ldValue=retrieve("Ld Value");
		
		String txt_address=retrieve("Address");
		String txt_addressValue=retrieve("Address Value");
		
		String txt_fax=retrieve("Fax");
		String txt_faxValue=retrieve("Fax Value");
		
		String txt_un=retrieve("Un");
		String txt_unValue=retrieve("Un Value");
		
		String txt_purchasing=retrieve("Purchasing ");
		String txt_purchasingValue=retrieve("Purchasing Value");
		
		String txt_Cage=retrieve("Cage");
		String txt_CageValue=retrieve("Cage Value");
		
		String txt_contactPhone=retrieve("contactPhone");
		String txt_contactPhoneValue=retrieve("contactPhone Value");
		
		//String txt_City=retrieve("City");
		//String txt_CityValue=retrieve("City Value");
		
		String txt_ContactEmail=retrieve("ContactEmail");
		String txt_ContactEmailValue=retrieve("ContactEmail Value");
		
		String txt_state=retrieve("State");
		String txt_stateValue=retrieve("State Value");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
	   
		clickOnButton("Find");
		
		clickOnTab("Address");
		 waitTime(5);
	    supplierMaster.verifyFieldisDisabled("Site Code");
	    
		supplierMaster.enterText(txt_internal, txt_internalValue);
		supplierMaster.enterText(txt_secondary, txt_secondaryValue);
		supplierMaster.enterText(txt_host,txt_hostValue);
		supplierMaster.enterText(txt_phone,txt_phoneValue);
		supplierMaster.enterText(txt_ld,txt_ldValue);
		supplierMaster.enterText(txt_address,txt_addressValue);
		supplierMaster.enterText(txt_fax,txt_faxValue);
		supplierMaster.enterText(txt_un,txt_unValue);
		supplierMaster.enterText(txt_purchasing,txt_purchasingValue);
		supplierMaster.enterText(txt_Cage,txt_CageValue);
		supplierMaster.enterText(txt_contactPhone,txt_contactPhoneValue);
		//supplierMaster.enterText(txt_City,txt_CityValue);
		supplierMaster.enterText(txt_ContactEmail,txt_ContactEmailValue);
		supplierMaster.enterText(txt_state,txt_stateValue);		
		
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




