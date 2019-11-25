package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import iSAFE.GOR;

public class SM_REQN_1598 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;

	public SM_REQN_1598(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	
	public void sM_REQ_1598() {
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
		
		//nonconformance.clickOnNonconformanceExistingRow("NC Type","VR","tab_identification");
		//clickOnSpecialElement(objectLocator);
		String nctype = retrieve("Nctype");
		nonconformance.clickOnNCTYPE(nctype);
		String tabname = retrieve("Tabname");
		nonconformance.clickOnTabname(tabname);
		String IconText1 = retrieve("IconText1");
		String title1 = retrieve("Icontitle1");
		String title2 = retrieve("Icontitle2");
		nonconformance.FieldIconValidation(IconText1,title1);
		nonconformance.FieldIconValidation(IconText1,title2);
		
		nonconformance.FieldIconValidation2(IconText1,title2);
		clickOnButton("Save Configuration");
		logout();
	 /*loginIdFieldName = retrieve("LoginIdFieldName");
	 loginId = retrieve("LoginId");*/
		login();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		String InvalidPOnumber = retrieve("InvalidPOnumber");
		String POLinenumber = retrieve("POLinenumber");
		String LotQtynumber = retrieve("LotQtynumber");
		String POnumber = retrieve("POnumber");
		
		nonconformance.CreateNC(InvalidPOnumber,LotQtynumber,POnumber);
		
		
		
		
		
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