
package scenarios.Nonconformance;



import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.SupplierManagement;


public class SM_REQN_1626 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	SupplierManagement sManagement;
	
	public SM_REQN_1626(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void sM_REQN_1626() {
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
		clickOnAccessControlTab(" NC Type Setup ");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","VR","ncTypeListGridContainer");
		clickOnTab("Code Usage");
		ncSetup.checkbeforeProcessingFollowingStatus("Status NEW", "Process Code");
		ncSetup.checkbeforeProcessingFollowingStatus("Status WPD", "Process Code");
		ncSetup.checkbeforeProcessingFollowingStatus("Status SPR", "Process Code");
		ncSetup.checkbeforeProcessingFollowingStatus("Status NEW", "Predisposition");
		clickOnConfigurationButton("Save", "pageContent");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","VR","ncTypeListGridContainer");
		ncSetup.typeInputLabel("NC Summary", "CriticalView", "Automation Test");
		ncSetup.typeInputLabel("PO Number", "CriticalView", "18520");
		ncSetup.typeInputLabel("Drawing Number", "StandardView", "123");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		ncSetup.typeInputLabel("Nonconforming", "QuantityView", "2");//Work Order
		ncSetup.typeInputLabel("Work Order", "QuantityView", "05.01.1.2");//ncPageContainer
		clickOnConfigurationButton("Save", "ncPageContainer");
		nonConformance.selectAlertPopUp("tracebility", "Save");
		sManagement.navigatedTabCheckv2("Discrepancy");
		ncSetup.labelDropdownSelection("Process Code", "GeneralView", 1);
		ncSetup.labelDropdownSelection("Predisposition", "GeneralView", 1);
		ncSetup.typeInputLabel("Quantity", "GeneralView", "1");
		ncSetup.typeInputLabel("Nonconformance Description", "StandardView", "Automation Testing");	
		clickOnButton("Process");
		nonConformance.getTextNc("SPR");
		ncSetup.setLabelMandatoryVerifications("GeneralView", "Process Code");
		nonConformance.getTextNc("WCA");
		clickOnButton("Process");
		nonConformance.getTextNc("WPD");
		ncSetup.setLabelMandatoryVerifications("GeneralView", "Process Code");
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		///
		ncSetup.deSelectLabelUIConfigurationMIcons("CriticalView", "PO Number", "lock");
		ncSetup.SelectLabelUIConfigurationMIcons("CriticalView", "PO Number", "shield");
		nonConformance.clickOnButton("Save Configuration");
		clickOnSideTab("Nonconformance");
		waitTime(3);
		clickOnAccessControlTab(" Nonconformance ");
		clickOnTab("Identification");
		clickOnConfigurationButton("Save","ncPageContainer");
		warningVerification("Please enter a valid PO Number before continuing");
		ncSetup.warningkOk();
		ncSetup.typeInputLabel("PO Number", "CriticalView", "ABC");
		clickOnConfigurationButton("Save","ncPageContainer");
		warningVerification("Please enter a valid PO Number before continuing");
		ncSetup.warningkOk();
		//Reset the Configuration
		clickOnSideTab("Nonconformance");	
		waitTime(3);
		clickOnAccessControlTab(" NC Type Setup ");
		ncSetup.ClickYesorNo("Yes");
		nonConformance.clickOnNonconformanceExistingRow("NC Type", "VR", "ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons("CriticalView", "PO Number", "shield");
		nonConformance.clickOnButton("Save Configuration");

		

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
