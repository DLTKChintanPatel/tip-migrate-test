package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1775 extends ApplicationKeywords {

	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	
	AccessControl accesscontrol;
	
	SupplierMaster supplierMaster;
	SupplierManagement SupplierManagement;
	public SM_REQN_1775(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	public void sM_REQN_1775() {
	
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		
		supplierMaster =new SupplierMaster(obj);
		SupplierManagement = new SupplierManagement(obj);
		
		login("admin","admin");
		
		clickOnSideTab("Supplier Management");
        clickOnAccessControlTab("Supplier Master");
        waitTime(5);
        clickOnButton("Find");
        waitTime(5);
		supplierMaster.clickOnTheSuppilerMasterExistingRow("Supplier", "DEMO-SUPPLIER-1", "smListGridContainer");
		clickOnTab("Qualitative Analysis");
		supplierMaster.VerifyTablecolumncount("smQAContainer","QIC Code"/*,"QIC Weight"*/);
		//logout();
		
		if ( accessControl.testFailure || SupplierManagement.testFailure  || supplierMaster.testFailure) {
			this.testFailure = true;
		}

		
		//QIC Weight
		//supplierMaster.VerifyTablecolumncount("smQAContainer");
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
