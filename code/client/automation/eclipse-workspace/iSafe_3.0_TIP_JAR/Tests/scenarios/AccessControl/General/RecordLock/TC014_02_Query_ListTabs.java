package scenarios.AccessControl.General.RecordLock;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC014_02_Query_ListTabs extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC014_02_Query_ListTabs(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void queryListTabs() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String mbu = retrieve("MBU");
		String cbu = retrieve("CBU");
		String lockedRecord = retrieve("LockedRecordSequenceNumber");
		String nonexistentRecord = retrieve("NonexistentRecord");
		String recordLockGridId = "recordLockListGridData";
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Record Lock");

		//WR-AC/NC-JMW0002.01
		testStepInfo("WR-AC/NC-JMW0002.01");
		administration.verifyCurrentTab("Query");

		//WR-AC/NC-JMW0002.02
		testStepInfo("WR-AC/NC-JMW0002.02");
		administration.verifyButtonisDisplayed("Clear");
		administration.verifyButtonisDisplayed("Ok");
		administration.validateInputFieldDisplayed("Sequence Number");
		administration.validateInputFieldDisplayed("Locked By");
		administration.verifyGroupHeaderValue("Date Locked");
		administration.validateInputFieldDisplayed("Module");
		accessControl.verifyCheckboxisDisplayed("Lock Status");
		accessControl.verifyCheckboxisDisplayed("Locked For Offline");
		clickOnButton("Ok");
		administration.verifyListRecords("Record Lock", recordLockGridId);

	
		if (accessControl.testFailure || administration.testFailure || setup.testFailure) {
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