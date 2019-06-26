package scenarios.Nonconformance;


import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SQM_35371_0493 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	Nonconformance nonconformance;

	public SQM_35371_0493(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	private static final String secondRow ="firstRow#xpath=//div[@id='ncListGridContainer']//tr[3]";
	private static final String btn_markAsApproved = "Mark As Approved Button#xpath=//button[text()='Mark As Approved']";
	public void sQM_35371_0493()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);
		administration = new Administration(obj);
		nonconformance=new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String headerName = retrieve("headerName");
		String approvalGroup=retrieve("approvalGroup");
		//String expectedResult=retrieve("expectedResult");
		String id="ncApprovalsGridContainer";
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		administration.clickOnApprovalGroupTab("Query");
		administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
		clickOnButton("Ok");
		waitTime(2);
		administration.clickOnApprovalGroupTab("Approval Group");
		clickOnTab("NC Login ID Relation");
		nonconformance.verifyDataAddedNotInGrid("Login ID", loginId, "gridListContainer");
		clickOnSideTab("Nonconformance");
		clickOnModalTab("Nonconformance");
		nonconformance.clickOnDropdownBox("-3");
		nonconformance.selectDropdownValueinNonconformance("-3","NC Status");
		nonconformance.clickOnDropdownBoxInNC("Waiting Approval");
		clickOnButton("Find");
		waitLoadingSpinExist();
		clickOn(secondRow);
		//waitTime(6);
		//nonconformance.clickOnNCApprovalsExistingRow("NC Number","NJ00001338", "ncListGridContainer");
		//waitTime(6);
		clickOnTab("Approvals");
		nonconformance.isButtonEnabled(btn_markAsApproved);
		clickOnButton("Add Requirement");
		nonconformance.addQueryDetail();
		waitTime(2);
		nonconformance.verifyDataAddedInGrid(headerName,approvalGroup,id);
		nonconformance.clickOnNonconformanceExistingRow(headerName,approvalGroup,id);
		clickOn(btn_markAsApproved);
		nonconformance.verifymarkApprovalModelDisplayed();
		
		if(accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure ||administration.testFailure ||nonconformance.testFailure) {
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