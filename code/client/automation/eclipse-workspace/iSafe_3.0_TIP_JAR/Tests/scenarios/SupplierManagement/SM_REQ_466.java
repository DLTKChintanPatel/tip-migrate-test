package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_466 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	public SM_REQ_466(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQ_466()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String headerName = retrieve("headerName");
		String expectedResult = retrieve("expectedResult");
		String comment = retrieve("comment");
		String comment1 = retrieve("comment1");
		String id="smProcessCapabilityGridContainer";
		waitTime(10);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");	
		supplierManagement.clickOnDropdownBox("-3");
		supplierManagement.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
		waitLoadingSpinExist();
		supplierManagement.clickOnDropdownBox("-2");
		supplierManagement.selectDropdownValueinSuppilerManagement("-2","Equals");
		supplierMaster.enterTextData("vm.element.dataSource[vm.element.bindValue]", "1");
		clickOnButton("Find");
		waitTime(10);

		waitLoadingSpinExist();
		clickOnTab("Process Capability");
		supplierMaster.verifyCommentBoxDisplayed("Comments","vm.commentsText");
		supplierMaster.clickOnProcessCapabilityExistingRow(headerName,expectedResult,id);
	
		supplierMaster.enterIntoCommentBox("vm.commentsText", comment);
		supplierMaster.clickSaveButton();
		supplierMaster.clickOnProcessCapabilityExistingRow(headerName,expectedResult,id);
		supplierMaster.verifyCommentSaved("Comments",comment,"vm.commentsText");
		supplierMaster.enterIntoCommentBox("vm.commentsText", comment1);
		supplierMaster.clickSaveButton();
		//supplierMaster.clickOnProcessCapabilityExistingRow(headerName,expectedResult,id);
		supplierMaster.verifyCommentSaved("Comments",comment1,"vm.commentsText");
		if(accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure) {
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