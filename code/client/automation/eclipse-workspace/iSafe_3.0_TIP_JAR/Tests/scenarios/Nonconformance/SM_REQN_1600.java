/***
 * The Application shall require a PO Number/Release Number/Line number be entered, if the fields are not locked
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_REQN_1600 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQN_1600(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify PO Number & PO Line Number field are required and provide warning message 
	 * after changing the permission to not locked.
	 * 
	 */
	public void sM_REQN_1600() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		
		// -----------Verify Required Field for PO Number ---------------
		waitTime(20);						
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" NC Type Setup ");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons("CriticalView", "PO Number", "lock");
		ncSetup.SelectLabelUIConfigurationMIcons("CriticalView", "PO Number", "shield");
		
		nonConformance.clickOnSaveConfigButton("Save Configuration");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		clickOnConfigurationButton("Save","ncPageContainer");
		warningVerification("Please enter a valid PO Number before continuing");
		ncSetup.warningkOk();
		ncSetup.typeInputLabel("PO Number", "CriticalView", "ABC");
		ncSetup.typeInputLabel("Lot","QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		
		warningVerification("Please enter a valid PO Number before continuing");
		ncSetup.warningkOk();
		
		//Reset the Configuration for PO number field
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" NC Type Setup ");
		ncSetup.ClickYesorNo("Yes");
		nonConformance.clickOnNonconformanceExistingRow("NC Type", "RI", "ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons("CriticalView", "PO Number", "shield");
		nonConformance.clickOnSaveConfigButton("Save Configuration");

		
		// -----------Verify Required Field for PO Line Number ---------------
		ncSetup.deSelectLabelUIConfigurationMIcons("CriticalView", "PO Line Number", "lock");
		ncSetup.SelectLabelUIConfigurationMIcons("CriticalView", "PO Line Number", "shield");
		
		nonConformance.clickOnSaveConfigButton("Save Configuration");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		clickOnConfigurationButton("Save","ncPageContainer");
		warningVerification("Please enter a PO Line Number quantity before continuing");
		ncSetup.warningkOk();
		ncSetup.typeInputLabel("PO Number", "CriticalView", "ABC");
		ncSetup.typeInputLabel("Lot","QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		
		warningVerification("Please enter a PO Line Number quantity before continuing");
		ncSetup.warningkOk();
		
		//Reset the Configuration for PO Line number field
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" NC Type Setup ");
		ncSetup.ClickYesorNo("Yes");
		nonConformance.clickOnNonconformanceExistingRow("NC Type", "RI", "ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons("CriticalView", "PO Line Number", "shield");
		nonConformance.clickOnSaveConfigButton("Save Configuration");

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
