package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SuppilerManagement;


public class SM_REQN_1569 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	
	SuppilerManagement supplierManagement;
	
	

	public SM_REQN_1569(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQN_1569() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SuppilerManagement(obj);
	
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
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
		supplierManagement.selectbytext("Mass Update");
		supplierManagement.massupdateDropDown();
		supplierManagement.statusconfirmation("Ok");
		supplierManagement.headerValueChecksPartStatusSection("Supplier Status","Test");
		supplierManagement.addDropdownandsupplierstatus("APPROVED", "Supplier Status","Part Number", "SMPartStatusParentId", "MBUTESTPART");
		supplierManagement.headerValueChecksdrpValueChanged("Supplier Status", "MBUTESTPART", "APPROVED");
		
		




		
		
		
		
		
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
