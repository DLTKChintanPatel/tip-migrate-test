package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.SupplierManagement;
import pages.Administration;

public class SQM_35371_0478 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;
	SupplierManagement supplierManagement;
	Administration administration;
	public SQM_35371_0478(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	private static final String secondRow ="firstRow#xpath=//div[@id='ncListGridContainer']//tr[2]";
	private static final String btn = "Add Requirement#xpath=//button[text()='Add Requirement']";

	public void sQM_REQN_0478()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String loginId1 = retrieve("LoginId1");
		String id="ncApprovalsGridContainer";
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnModalTab("Nonconformance");
		nonconformance.clickOnDropdownBox("-3");
		nonconformance.selectDropdownValueinNonconformance("-3","NC Status");
		nonconformance.clickOnDropdownBoxInNC("Waiting Approval");
		clickOnButton("Find");
		waitLoadingSpinExist();
		//clickOn(secondRow);
		nonconformance.clickOnNCApprovalsExistingRow("NC Number","DM00000007", "ncListGridContainer");
		waitTime(6);
		clickOnTab("Approvals");
		nonconformance.isButtonPresent(btn);
		clickOn(btn);
		nonconformance.addQueryPersonDetails(loginIdFieldName, loginId);
		nonconformance.verifyDataAddedInGrid("Responsible for APPROVAL",loginId,id);
		clickOn(btn);
		nonconformance.addQueryPersonDetails(loginIdFieldName, loginId1);
		nonconformance.verifyDataAddedInGrid("Responsible for APPROVAL",loginId1,id);
		nonconformance.verifySortDataInGrid("Sort Ascending");
		nonconformance.verifyDataInGrid("Revision",id);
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
