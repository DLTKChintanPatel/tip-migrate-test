package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.Administration;
import pages.SupplierManagementModule.*;;

public class SM_REQ_540 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Administration administration;
	
	public SM_REQ_540(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	public void sM_REQ_540() {
		
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		administration = new Administration(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		
		
//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");	
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
//		clickOnSideTab("Supplier Management");
//		clickOnAccessControlTab("Supplier Master");	
//		clickOnButton("Find");
//		supplierMaster.clickLeftorRightPagination("right");
//		clickOnTab("Part Certification");
//		supplierMaster.insertOrDeleteButton("plus");
//		clickOnButton("Query");		
//		clickOnButton("Query");
//		supplierMaster.multiSelectPartCertification();
//		accessControl.clickOnOkButtonForFindProject("partNumberFindForm","Ok");
//		supplierMaster.clickOnDropdownBox("hostOrganization");
//		supplierMaster.selectDropdownValueinSuppilerManagement("hostOrganization","AM1");
//		clickOnFindFormOK();
//		
//		supplierMaster.selectMultipleSelectionCheckbox();
//		supplierMaster.verifySelectAllColumnIsAdded();
//		supplierMaster.insertOrDeleteButton("minus");
//		
//		
//		logout();

	
	
	if (login_logout.testFailure || accessControl.testFailure || supplierMaster.testFailure) {
		this.testFailure = true;
	}

}

public void login() {
	try {
		login_logout = new Login_Logout(obj);
		login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
	} catch (Exception e) {
		testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
		e.printStackTrace();
	}

}

public void logout() {
	try {
		login_logout = new Login_Logout(obj);
		login_logout.logout();
	} catch (Exception e) {
		testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
		e.printStackTrace();
	}

}

}
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
