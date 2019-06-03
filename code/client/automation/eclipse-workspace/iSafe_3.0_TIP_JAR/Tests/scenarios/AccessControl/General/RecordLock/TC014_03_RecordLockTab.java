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
		waitTime(4);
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

		//WR-AC/NC-JMW0003.02
		testStepInfo("WR-AC/NC-JMW0003.02");
		clickOnTab("List");
		administration.doubleClickOnFirstRow();
		administration.verifyCurrentTab("Record Lock");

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