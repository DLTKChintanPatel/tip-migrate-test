package scenarios.CodeMaintenance.CountryCode;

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
		String mbu = retrieve("MBU");
		String cbu = retrieve("CBU");
		String firstCountryCode = retrieve("FirstCountryCode");
		String countryCodeGridId = "countryCodeGridContainer";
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
		administration.verifyButtonisDisplayed("OK");
		administration.verifyButtonisDisplayed("Clear");
		administration.validateDivCheckboxDisplayed("Active");

		//WR-IV-AC/NC-0008.03 - Continued below
		testStepInfo("WR-IV-AC/NC-0008.03");
		administration.verifyDivCheckboxisActive("Active");
		administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","false");
		clickOnButton("OK");
		administration.verifyTableContains("Country Code", inactiveCountryCode, countryCodeGridId);
		
		//WR-IV-AC/NC-0008.15
		testStepInfo("WR-IV-AC/NC-0008.15");
		administration.clickOnExistingRow("Country Code", inactiveCountryCode, countryCodeGridId);
		clickOnButton("Reactivate"); //TODO: find out name of button; don't see it anywhere presently
		
		//WR-IV-AC/NC-0008.16
		testStepInfo("WR-IV-AC/NC-0008.16");
		administration.verifyTableDoesNotContain("Country Code", inactiveCountryCode, countryCodeGridId);
		
		//WR-IV-AC/NC-0008.03 - Continued from above
		testStepInfo("WR-IV-AC/NC-0007.01");
		administration.clickOnTabs("Query");
		administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","true");
		
		//WR-IV-AC/NC-0008.05 & WR-IV-AC/NC-0008.06
		testStepInfo("WR-IV-AC/NC-0008.05 & WR-IV-AC/NC-0008.06");
		administration.enterDatainInputBox("Country Code", countryCode);
		clickOnButton("OK");
		administration.verifyTableContains("Country Code", countryCode, countryCodeGridId);
		
		//WR-IV-AC/NC-0008.02
		testStepInfo("WR-IV-AC/NC-0008.02");
		administration.verifyCurrentTab("List");
		administration.verifyTabMayPresent("List");
		administration.verifyGridMayPresent(countryCodeGridId);
		
		//WR-IV-AC/NC-0008.07
		testStepInfo("WR-IV-AC/NC-0008.07");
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
		administration.verifyTableContains("Business Unit", mbu, countryCodeGridId);
		administration.verifyTableContains("Business Unit", cbu, countryCodeGridId);

		//WR-IV-AC/NC-0010.01 and WR-IV-AC/NC-0010.02
		testStepInfo("WR-IV-AC/NC-0010.01 and WR-IV-AC/NC-0010.02");
		administration.clickOnExistingRow("Country Code", countryCode, countryCodeGridId);
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "No");
		
		//WR-IV-AC/NC-0009.07, WR-IV-AC/NC-0010.01, and WR-IV-AC/NC-0010.03
		testStepInfo("WR-IV-AC/NC-0009.07, WR-IV-AC/NC-0010.01, and WR-IV-AC/NC-0010.03");
		administration.clickOnExistingRow("Country Code", inactiveCountryCode, countryCodeGridId);
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		
		//WR-IV-AC/NC-0008.12
		testStepInfo("WR-IV-AC/NC-0008.12");
		administration.verifyTabMayPresent("Country Code");
		administration.clickOnTabs("Country Code");
		administration.verifyCurrentTab("Country Code");
		administration.validateInputFieldDisplayed("Country Code");
		administration.validateInputFieldDisplayed("Country Name");
		administration.validateInputFieldDisplayed("Date Revised");
		administration.validateInputFieldDisplayed("Revised By");
		
		//WR-IV-AC/NC-0008.13 and WR-IV-AC/NC-0008.14 --------------------------------------------------------------------------------
		testStepInfo("WR-IV-AC/NC-0008.13 and WR-IV-AC/NC-0008.14");	
		administration.clickOnTabs("Query");
			clickOnButton("Clear");
			clickOnButton("OK");
			String value1 = administration.getFieldValue("Country Code");
			clickOnButton("Forward");
			String value2 = administration.getFieldValue("Country Code");
			if(value1 == value2) {
				testStepFailed("The currently selected country code remained the same even after navigating through the list.");
			} else {
				testStepPassed("Correctly navigated through the country code list using the buttons.");
			}
			clickOnButton("Beginning");
			String value3 = administration.getFieldValue("Country Code");
			if(value3 == value2) {
				testStepFailed("The currently selected country code remained the same even after navigating through the list.");
			} else {
				testStepPassed("Correctly navigated through the country code list using the buttons.");
			}		
			clickOnButton("End");
			String value4 = administration.getFieldValue("Country Code");
			if(value3 == value4) {
				testStepFailed("The currently selected country code remained the same even after navigating through the list.");
			} else {
				testStepPassed("Correctly navigated through the country code list using the buttons.");
			}	
		//End of WR-IV-AC/NC-0008.13 and WR-IV-AC/NC-0008.14 -------------------------------------------------------------------------


		//WR-IV-AC/NC-0009.01
			testStepInfo("WR-IV-AC/NC-0009.01");
		administration.verifyInputFieldEnabled("Country Name");
		
		//WR-IV-AC/NC-0009.02
		testStepInfo("WR-IV-AC/NC-0009.02");
		clickOnButton("New");
		administration.verifyInputFieldEnabled("Country Code");
		administration.verifyInputFieldEnabled("Country Name");
		
		//WR-IV-AC/NC-0010.08
		testStepInfo("WR-IV-AC/NC-0010.08");
		administration.verifyInputFieldDisabled("Date Revised");
		administration.verifyInputFieldDisabled("Revised By");

		//WR-IV-AC/NC-0009.03
		testStepInfo("WR-IV-AC/NC-0009.03");
		administration.validateInputFieldContains("Country Code", "");
		administration.validateInputFieldContains("Country Name", "");	
		
		//WR-IV-AC/NC-0010.04
		testStepInfo("WR-IV-AC/NC-0010.04");
		clickOnButton("Save");
		administration.clickonPopupButton("Please enter a Country Code before continuing.", "Ok");
		
		//WR-IV-AC/NC-0009.04
		testStepInfo("WR-IV-AC/NC-0009.04");
		administration.enterDatainInputBox("Country Code", newCountryCode);
		administration.enterDatainInputBox("Country Name", newCountryName);
			//WR-IV-AC/NC-0009.05
		testStepInfo("WR-IV-AC/NC-0009.05");
			clickOnButton("Save");
		administration.clickOnTabs("List");
		administration.verifyTableContains("Country Code", newCountryCode, countryCodeGridId);
		//WR-IV-AC/NC-0010.09
		testStepInfo("WR-IV-AC/NC-0010.09");
		//Not sure how to check that it actually is set to the current date/time accurately...
		administration.verifyTableContains("Revised By", loginId, countryCodeGridId);
		administration.validateDateRevisedFormatInTable(countryCodeGridId, "Date Revised");
		
		//WR-IV-AC/NC-0010.06
		testStepInfo("WR-IV-AC/NC-0010.06");
		clickOnButton("New");
		administration.enterDatainInputBox("Country Code", newCountryCode);
		administration.enterDatainInputBox("Country Name", newCountryName);
		clickOnButton("Save");
		administration.clickonPopupButton("A duplicate or inactive Country Code already exists in the database. Please re-enter.", "OK");
		
		//WR-IV-AC/NC-0010.10
		testStepInfo("WR-IV-AC/NC-0010.10");
		administration.clickOnTabs("List");
		administration.clickonPopupButton("Please save or cancel your changes before continuing.", "Ok");
		administration.verifyCurrentTab("Country Code");
		
		//WR-IV-AC/NC-0009.06	
		testStepInfo("WR-IV-AC/NC-0009.06");
		clickOnButton("Cancel");

		//WR-IV-AC/NC-0010.11
		testStepInfo("WR-IV-AC/NC-0010.11");
		administration.clickOnTabs("List");
		administration.verifyCurrentTab("List");
		
		//WR-IV-AC/NC-0010.12
		testStepInfo("WR-IV-AC/NC-0010.12");
		administration.verifyButtonIsNotDisplayed("pageContent", "Report");
		administration.verifyButtonIsNotDisplayed("pageContent", "Download");

		
		//WR-IV-AC/NC-0008.08
		testStepInfo("WR-IV-AC/NC-0008.08");
		administration.clickOnTabs("Query");
		administration.enterDatainInputBox("Country Code", nonexistentCountryCode);
		clickOnButton("OK");
		administration.verifyTableIsEmpty(countryCodeGridId);
		

		//WR-IV-AC/NC-0007.03
		testStepInfo("WR-IV-AC/NC-0007.03new");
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
		administration.verifyACTabMayPresent("Country Code");
		clickOnAccessControlTab("Country Code");

		
		
		//TODO: WR-IV-AC/NC-0007.02
		//WR-IV-AC/NC-0008.09 - Out of Scope: No idea how to test this
		
		//WR-IV-AC/NC-0008.10
		testStepInfo("WR-IV-AC/NC-0008.10");
		clickOnButton("Ok");
		administration.verifyRowIsSelected(countryCodeGridId, "Country Code", firstCountryCode);
		
		//WR-IV-AC/NC-0007.06 - Out of Scope: Has invalid requirement highlight color and marked as "Unable to test" on spreadsheet.
		//WR-IV-AC/NC-0010.05 - Out of Scope: Invalid requirement
		//WR-IV-AC/NC-0010.07 - Out of Scope: Invalid requirement
		
		
		//WR-IV-AC/NC-0008.09
		testStepInfo("WR-IV-AC/NC-0008.09");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Country Code");
		clickOnButton("OK");
		accessControl.listData();

		
		
		
		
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
