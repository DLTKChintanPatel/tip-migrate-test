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


public class SM_R_2104_874 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_R_2104_874(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Allocate all serial numbers for serialized NC.
	 * 
	 */
	public void sM_R_2104_874() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		
		waitTime(20);
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" NC Type Setup ");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		waitTime(5);
		ncSetup.SelectLabelUIConfigurationMIcons("CriticalView", "PO Number", "lock");
		ncSetup.SelectLabelUIConfigurationMIcons("QuantityView", "Lot", "lock");
		nonConformance.clickOnSaveConfigButton("Save Configuration");
				
		//verification of fields
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		waitTime(5);
		nonConformance.isReadOnly("ncPo", "PO Number");
		nonConformance.isReadOnly("ncLotQty", "Lot");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" NC Type Setup ");
		nonConformance.clickOnNCPopupSaveBtn();
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons("CriticalView", "PO Number", "lock");
		ncSetup.deSelectLabelUIConfigurationMIcons("QuantityView", "Lot", "lock");
		nonConformance.clickOnSaveConfigButton("Save Configuration");
				
		//verification of fields
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		waitTime(5);
		ncSetup.typeInputLabel("PO Number", "CriticalView", "1");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		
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
