package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.SupplierManagementModule.PartStatus;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.*;

public class SM_REQ_549 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;  
	Login_Logout login_logout;
	SupplierManagement supplierManagement;  
	PartStatus partstatus;

	public SM_REQ_549(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void tC_SM_REQ_549() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		
		supplierManagement =new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String suppilerName = retrieve("SuppilerName");
		String loginId = retrieve("LoginId");
		partstatus = new PartStatus(obj);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		waitLoadingSpinExist();
		clickOnButton("Find");
		waitLoadingSpinExist();
		clickOnTab("Part Status");
		supplierManagement.navigatedTabCheck("Part Status");
		partstatus.manipulation();
		clickOnButton("Query");
		supplierManagement.multiselectPartyStatus(3);
		waitTime(3);
		accessControl.clickOnOkButtonForFindProject("findPartNumberQueryResult", "Ok");
		supplierManagement.multiselectPartyStatus();
		supplierManagement.selectbytext("Mass Update");
		supplierManagement.massupdateDropDown();
		supplierManagement.statusconfirmation("Ok");
		supplierManagement.headerValueChecksPartStatusSection("DISAPPROVE");
		
		if (accessControl.testFailure || supplierManagement.testFailure || obj.testFailure || partstatus.testFailure) {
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