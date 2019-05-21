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
		
		String inactiveCountryCode = retrieve("InactiveCountryCode");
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
