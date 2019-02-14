package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;
import java.util.UUID;

public class SM_REQ_565 extends ApplicationKeywords {


	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierMaster supplierMaster;
	SupplierManagement SupplierManagement;


	public SM_REQ_565(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQ_565() 
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		supplierMaster =new SupplierMaster(obj);
		SupplierManagement = new SupplierManagement(obj);



		String username = getConfigProperty("UserName"); 
		String password = getConfigProperty("Password");
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdown1WireFrame = retrieve("dropdown1WireFrame");
		String dropdown2WireFrame = retrieve("dropdown2WireFrame");
		//String suppilerName = retrieve("SuppilerName");


		login(username,password);
		
		clickOnSideTab("Access Control");
		
		clickOnAccessControlTab("LogIn Id");
		
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		
		clickOnButton("Ok");
		
		clickOnSideTab("Supplier Management");
		
		clickOnAccessControlTab("Supplier Master");
		
		//waitForElementFast2("(//div[contains(@id,'queryFind')]//div[contains(@*,'QBdropdown')]//select)[1]", 50);
		
		waitTime(5);
		
		verifytheSpecifiedTabisAvailable("Status Update");
		
		SupplierManagement.supplierManagementPageNavigation("right");
		
		navigatetoSpecificTabinSupplyManagement("Status Update");
		
		verifytheSpecifiedTabisSelectedandinActiveState("Status Update");
		
		SupplierManagement.clickAddStatusFormButton();
		
		SupplierManagement.clickOnDropdownBoxinGrid(2);
		
		SupplierManagement.selectDropdownValueinGrid("Approved");
		
		SupplierManagement.verifyMRPStatusandMRPDescriptionisinDisableStatus();
		
		SupplierManagement.verifyMRPStatusandMRPDescriptionValueisAutoFilled();
		
		SupplierManagement.verifyReasonStatusChangedTextboxisDisplayed();
		
		String randomtext = UUID.randomUUID().toString();
		
		SupplierManagement.enterReasonStatusChangedTextboxisDisplayed(randomtext);
		
		SupplierManagement.verifyStatusUpdateRecordAddedSuccesfully();
								
		logout();
		
		if ( accessControl.testFailure || SupplierManagement.testFailure) {
			this.testFailure = true;
		}
		
	}	
}
