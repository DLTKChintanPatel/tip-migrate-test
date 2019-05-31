package scenarios.AccessControl.General.RecordLock;

import java.util.List;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC014_03_RecordLockTab extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC014_03_RecordLockTab(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void recordLockTab() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String inputboxFieldNames = retrieve("InputboxFieldNames");
		String sequenceNumber = retrieve("SequenceNumber"); //NOTE: This sequence number will need to be from the same Business Unit as the user is currently logged in to for requirement WR-AC/NC-JMW0003.05 to work
		String lockValue = retrieve("LockValue");
		String lockedBy = retrieve("LockedBy");
		String dateLocked = retrieve("DateLocked");
		String module = retrieve("Module");
		String lockStatus = retrieve("LockStatus");
		String businessUnit = retrieve("BusinessUnit");
		String lockedForOffline = retrieve("LockedForOffline");
		String sequenceNumber2 = retrieve("SequenceNumber2");
		String lockValue2 = retrieve("LockValue2");
		String lockedBy2 = retrieve("LockedBy2");
		String dateLocked2 = retrieve("DateLocked2");
		String module2 = retrieve("Module2");
		String lockStatus2 = retrieve("LockStatus2");
		String businessUnit2 = retrieve("BusinessUnit2");
		String lockedForOffline2 = retrieve("LockedForOffline2");
		String recordLockGridId = "recordLockListGridData";
		String fromDate = retrieve("FromDate");
		String toDate = retrieve("ToDate");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Record Lock");
		clickOnButton("Clear");
		clickOnButton("Ok");

		//WR-AC/NC-JMW0003.01
		testStepInfo("WR-AC/NC-JMW0003.01");
		administration.verifyTabMayPresent("Record Lock");
		clickOnTab("Record Lock");
		administration.verifyCurrentTab("Record Lock");
		administration.validateInputFieldDisplayed("Sequence Number");
		administration.validateInputFieldDisplayed("Lock Value");
		administration.validateInputFieldDisplayed("Locked By");
		administration.validateInputFieldDisplayed("Date Locked");
		administration.validateInputFieldDisplayed("Module");
		accessControl.verifyCheckboxisDisplayed("Lock Status");
		accessControl.verifyCheckboxisDisplayed("Locked For Offline");

		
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