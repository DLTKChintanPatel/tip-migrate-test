package scenarios.SupplierManagement;

import iSAFE.ApplicationKeywords;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.generalTabPage;


public class SM_REQN_1578 extends ApplicationKeywords {

		BaseClass obj;
		AccessControl accessControl;
		Login_Logout login_logout;
		Setup setup;
		SupplierManagement supplierManagement;
		generalTabPage gt;

		public SM_REQN_1578(BaseClass obj) {
			super(obj);
			this.obj = obj;

		}


		public void tC_SM_REQN_1578() {
			obj.driver = driver;
			accessControl = new AccessControl(obj);
			setup = new Setup(obj);
			supplierManagement =new SupplierManagement(obj);
			gt = new generalTabPage(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String suppilerName = retrieve("SuppilerName");
			String loginId = retrieve("LoginId");
			
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			clickOnSideTab("Supplier Management");
			clickOnAccessControlTab("Supplier Master");
			waitTime(20);
			clickOnButton("Find");
			waitLoadingSpinExist();
			clickOnTab("General");
			supplierManagement.navigatedTabCheck("General");  
	        gt.verifyLabelField("comments");
	        gt.fieldEntry("comments","Testing","value");


			if (accessControl.testFailure || setup.testFailure || supplierManagement.testFailure) {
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

