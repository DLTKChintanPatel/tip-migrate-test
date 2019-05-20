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
		String countryCodePageID = "pageContent";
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
		
		
		
		//TODO: WR-IV-AC/NC-0007.02
		//WR-IV-AC/NC-0008.09 - Out of Scope: No idea how to test this
		
/*		//WR-IV-AC/NC-0008.10
		testStepInfo("WR-IV-AC/NC-0008.10");
		clickOnButton("Ok");
		administration.verifyRowIsSelected(countryCodeGridId, "Country Code", firstCountryCode);*/
		
		//WR-IV-AC/NC-0007.06 - Out of Scope: Has invalid requirement highlight color and marked as "Unable to test" on spreadsheet.
		//WR-IV-AC/NC-0010.05 - Out of Scope: Invalid requirement
		//WR-IV-AC/NC-0010.07 - Out of Scope: Invalid requirement
		
/*		
		//WR-IV-AC/NC-0008.09
		testStepInfo("WR-IV-AC/NC-0008.09");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Country Code");
		clickOnButton("Ok");
		accessControl.listData();*/

		
		
		
		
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
