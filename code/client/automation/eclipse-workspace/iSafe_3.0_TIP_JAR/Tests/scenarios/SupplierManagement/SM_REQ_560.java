package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQ_560 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Setup setup;
	SupplierManagement SupplierManagement;


	public SM_REQ_560(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_560() 
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		SupplierManagement = new SupplierManagement(obj);

		clickOnSideTab("Access Control");		
		clickOnAccessControlTab("Login Id");		
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");		
		waitForLoadingSpinner();	
		clickOnButton("Find");
		verifytheSpecifiedTabisAvailable("Status Update");
		SupplierManagement.supplierManagementPageNavigation("right");		
		navigatetoSpecificTabinSupplyManagement("Status Update");		
		verifytheSpecifiedTabisSelectedandinActiveState("Status Update");		
		SupplierManagement.clickAddStatusFormButton();		
		SupplierManagement.clickOnDropdownBoxinGrid(2);		
		SupplierManagement.verifySupplierStatusDropdownValuesarelistedByDefault();
				
		if ( accessControl.testFailure || SupplierManagement.testFailure ) {
			this.testFailure = true;
		}
	}	
}