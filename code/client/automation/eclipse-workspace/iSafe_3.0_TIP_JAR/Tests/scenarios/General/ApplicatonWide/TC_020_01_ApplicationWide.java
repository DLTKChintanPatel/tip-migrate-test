package scenarios.General.ApplicatonWide;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;
import pages.MasterData;

public class TC_020_01_ApplicationWide extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;
	MasterData masterData;
	public TC_020_01_ApplicationWide(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void applicationWide() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		masterData = new MasterData(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String warehouse = retrieve("Warehouse");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Warehouse");

		//WR-35484-MK0010.04
		testStepInfo("WR-35484-MK0010.04");
		administration.enterDatainInputBox("Warehouse", warehouse);
		clickOnButton("Ok");	
		clickOnTab("Query");
		waitTime(2);
		masterData.verifyQueryTabDisplaySameData("Warehouse", warehouse);

		if (accessControl.testFailure || administration.testFailure || masterData.loadFailure) {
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