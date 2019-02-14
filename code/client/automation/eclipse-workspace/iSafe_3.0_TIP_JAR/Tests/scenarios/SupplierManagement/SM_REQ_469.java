package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_469 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	public SM_REQ_469(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQ_469()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String status=retrieve("status");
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
		
		int columnPosi=supplierMaster.retrieveColumnPositionINTable("Process Code",id);
		supplierMaster.retrieveStatusInTable("Process Code",columnPosi,status,id);
		
	     columnPosi=supplierMaster.retrieveColumnPositionINTable("Process Description",id);
		supplierMaster.retrieveStatusInTable("Process Description",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Capability Description",id);
		supplierMaster.retrieveStatusInTable("Capability Description",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Specification",id);
		supplierMaster.retrieveStatusInTable("Specification",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Category Code",id);
		supplierMaster.retrieveStatusInTable("Category Code",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Internal Specification",id);
		supplierMaster.retrieveStatusInTable("Internal Specification",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Revision",id);
		supplierMaster.retrieveStatusInTable("Revision",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Revised By",id);
		supplierMaster.retrieveStatusInTable("Revised By",columnPosi,status,id);

		columnPosi=supplierMaster.retrieveColumnPositionINTable("Date Revised",id);
		supplierMaster.retrieveStatusInTable("Date Revised",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Orginating Business Unit",id);
		supplierMaster.retrieveStatusInTable("Orginating Business Unit",columnPosi,status,id);
		
		columnPosi=supplierMaster.retrieveColumnPositionINTable("Host Organization",id);
		supplierMaster.retrieveStatusInTable("Host Organization",columnPosi,status,id);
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