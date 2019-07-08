package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;


public class SM_REQ_489 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierManagement	supplierManagement;

	public SM_REQ_489(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void sM_REQ_489()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		supplierManagement = new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdown1WireFrame = retrieve("dropdown1WireFrame");
		String dropdown2WireFrame = retrieve("dropdown2WireFrame");
		String commoditydropdown= retrieve("commoditydropdown");
		String CommodityHeaderName= retrieve("CommodityHeaderName");
		String Approvalheader= retrieve("Approvalheader");
		String Approvalstatus= retrieve("Approvalstatus");
		String headerName = retrieve("headerName");
		String expectedResult = retrieve("expectedResult");
		String popupText= retrieve("popupText");
		String button= retrieve("button");
		String popupButton=retrieve("popupButton");
		
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		supplierManagement.clickOnDropdownBox("-3");
		supplierManagement.selectDropdownValueinSuppilerManagement("-3",dropdown1WireFrame);
		supplierManagement.clickOnDropdownBox("-2");
		supplierManagement.selectDropdownValueinSuppilerManagement("-2",dropdown2WireFrame);
		clickOnButton("Find");
		clickOnTab("Commodity Status");
		waitTime(5);
		supplierManagement.verifyDataIsAlreadyExist(headerName, expectedResult, "SMListParentId", button, popupText, popupButton);
		waitTime(5);
		supplierManagement.verifyduplicatecommoditycode(CommodityHeaderName, commoditydropdown, Approvalheader, Approvalstatus);
		
		
	
		
	
		if(accessControl.testFailure || administration.testFailure||supplierManagement.testFailure ||obj.testFailure) {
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
