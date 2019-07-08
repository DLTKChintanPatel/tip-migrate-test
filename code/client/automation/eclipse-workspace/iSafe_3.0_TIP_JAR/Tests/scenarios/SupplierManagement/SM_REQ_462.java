package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_462 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;

	public SM_REQ_462(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQ_462()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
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
		waitLoadingSpinExist();
		clickOnTab("Process Capability");
		supplierMaster.retrieveColumnPositionINTable("Process Code",id);
		supplierMaster.retrieveColumnPositionINTable("Process Description", id);
		supplierMaster.retrieveColumnPositionINTable("Capability",id);
		supplierMaster.retrieveColumnPositionINTable("Capability Description",id);
		supplierMaster.retrieveColumnPositionINTable("Specification",id);
		supplierMaster.retrieveColumnPositionINTable("Revision",id);
		supplierMaster.retrieveColumnPositionINTable("Category Code",id);
		supplierMaster.retrieveColumnPositionINTable("Internal Specification",id);
		supplierMaster.retrieveColumnPositionINTable("Revision",id);
		supplierMaster.retrieveColumnPositionINTable("Revised By",id);
		supplierMaster.retrieveColumnPositionINTable("Date Revised",id);
		supplierMaster.retrieveColumnPositionINTable("Orginating Business Unit",id);
		supplierMaster.retrieveColumnPositionINTable("Host Organization",id);
			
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