package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.SecurityGroup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_471 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	MasterData masterdata;
	AccessControl accesscontrol;
	SecurityGroup securitygroup;
	SupplierMaster supplierMaster;
	SupplierManagement SupplierManagement;
	public SM_REQ_471(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	public void sM_REQ_471() {
	
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		masterdata= new MasterData(obj);
		accesscontrol = new AccessControl(obj);
		securitygroup = new SecurityGroup(obj);
		supplierMaster =new SupplierMaster(obj);
		SupplierManagement = new SupplierManagement(obj);
		
		login("admin","admin");
		
        masterdata.VerifyDefaultAllDropdown("DM","E");//MD,E
        
        String processdata1=masterdata.CreateProcesscode(/*"09:37"*/);
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Security Group");
        securitygroup.verify_checkboxStatus();
        clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		waitTime(05);
		clickOnButton("Find");
		supplierMaster.clickOnTheSuppilerMasterExistingRow("Supplier", "DEMO-SUPPLIER-1", "smListGridContainer");
		clickOnTab("Process Capability");
		SupplierManagement.manipulation();
		supplierMaster.clickonProcesscode(processdata1);
		//supplierMaster.clickOnSuppilerMasterExistingRow("Process Code","1234","processCodesSelectGridContainer");
		supplierMaster.ClickonInsert();
		SupplierManagement.manipulation();
		supplierMaster.clickonProcesscode(processdata1);
		//supplierMaster.clickOnSuppilerMasterExistingRow("Process Code","1234","processCodesSelectGridContainer");
		supplierMaster.ClickonInsert();
		supplierMaster.VerifyAlertmsg();
		logout();
	
		if ( accessControl.testFailure || SupplierManagement.testFailure || masterdata.testFailure || login_logout.testFailure || securitygroup.testFailure || supplierMaster.testFailure) {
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