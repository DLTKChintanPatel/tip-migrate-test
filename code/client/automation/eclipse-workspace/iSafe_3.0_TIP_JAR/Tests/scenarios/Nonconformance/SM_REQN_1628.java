package scenarios.Nonconformance;

import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.SupplierManagement;
import iSAFE.GOR;


public class SM_REQN_1628 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	SupplierManagement sManagement;
	
	public SM_REQN_1628(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void sM_REQN_1628() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		sManagement = new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		waitTime(3);
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","VR","ncTypeListGridContainer");
		clickOnTab("Code Usage");
		ncSetup.checkbeforeProcessingFollowingStatus("Status NEW", "Cause Code");
		ncSetup.checkbeforeProcessingFollowingStatus("Status WPD", "Cause Code");
		ncSetup.checkbeforeProcessingFollowingStatus("Status WCA", "Cause Code");
		ncSetup.checkbeforeProcessingFollowingStatus("Status NEW", "Predisposition");
		clickOnConfigurationButton("Save", "pageContent");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","VR","ncTypeListGridContainer");
		ncSetup.clickOnNcTypeOkButton("Ok");
		//ok Button Needed
		ncSetup.typeInputLabel("NC Summary", "CriticalView", "Automation Test");
		ncSetup.typeInputLabel("PO Number", "CriticalView", "18520");
		ncSetup.typeInputLabel("Drawing Number", "StandardView", "123");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		ncSetup.typeInputLabel("Nonconforming", "QuantityView", "2");
		ncSetup.typeInputLabel("Work Order", "CriticalView", "05.01.1.2");
		clickOnConfigurationButton("Save", "ncPageContainer");
		nonConformance.selectAlertPopUp("tracebility", "Save");
		sManagement.navigatedTabCheckv2("Discrepancy");
		assertEquals(ncSetup.labelFieldMandatoryVerifications("Cause Code"), true, "Label is not Mandatory");
		ncSetup.labelDropdownSelection("Cause Code", "GeneralView", 1);
		ncSetup.labelDropdownSelection("Predisposition", "GeneralView", 1);
		ncSetup.typeInputLabel("Quantity", "GeneralView", "1");
		ncSetup.typeInputLabel("Nonconformance Description", "StandardView", "Automation Testing");	
		clickOnConfigurationButton("Save", "pageContent");
		clickOnButton("Process");
		nonConformance.getTextNc("SPR");
		clickOnButton("Process");
		nonConformance.getTextNc("WCA");
		assertEquals(ncSetup.labelFieldMandatoryVerifications("Cause Code"), true, "Label is not Mandatory");
		clickOnButton("Process");
		nonConformance.getTextNc("WPD");
		ncSetup.checkorUnchecktheLabel("Detail Task Planning Required for this line item", "GeneralView", "uncheck");
		assertEquals(ncSetup.labelFieldMandatoryVerifications("Cause Code"), true, "Label is not Mandatory");
		//Reset the Configurations
		clickOnSideTab("Nonconformance");	
		waitTime(3);
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","VR","ncTypeListGridContainer");
		//ok needed
		clickOnTab("Code Usage");
		ncSetup.checkbeforeProcessingFollowingStatus("Status NEW", "Cause Code");
		ncSetup.checkbeforeProcessingFollowingStatus("Status WPD", "Cause Code");
		ncSetup.checkbeforeProcessingFollowingStatus("Status WCA", "Cause Code");
		ncSetup.checkbeforeProcessingFollowingStatus("Status NEW", "Predisposition");
		clickOnConfigurationButton("Save", "pageContent");

		if (accessControl.testFailure || setup.testFailure|| nonConformance.testFailure || obj.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}

	}

	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if (login_logout.testFailure) {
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
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}
