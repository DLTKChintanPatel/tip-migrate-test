package scenarios.MasterData.Warehouse;

import java.util.Random;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.MasterData;
import pages.Setup;

public class TC014_01_QueryTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	MasterData masterData;
	Setup setup;
	public TC014_01_QueryTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void queryTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		masterData = new MasterData(obj);
		setup = new Setup(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String warehouse = retrieve("Warehouse");
		String locationCode = retrieve("LocationCode");
		String description = retrieve("Description");
		String country = retrieve("Country");
		String inactiveWarehouse = retrieve("InactiveWarehouse");
		String nonexistentPartNumber = retrieve("NonexistentPartNumber");
		String partialPartNumber = retrieve("PartialPartNumber");
		String partNumber1 = retrieve("PartNumber1");
		String massUpdate = "Mass Update Button#xpath=//button[normalize-space(text())='Mass Update']";
		/*	String partNumber2 = retrieve("PartNumber2");*/
		String partNumberGridId = "wareHousePartNumberRelationGridContainer";


		/*//WR-35484-MK0020.01 //Comment : In application In Menu Item Access No ant warehouse is present on 6/6/2019
		testStepInfo("WR-35484-MK0020.01");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("MD");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Warehouse","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Master Data");
		administration.verifyACTabMayNotPresent("Warehouse");


		//WR-35484-MK0020.02 //Comment: In application In Menu Item Access No ant warehouse is present on 6/6/2019
		testStepInfo("WR-35484-MK0020.02");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("MD");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Warehouse","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Master Data");
		administration.verifyACTabMayPresent("Warehouse");
		clickOnAccessControlTab("Warehouse");
		accessControl.verifyButtonisDisabled("New", "pageContent");

		//WR-35484-MK0020.03  //Comment : In application In Menu Item Access No ant warehouse is present on 6/6/2019
		testStepInfo("WR-35484-MK0020.03");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("MD");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Warehouse","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Master Data");
		administration.verifyACTabMayPresent("Warehouse");
		clickOnAccessControlTab("Warehouse");
		administration.enterDatainInputBox("Warehouse",warehouse,"print-view-container");
		clickOnButton("Ok");
		administration.verifyQueryDataisSameasinListTab("Warehouse",warehouse,"masterDataWarehouseListGridData");

		 */
		clickOnSideTab("Master Data");
		administration.verifyACTabMayPresent("Location Code");
		clickOnAccessControlTab("Location Code");
		administration.enterDatainInputBox("Location Code", locationCode);
		masterData.clickOnButton("Ok");
		boolean verifyLocationCodeisEmpty = masterData.veriftTableisNotEmpty("Location Code", locationCode);
		masterData.createNewLocationCode(verifyLocationCodeisEmpty,"Location Code", locationCode,"Description",description);
		clickOnConfigurationButton("Save", "pageContent");


		clickOnSideTab("Master Data");
		administration.verifyACTabMayPresent("Warehouse");
		clickOnAccessControlTab("Warehouse");

		//WR-35484-MK0020.07 --------------------------------------------------------------------------------------------
		testStepInfo("WR-35484-MK0020.07");
		administration.verifyTabMayPresentI1("Query");
		administration.validateInputFieldDisplayedI1("Warehouse");
		administration.validateInputFieldDisplayedI1("Location Code");
		administration.validateInputFieldDisplayedI1("Country");
		administration.validateDivCheckboxDisplayedI1("Automate Inspection for Certified and Source Inspected Receivers");
		administration.verifyDivCheckboxisIntermediate("Automate Inspection for Certified and Source Inspected Receivers");
		administration.validateDivCheckboxDisplayedI1("Automatically complete all receivers associated with this warehouse");
		administration.verifyDivCheckboxisIntermediate("Automatically complete all receivers associated with this warehouse");
		administration.validateDivCheckboxDisplayedI1("Active");
		administration.verifyDivCheckboxisActive("Active");
		masterData.verifyButtonisDisplayed("Ok");
		masterData.verifyButtonisDisplayed("Clear");
		//---------------------------------------------------------------------------------------------------------------

		//WR-35484-MK0020.08
		testStepInfo("WR-35484-MK0020.08");
		administration.verifyQueryTabByDefault("Query", "Location Code");

		//WR-35484-MK0020.04
		testStepInfo("WR-35484-MK0020.04");
		clickOnConfigurationButton("New", "pageContent");
		administration.verifyCurrentTab("Warehouse");
		administration.verifyInputFieldEnabledI1("Warehouse");
		//WR-35484-MK0020.38
		testStepInfo("WR-35484-MK0020.38");
		administration.verifycheckboxStateasFalse("Automate Inspection for Certified and Source Inspected Receivers");
		//administration.verifyDivCheckboxState("Automate Inspection for Certified and Source Inspected, and Skippable Receivers", "false");
		//WR-35484-MK0020.39
		testStepInfo("WR-35484-MK0020.39");
		administration.verifycheckboxStateasFalse("Automatically complete all receivers associated with this warehouse");
		//administration.verifyDivCheckboxState("Automatically Complete all Receivers associated with this Warehouse", "false");

		//WR-35484-MK0020.42
		testStepInfo("WR-35484-MK0020.42");
		String newWarehouse = "WAR_"+new Random().nextInt(9999);
		administration.enterDatainInputBox("Warehouse", newWarehouse);
		administration.enterDatainInputBox("Country", country);
		clickOnConfigurationButton("Save", "pageContent");
		administration.verifyDataisAlreadyCreated("Warehouse","A duplicate record exists. Please re-enter.","A duplicate inactive record already exists in the database. Please re-enter.", "Ok",newWarehouse);
		clickOnConfigurationButton("Save", "pageContent");

		//WR-35484-MK0020.05
		testStepInfo("WR-35484-MK0020.05");
		administration.clickOnTabs("Query"); 
		administration.enterDatainInputBox("Warehouse", "");
		masterData.clickOnButton("Ok");
		administration.clickOnExistingRow("Warehouse", newWarehouse, "masterDataWarehouseListGridData");
		clickOnConfigurationButton("Delete", "pageContent");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");


		//WR-35484-MK0020.09
		testStepInfo("WR-35484-MK0020.09");
		administration.clickOnTabs("Query"); 
		administration.enterDatainInputBox("Warehouse", newWarehouse);
		masterData.clickOnActiveCheckboxtoMakeInactive("Active");
		administration.verifycheckboxStateasFalse("Active");
		masterData.clickOnButton("Ok");
		administration.verifyTableContains("Warehouse",newWarehouse,"masterDataWarehouseListGridData");
		//	masterData.verifyWarehouseQueryResults("sert",inactiveWarehouse);



		//WR-35484-MK0020.06
		testStepInfo("WR-35484-MK0020.06");
		administration.clickOnExistingRow("Warehouse", newWarehouse, "masterDataWarehouseListGridData");
		clickOnButton("Reactivate"); //TODO: Not sure what the name of this button actually is; don't see it on this screen!
		//Go back to query tab and reset check box to active for future test steps:
		administration.clickOnTabs("Query");
		administration.enterDatainInputBox("Warehouse", newWarehouse);
		masterData.clickOnInActiveCheckboxtoMakeActive("Active");
		administration.verifycheckboxStateasTrue("Active");
		masterData.clickOnButton("Ok");
		administration.verifyTableContains("Warehouse", newWarehouse, "masterDataWarehouseListGridData");

		//WR-35484-MK0020.10
		//testStepInfo("WR-35484-MK0020.10");
		//TODO: Add steps to ensure user is in a child BU before executing this test:
		//clickOnButton("Ok");
		//masterData.verifyWarehouseQueryResults("Business Unit","PRD");
		//masterData.verifyWarehouseQueryResults("Business Unit","PRD");
		//WR-35484-MK0020.13
		testStepInfo("WR-35484-MK0020.13");
		administration.verifyGridMayPresent("masterDataWarehouseListGridData");
		masterData.verifyWarehouseListColumnHeader("Business Unit");
		masterData.verifyWarehouseListColumnHeader("Warehouse");
		masterData.verifyWarehouseListColumnHeader("Location Code");
		masterData.verifyWarehouseListColumnHeader("Country");
		masterData.verifyWarehouseListColumnHeader("Automate Inspection for Certified and Source Inspected Receivers");
		masterData.verifyWarehouseListColumnHeader("Automatically Complete all Receivers Associated with this Warehouse");
		masterData.verifyWarehouseListColumnHeader("Accept Location Code");
		masterData.verifyWarehouseListColumnHeader("Reject/RTV Location Code");
		masterData.verifyWarehouseListColumnHeader("MRB Location Code");
		masterData.verifyWarehouseListColumnHeader("Scrap Location Code");
		masterData.verifyWarehouseListColumnHeader("DIT Location Code");
		masterData.verifyWarehouseListColumnHeader("Accept Bin Location");
		masterData.verifyWarehouseListColumnHeader("Reject/RTV Bin Location");
		masterData.verifyWarehouseListColumnHeader("MRB Bin Location");
		masterData.verifyWarehouseListColumnHeader("Scrap Bin Location");
		masterData.verifyWarehouseListColumnHeader("DIT Bin Location");
		masterData.verifyWarehouseListColumnHeader("Scrap Reason Code");
		masterData.verifyWarehouseListColumnHeader("Reject/RTV Reason Code");
		masterData.verifyWarehouseListColumnHeader("DIT Reason Code");



		//WR-35484-MK0020.41
		testStepInfo("WR-35484-MK0020.41");

		administration.clickOnExistingRow("Warehouse", newWarehouse, "masterDataWarehouseListGridData");
		clickOnConfigurationButton("Delete", "pageContent");
		masterData.clickonPopupButton("Delete Record?", "No");


		//WR-35484-MK0020.32
		testStepInfo("WR-35484-MK0020.32");
		clickOnTab("Warehouse");
		administration.validateInputFieldDisplayedI1("Warehouse");


		
		if(accessControl.testFailure || administration.testFailure || setup.testFailure || masterData.testFailure) {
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
