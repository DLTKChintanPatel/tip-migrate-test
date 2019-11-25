package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import iSAFE.GOR;

public class SM_REQN_1609 extends ApplicationKeywords {
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;
	NC_Type_Setup ncSetup;

	public SM_REQN_1609(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	public void sM_REQN_1609() {
		
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		ncSetup = new NC_Type_Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		
		String table= retrieve("table");//PartView
		String labelName= retrieve("labelName");//Drawing Number
		String iconName = retrieve("iconName");//registered
		String username=retrieve("username");
		String password= retrieve("password");
		String NC_Type= retrieve("NC_Type");
		String fieldvalue= retrieve("fieldvalue");
		String id = retrieve("id");
		String id1= retrieve("id1");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, username);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonconformance.clickOnNonConformanceExistingRow(NC_Type, fieldvalue, id);		
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons(labelName, iconName);
		clickOnConfigurationButton("Save","pageContent");
		logout();
		login(username,password);
		waitTime(5);
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonconformance.ncActionButtons("New");
		nonconformance.clickOnNonconformanceExistingRow(NC_Type, fieldvalue, id1);
		nonconformance.createNcTypeIn("ncLotQty","1");
		nonconformance.ncActionButtons("Save");
		nonconformance.promptDrawingNumberNc();
		nonconformance.clickOnPopupSave();

		logout();
		login("presup1", "presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonconformance.clickOnNonConformanceExistingRow(NC_Type, fieldvalue, id);		
		clickOnTab("UI Configuration");
		ncSetup.SelectLabelUIConfigurationMIcons(labelName, iconName);
		clickOnButton("Save Configuration");
		clickOnConfigurationButton("Save","pageContent");
		waitTime(5);
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonconformance.ncActionButtons("New");
		nonconformance.clickOnNonconformanceExistingRow(NC_Type, fieldvalue, id1);
		nonconformance.createNcTypeIn("ncLotQty","1");
		nonconformance.ncActionButtons("Save");
		nonconformance.promptDrawingRevisionNc();

		
		
		if (obj.testFailure ||accessControl.testFailure || nonconformance.testFailure || ncSetup.testFailure) {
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
