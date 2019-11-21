package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQN_1619 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;
	NC_Type_Setup ncSetup;

	public SM_REQN_1619(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	

	public void sM_REQN_1619() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		ncSetup = new NC_Type_Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonconformance.clickOnNonConformanceExistingRow("NC Type", "VR", "tab_identification");		
		clickOnTab("UI Configuration");
		nonconformance.clickOnSubTab("autoAssign");
		ncSetup.SelectLabelUIConfigurationMIcons("Defect Quantity", "registered");
		clickOnConfigurationButton("Save","pageContent");
		logout();
		login("presup1", "presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonconformance.ncActionButtons("New");
		nonconformance.clickOnNonconformanceExistingRow("NC Type", "VR", "NcTypeSelect");
		nonconformance.createNcTypeIn("ncLotQty","1");
		nonconformance.ncActionButtons("Save");
		waitTime(4);
		nonconformance.clickOnPopupSave();
		nonconformance.createNcTypeIn("defectQty", "1");
		nonconformance.createNcTypeIn("lineQty", "2");
		nonconformance.clickOnDropdownBox("disposition");
		nonconformance.selectDropdownValueinNonconformance("disposition", "A - accept");
		nonconformance.clickOnDropdownBox("processCode");
		nonconformance.selectDropdownValueinNonconformance("processCode", "NO AM - ");
		nonconformance.ncActionButtons("Save");
		nonconformance.getTextNc("New");
		nonconformance.checkFieldMandatoryDiscrepency("Defect Quantity");
		clickOnButton("Process");
		nonconformance.getTextNc("SPR");
		nonconformance.checkFieldMandatoryDiscrepency("Defect Quantity");
		clickOnButton("Process");
		clickOnTab("Discrepancy");
		nonconformance.getTextNc("WCA");
		nonconformance.checkFieldMandatoryDiscrepency("Defect Quantity");
		
		
		
		
		
		
		
		
		
		

		if (accessControl.testFailure || nonconformance.testFailure || ncSetup.testFailure) {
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
