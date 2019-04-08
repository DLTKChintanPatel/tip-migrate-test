package scenarios.CodeMaintenance.ExportLicense;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC011_06_CountryCode_Relation extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC011_06_CountryCode_Relation(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void exportLicense_CountryCodeRelation() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
	/*	String exportLicense = retrieve("ExportLicense");
		String countryCode = retrieve("countryCode");
		String countryCodes = retrieve("countryCodes");
		String exportLoginId = retrieve("ExportLoginId");*/
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		/*
		 * clickOnSideTab("Access Control"); clickOnAccessControlTab("Export License");
		 * administration.enterDatainInputBox("Export License",exportLicense,"reporting"
		 * ); clickOnButton("Ok");
		 * administration.clickOnExistingColumn("gridListContainer","Export License"
		 * ,exportLicense);
		 * administration.doubleClickOnElement("Export License",exportLicense);
		 * clickOnTab("");
		 * 
		 * //WR-V-35484-0450.01
		 * administration.verifyTabMayPresent("Country Code Relation");
		 * 
		 * //WR-V-35484-0450.02
		 * administration.verifyGridMayPresent("countryCodeExportRelListGridContainer");
		 * 
		 * 
		 * administration.clickonGridButton("pageContent","Insert Multiple");
		 * accessControl.enterQueryDetailsofProjectAccess("Country Code", countryCode);
		 * clickOnButton("QUERY");
		 * accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		 * clickOnConfigurationButton("Save","pageContent");
		 * 
		 * //WR-V-35484-0450.03
		 * administration.verifyExportLicenseGridContainingData("Country Code"
		 * ,"Country Code",exportLoginId , "countryCodeExportRelListGridContainer",
		 * "countryCodeQuery"); //WR-V-35484-0450.04
		 * administration.verifyExportLicenseGridContainingData("Country Name"
		 * ,"Country Name",exportLoginId , "countryCodeExportRelListGridContainer",
		 * "countryCodeQuery");
		 * 
		 * //WR-V-35484-0450.08
		 * administration.isInsertMultipleButtonPresentinGridHeader(
		 * "countryCodeExportRelListGridContainer"); //WR-V-35484-0450.05
		 * administration.verifyExportLicenseGridContainDataWithCountryCodeRelation(
		 * "Revision","Revision",exportLoginId ,
		 * "countryCodeExportRelListGridContainer","auditExportLicenseGridContainer");
		 * //WR-V-35484-0450.06 administration.
		 * verifyExportLicenseGridContainDataWithCountryCodeRelation("Date Revised"
		 * ,"Date Revised",exportLoginId
		 * ,"countryCodeExportRelListGridContainer","auditExportLicenseGridContainer" );
		 * //WR-V-35484-0450.07 administration.
		 * verifyExportLicenseGridContainDataWithCountryCodeRelation("Revised By"
		 * ,"Revised By",exportLoginId ,
		 * "countryCodeExportRelListGridContainer","auditExportLicenseGridContainer");
		 * //WR-V-35484-0450.13
		 * 
		 * 
		 * administration.clickOnExistingColumn("gridListContainer","Country Code"
		 * ,countryCode); clickOnConfigurationButton("Delete","print-view-container");
		 * administration.clickonDeletePopupButton("Delete Record","Yes");
		 * 
		 * //WR-V-35484-0450.14
		 * administration.clickonGridButton("pageContent","Insert Multiple");
		 * accessControl.enterQueryDetailsofProjectAccess("Country Code",
		 * exportLoginId); clickOnButton("QUERY"); //WR-V-35484-0450.13
		 * administration.clickOnExistingColumn("gridListContainer","Country Code"
		 * ,countryCode); clickOnConfigurationButton("Delete","print-view-container");
		 * administration.clickonDeletePopupButton("Delete Record","Yes");
		 * 
		 * //WR-V-35484-0450.14
		 * accessControl.enterQueryDetailsofProjectAccess("Country Code", countryCode);
		 * clickOnButton("QUERY");
		 * accessControl.clickOnOkButtonForFindProject("countryCodeQuery","Ok");
		 * administration.clickOnExistingColumn("gridListContainer","Country Code"
		 * ,countryCode); clickOnConfigurationButton("Delete","print-view-container");
		 * administration.clickonDeletePopupButton("Delete Record","Yes");
		 * //WR-V-35484-0450.15 administration.verifyButtonIsEnabled("pageContent",
		 * "New"); administration.verifyButtonIsEnabled("pageContent", "Delete");
		 * //WR-V-35484-0450.16 administration.deleteExistingGridRow("Country Code",
		 * "countryCodeExportRelListGridContainer", "Delete",
		 * "Do you want to Delete the Record?", "Yes");
		 * administration.clickonGridButton("pageContent","Insert Multiple");
		 * accessControl.enterQueryDetailsofProjectAccess("Country Code", countryCode);
		 * clickOnButton("QUERY");
		 * accessControl.clickOnOkButtonForFindProject("countryCodeQuery","Ok");
		 * clickOnConfigurationButton("Cancel","pageContent");
		 * administration.verifyTableDoesNotContain("Country Code",
		 * countryCode,"countryCodeExportRelListGridContainer" ); //WR-V-35484-0450.17
		 * administration.deleteExistingGridRow("Country Code",
		 * "countryCodeExportRelListGridContainer", "Delete",
		 * "Do you want to Delete the Record?", "Yes");
		 * administration.clickonGridButton("pageContent","Insert Multiple");
		 * accessControl.enterQueryDetailsofProjectAccess("Country Code", countryCode);
		 * clickOnButton("QUERY");
		 * accessControl.clickOnOkButtonForFindProject("countryCodeQuery","Ok");
		 * clickOnConfigurationButton("Save","pageContent");
		 * administration.verifyTableContains("Country Code",
		 * countryCode,"countryCodeExportRelListGridContainer" ); //WR-V-35484-0450.10
		 * administration.deleteExistingGridRow("Login ID",
		 * "countryCodeExportRelListGridContainer", "Delete",
		 * "Do you want to Delete the Record?", "Yes");
		 * administration.clickonGridButton("pageContent","Insert Multiple");
		 * accessControl.enterQueryDetailsofProjectAccess("Login ID", exportLoginId);
		 * clickOnButton("QUERY"); administration.selectMultipleFindFormdata(
		 * "findCountryCodeQueryResult","Country Code",countryCodes,
		 * "findCountryCodeQueryResult"); clickOnButton("OK");
		 */
		
		// WR-V-35484-0450.12
		testStepInfo("WR-V-35484-0450.12");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Export License");
		accessControl.queryOkButton();
		administration.clickOnExistingColumn("gridListContainer", "Export License", "AUTOMATION");
		administration.doubleClickOnElement("Export License", "AUTOMATION");
		clickOnTab("Country Code Relation");
		accessControl.singlerInsert("New");
		accessControl.countryCodeInsert("UK");
		clickOnTab("Country Code Relation");
		accessControl.actionButtons("Save");
		

		if (accessControl.testFailure || administration.testFailure) {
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
