package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.SupplierManagement;
import pages.Administration;

public class SQM_35371_0489 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;
	SupplierManagement supplierManagement;
	Administration administration;
	public SQM_35371_0489(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	private static final String btn_MarkNotApproved = "Mark Not Applicable Button#xpath=//button[text()='Mark Not Applicable']";
	private static final String secondRow ="firstRow#xpath=//div[@id='ncListGridContainer']//tr[3]";
	public void sQM_35371_0489()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String headerName = retrieve("headerName");
		String headerName1= retrieve("headerName1");
		String expectedResult=retrieve("expectedResult");

		//String value=retrieve("value");
		//String id="ncListGridContainer";
		String id="ncApprovalsGridContainer";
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
		accessControl.verifyCheckboxStatusTrueInMenuItemAccess("Allow Approval Override to Mark as Not Applicable");	
		clickOnSideTab("Nonconformance");
		clickOnModalTab("Nonconformance");
		nonconformance.clickOnDropdownBox("-3");
		nonconformance.selectDropdownValueinNonconformance("-3","NC Status");
		nonconformance.clickOnDropdownBoxInNC("Waiting Approval");
		clickOnButton("Find");
		clickOn(secondRow);
		//nonconformance.clickOnNCApprovalsExistingRow("NC Number","AX00000236",id);
		clickOnTab("Approvals");
		clickOnButton("Add Requirement");
		nonconformance.addQueryPersonDetails(loginIdFieldName, expectedResult);
		nonconformance.verifyDataAddedInGrid(headerName,expectedResult,id);
		nonconformance.clickOnNCApprovalsExistingRow(headerName,expectedResult,id);
		nonconformance.isButtonEnabled(btn_MarkNotApproved);
		clickOn(btn_MarkNotApproved);
		nonconformance.verifyPopUp("Yes", "Do you wish to mark as 'Not Applicable' the line assigned to ex24 ?");
		nonconformance.verifyGridContainingDataTimeApprovedColumn(id,headerName,headerName1,expectedResult);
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
