package scenarios.AccessControl.General.RecordLock;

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
		clickOnButton("OK");

		//WR-AC/NC-JMW0003.01
		testStepInfo("WR-AC/NC-JMW0003.01");
		administration.verifyTabMayPresent("Record Lock");
		clickOnAccessControlTab("Record Lock");
		administration.verifyCurrentTab("Record Lock");
		administration.validateInputFieldDisplayed("Sequence Number");
		administration.validateInputFieldDisplayed("Lock Value");
		administration.validateInputFieldDisplayed("Locked By");
		administration.validateInputFieldDisplayed("Date Locked");
		administration.validateInputFieldDisplayed("Module");
		administration.validateDivCheckboxDisplayed("Lock Status");
		administration.validateDivCheckboxDisplayed("Locked For Offline");

		//WR-AC/NC-JMW0003.28
		testStepInfo("WR-AC/NC-JMW0003.28");
		administration.verifyButtonIsNotDisplayed("//recordlock", "Report");
		administration.verifyButtonIsNotDisplayed("//recordlock", "Download");

		clickOnAccessControlTab("Query");
		clickOnButton("Clear");
		clickOnButton("OK");

		//WR-AC/NC-JMW0003.02
		testStepInfo("WR-AC/NC-JMW0003.02");
		administration.clickOnExistingRow("Sequence Number", sequenceNumber, recordLockGridId);
		administration.verifyCurrentTab("Record Lock");

		//WR-AC/NC-JMW0003.03
		testStepInfo("WR-AC/NC-JMW0003.03");
		administration.validateInputFieldContains("Sequence Number", sequenceNumber);
		administration.validateInputFieldContains("Lock Value", lockValue);
		administration.validateInputFieldContains("Locked By", lockedBy);
		administration.validateInputFieldContains("Date Locked", dateLocked);
		administration.validateInputFieldContains("Module", module);
		administration.verifyDivCheckboxState("Lock Status", lockStatus);
		administration.verifyDivCheckboxState("Locked For Offline", lockedForOffline);
		//WR-AC/NC-JMW0003.05 & WR-AC/NC-JMW0003.22
		administration.verifyHeaderButtoninEditMode("Delete");

		//WR-AC/NC-JMW0003.04
		testStepInfo("WR-AC/NC-JMW0003.04");
		clickOnButton("Forward");
		administration.validateInputFieldContains("Sequence Number", sequenceNumber2);
		administration.validateInputFieldContains("Lock Value", lockValue2);
		administration.validateInputFieldContains("Locked By", lockedBy2);
		administration.validateInputFieldContains("Date Locked", dateLocked2);
		administration.validateInputFieldContains("Module", module2);
		administration.verifyDivCheckboxState("Lock Status", lockStatus2);
		administration.verifyDivCheckboxState("Locked For Offline", lockedForOffline2);

		//WR-AC/NC-JMW0003.06
		testStepInfo("WR-AC/NC-JMW0003.06");
		administration.verifyInputFieldDisabled("Sequence Number");
		//WR-AC/NC-JMW0003.07
		testStepInfo("WR-AC/NC-JMW0003.07");
		administration.verifyInputFieldDisabled("Lock Value");
		//WR-AC/NC-JMW0003.08
		testStepInfo("WR-AC/NC-JMW0003.08");
		administration.verifyInputFieldDisabled("Locked By");
		//WR-AC/NC-JMW0003.09
		testStepInfo("WR-AC/NC-JMW0003.09");
		administration.verifyInputFieldDisabled("Date Locked");
		//WR-AC/NC-JMW0003.10
		testStepInfo("WR-AC/NC-JMW0003.10");
		administration.verifyInputFieldDisabled("Module");
		//WR-AC/NC-JMW0003.11
		testStepInfo("WR-AC/NC-JMW0003.11");
		administration.verifyInputFieldDisabled("Business Unit");

		//WR-AC/NC-JMW0003.23 & WR-AC/NC-JMW0003.24
		testStepInfo("WR-AC/NC-JMW0003.23 & WR-AC/NC-JMW0003.24");
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "No");

		//WR-AC/NC-JMW0003.12
		testStepInfo("WR-AC/NC-JMW0003.12");
		administration.verifyDivCheckboxEnabled("Lock Status");
		//WR-AC/NC-JMW0003.13
		testStepInfo("WR-AC/NC-JMW0003.13");
		String status1 = administration.getDivCheckboxState("Lock Status");
		administration.clickOnDivCheckbox("Lock Status");
		String status2 = administration.getDivCheckboxState("Lock Status");
		if (status1 == status2) {
			testStepFailed("Clicking the Lock Status checkbox did not change its state.");
		} else {
			testStepPassed("Clicking the Lock Status checkbox successfully changed its state.");
		}
		//WR-AC/NC-JMW0003.14
		testStepInfo("WR-AC/NC-JMW0003.14");
		administration.verifyDivCheckboxEnabled("Locked For Offline");
		//WR-AC/NC-JMW0003.15
		testStepInfo("WR-AC/NC-JMW0003.15");
		String offlineStatus1 = administration.getDivCheckboxState("Locked For Offline");
		administration.clickOnDivCheckbox("Locked For Offline");
		String offlineStatus2 = administration.getDivCheckboxState("Locked For Offline");
		if (offlineStatus1 == offlineStatus2) {
			testStepFailed("Clicking the Locked For Offline checkbox did not change its state.");
		} else {
			testStepPassed("Clicking the Locked For Offline checkbox successfully changed its state.");
		}

		//WR-AC/NC-JMW0003.26
		testStepInfo("WR-AC/NC-JMW0003.26");
		clickOnAccessControlTab("List");
		administration.clickonPopupButton("Please save or cancel your changes before continuing.", "Ok");
		administration.verifyCurrentTab("Record Lock");

		//WR-AC/NC-JMW0003.21
		testStepInfo("WR-AC/NC-JMW0003.21");
		clickOnButton("Cancel");
		administration.verifyDivCheckboxState("Locked For Offline", offlineStatus1);

		//WR-AC/NC-JMW0003.20
		testStepInfo("WR-AC/NC-JMW0003.20");
		administration.clickOnDivCheckbox("Locked For Offline");
		clickOnButton("Save");
		administration.verifyDivCheckboxState("Locked For Offline", offlineStatus2);

		//WR-AC/NC-JMW0003.27
		testStepInfo("WR-AC/NC-JMW0003.27");
		clickOnAccessControlTab("List");
		administration.verifyCurrentTab("List");


		//WR-AC/NC-JMW0003.16 
		testStepInfo("WR-AC/NC-JMW0003.16");
		administration.verifyButtonisDisplayed("Unlock All");
		clickOnButton("Unlock All");
		administration.clickonPopupButton("All records in the list will be unlocked. Do you wish to continue?", "No");
		//WR-AC/NC-JMW0003.17
		testStepInfo("WR-AC/NC-JMW0003.17");
		administration.verifyTableContains("Sequence Number", sequenceNumber, recordLockGridId);



		//----------------------------------------------------------------------------------------------------------------------------
		/* TODO: This test will get rid of all data that is usable for above steps, so before it is uncommented,
		 * we will need to create steps to recreate usable data for the Record Lock test package prior to running it.
		 * Marking these next three requirements as WIP on our status sheet for now even though they are fully coded below.
		 */
		//----------------------------------------------------------------------------------------------------------------------------
		//WR-AC/NC-JMW0003.18
		//testStepInfo("WR-AC/NC-JMW0003.18");
		//administration.verifyButtonisDisplayed("Unlock All");
		//clickOnButton("Unlock All");
		//administration.clickonPopupButton("All records in the list will be unlocked. Do you wish to continue?", "No");
		//WR-AC/NC-JMW0003.19
		//testStepInfo("WR-AC/NC-JMW0003.19");
		//administration.verifyTableIsEmpty(recordLockGridId);
		//WR-AC/NC-JMW0003.25
		//testStepInfo("WR-AC/NC-JMW0003.25");
		//administration.clickOnExistingRow("Sequence Number", sequenceNumber, recordLockGridId);
		//clickOnButton("Delete");
		//administration.clickonDeletePopupButton("Delete Record?", "Yes");
		//if(administration.getFieldValue("Sequence Number") == sequenceNumber) {
		//	testStepFailed("Record Lock sequence number "+sequenceNumber+" was not successfully deleted.");
		//} else {
		//	testStepPassed("Record Lock sequence number "+sequenceNumber+" was successfully deleted.");
		//}
		//----------------------------------------------------------------------------------------------------------------------------

		//new issue 10/5/18
		testStepInfo("new issue 10/5/18");
		accessControl.enterDateinInputBox("To:", toDate, "vm.domain.queryData.lockDateTo");
		accessControl.enterDateinInputBox("From:", fromDate, "vm.domain.queryData.lockDateFrom");
		clickOnButton("OK");
		//setup.verifyLockedRecordisDisplayed();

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