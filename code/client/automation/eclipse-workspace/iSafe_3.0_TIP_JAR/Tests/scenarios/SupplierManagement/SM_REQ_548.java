package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;

import pages.SuppilerManagement;
import pages.PartStatus;

public class SM_REQ_548 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SuppilerManagement supplierManagement;

	PartStatus partstatus;

	public SM_REQ_548(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void tC_SM_REQ_548() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj);
		supplierManagement =new SuppilerManagement(obj);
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
		//this method called bcz of multi delete operation 
		clickOnTab("General");
		clickOnTab("Part Status");
		partstatus.manipulation();
		//accessControl.enterQueryDetailsofProjectAccess("Part Number", "MBUTESTPART");
		clickOnButton("Query");
		supplierManagement.multiselectPartyStatus(3);
		accessControl.clickOnOkButtonForFindProject("partNumberQuery","Ok");
		supplierManagement.datasizeVerification("dx-datagrid-rowsview",4);
		
		//Creation be the Requirement
		//supplierManagement.addDropdownandsupplierstatus("APPROVED", "Supplier Status","Part Number", "SMPartStatusParentId", "MBUTESTPART");
		//supplierManagement.addDropdownandsupplierstatus("AM1", "Host Organization","Part Number", "SMPartStatusParentId", "MBUTESTPART");
		//supplierManagement.saveButton();
		//Requirement INsert and delete already existing Data
		//supplierManagement.addDropdownandsupplierstatus("OLD", "Supplier Status","Part Number", "SMPartStatusParentId", "MBUTESTPART");
		/// Delete will be created by nandhika
		//supplierManagement.singleClickOnSuppilerMasterExistingRow("Part Number", "MBUTESTPART", "SMPartStatusParentId");
		//supplierManagement.insertOrDeleteButton("minus");
		//supplierManagement.deleteYesNo("Yes");
		//waitTime(10);
		
		
		
		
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