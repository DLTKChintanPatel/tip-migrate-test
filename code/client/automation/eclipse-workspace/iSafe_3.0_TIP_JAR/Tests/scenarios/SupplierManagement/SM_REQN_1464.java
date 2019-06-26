
package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;
import pages.Login_Logout;

public class SM_REQN_1464 extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierMaster supplierMaster;


	public SM_REQN_1464(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQN_1464() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		supplierMaster =new SupplierMaster(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		//String expectedResult=retrieve("expectedResult");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
       // supplierMaster.clickOnTheSuppilerMasterExistingRow("Supplier Name",expectedResult,"smListGridContainer");
 
		
		
		//clickOnButton("Find");
		//waitTime(20);
		clickOnTab("Supplier Recovery");
		supplierMaster.verifyAddButtonisNotDisplayed("glyphicon glyphicon-plus");
		supplierMaster.verifyRemoveButtonisNotDisplayed("glyphicon glyphicon-minus");
		//supplierMaster.verifyEditButtonisNotDisplayed("glyphicon glyphicon-remove");
		

	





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




