
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQN_1599 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQN_1599(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1599() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","VR","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons( "PO Number", "lock");
		ncSetup.SelectLabelUIConfigurationMIcons("PO Number", "shield");
		nonConformance.clickOnButton("Save Configuration");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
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
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		ncSetup.ClickYesorNo("Yes");
		nonConformance.clickOnNonconformanceExistingRow("NC Type", "VR", "ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons( "PO Number", "shield");
		nonConformance.clickOnButton("Save Configuration");

		if (accessControl.testFailure || setup.testFailure|| nonConformance.testFailure || obj.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}
	}
}
