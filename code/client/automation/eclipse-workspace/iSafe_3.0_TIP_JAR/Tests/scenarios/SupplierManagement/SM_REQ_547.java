package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.SupplierManagementModule.PartStatus;
import pages.SupplierManagementModule.SuppilerManagement;
import pages.SupplierManagementModule.*;

public class SM_REQ_547 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SuppilerManagement supplierManagement;
	generalTabPage gt;
	PartStatus partstatus;

	public SM_REQ_547(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void tC_SM_REQ_547() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj);
		supplierManagement =new SuppilerManagement(obj);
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
		partstatus.manipulation();
		accessControl.enterQueryDetailsofProjectAccess("Part Number", "MBUTESTPART");
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("partNumberQuery","Ok");
		supplierManagement.addDropdownandsupplierstatus("APPROVED", "Supplier Status","Part Number", "SMPartStatusParentId", "MBUTESTPART");
		supplierManagement.addDropdownandsupplierstatus("AM1", "Host Organization","Part Number", "SMPartStatusParentId", "MBUTESTPART");
		supplierManagement.saveButton();
		supplierManagement.addDropdownandsupplierstatus("OLD", "Supplier Status","Part Number", "SMPartStatusParentId", "MBUTESTPART");
		supplierManagement.singleClickOnSuppilerMasterExistingRow("Part Number", "MBUTESTPART", "SMPartStatusParentId");
		supplierManagement.insertOrDeleteButton("minus");
		supplierManagement.deleteYesNo("Yes");
		waitTime(10);
		
		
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