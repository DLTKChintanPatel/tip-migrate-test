package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.SupplierManagement;
import pages.Administration;

public class SQM_35371_0483 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;
	SupplierManagement supplierManagement;
	Administration administration;
	public SQM_35371_0483(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	private static final String btn_MarkNotApplicable = "Mark Not Applicable Button#xpath=//button[text()='Mark Not Applicable']";
	//private static final String Ok_btn="Ok Button#xpath=//button[@title='Ok']";

	public void sQM_35371_0483()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String headerName = retrieve("headerName");
		String expectedResult=retrieve("expectedResult");
	//	String id
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Nonconformance Setup");
		accessControl.verifyCheckboxStatusFalseInMenuItemAccess("Allow Requirements to be Added");	
		clickOnSideTab("Nonconformance");
		clickOnModalTab("Nonconformance");
		nonconformance.clickOnDropdownBox("-3");
		nonconformance.selectDropdownValueinNonconformance("-3","NC Status");
		nonconformance.clickOnDropdownBoxInNC("Waiting Approval");
		clickOnButton("Find");
		waitLoadingSpinExist();
		clickOnTab("Approvals");
		//nonconformance.clickOnNCApprovalsExistingRow(headerName,expectedResult,id);
		nonconformance.isButtonDisabled("Mark Not Applicable");
		
		
		if(accessControl.testFailure||nonconformance.testFailure) {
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
