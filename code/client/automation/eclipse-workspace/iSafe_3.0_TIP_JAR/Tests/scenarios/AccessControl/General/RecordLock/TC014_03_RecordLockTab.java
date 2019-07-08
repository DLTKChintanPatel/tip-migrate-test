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

		//verify Data is present in while Lock Status is true
		testStepInfo("verify Data is present while Lock Status is true");
		administration.verifyDataContainsinLockStatusIsTrue();

		//WR-AC/NC-JMW0003.01
		testStepInfo("WR-AC/NC-JMW0003.01");
		waitTime(2);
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

		/*//WR-AC/NC-JMW0003.28
		testStepInfo("WR-AC/NC-JMW0003.28");
		administration.verifyButtonIsNotDisplayed("//recordlock", "Report");
		administration.verifyButtonIsNotDisplayed("//recordlock", "Download");
		clickOnTab("Query");
		clickOnButton("Clear");
		clickOnButton("OK");*/

		/*		//WR-AC/NC-JMW0003.02
		testStepInfo("WR-AC/NC-JMW0003.02");
		clickOnTab("List");
		administration.doubleClickOnFirstRow();
		administration.verifyCurrentTab("Record Lock");*/

		//WR-AC/NC-JMW0003.03 & WR-AC/NC-JMW0003.04
		testStepInfo("WR-AC/NC-JMW0003.03 & WR-AC/NC-JMW0003.04");
		clickOnTab("List");
		administration.ClickOnFirstRow();
		List<String> grisRowExistingData = administration.getTableRowData();
		clickOnTab("Record Lock");
		administration.verifyListTabDataisSameasInRecordLock(grisRowExistingData, inputboxFieldNames);
		administration.verifyNavigationbuttonShallAllowtoChangeRecord("Sequence Number", "Forward");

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
		clickOnTab("List");
		String recordLockFirstRow = administration.ClickOnFirstRow();
		clickOnConfigurationButton("Delete", "pageContent");
		administration.verifyPopupMessage("Delete Record ?");
		administration.clickonPopupButton("Delete Record ?", "No");
		administration.verifyTableContains("Sequence Number", recordLockFirstRow, "recordLockListGridData");

	/*	//WR-AC/NC-JMW0003.22 & WR-AC/NC-JMW0003.25
		testStepInfo("WR-AC/NC-JMW0003.22 & WR-AC/NC-JMW0003.25");
		administration.ClickOnFirstRow();
		clickOnConfigurationButton("Delete", "pageContent");
		administration.verifyPopupMessage("Delete Record ?");
		administration.clickonPopupButton("Delete Record ?", "Yes");
		verifyRecordIsDeleted("Sequence Number", recordLockFirstRow, "recordLockListGridData");*/
				
		//WR-AC/NC-JMW0003.12
		testStepInfo("WR-AC/NC-JMW0003.12");
		clickOnTab("Record Lock");
		administration.verifyDivCheckboxEnabled("Lock Status");
		
		//WR-AC/NC-JMW0003.13
		testStepInfo("WR-AC/NC-JMW0003.13");
		administration.unCheckedACRecordLockCheckbox("Lock Status");
		administration.VerifyACRecordLockCheckboxstatusisFalse("Lock Status");
		administration.checkedACRecordLockCheckbox("Lock Status");
		administration.VerifyACRecordLockCheckboxstatusisTrue("Lock Status");
		
		//WR-AC/NC-JMW0003.14
				testStepInfo("WR-AC/NC-JMW0003.14");
				administration.verifyDivCheckboxEnabled("Locked For Offline");
				
				//WR-AC/NC-JMW0003.15
				testStepInfo("WR-AC/NC -JMW0003.15");
				administration.unCheckedACRecordLockCheckbox("Locked For Offline");
				administration.VerifyACRecordLockCheckboxstatusisFalse("Locked For Offline");
				administration.checkedACRecordLockCheckbox("Locked For Offline");
				administration.VerifyACRecordLockCheckboxstatusisTrue("Locked For Offline");

				//WR-AC/NC-JMW0003.26
				testStepInfo("WR-AC/NC-JMW0003.26");
				clickOnTab("List");
				administration.verifyPopupMessage("Please save or cancel your changes before continuing.");
				
				//WR-AC/NC-JMW0003.27
				testStepInfo("WR-AC/NC-JMW0003.27");
				administration.verifyPopupMessage("Please save or cancel your changes before continuing.");
				administration.clickonPopupButton("Please save or cancel your changes before continuing.", "Ok");
				administration.verifyButtonIsEnabled("pageContent", "Save");
				administration.verifyCurrentTab("Record Lock");

				//WR-AC/NC-JMW0003.21
				testStepInfo("WR-AC/NC-JMW0003.21");
				administration.getACRecordLockCheckboxstatus("Locked For Offline");
				accessControl.clickOnACCheckbox("Locked For Offline");
				administration.getACRecordLockCheckboxstatus("Locked For Offline");
				clickOnConfigurationButton("Cancel", "pageContent");
				administration.getACRecordLockCheckboxstatus("Locked For Offline");
				
				//WR-AC/NC-JMW0003.20
				administration.getACRecordLockCheckboxstatus("Locked For Offline");
				accessControl.clickOnACCheckbox("Locked For Offline");
				administration.getACRecordLockCheckboxstatus("Locked For Offline");
				clickOnConfigurationButton("Save", "pageContent");
				administration.getACRecordLockCheckboxstatus("Locked For Offline");
				testStepInfo("To revert the changes");
				administration.checkedACRecordLockCheckbox("Locked For Offline");
				clickOnConfigurationButton("Save", "pageContent");
				
				//WR-AC/NC-JMW0003.16 
				testStepInfo("WR-AC/NC-JMW0003.16");
				clickOnTab("List");
				List<String> beforeClickingUnlockAllButton = administration.getTableColumnData("Sequence Number");
				administration.verifyButtonisDisplayed("Unlock All");
				clickOnButton("Unlock All");
				administration.verifyPopupMessage("All records in the list will be unlocked. Do you wish to continue?");

				//WR-AC/NC-JMW0003.17
				testStepInfo("WR-AC/NC-JMW0003.17");
				administration.verifyPopupMessage("All records in the list will be unlocked. Do you wish to continue?");
				administration.clickonPopupButton("All records in the list will be unlocked. Do you wish to continue?", "No");
				int rowsize = beforeClickingUnlockAllButton.size();
				administration.verifyGridContainsSameBeforeClickingUnlockAll(rowsize,"Sequence Number");

				//new issue 10/5/18
				testStepInfo("new issue 10/5/18");
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("Record Lock");
				accessControl.enterDateInRecordLockquery("To:", "06/12/2019", "date");
				accessControl.enterDateInRecordLockquery("From:", "01/12/2019", "date");
				clickOnButton("Ok");
				accessControl.verifyRecordLockTableIsNotEmpty("reporting");
				
				
				
				
				
				
				
				
				
				
				
				
				
				
				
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