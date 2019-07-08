/***
 * The Application shall display a list of Nonconformance with a matching Serial Number / Part Number Combination prior to navigating 
 * to the Create/Predisposition screen.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_REQ_954 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_954(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Allocate all serial numbers for serialized NC.
	 * 
	 */
	public void sM_REQ_954() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance = new Nonconformance(obj);
		
		waitTime(20);						
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		
		ncSetup.typeInputLabel("Part Number","PartView", "test001");
		clickOnConfigurationButton("Save", "ncPageContainer");
		waitTime(5);
		ncSetup.warningkOk();
		
		ncSetup.typeInputLabel("Lot", "QuantityView", "5");
		ncSetup.typeInputLabel("Nonconforming", "QuantityView", "5");
		clickOnConfigurationButton("Save", "ncPageContainer");
		
		waitTime(5);
		nonConformance.assignTracebility("Serial Number Traceable");
		waitTime(5);
		nonConformance.clickOnPopupSave();
		
		waitTime(5);		
		nonConformance.addSerialNumber("startSerialNum", "1", "endSerialNum", "5");
		
		waitTime(5);
		nonConformance.allocateAllUnassignedSerialNumber();
		
		if (nonConformance.testFailure || ncSetup.testFailure ) {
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
