
package scenarios.Nonconformance;


import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQ_974 extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	


	public SM_REQ_974(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQ_974() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		nonConformance =new Nonconformance(obj);
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnExistingGridColumn("NC Type", "AX","ncTypeListGridContainer");
		clickOnTab("Integration");
		clickOnTab("Type Integration");
		
		nonConformance.TypeInt_CheckBox();
		clickOnConfigurationButton("Save","pageContent");
		logout();
		login("presup1","presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance ");
		clickOnConfigurationButton("New", "ncPageContainer");
		
		nonConformance.clickOnExistingGridColumn("NC Type", "AX","ncTypeListGridContainer");
		logout();
		login("ex12", "ex12");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnExistingGridColumn("NC Type", "AX","ncTypeListGridContainer");
		clickOnTab("Integration");
		clickOnTab("Type Integration");
		nonConformance.clickOnCheckBoxTypeIn("appliesToPs","Generate From PORTAL");
		clickOnConfigurationButton("Save","pageContent");
		logout();
		login("presup1", "presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance ");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.verifyDataAddedNotInGrid("NC Type", "AX","ncTypeListGridContainer");
		logout();
		login("ex12", "ex12");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnExistingGridColumn("NC Type", "AX","ncTypeListGridContainer");
		clickOnTab("Integration");
		clickOnTab("Type Integration");
		nonConformance.clickOnCheckBoxTypeIn("appliesToPs","Generate From PORTAL");
		
		
		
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
