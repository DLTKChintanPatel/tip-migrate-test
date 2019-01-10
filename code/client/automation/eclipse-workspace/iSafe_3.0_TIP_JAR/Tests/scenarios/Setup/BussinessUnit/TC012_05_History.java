package scenarios.Setup.BussinessUnit;

import com.gargoylesoftware.htmlunit.javascript.host.Set;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC012_05_History extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC012_05_History(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void HistoryTab()
	{		obj.driver = driver;
	accessControl = new AccessControl(obj);
	administration = new Administration(obj);
	setup = new Setup(obj);
	String loginIdFieldName = retrieve("LoginIdFieldName");
	String loginId = retrieve("LoginId");
	String masterBusinessUnit = retrieve("MasterBusinessUnit");
	String buttonName = retrieve("ButtonName");
	clickOnSideTab("Access Control");
	clickOnTab("Login ID");	
	accessControl.enterQueryDetails(loginIdFieldName, loginId);
	clickOnButton("Ok");
	clickOnSideTab("Access Control");
	administration.clickOnTab("Business Unit");
	
	//WR-V-35484-0500.05
	administration.verifyHeaderButtonisInactive("History");
	
	
	setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
	administration.clickOnTabs("Activation");

	
	//WR-V-35484-0500.01
	setup.verifyInputFieldisReadonly("Revision", "vm.domain.currentBuRecord.businessUnitRev");

	//WR-V-35484-0500.02
	setup.verifyInputFieldisReadonly("Revised By", "vm.domain.currentBuRecord.revisedBy");

	//WR-V-35484-0500.03
	setup.verifyInputFieldisReadonly("Date Revised", "vm.domain.currentBuRecord.dateRevised");

	//WR-V-35484-0500.04
	accessControl.verifyConfigurationButtons("History");


	//WR-V-35484-0500.07
	clickOnButton("History");
	setup.verifyRevisonHistoryFocused("Current", "businessUnitSetupListGridContainer");
	
	//WR-V-35484-0500.08
	setup.verifyRevisionNumberDefaultSortedByDescending("Revision", "vm.domain.currentBuRecord.businessUnitRev");
	
	//WR-V-35484-0500.09
	setup.verifyHistoryScreenHeaderText("Revision","vm.domain.currentBuRecord.businessUnitRev","Business Unit List","Activation");
	setup.verifyHistoryScreenHeaderText("Revision","vm.domain.currentBuRecord.businessUnitRev","Business Unit List","Integration");
	setup.verifyHistoryScreenHeaderText("Revision","vm.domain.currentBuRecord.businessUnitRev","Business Unit List","Business Setup");
	
	
	//WR-V-35484-0500.06
	accessControl.verifyConfigurationButtons("Current");
	
	//WR-V-35484-0500.10
	setup.verifyHistoryScreenHeaderText("Revision","vm.domain.currentBuRecord.businessUnitRev","Business Unit List","Business Unit List");

	//WR-V-35484-0500.11
	setup.verifyHistoryScreenHeaderText("Revised By","vm.domain.currentBuRecord.revisedBy","Business Unit List","Business Unit List");
	
	//WR-V-35484-0500.12
	setup.verifyHistoryScreenHeaderText("Date Revised","vm.domain.currentBuRecord.dateRevised","Business Unit List","Business Unit List");

	//WR-V-35484-0500.13
	setup.verifyConfigurationButtonPresent(buttonName);
	
	//WR-V-35484-0500.14 
	setup.clickOnFirstRow("Revision","businessUnitSetupListGridContainer");
	setup.verifyArrowButtonCanScroll("Revision","vm.domain.currentBuRecord.businessUnitRev","pageContent","Forward");
	
	
	//WR-V-35484-0500.15	
	clickOnButton("Current");
	setup.verifyHistoryButtonDisplayed("History");
	

	//WR-V-35484-0500.16
	setup.verifyRevisionHistoryHide("History", "businessUnitSetupListGridContainer");

	//WR-V-35484-0500.17
	clickOnButton("History");
	setup.verifyHistoryScreenHeaderText("Revision","vm.domain.currentBuRecord.businessUnitRev","Business Unit List","Business Unit List","Current");
	
	
	//WR-V-35484-0500.18
	clickOnButton("History");
	clickOnTab("Business Setup");
	setup.verifyUserMayNotEditInCurrentButton("Business Name");

	//WR-V-35484-0500.19
	clickOnTab("Business Unit List");
	setup.clickOnFirstRow("Revision","businessUnitSetupListGridContainer");
	clickOnTab("Business Setup");
	setup.verifyHistoryAndCurrentareDisplaySame("Revision", "vm.domain.currentBuRecord.businessUnitRev", "Current");
	
	//WR-V-35484-0500.20 We only verify date because in application there are no any time revised field. testing on 17-12-2018
	clickOnButton("History");
	setup.clickOnFirstRow("Revision","businessUnitSetupListGridContainer");
	clickOnTab("Business Setup");
	setup.verifyHistoryAndCurrentareDisplaySame("Date Revised", "vm.domain.currentBuRecord.dateRevised", "Current");

	//WR-V-35484-0500.21
	clickOnButton("History");
	setup.clickOnFirstRow("Revised By","businessUnitSetupListGridContainer");
	clickOnTab("Business Setup");
	setup.verifyHistoryAndCurrentareDisplaySame("Revised By", "vm.domain.currentBuRecord.revisedBy", "Current");
	
	
	
	if(accessControl.testFailure || administration.testFailure || setup.testFailure) {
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
