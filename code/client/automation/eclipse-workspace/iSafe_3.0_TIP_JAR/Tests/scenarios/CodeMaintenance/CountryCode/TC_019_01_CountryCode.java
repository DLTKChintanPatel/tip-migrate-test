package scenarios.CodeMaintenance.CountryCode;

import java.util.List;
import java.util.Random;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC_019_01_CountryCode extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC_019_01_CountryCode(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void countryCode_General()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginID");
		String countryCode = retrieve("CountryCode");
		String countryName = retrieve("CountryName");
		String inactiveCountryCode = retrieve("InactiveCountryCode");
		String nonexistentCountryCode = retrieve("NonexistentCountryCode");
		String newCountryCode = retrieve("NewCountryCode");
		String newCountryName = retrieve("NewCountryName");
		String alphanumericCountryCode = retrieve("AlphanumericCountryCode");
		String alphanumericCountryName = retrieve("AlphanumericCountryName");
		String mbu = retrieve("MBU");
		String firstCountryCode = retrieve("FirstCountryCode");
		String countryCodeGridId = "countryCodeGridContainer";
		String countryCodePageID = "pageContent";
		//WR-IV-AC/NC-0007.01
		testStepInfo("WR-IV-AC/NC-0007.01");
		clickOnSideTab("Access Control");
		administration.verifyTabMayPresent("Country Code");
		clickOnAccessControlTab("Country Code");

		//WR-IV-AC/NC-0008.01
		testStepInfo("WR-IV-AC/NC-0008.01");
		administration.verifyQueryTabByDefault("Query", "Country Code");

		//No requirement for these steps???
		administration.verifyTabMayPresent("Query");
		administration.validateInputFieldDisplayed("Country Code");
		administration.validateInputFieldDisplayed("Country Name");
		administration.verifyButtonisDisplayed("Ok");
		administration.verifyButtonisDisplayed("Clear");
		administration.validateDivCheckboxDisplayed("Active");

		//WR-IV-AC/NC-0009.07, WR-IV-AC/NC-0010.01, and WR-IV-AC/NC-0010.03
		testStepInfo("WR-IV-AC/NC-0009.07, WR-IV-AC/NC-0010.01, and WR-IV-AC/NC-0010.03");
		administration.clickOnCountryCodeInActiveCheckboxtoMakeActive("Active");
		clickOnButton("Ok");
		administration.deleteExistingRow("Country Code", inactiveCountryCode, countryCodeGridId, countryCodePageID);


		//WR-IV-AC/NC-0008.03 - Continued below
		testStepInfo("WR-IV-AC/NC-0008.03");
		clickOnTab("Query");
		administration.verifyDivCheckboxisActive("Active");
		//	administration.clickOnDivCheckbox("Active");
		administration.clickOnCountryCodeActiveCheckboxtoMakeInactive("Active");
		administration.verifycountryCodeCheckboxStatusisFalse("Active");
		clickOnButton("Ok");
		administration.verifyTableContains("Country Code", inactiveCountryCode, countryCodeGridId);

		//WR-IV-AC/NC-0008.15
		testStepInfo("WR-IV-AC/NC-0008.15");
		administration.clickOnExistingRow("Country Code", inactiveCountryCode, countryCodeGridId);
		clickOnButton("Reactivate"); //TODO: find out name of button; don't see it anywhere presently

		//WR-IV-AC/NC-0008.16
		testStepInfo("WR-IV-AC/NC-0008.16");
		administration.verifyTableDoesNotContain("Country Code", inactiveCountryCode, countryCodeGridId);

		//WR-IV-AC/NC-0008.03 - Continued from above
		testStepInfo("WR-IV-AC/NC-0008.03");
		administration.clickOnTabs("Query");
		administration.clickOnCountryCodeInActiveCheckboxtoMakeActive("Active");
		administration.verifycountryCodeCheckboxStatusisTrue("Active");
		clickOnButton("Ok");
		administration.verifyTableContains("Country Code", inactiveCountryCode, countryCodeGridId);

		//WR-IV-AC/NC-0008.05 & WR-IV-AC/NC-0008.06
		testStepInfo("WR-IV-AC/NC-0008.05 & WR-IV-AC/NC-0008.06");
		administration.clickOnTabs("Query");
		administration.enterDatainInputBox("Country Code", countryCode);
		clickOnButton("Ok");
		administration.verifyTableContains("Country Code", countryCode, countryCodeGridId);

		//WR-IV-AC/NC-0008.02
		testStepInfo("WR-IV-AC/NC-0008.02");
		administration.verifyCurrentTab("List");
		administration.verifyTabMayPresent("List");
		administration.verifyGridMayPresent(countryCodeGridId);

		//WR-IV-AC/NC-0008.07
		testStepInfo("WR-IV-AC/NC-0008.07");
		clickOnTab("List");
		administration.verifyColumnHeader("Country Code", countryCodeGridId);
		administration.verifyColumnHeader("Country Name", countryCodeGridId);
		administration.verifyColumnHeader("Date Revised", countryCodeGridId);
		administration.verifyColumnHeader("Revised By", countryCodeGridId);

		//WR-IV-AC/NC-0008.11
		testStepInfo("WR-IV-AC/NC-0008.11");
		administration.verifyButtonisDisplayed("Beginning");
		administration.verifyButtonisDisplayed("Back");
		administration.verifyButtonisDisplayed("Forward");
		administration.verifyButtonisDisplayed("End");



		//WR-IV-AC/NC-0008.04
		testStepInfo("WR-IV-AC/NC-0008.04");
		administration.clickOnTabs("Query");
		administration.enterDatainInputBox("Country Code", "");
		clickOnButton("Ok");
		List<String> tableData =administration.getTableRowsData("Country Code");
		selectFromSettingsDropDown("Change Business Unit");
		administration.clickOnExistingBusinessUnitRow("Business Unit", mbu, "Submit", "submitBU");
		clickOnSideTab("Access Control");
		administration.verifyTabMayPresent("Country Code");
		clickOnAccessControlTab("Country Code");
		clickOnButton("Ok");
		administration.sameDataCanVisibleinAllBusinessUnit("Country Code", tableData, "Master Business Unit");
		selectFromSettingsDropDown("Change Business Unit");
		administration.clickonLeftMostSideButton("gridContainerBU", "Business Unit", mbu);
		administration.clickOnExistingChildBusinessUnitRow("submitBU","Submit");
		clickOnSideTab("Access Control");
		administration.verifyTabMayPresent("Country Code");
		clickOnAccessControlTab("Country Code");
		clickOnButton("Ok");
		administration.sameDataCanVisibleinAllBusinessUnit("Country Code", tableData, "Child Business Unit");

		//WR-IV-AC/NC-0010.01 and WR-IV-AC/NC-0010.02
		testStepInfo("WR-IV-AC/NC-0010.01 and WR-IV-AC/NC-0010.02");
		selectFromSettingsDropDown("Change Business Unit");
		administration.clickOnExistingBusinessUnitRow("Business Unit", "PRD", "Submit", "submitBU");
		clickOnSideTab("Access Control");
		administration.verifyTabMayPresent("Country Code");
		clickOnAccessControlTab("Country Code");
		clickOnButton("Ok");

		administration.clickOnExistingRow("Country Code", countryCode, countryCodeGridId);
		clickOnConfigurationButton("Delete", "pageContent");
		administration.clickonDeletePopupButton("Delete Record?", "No");
		clickOnConfigurationButton("Cancel", "pageContent");

		//WR-IV-AC/NC-0008.12
		testStepInfo("WR-IV-AC/NC-0008.12");
		administration.verifyTabMayPresent("Country Code");
		administration.clickOnTabs("Country Code");
		administration.verifyCurrentTab("Country Code");
		administration.verifyInputFieldEnabled("Country Code");
		administration.verifyInputFieldEnabled("Country Name");
		administration.verifyInputFieldEnabled("Date Revised");
		administration.verifyInputFieldEnabled("Revised By");

		//WR-IV-AC/NC-0008.13
		testStepInfo("WR-IV-AC/NC-0008.13");	
		administration.clickOnTabs("List");
		administration.clickOnExistingRow("Country Code", countryCode, countryCodeGridId);
		administration.verifyCountryCodeisSameinListAndCountryCode("Country Code", countryCode);

		//WR-IV-AC/NC-0008.14
		testStepInfo("WR-IV-AC/NC-0008.14");	
		String value1 = administration.getFieldValue("Country Code");
		clickOnConfigurationButton("Forward", "pageContent");
		String value2 = administration.getFieldValue("Country Code");
		if(value1 == value2) {
			testStepFailed("The currently selected country code remained the same even after navigating through the list.");
		} else {
			testStepPassed("Correctly navigated through the country code list using the buttons.");
		}



		//WR-IV-AC/NC-0007.03
		testStepInfo("WR-IV-AC/NC-0007.03");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Country Code","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Country Code");


		//WR-IV-AC/NC-0007.05
		testStepInfo("WR-IV-AC/NC-0007.05");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Country Code","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Country Code");
		clickOnAccessControlTab("Country Code");
		accessControl.verifyButtonisDisabled("New","pageContent");

		//WR-IV-AC/NC-0007.04
		testStepInfo("WR-IV-AC/NC-0007.04");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Country Code","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.verifyTabMayPresent("Country Code");
		clickOnTab("Country Code");
		administration.verifyButtonIsEnabled("pageContent", "New");




		if(accessControl.testFailure || administration.testFailure) {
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
