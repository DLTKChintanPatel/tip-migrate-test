package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.RatingHistoryPage;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_437 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	RatingHistoryPage ratingHistoryPage;

	public SM_REQ_437(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_437()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);
		administration = new Administration(obj);
		ratingHistoryPage = new RatingHistoryPage(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdownOption=retrieve("dropdownOption");
		String dropdownOption1=retrieve("dropdownOption1");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("SR");
		clickOnTab("Menu Item Access");
//		supplierManagement.clickonAccessDropdownOption(dropdownOption);
//		clickOnButton("Default All");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Rating History","tab_identification","Tabsheet");
//		waitTime(10);
		administration.clickonMenuItemAccessDropdownOption("Access Type", dropdownOption);
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
		waitLoadingSpinExist();
		clickOnTab("Rating History");
//		supplierManagement.clickOnDropdownBox("-3");
//		supplierManagement.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
//		waitLoadingSpinExist();
//		supplierManagement.clickOnDropdownBox("-2");
//		supplierManagement.selectDropdownValueinSuppilerManagement("-2","Equals");
//		supplierMaster.enterTextData("vm.element.dataSource[vm.element.bindValue]", "1");
//		clickOnButton("Find");
		//waitTime(10);
		//waitLoadingSpinExist();
		
//	   accessControl.verifyButtonisDisabledInSM("New", "pageContent");
		waitTime(10);
		int columnIndexYear=ratingHistoryPage.retrieveColumnPositionInRatingHistory("Month");
		ratingHistoryPage.retrieveGroupOfValuesInRatingHistory("Month", columnIndexYear, 5);
		
	   logout();
	   login();
	   clickOnSideTab("Access Control");
	   clickOnAccessControlTab("Menu Item Access");
	   accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
	   accessControl.selectDropdownMenuItemAccessValue("SR");
	   clickOnTab("Menu Item Access");
	   administration.clickonMenuItemAccessDropdownIcon("Access Type","Rating History","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", dropdownOption1);
		administration.scrollUpMenuItemAccess();
	   clickOnTab("Menu Item Access");
	   supplierManagement.clickonAccessDropdownOption(dropdownOption1);
	   clickOnAccessControlButton("Save","tab_identification");
	  
	   

						if(accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure || administration.testFailure) {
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
