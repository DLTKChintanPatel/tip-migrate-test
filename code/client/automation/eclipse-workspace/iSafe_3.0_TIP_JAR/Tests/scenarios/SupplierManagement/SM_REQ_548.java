package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.SupplierManagementModule.PartStatus;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.*;

public class SM_REQ_548 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierManagement supplierManagement;
	generalTabPage gt;
	PartStatus partstatus;

	public SM_REQ_548(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void tC_SM_REQ_548() 
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj);
		supplierManagement =new SupplierManagement(obj);
		gt = new generalTabPage(obj);
		partstatus = new PartStatus(obj);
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
		clickOnTab("Part Status");
		supplierManagement.navigatedTabCheck("Part Status");
		supplierManagement.deleteDetailsinGrid(); 
		clickOnTab("General");
		clickOnTab("Part Status");
		partstatus.manipulation();
		clickOnButton("Query");
		supplierManagement.multiselectPartyStatus(3);
		accessControl.clickOnOkButtonForFindProject("partNumberQuery","Ok");
		supplierManagement.datasizeVerification("dx-datagrid-rowsview",4);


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