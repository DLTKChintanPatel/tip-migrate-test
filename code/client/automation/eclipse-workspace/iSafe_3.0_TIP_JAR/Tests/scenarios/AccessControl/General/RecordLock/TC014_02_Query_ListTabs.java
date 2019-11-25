package scenarios.AccessControl.General.RecordLock;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;

public class TC014_02_Query_ListTabs extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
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

		String loginId = retrieve("LoginId");
		String nonexistentRecord = retrieve("NonexistentRecord");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails("Login ID", loginId);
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
		administration.verifyListRecords("Record Lock", "recordLockListGridData");

		//WR-AC/NC-JMW0002.03
		testStepInfo("WR-AC/NC-JMW0002.03");
		clickOnTab("Query");
		administration.VerifyACRecordLockCheckboxstatusisTrue("Lock Status");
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

		//WR-AC/NC-JMW0002.06
		testStepInfo("WR-AC/NC-JMW0002.06");
		clickOnButton("Ok");
		//administration.verifyTableContains("Sequence Number", lockedRecord, recordLockGridId);
//		administration.verifyTableIsNotEmpty("Record Lock");
		//WR-AC/NC-JMW0002.07
		testStepInfo("WR-AC/NC-JMW0002.07");
		administration.verifyColumnHeader("Sequence Number", "recordLockListGridData");
		administration.verifyColumnHeader("Lock Value", "recordLockListGridData");
		administration.verifyColumnHeader("Locked By", "recordLockListGridData");
		administration.verifyColumnHeader("Date Locked", "recordLockListGridData");
		administration.verifyColumnHeader("Module", "recordLockListGridData");
		administration.verifyColumnHeader("Lock Status", "recordLockListGridData");
		administration.verifyColumnHeader("Business Unit", "recordLockListGridData");
		administration.verifyColumnHeader("Locked For Offline", "recordLockListGridData");

		//WR-AC/NC-JMW0002.08
		testStepInfo("WR-AC/NC-JMW0002.08");
		administration.clickOnTabs("Query");
		clickOnButton("Clear");
		administration.enterDatainNumberInputBox("Sequence Number", nonexistentRecord);
		clickOnButton("Ok");
		administration.verifyTableIsEmpty("recordLockListGridData");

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
		administration.verifyHeaderButtoninEditMode("Beginning");
		administration.verifyHeaderButtoninEditMode("Back");
		administration.verifyHeaderButtoninEditMode("Forward");
		administration.verifyHeaderButtoninEditMode("End");
		clickOnConfigurationButton("Forward", "pageContent");

		//WR-AC/NC-JMW0002.09 - Out of Scope
		testStepInfo("WR-AC/NC-JMW0002.09 - Out of Scope");

		if (accessControl.testFailure || administration.testFailure || setup.testFailure) {
			this.testFailure = true;
		}
	}
}