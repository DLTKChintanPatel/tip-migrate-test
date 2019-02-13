package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SuppilerMaster.QueryPage;

public class SM_REQ_453 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	QueryPage queryPage;

	public SM_REQ_453(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQ_453()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
//		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
//		String approvalGroup = retrieve("ApprovalGroup");
//		String approvalGroupDescription = retrieve("Description");
//		String newApprovalGroup = retrieve("CreatingNewApprovalGroup");
//		String newApprovalGroupDescription = retrieve("CreatingNewApprovalGroupDescription");
		clickOnSideTab("Access Control");
		clickOnModalTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");	
		
		queryPage.clickOnDropdownBox("-3");
		queryPage.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
		waitLoadingSpinExist();
		queryPage.clickOnDropdownBox("-2");
		queryPage.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		
		clickOnButton("Find");
		waitLoadingSpinExist();
		queryPage.verifyValuesInTableExist();
		
		int columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Supplier");
		queryPage.retrieveValueInSupplierTable("Supplier", columnPosi);
		
		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Site Code");
		queryPage.retrieveValueInSupplierTable("Site Code", columnPosi);
		
		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Supplier Name");
		queryPage.retrieveValueInSupplierTable("Supplier Name", columnPosi);
		
		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Parent Supplier ID");
		queryPage.retrieveValueInSupplierTable("Parent Supplier ID", columnPosi);
		
		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Overall 1 Month");
		queryPage.retrieveValueInSupplierTable("Overall 1 Month", columnPosi);
		
		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Overall 3 Month");
		queryPage.retrieveValueInSupplierTable("Overall 3 Month", columnPosi);
		
		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Overall 6 Month");
		queryPage.retrieveValueInSupplierTable("Overall 6 Month", columnPosi);

		columnPosi=queryPage.retrieveColumnPositionInSupplierTable("Overall 12 Month");
		queryPage.retrieveValueInSupplierTable("Overall 12 Month", columnPosi);
		
		
		if(accessControl.testFailure || queryPage.testFailure) {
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
