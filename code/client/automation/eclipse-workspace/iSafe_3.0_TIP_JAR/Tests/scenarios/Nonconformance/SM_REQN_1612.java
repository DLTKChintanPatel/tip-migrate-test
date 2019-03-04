package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.PartStatus;
import pages.SupplierManagementModule.SupplierManagement;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_1612 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQN_1612(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQN_1612() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonConformance =new Nonconformance(obj);
		ncSetup = new NC_Type_Setup(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
	//	String ncType = retrieve("NCType");
	//	String ncNumber = retrieve("NCnumber");
	//	String summaryValue = retrieve("SummaryValue");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		clickOnConfigurationButton("New", "ncPageContainer");	
		nonConformance.clickOnNonconformanceExistingRow("NC Type", "VR", "NcTypeSelect");
//		nonConformance.clickOnListTypeOK();
		clickOnTab("Identification");
		nonConformance.typeInSummaryBox("ncSummary","Test");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save", "ncPageContainer");
		nonConformance.selectAlertPopUp("tracebility", "Save");
		clickOnTab("Identification");
		nonConformance.verifyTextGivenIsPresentInLockedField("Author", loginId);
		
		

		
		
		

		
		
		
		if (accessControl.testFailure || obj.testFailure || nonConformance.testFailure||ncSetup.testFailure) {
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