package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import sun.security.krb5.internal.crypto.Nonce;

public class SM_REQ_979 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;

	public SM_REQ_979(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	

	public void sM_REQ_979() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("NC Type Setup");
		waitTime(5);
		nonconformance.clickOnNonConformanceExistingRow("NC Type", "NU", "tab_identification");
		clickOnTab("UI Configuration");
		nonconformance.CheckLabelMandatoryandVerifications("CriticalView", "NC Summary", "registered");
		clickOnTab("Code Usage");
		nonconformance.clickOnSubTab("codeUsageGeneral");
		nonconformance.clickOnCheckBoxCodeUsage("Auto Fill Nonconformance Description for Line A with NC Summary");
		nonconformance.clickOnSpecialButton("Save");
		logout();
		login("presup1", "presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonconformance.createNC();
		
		
		
		
		
		
		
		
		
		

		if (accessControl.testFailure || nonconformance.testFailure) {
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
