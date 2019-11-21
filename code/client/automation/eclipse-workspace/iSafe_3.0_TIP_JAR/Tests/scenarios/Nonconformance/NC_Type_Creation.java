
package scenarios.Nonconformance;

import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.NonconformanceModule.Nonconformance.NC_CommonFunctionality;
import iSAFE.GOR;
public class NC_Type_Creation  extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup nc_Type_Setup;
	NC_CommonFunctionality nc_CommonFunctionality;

	public NC_Type_Creation(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	
	public void nC_Type_Creation() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		nonConformance =new Nonconformance(obj);
		nc_Type_Setup =new NC_Type_Setup(obj);
		nc_CommonFunctionality=new NC_CommonFunctionality(obj);
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nc_CommonFunctionality.nC_Type_Creation("QQ", "data new for NC", "SPR - Supervisor Review");
		/*//nc_CommonFunctionality.verifyDataNotInGrid("NC Type", "VR", "ncTypeListGridContainer");
		clickOnConfigurationButton("New", "pageContent");
		nc_CommonFunctionality.enterNC_Type("NC Type", "NN");
		//nc_CommonFunctionality.enterNC_Type("Description", "NCtype Indium");
		
		nc_CommonFunctionality.clickOnStatusCheckBox("SPR - Supervisor Review");
		nc_CommonFunctionality.clickOnStatusCheckBox("WCA - Waiting Corrective Action");
		nc_CommonFunctionality.clickOnStatusCheckBox("WPD - Waiting Predisposition");
		nc_CommonFunctionality.clickOnStatusCheckBox("WD - Waiting Disposition");
		nc_CommonFunctionality.clickOnStatusCheckBox("WA - Waiting Approval");
		nc_CommonFunctionality.clickOnStatusCheckBox("WCL - Waiting Closure");
		clickOnConfigurationButton("Save", "pageContent");
		clickOnTab("NC Type List");
		nc_CommonFunctionality.verifyDataAddedInGrid("NC Type","VR", "ncTypeListGridContainer");
		//clickOnConfigurationButton("Delete", "pageContent");
		*/
		
		if (accessControl.testFailure || setup.testFailure|| nonConformance.testFailure ) {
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