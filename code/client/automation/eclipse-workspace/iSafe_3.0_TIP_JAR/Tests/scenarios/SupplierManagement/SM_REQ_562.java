package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_562 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Setup setup;
	SupplierManagement SupplierManagement;
	Nonconformance nonconformance;
	SupplierMaster supplierMaster;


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
		nonconformance = new Nonconformance(obj);
		supplierMaster = new SupplierMaster(obj);

		String username = getConfigProperty("UserName"); 
		String password = getConfigProperty("Password");
		String loginId = retrieve("LoginId");

		obj.login(username,password);
		obj.clickOnSideTab("Access Control");
		obj.clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails("LogIn Id", loginId);
		obj.clickOnButton("Ok");
		obj.clickOnSideTab("Supplier Management");
		obj.clickOnAccessControlTab("Supplier Master");
		nonconformance.selectQueryConditionOption("Equals");
		nonconformance.insertDataInSearchField(supplierMaster.supplier.toUpperCase());
		clickOnButton("Find");
		obj.verifytheSpecifiedTabisAvailable("Status Update");
		SupplierManagement.supplierManagementPageNavigation("right");
		obj.navigatetoSpecificTabinSupplyManagement("Status Update");
		obj.verifytheSpecifiedTabisSelectedandinActiveState("Status Update");
		SupplierManagement.clickAddStatusFormButton();
        selectDropdownValueIntoGridColumnFirstRow("smSupplierStatusGridContainer", "Supplier Status", "APPROVED");
        setValueIntoGridColumnFirstRow("smSupplierStatusGridContainer", "Reason Status Changed", getRandomString(4));
        clickOnConfigurationButton("Save", "pageContent");
		SupplierManagement.verifyMRPStatusandMRPDescriptionisinDisableStatus();
		SupplierManagement.verifyReasonStatusChangedTextboxisDisplayed();
		obj.logout();
		
		if (obj.testFailure || accessControl.testFailure || SupplierManagement.testFailure || nonconformance.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}	
}
