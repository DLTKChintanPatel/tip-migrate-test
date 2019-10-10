package scenarios.CodeMaintenance.ExportLicense;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;

public class TC011_01_Query extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;

	public TC011_01_Query(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void exportLicense_Query()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);

		String exportLicense = retrieve("ExportLicense");
		String exportLicenseDescription = retrieve("Description");
		String registrantCode = retrieve("PM/DDTCApplicant/Registrant Code");
		String datePreparedLesserThan = retrieve("DatePreparedLesserThan");
		String datePreparedGreaterThan = retrieve("DatePreparedGreaterThan");
		String licenseValidLesserThan = retrieve("LicenseValidLesserThan");
		String licenseValidGreaterThan = retrieve("LicenseValidGreaterThan");
		String issuingAgency = retrieve("IssuingAgency");
		String businessUnit = retrieve("BusinessUnit");
		String destinationCountry = retrieve("DestinationCountry");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Access Control");

		//WR-V-35484-0400.01
		/*testStepInfo("WR-V-35484-0400.01");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Export License","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "ENGINEER");
        accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Export License","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");

		reLogin();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Export License");


		//WR-V-35484-0400.02
		testStepInfo("WR-V-35484-0400.02");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Export License","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "ENGINEER");
        accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Export License","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");

		reLogin();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Export License");
		clickOnAccessControlTab("Export License");
		accessControl.verifyButtonisDisabled("New","pageContent");
		
		//WR-V-35484-0400.03
		testStepInfo("WR-V-35484-0400.03");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Export License","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "ENGINEER");
        accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Export License","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		
		reLogin();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Export License");
		clickOnAccessControlTab("Export License");

		//WR-V-35484-0400.04
		//WR-V-35484-0400.19
		testStepInfo("WR-V-35484-0400.04 & WR-V-35484-0400.19 ");
		clickOnTab("List");
		clickOnConfigurationButton("New","pageContent");
		administration.enterDatainInputBox("Export License",exportLicense,"reporting");

		clickOnConfigurationButton( "Save","pageContent");
		clickOnAccessControlTab("List");
		administration.verifyuserMayCreateRecord("tab_secGrpToNcType", exportLicense, "Export License");

		//WR-V-35484-0400.05
		//WR-V-35484-0400.20
		testStepInfo("WR-V-35484-0400.05 & WR-V-35484-0400.20 ");
		administration.clickOnExistingRow("Export License", exportLicense, "tab_identification");
		clickOnConfigurationButton("Cancel","pageContent");
		clickOnTab("Query");
		administration.enterDatainInputBox("Export License",exportLicense,"reporting");
		administration.clickOnActiveCheckboxI1("Active");
		clickOnButton("Ok");
		administration.verifyListRecords("InActive","tab_identification");

		//WR-V-35484-0400.21
		testStepInfo("WR-V-35484-0400.21");
		administration.clickOnExistingRow("Export License", exportLicense, "tab_identification");
		clickOnButton("Reactivate");
		clickOnTab("Query");
		administration.enterDatainInputBox("Export License",exportLicense,"reporting");
		administration.clickOnActiveCheckboxI1("Active");
		clickOnButton("Ok");
		administration.verifyListRecords("Active","tab_identification"); */
		clickOnAccessControlTab("Export License");

		//WR-V-35484-0400.07
		testStepInfo("WR-V-35484-0400.07");
		administration.verifyTabMayPresent("Query");

		//WR-V-35484-0400.08
		testStepInfo("WR-V-35484-0400.08");
		administration.verifyQueryTabByDefault("Query", "Export License");

		//WR-V-35484-0400.26
		testStepInfo("WR-V-35484-0400.26");
		administration.verifyHeaderButton("Save");

		//WR-V-35484-0400.27	
		testStepInfo("WR-V-35484-0400.27");
		administration.verifyHeaderButton("Cancel");

		//WR-V-35484-0400.17
		testStepInfo("WR-V-35484-0400.17");
		administration.clickOnActiveCheckboxtoMakeInactive("Active");
		clickOnButton("Ok");
		administration.verifyListRecords("InActive","gridListContainer");

		//WR-V-35484-0400.13
		testStepInfo("WR-V-35484-0400.13");
		administration.clickOnExportLicenseTabs("Query");
		//administration.clickOnInActiveCheckbox("Active");
		administration.enterDateinInputBox("Date Prepared",datePreparedLesserThan,"reporting","preparesFromDate");
		clickOnButton("Ok");
		administration.verifyGridDataMayPresent("Lesser than", "Date Prepared");

		administration.clickOnExportLicenseTabs("Query");
		administration.enterDateinInputBox("Date Prepared",datePreparedGreaterThan,"reporting","preparesToDate");
		clickOnButton("Ok");
		administration.verifyGridDataMayPresent("greater than", "Date Prepared");	

		administration.clickOnExportLicenseTabs("Query");
		administration.enterDateinInputBox("Date Prepared",datePreparedLesserThan,"reporting","preparesFromDate");
		administration.enterDateinInputBox("Date Prepared",datePreparedGreaterThan,"reporting","preparesToDate");
		clickOnButton("Ok");
		administration.verifyGridDataMayPresent("Between", "Date Prepared");

		//WR-V-35484-0400.14
		testStepInfo("WR-V-35484-0400.14");
		administration.clickOnExportLicenseTabs("Query");
		administration.enterDateinInputBox("License Valid Until",licenseValidLesserThan,"reporting","validFromDate");
		clickOnButton("Ok");
		administration.verifyGridDataMayPresent("Lesser than", "Date Prepared");

		administration.clickOnExportLicenseTabs("Query");
		administration.enterDateinInputBox("License Valid Until",licenseValidGreaterThan,"reporting","validToDate");
		clickOnButton("Ok");
		administration.verifyGridDataMayPresent("greater than", "Date Prepared");	

		administration.clickOnExportLicenseTabs("Query");
		administration.enterDateinInputBox("License Valid Until",licenseValidLesserThan,"reporting","validFromDate");
		administration.enterDateinInputBox("License Valid Until",licenseValidGreaterThan,"reporting","validToDate");
		clickOnButton("Ok");
		administration.verifyGridDataMayPresent("Between two date", "Date Prepared");

		//WR-V-35484-0400.15
		testStepInfo("WR-V-35484-0400.15");
		administration.clickOnExportLicenseTabs("Query");
		administration.verifyLicenseTypeRadioGroup("All License Types");
		administration.verifyLicenseTypeRadioGroup("Permanent Export");
		administration.verifyLicenseTypeRadioGroup("Temporary Export");
		administration.verifyLicenseTypeRadioGroup("Temporary Import");
		administration.verifyRadioButtonisDefaultlySelected("License Type","All License Types");



		//WR-V-35484-0400.18 Fail due to MBU Record not displayed 5/8/2019
		testStepInfo("WR-V-35484-0400.18");
		administration.clickOnExportLicenseTabs("Query");
		administration.clickOnInActiveCheckboxtoMakeActive("Active");
		administration.enterDatainInputBox("Export License",exportLicense,"reporting");
		clickOnButton("Ok");
		administration.verifyeExportLicenseMBUColumnData("gridListContainer","Business Unit", businessUnit);

		//WR-V-35484-0400.09
		testStepInfo("WR-V-35484-0400.09");
		administration.clickOnExportLicenseTabs("Query");
		administration.enterDatainInputBox("Export License",exportLicense,"reporting");
		clickOnButton("Ok");
		administration.verifyeExportLicenseColumnData("Export License", exportLicense);

		//WR-V-35484-0400.10
		testStepInfo("WR-V-35484-0400.10");
		administration.clickOnExportLicenseTabs("Query");
		administration.enterDatainInputBox("Description",exportLicenseDescription,"reporting");
		clickOnButton("Ok");
		administration.verifyeExportLicenseColumnData("Description", exportLicenseDescription);


		//WR-V-35484-0400.11
		testStepInfo("WR-V-35484-0400.11");
		administration.clickOnExportLicenseTabs("Query");
		administration.enterDatainInputBox("Issuing Agency",issuingAgency,"reporting");
		clickOnButton("Ok");
		administration.verifyeExportLicenseColumnData("Issuing Agency", issuingAgency);

		//WR-V-35484-0400.12
		testStepInfo("WR-V-35484-0400.12");
		administration.clickOnExportLicenseTabs("Query");
		administration.enterDatainInputBox("Destination Country",destinationCountry,"reporting");
		clickOnButton("Ok");
		administration.verifyeExportLicenseColumnData("Destination Country", destinationCountry);


		//WR-V-35484-0400.16
		testStepInfo("WR-V-35484-0400.16");
		administration.clickOnExportLicenseTabs("Query");
		administration.enterDatainInputBox("PM/DDTC Applicant/Registrant Code",registrantCode,"reporting");
		administration.scrollUp("Save");
		clickOnButton("Ok");
		administration.verifyeExportLicenseColumnData("PM/DDTC Applicant/Registrant Code",registrantCode);

		//WR-V-35484-0400.22
		testStepInfo("WR-V-35484-0400.22");
		administration.clickOnExportLicenseTabs("Query");
		administration.enterDatainInputBox("Export License",exportLicense,"reporting");
		clickOnButton("Ok");
		administration.clickOnExistingColumn("gridListContainer","Export License",exportLicense);
		administration.verifyExportLicenseScreenHeaderData("exportLicense", "Export License",exportLicense);

		//WR-V-35484-0400.23
		testStepInfo("WR-V-35484-0400.23");
		administration.clickOnExportLicenseTabs("Query");
		administration.enterDatainInputBox("PM/DDTC Applicant/Registrant Code",registrantCode,"reporting");
		clickOnButton("Ok");
		administration.verifyExportLicenseScreenHeaderData("exportLicenseDesc", "Export License Description",exportLicenseDescription);

		//WR-V-35484-0400.24
		testStepInfo("WR-V-35484-0400.24");
		selectFromSettingsDropDown("Change Business Unit");
		administration.clickOnExistingBusinessUnitRow("Business Unit","Submit","submitBU");
		
		reLogin();
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Export License");
		administration.verifyCheckboxDefaultingtoFalsedorBusinessunit("Include Child BU");

		//WR-V-35484-0400.25
		testStepInfo("WR-V-35484-0400.25");
		administration.clickOnInActiveCheckboxtoMakeActive("Active");
		clickOnButton("Ok");

		if(accessControl.testFailure || administration.testFailure) {
			this.testFailure = true;
		}
	}
}
