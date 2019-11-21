package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import iSAFE.GOR;

public class SM_REQN_1627 extends ApplicationKeywords{

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonconformance;
	public SM_REQN_1627(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	
	public void sM_REQN_1627() {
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
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		String tabname=retrieve("TabTitle");
		nonconformance.NC_clickonTabs(tabname);
		nonconformance.DragandDrop();
		
		nonconformance.SaveConfigurationButton();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		String tabname1=retrieve("TabTitle1");
		String tabname2=retrieve("TabTitle2");
		nonconformance.NC_clickonTabs(tabname1);
		nonconformance.VerifyElement();
	
		nonconformance.NC_clickonTabs(tabname2);
		nonconformance.clickOnNCPopupSaveBtn();
		nonconformance.VerifyElement();
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonconformance.NC_clickonTabs(tabname);
		nonconformance.DragandDropRevert();
		//login(username, password);
		if (login_logout.testFailure || accessControl.testFailure || nonconformance.testFailure) {
			this.testFailure = true;
		}	
		
	}
	
	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if(login_logout.testFailure) {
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
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}
