/***
 * The Application shall display the date revised.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_REQN_1613 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQN_1613(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Allocate all serial numbers for serialized NC.
	 * 
	 */
	public void sM_REQN_1613() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		
		waitTime(20);
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
			
		waitTime(5);
		nonConformance.selectQueryOption("NC Status");
		nonConformance.selectQueryConditionOption("Contained in List");
		nonConformance.selectQueryConditionValue("New");
		clickOnButton("Find");
		waitTime(5);
		clickOnTab("Identification");
		clickOnButton("Change Type");
		waitTime(2);
		clickOnButton("Apply");
		waitTime(2);
		nonConformance.warningMessYesNoNcTypeChangeWarning();
		ncSetup.typeInputLabel("PO Number","CriticalView", "20");
		
		clickOnConfigurationButton("Save","ncPageContainer");
		ncSetup.labelDropdownSelection("Predisposition","GeneralView", 2);
		
		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");
		
		ncSetup.existingFieldValue("Date Revised", "GeneralView");
		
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
