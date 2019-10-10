package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.SupplierManagement;
import pages.Administration;

public class SQM_35371_0507 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;
	SupplierManagement supplierManagement;
	Administration administration;
	public SQM_35371_0507(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	private static final String btn_Comment = "Comments Button#xpath=//button[text()='Comments']";

	public void sQM_35371_0507()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		//String id="ncApprovalsGridContainer";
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
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Approvals","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		logout();
		login();
		clickOnSideTab("Nonconformance");
		clickOnModalTab("Nonconformance");
		nonconformance.clickOnDropdownBox("-3");
		nonconformance.selectDropdownValueinNonconformance("-3","NC Status");
		nonconformance.clickOnDropdownBoxInNC("Waiting Approval");
		clickOnButton("Find");
		waitTime(6);
		nonconformance.clickOnNCApprovalsExistingRow("NC Number","NJ00001338", "ncListGridContainer");
		waitTime(6);
		//waitLoadingSpinExist();
		clickOnTab("Approvals");
		nonconformance.isButtonPresent(btn_Comment);
		clickOnButton("Comments");
		waitTime(2);
		nonconformance.verifyCommentModelDisplayed();
		//doubleClick(btn_Comment);
		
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
