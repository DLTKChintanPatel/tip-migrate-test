package scenarios.CodeMaintenance.ExportLicense;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import java.util.Arrays;

public class TC011_06_CountryCode_Relation extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;

	public TC011_06_CountryCode_Relation(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void exportLicense_CountryCodeRelation()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String[] countryCodeList;

		String exportLicense = retrieve("ExportLicense");
		String countryCode = retrieve("countryCode");
		String countryName=retrieve("countryName");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Export License");
		clickOnButton("Ok");
		clickOnGridRow(accessControl.divIDgridListContainer, "", true);
		clickOnTab("Country Code Relation");

		//WR-V-35484-0450.01
		testStepInfo("WR-V-35484-0450.01");
		administration.verifyTabMayPresent("Country Code Relation");
		
		//WR-V-35484-0450.02
		testStepInfo("WR-V-35484-0450.02");
		administration.verifyGridMayPresent("countryCodeExportRelListGridContainer");

		//WR-V-35484-0450.08
		testStepInfo("WR-V-35484-0450.08");
		administration.isInsertMultipleButtonPresentinGridHeader("countryCodeExportRelListGridContainer");

		//WR-V-35484-0450.03
		testStepInfo("WR-V-35484-0450.03");
		countryCodeList = getAllGridColumnValue("countryCodeExportRelListGridContainer", "Country Code");
        if (Arrays.stream(countryCodeList).noneMatch(countryCode::equals)){
        	administration.clickonGridButton("pageContent", "Insert Multiple");
        	clickOnButton("Clear");
        	setValueInSpecificField("findCountryCodeQuery","Country Code", countryCode, true);
        	clickOnButton("Query");
        	clickOnGridRow("countryCodeListGridContainer", countryCode, false);
        	clickOnConfigurationButton("Ok", "findCountryCodeQueryResult");
        }
		clickOnGridRow("countryCodeExportRelListGridContainer", countryCode, false);
		administration.deleteExistingGridRowFromCountryCodeTab("Country Code", "countryCodeExportRelListGridContainer", "Delete", "Do you want to Delete the Record?", "Yes");

		//WR-V-35484-0450.04
		testStepInfo("WR-V-35484-0450.04");
		countryCodeList = getAllGridColumnValue("countryCodeExportRelListGridContainer", "Country Code");
		if (Arrays.stream(countryCodeList).noneMatch(countryName::equals)){
			administration.clickonGridButton("pageContent", "Insert Multiple");
			clickOnButton("Clear");
			setValueInSpecificField("findCountryCodeQuery","Country Name", countryName, true);
			clickOnButton("Query");
			clickOnGridRow("countryCodeListGridContainer", countryName, false);
			clickOnConfigurationButton("Ok", "findCountryCodeQueryResult");
		}
		clickOnGridRow("countryCodeExportRelListGridContainer", countryName, false);
		administration.deleteExistingGridRowFromCountryCodeTab("Country Code", "countryCodeExportRelListGridContainer", "Delete", "Do you want to Delete the Record?", "Yes");

		//WR-V-35484-0450.05
		testStepInfo("WR-V-35484-0450.05");
        administration.isInsertMultipleButtonPresentinGridHeader("countryCodeExportRelListGridContainer");
        administration.clickonGridButton("pageContent","Insert Multiple");
		clickOnButton("Clear");
        clickOnButton("Query");
        clickOnGridRow("countryCodeListGridContainer", countryCode, false);
        clickOnConfigurationButton("Ok", "findCountryCodeQueryResult");
        clickOnConfigurationButton("Save","pageContent");
		administration.verifyCountryCodeRelationDataWithExportLicensePage("Country Code","Revision",countryCode , "countryCodeExportRelListGridContainer","auditExportLicenseGridContainer");
		
		//WR-V-35484-0450.06
		testStepInfo("WR-V-35484-0450.06");
		administration.verifyCountryCodeRelationDataWithExportLicensePage("Country Code","Date Revised",countryCode ,"countryCodeExportRelListGridContainer","auditExportLicenseGridContainer"  );
		
		//WR-V-35484-0450.07
		testStepInfo("WR-V-35484-0450.07");
		administration.verifyCountryCodeRelationDataWithExportLicensePage("Country Code","Revised By",countryCode , "countryCodeExportRelListGridContainer","auditExportLicenseGridContainer");
		
		//WR-V-35484-0450.13
		testStepInfo("WR-V-35484-0450.13");
		administration.clickOnExistingGridColumns("Country Code", countryCode, "countryCodeExportRelListGridContainer");
		administration.insertOrDeleteButton("minus");
		administration.verifyPopUpInCountryCode("Yes","Do you want to Delete the Record?");
		clickOnConfigurationButton("Save","pageContent");
		//WR-V-35484-0450.14
		testStepInfo("WR-V-35484-0450.14");
		administration.clickonGridButton("pageContent","Insert Multiple");
		administration.enterQueryDetailsfindForm("Country Code", countryCode);
		//accessControl.enterQueryDetailsofProjectAccess("Country Code", countryCode);
		clickOnButton("Query");
		clickOnConfigurationButton("Ok", "findCountryCodeQueryResult");
		
		administration.clickOnExistingGridColumns("Country Code", countryCode, "countryCodeExportRelListGridContainer");
		administration.insertOrDeleteButton("minus");
		administration.verifyPopUpInCountryCode("Yes","Do you want to Delete the Record?");
		
		//WR-V-35484-0450.15
		testStepInfo("WR-V-35484-0450.15");
		administration.verifyHeaderButtoninEditMode("Save");
		administration.verifyHeaderButtoninEditMode("Cancel");
		
		//WR-V-35484-0450.16//valid failure
		testStepInfo("WR-V-35484-0450.16");
		clickOnConfigurationButton("Save","pageContent");
		//administration.deleteExistingGridRow("Country Code", "countryCodeExportRelListGridContainer", "Delete", "Do you want to Delete the Record?", "Yes");
		administration.clickonGridButton("pageContent","Insert Multiple");
		administration.enterQueryDetailsfindForm("Country Code", countryCode);
		//accessControl.enterQueryDetailsofProjectAccess("Country Code", countryCode);
		clickOnButton("Query");
		clickOnConfigurationButton("Cancel", "findCountryCodeQueryResult");
		administration.verifyTableIsEmpty("countryCodeExportRelListGridContainer");
		
		//WR-V-35484-0450.17
		testStepInfo("WR-V-35484-0450.17");
		
		administration.clickonGridButton("pageContent","Insert Multiple");
		//accessControl.enterQueryDetailsofProjectAccess("Country Code", countryCode);
		administration.enterQueryDetailsfindForm("Country Code", countryCode);
		clickOnButton("Query");
		clickOnConfigurationButton("Ok", "findCountryCodeQueryResult");
		clickOnConfigurationButton("Save","pageContent");
		administration.verifyDataAddedInGrid("Country Code", countryCode,"countryCodeExportRelListGridContainer");
		
		
		//WR-V-35484-0450.18
		testStepInfo("WR-V-35484-0450.18");
		
		int revisionNoBeforeClickApply=administration.verifyRevisionNoInCountryCodeTab("Revision",countryCode,"countryCodeExportRelListGridContainer" );
		administration.clickOnExistingGridColumns("Country Code", countryCode, "countryCodeExportRelListGridContainer");
		administration.deleteExistingGridRowFromCountryCodeTab("Country Code", "countryCodeExportRelListGridContainer", "Delete", "Do you want to Delete the Record?", "Yes");
		administration.clickonGridButton("pageContent","Insert Multiple");
		//accessControl.enterQueryDetailsofProjectAccess("Country Code", "countryCodeExportRelListGridContainer");
		administration.enterQueryDetailsfindForm("Country Code", countryCode);
		clickOnButton("Query");
		clickOnConfigurationButton("Ok", "findCountryCodeQueryResult");
		clickOnConfigurationButton("Save","pageContent");
		int revisionNoAfterClickApply =administration.verifyRevisionNoInCountryCodeTab("Revision",countryCode,"countryCodeExportRelListGridContainer" );
		administration.verifyRevisionIncrement(revisionNoBeforeClickApply,revisionNoAfterClickApply);
		
		
		/*//WR-V-35484-0450.10//Multiselect in find form window
		administration.deleteExistingGridRow("Country Code", "countryCodeExportRelListGridContainer", "Delete", "Do you want to Delete the Record?", "Yes");
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Country Code", countryCode);
		clickOnButton("Query");
		administration.selectMultipleFindFormdata("findCountryCodeQueryResult","Country Code",countryCodes,"findCountryCodeQueryResult");
		clickOnButton("OK");*/
		if(accessControl.testFailure || administration.testFailure) {
			this.testFailure = true;
		}
	}
}
