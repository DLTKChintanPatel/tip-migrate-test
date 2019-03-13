
package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.SupplierManagementModule.PartStatus;
import pages.SupplierManagementModule.SupplierManagement;
import pages.Login_Logout;

public class SM_REQN_1567 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	
	SupplierManagement supplierManagement;
	
	

	public SM_REQN_1567(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQN_1567() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);
	
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		supplierManagement.selectFromSettingsDropDown("Change Business Unit");
		supplierManagement.clickOnExistingBusinessUnitRow("Business Unit", "Submit", "submitBU");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		waitTime(20);
		clickOnButton("Find");
		/*waitLoadingSpinExist();*/
		waitTime(20);
		clickOnTab("Part Status");
		supplierManagement.navigatedTabCheck("Part Status");
		//supplierManagement.deleteDetailsinGrid();
		supplierManagement.insertOrDeleteButton("plus");
		selectpartPopUpValue("Query");
		
		supplierManagement.multiselectPartyStatus(3);
		accessControl.clickOnOkButtonForFindProject("findPartNumberQueryResult", "Ok");
		supplierManagement.multiselectPartyStatus();
		
		
		
		
		
		if (accessControl.testFailure ||obj.testFailure || supplierManagement.testFailure) {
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
