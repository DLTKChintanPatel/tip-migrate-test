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

		//WR-AC/NC-JMW0002.03
		testStepInfo("WR-AC/NC-JMW0002.03");
		clickOnTab("Query");
		administration.VerifyACRecordLockCheckboxstatusisTrue("Lock Status");
		//administration.clickOnActiveCheckboxI1(fieldName);
		administration.unCheckedACRecordLockCheckbox("Lock Status");
		clickOnButton("Clear");
		administration.VerifyACRecordLockCheckboxstatusisTrue("Lock Status");

		//WR-AC/NC-JMW0002.04
		testStepInfo("WR-AC/NC-JMW0002.04");
		administration.unCheckedACRecordLockCheckbox("Lock Status");
		administration.VerifyACRecordLockCheckboxstatusisFalse("Lock Status");
		administration.checkedACRecordLockCheckbox("Lock Status");
		administration.VerifyACRecordLockCheckboxstatusisTrue("Lock Status");
		administration.clickACRecordLockMixedCheckbox("Locked For Offline");
		administration.VerifyACRecordLockCheckboxstatusisTrue("Locked For Offline");
		administration.unCheckedACRecordLockCheckbox("Locked For Offline");
		administration.VerifyACRecordLockCheckboxstatusisFalse("Locked For Offline");
		administration.checkedACRecordLockCheckbox("Locked For Offline");
		administration.VerifyACRecordLockCheckboxstatusisMixed("Locked For Offline");
		clickOnButton("Clear");

/*		//WR-AC/NC-JMW0002.05
		testStepInfo("WR-AC/NC-JMW0002.05");
		clickOnButton("OK");
		administration.verifyTableContains("Business Unit", mbu, recordLockGridId);
		administration.verifyTableContains("Business Unit", cbu, recordLockGridId);
*/
		//WR-AC/NC-JMW0002.06
		testStepInfo("WR-AC/NC-JMW0002.06");
		clickOnButton("Ok");
		//administration.verifyTableContains("Sequence Number", lockedRecord, recordLockGridId);
		administration.verifyTableIsNotEmpty("Record Lock");
		//WR-AC/NC-JMW0002.07
		testStepInfo("WR-AC/NC-JMW0002.07");
		administration.verifyColumnHeader("Sequence Number", recordLockGridId);
		administration.verifyColumnHeader("Lock Value", recordLockGridId);
		administration.verifyColumnHeader("Locked By", recordLockGridId);
		administration.verifyColumnHeader("Date Locked", recordLockGridId);
		administration.verifyColumnHeader("Module", recordLockGridId);
		administration.verifyColumnHeader("Lock Status", recordLockGridId);
		administration.verifyColumnHeader("Business Unit", recordLockGridId);
		administration.verifyColumnHeader("Locked For Offline", recordLockGridId);

		//WR-AC/NC-JMW0002.08
		testStepInfo("WR-AC/NC-JMW0002.08");
		administration.clickOnTabs("Query");
		clickOnButton("Clear");
		administration.enterDatainNumberInputBox("Sequence Number", nonexistentRecord);
		clickOnButton("Ok");
		administration.verifyTableIsEmpty(recordLockGridId);

		//WR-AC/NC-JMW0002.10
		testStepInfo("WR-AC/NC-JMW0002.10");
		administration.clickOnTabs("Query");
		clickOnButton("Clear");
		clickOnButton("Ok");
		administration.verifyFirstRowIsSelected();

		//WR-AC/NC-JMW0002.11
		testStepInfo("WR-AC/NC-JMW0002.11");
		administration.clickOnTabs("Query");
		clickOnButton("Clear");
		clickOnButton("Ok");
		waitTime(2);
		administration.verifyHeaderButtoninEditMode("Beginning");
		administration.verifyHeaderButtoninEditMode("Back");
		administration.verifyHeaderButtoninEditMode("Forward");
		administration.verifyHeaderButtoninEditMode("End");
		administration.verifyFirstRowIsSelected();
		clickOnConfigurationButton("Forward", "pageContent");
		

		//WR-AC/NC-JMW0002.09 - Out of Scope
		testStepInfo("WR-AC/NC-JMW0002.09 - Out of Scope");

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