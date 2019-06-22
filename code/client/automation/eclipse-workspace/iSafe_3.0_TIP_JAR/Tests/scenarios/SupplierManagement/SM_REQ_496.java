package scenarios.SupplierManagement;


	import baseClass.BaseClass;
	import iSAFE.ApplicationKeywords;
	import pages.AccessControl;
	import pages.Setup;
	import pages.SupplierManagementModule.SupplierMaster;
import pages.Login_Logout;

	public class SM_REQ_496  extends ApplicationKeywords {

		BaseClass obj;
		AccessControl accessControl;
		Login_Logout login_logout;
		Setup setup;
		SupplierMaster supplierMaster;
		

		public SM_REQ_496(BaseClass obj) {
			super(obj);
			this.obj = obj;

		}


		public void sM_REQ_496() {
			obj.driver = driver;
			accessControl = new AccessControl(obj);
			setup = new Setup(obj); 
			supplierMaster =new SupplierMaster(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			//String suppilerName = retrieve("SuppilerName");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			clickOnSideTab("Supplier Management");
			clickOnAccessControlTab("Supplier Master");
		    waitTime(20);
			clickOnButton("Find");
			//waitLoadingSpinExist();
			//SupplierMaster.clickOnSuppilerMasterExistingRow("Supplier Name", suppilerName, "smListGridContainer");
			clickOnTab("Current Rating");
			supplierMaster.navigatedTabCheck("Current Rating");
			supplierMaster.labelsCheck("Month");
			supplierMaster.labelsCheck("Year");
			supplierMaster.labelsCheck("RI Activity");
			supplierMaster.labelsCheck("PO Activity");
			supplierMaster.labelsCheck("NC Activity");
			
			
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


