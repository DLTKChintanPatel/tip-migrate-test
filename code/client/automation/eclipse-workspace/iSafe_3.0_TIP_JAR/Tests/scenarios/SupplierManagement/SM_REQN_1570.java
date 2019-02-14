package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.PartStatus;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1570 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierManagement supplierManagement;
	PartStatus partstatus;
	SupplierMaster supplierMaster;

	public SM_REQN_1570(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void sM_REQN_1570() {

		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj);
		supplierManagement =new SupplierManagement(obj);
		partstatus = new PartStatus(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		waitTime(10);
		clickOnButton("Find");
		waitTime(10);
		clickOnTab("Part Status");
		supplierManagement.navigatedTabCheck("Part Status");
		partstatus.manipulation();
		clickOnButton("Query");
		supplierManagement.multiselectPartyStatus(2);
		accessControl.clickOnOkButtonForFindProject("partNumberQuery","Ok");
		supplierManagement.datasizeVerification("dx-datagrid-rowsview",3);
		supplierManagement.multiselectPartyStatus();
		supplierManagement.selectbytext("Mass Update");
		supplierManagement.massupdateDropDown();
		supplierManagement.statusconfirmation("Ok");

		supplierManagement.addDropdownandsupplierstatus("APPROVED", "Supplier Status","Part Number", "SMPartStatusParentId", "MBUTESTPART");
		supplierManagement.buttonSave();
		clickOnButton("Ok");


		if (accessControl.testFailure || setup.testFailure || supplierManagement.testFailure || login_logout.testFailure ||partstatus.testFailure) {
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


