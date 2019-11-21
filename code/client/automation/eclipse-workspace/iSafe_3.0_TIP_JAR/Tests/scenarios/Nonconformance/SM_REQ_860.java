package scenarios.Nonconformance;



import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQ_860 extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	


	public SM_REQ_860(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQ_860() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		nonConformance =new Nonconformance(obj);
		ncSetup =new NC_Type_Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		//String txt_Supplier=retrieve("Supplier");
		//String txt_SuppValue=retrieve("Supplier_Value");
		
		String txt_Lot=retrieve("Lot ");
		String txt_LotValue=retrieve("Lot_Value");
		
		String txt_Nonconform=retrieve("Nonconforming");
		String txt_NonconformValue=retrieve("Nonconform_value");
		
		String txt_PoN=retrieve("PONumber");
		String txt_PoNValue=retrieve("PONumber_Value");
		
		String txt_PoLineN=retrieve("PoLine");
		String txt_PoLineNValue=retrieve("Poline_value");
		
		String txt_ReleaseN=retrieve("Release");
		String txt_ReleaseNValue=retrieve("Release_Value");
		
		//String expectedResult=retrieve("expectedResult");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnExistingGridColumn("NC Type", "VR","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		
		ncSetup.deSelectLabelUIConfigurationMIcons( "PO Number","lock");
		ncSetup.deSelectLabelUIConfigurationMIcons("PO Line Number","lock");
		
		
		clickOnButton("Save Configuration");
		logout();
		login("presup", "presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance ");
		clickOnConfigurationButton("New", "ncPageContainer");
		//nonConformance.addButton();
		waitTime(1);
		nonConformance.clickOnExistingGridColumn("NC Type", "VR","ncTypeListGridContainer");
		//clickOnButton("Ok");
		//nonConformance.clickOnNcTypeOkButton("Ok");
		
		
		//nonConformance.enterText(txt_Supplier, txt_SuppValue);
		nonConformance.enterText(txt_Lot, txt_LotValue);
		nonConformance.enterText(txt_Nonconform, txt_NonconformValue);
		nonConformance.enterText(txt_PoN, txt_PoNValue);
		nonConformance.enterText(txt_PoLineN, txt_PoLineNValue);
		nonConformance.enterText(txt_ReleaseN, txt_ReleaseNValue);
		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(5);
		nonConformance.clickOnSaveButton("Save");
		waitTime(5);
		//nonConformance.clickOnDropDown("DEF2 - ");
		//nonConformance.enterText(txt_Quantity, txt_QuantityValue);
		clickOnConfigurationButton("Save","ncPageContainer");
		/*clickOnTab("List");
		nonConformance.verifyDataAddedInGrid("Supplier", expectedResult,"ncListGridContainer");*/

		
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
