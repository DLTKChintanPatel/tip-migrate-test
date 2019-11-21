
package scenarios.Nonconformance;



import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQ_883 extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	


	public SM_REQ_883(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQ_883() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		nonConformance =new Nonconformance(obj);
		ncSetup =new NC_Type_Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		String txt_Lot=retrieve("Lot ");
		String txt_LotValue=retrieve("Lot_Value");
		
		String txt_Nonconform=retrieve("Nonconforming");
		String txt_NonconformValue=retrieve("Nonconform_value");
		
		String txt_Manufacture=retrieve("Manufacture");
		String txt_Manufacture_Value=retrieve("Manufacture_Value");
		//String expectedResult=retrieve("expectedResult");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnExistingGridColumn("NC Type", "VR","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.SelectLabelUIConfigurationMIcons("Manufacturer","lock");
		clickOnButton("Save Configuration");
		logout();
		login("presup1", "presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		clickOnConfigurationButton("New", "pageContent");
		nonConformance.clickOnExistingGridColumn("NC Type", "VR","ncTypeListGridContainer");
		
		nonConformance.enterText(txt_Lot, txt_LotValue);
		nonConformance.enterText(txt_Nonconform, txt_NonconformValue);
		nonConformance.isReadOnly("manufacturer","Manufacturer");
		logout();
		login("ex12","ex12");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnExistingGridColumn("NC Type", "VR","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","lock");
		clickOnButton("Save Configuration");
		logout();
		login("presup1", "presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		clickOnConfigurationButton("New", "pageContent");
		nonConformance.clickOnExistingGridColumn("NC Type", "VR","ncTypeListGridContainer");
		//nonConformance.clickOnNcTypeOkButton("Ok");
		nonConformance.enterText(txt_Lot, txt_LotValue);
		nonConformance.enterText(txt_Nonconform, txt_NonconformValue);
		nonConformance.enterText(txt_Manufacture, txt_Manufacture_Value);
		
		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(5);
		nonConformance.clickOnSaveButton("Save");
		
		
		if (accessControl.testFailure || setup.testFailure|| nonConformance.testFailure || ncSetup.testFailure ) {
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
