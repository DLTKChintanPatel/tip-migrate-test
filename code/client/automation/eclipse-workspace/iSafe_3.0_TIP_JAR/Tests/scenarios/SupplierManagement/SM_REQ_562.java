package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_562 extends ApplicationKeywords {


	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierManagement SupplierManagement;


	public SM_REQ_562(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQ_562() 
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj);
		SupplierManagement = new SupplierManagement(obj);



		String username = getConfigProperty("UserName"); 
		String password = getConfigProperty("Password");
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdown1WireFrame = retrieve("dropdown1WireFrame");
		String dropdown2WireFrame = retrieve("dropdown2WireFrame");
		//String suppilerName = retrieve("SuppilerName");


		obj.login(username,password);
		
		obj.clickOnSideTab("Access Control");
		
		obj.clickOnAccessControlTab("LogIn Id");
		
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		
		obj.clickOnButton("Ok");
		
		obj.clickOnSideTab("Supplier Management");
		
		obj.clickOnAccessControlTab("Supplier Master");
		
		//waitForElementFast2("(//div[contains(@id,'queryFind')]//div[contains(@*,'QBdropdown')]//select)[1]", 50);
		
		obj.waitTime(5);
		
		obj.verifytheSpecifiedTabisAvailable("Status Update");
		
		SupplierManagement.supplierManagementPageNavigation("right");
		
		obj.navigatetoSpecificTabinSupplyManagement("Status Update");
		
		obj.verifytheSpecifiedTabisSelectedandinActiveState("Status Update");
		
		SupplierManagement.clickAddStatusFormButton();
		
		SupplierManagement.clickOnDropdownBoxinGrid(2);
		
		SupplierManagement.selectDropdownValueinGrid("Approved");
		
		SupplierManagement.verifyMRPStatusandMRPDescriptionisinDisableStatus();
		
		SupplierManagement.verifyReasonStatusChangedTextboxisDisplayed();
								
		obj.logout();
		
		if (obj.testFailure || accessControl.testFailure || SupplierManagement.testFailure) {
			this.testFailure = true;
		}
	}	
}
