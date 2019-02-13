package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SuppilerManagement;
import pages.SupplierManagementModule.SupplierMaster;
import pages.*;
public class SQM_35371_0442 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierMaster supplierMaster;
	SuppilerManagement supplierManagement;

	public SQM_35371_0442(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sqm_35371_0442()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SuppilerManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String id="ncApprovalsGridContainer";
		waitTime(10);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnModalTab("Nonconformance");	
		supplierManagement.clickOnDropdownBox("-3");
		supplierManagement.selectDropdownValueinSuppilerManagement("-3","NC Number");
		waitLoadingSpinExist();
		supplierManagement.clickOnDropdownBox("-2");
		supplierManagement.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		
		clickOnButton("Find");
		waitLoadingSpinExist();
		clickOnTab("Approvals");
		supplierMaster.retrieveColumnPositionINTable("Revision",id);
		supplierMaster.retrieveColumnPositionINTable("Responsible for Approval", id);
		supplierMaster.retrieveColumnPositionINTable("Date/Time Approved",id);
		supplierMaster.retrieveColumnPositionINTable("Approved By",id);
		supplierMaster.retrieveColumnPositionINTable("N/A",id);
		supplierMaster.retrieveColumnPositionINTable("N/A Not Allowed",id);
					
		if(accessControl.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}
	
	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if(login_logout.testFailure) {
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
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}
}