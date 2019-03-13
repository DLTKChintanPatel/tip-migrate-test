
package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.SupplierManagementModule.SupplierMaster;

import pages.Login_Logout;

public class SM_REQN_1462 extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierMaster supplierMaster;


	public SM_REQN_1462(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQN_1462() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		supplierMaster =new SupplierMaster(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");

		clickOnButton("Find");

		clickOnTab("Supplier Recovery");
	

		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Supplier");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("CA Number");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Reference Designator");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Document Type");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Date Added");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Description");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Entered By");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Entered By Name");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Labor Hours");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Labor Rate");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Labor Cost");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Other Cost");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Material Cost");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Total Cost");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Recovery Status");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Recovered Amount");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Processed By");
		supplierMaster.retrieveColumnPositionINSupplierRecoveryTable("Date Processed");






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




