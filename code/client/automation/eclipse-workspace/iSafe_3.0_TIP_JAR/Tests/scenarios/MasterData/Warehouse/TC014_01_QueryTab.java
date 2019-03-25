package scenarios.MasterData.Warehouse;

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
		String country = retrieve("Country");
		String inactiveWarehouse = retrieve("InactiveWarehouse");
		String nonexistentPartNumber = retrieve("NonexistentPartNumber");
		String partialPartNumber = retrieve("PartialPartNumber");
		String partNumber1 = retrieve("PartNumber1");
		String massUpdate = "Mass Update Button#xpath=//button[normalize-space(text())='Mass Update']";
		/*	String partNumber2 = retrieve("PartNumber2");*/
		String partNumberGridId = "wareHousePartNumberRelationGridContainer";


/*		//WR-35484-MK0020.01
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Warehouse","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Warehouse");
		
		
		//WR-35484-MK0020.02
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Warehouse","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Warehouse");

		//WR-35484-MK0020.03
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Warehouse","tab_identification","Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Warehouse");
		clickOnAccessControlTab("Warehouse");
		*/
		
		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Warehouse");
		
		
/*		//WR-35484-MK0020.07 --------------------------------------------------------------------------------------------
			administration.verifyTabMayPresent("Query");
			administration.validateInputFieldDisplayed("Warehouse");
			administration.validateInputFieldDisplayed("Location Code");
			administration.validateInputFieldDisplayed("Country");
			administration.validateDivCheckboxDisplayed("Automate Inspection for Certified and Source Inspected Receivers");
			administration.verifyDivCheckboxisIntermediate("Automate Inspection for Certified and Source Inspected Receivers");
			administration.validateDivCheckboxDisplayed("Automatically Complete all Receivers associated with this Warehouse");
			administration.verifyDivCheckboxisIntermediate("Automatically Complete all Receivers associated with this Warehouse");
			administration.validateDivCheckboxDisplayed("Active");
			administration.verifyDivCheckboxisActive("Active");
			administration.verifyButtonisDisplayed("OK");
			administration.verifyButtonisDisplayed("Clear");
		//---------------------------------------------------------------------------------------------------------------

		//WR-35484-MK0020.08
		administration.verifyQueryTabByDefault("Query", "Location Code");

		//WR-35484-MK0020.09
		administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","false");
		clickOnButton("OK");
		masterData.verifyWarehouseQueryResults("Warehouse",inactiveWarehouse);
		//WR-35484-MK0020.06
		administration.clickOnExistingRow("Warehouse", inactiveWarehouse, "masterDataWarehouseListGridData");
		clickOnButton("Reactivate"); //TODO: Not sure what the name of this button actually is; don't see it on this screen!
		//Go back to query tab and reset check box to active for future test steps:
		administration.clickOnTabs("Query");
		administration.clickOnDivCheckbox("Active");
		administration.verifyDivCheckboxState("Active","true");
		
		//WR-35484-MK0020.10
		//TODO: Add steps to ensure user is in a child BU before executing this test:
		clickOnButton("OK");
		masterData.verifyWarehouseQueryResults("Business Unit","MBU");
		
		//WR-35484-MK0020.13
		administration.verifyGridMayPresent("masterDataWarehouseListGridData");
		masterData.verifyWarehouseListColumnHeader("Business Unit");
		masterData.verifyWarehouseListColumnHeader("Warehouse");
		masterData.verifyWarehouseListColumnHeader("Location Code");
		masterData.verifyWarehouseListColumnHeader("Country");
		masterData.verifyWarehouseListColumnHeader("Automate Inspection for Certified and Source Inspected Receivers");
		masterData.verifyWarehouseListColumnHeader("Automatically Complete all Receivers associated with this Warehouse");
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
		administration.clickOnExistingRow("Warehouse", warehouse, "masterDataWarehouseListGridData");
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "No");
		
		//WR-35484-MK0020.05
		administration.clickOnExistingRow("Warehouse", inactiveWarehouse, "masterDataWarehouseListGridData");
		clickOnButton("Delete");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		
		
		//WR-35484-MK0020.04
		clickOnButton("New");
		administration.verifyCurrentTab("Warehouse");
		administration.verifyInputFieldEnabled("Warehouse");
		//WR-35484-MK0020.38
		administration.verifyDivCheckboxState("Automate Inspection for Certified and Source Inspected, and Skippable Receivers", "false");
		//WR-35484-MK0020.39
		administration.verifyDivCheckboxState("Automatically Complete all Receivers associated with this Warehouse", "false");

		//WR-35484-MK0020.42
		administration.enterDatainInputBox("Warehouse", warehouse);
		clickOnButton("Save");
		administration.clickonPopupButton("A duplicate record already exists. Please re-enter.", "OK");		
		
		clickOnButton("Cancel");

		//WR-35484-MK0020.32
		administration.validateInputFieldDisplayed("Warehouse");
		administration.validateInputFieldDisplayed("Default Location Code");
		administration.validateInputFieldDisplayed("Country");
		administration.validateInputFieldDisplayed("Business Unit");
		administration.validateDivCheckboxDisplayed("Automate Inspection for Certified and Source Inspected, and Skippable Receivers");
		administration.validateDivCheckboxDisplayed("Automatically Complete all Receivers associated with this Warehouse");
		administration.validateInputFieldDisplayed("Accept Location Code");
		administration.validateInputFieldDisplayed("Reject/RTV Location Code");
		administration.validateInputFieldDisplayed("MRB Location Code");
		administration.validateInputFieldDisplayed("Scrap Location Code");
		administration.validateInputFieldDisplayed("DIT Location Code");
		administration.validateInputFieldDisplayed("Accept Bin Location");
		administration.validateInputFieldDisplayed("Reject/RTV Bin Location");
		administration.validateInputFieldDisplayed("MRB Bin Location");
		administration.validateInputFieldDisplayed("Scrap Bin Location");
		administration.validateInputFieldDisplayed("DIT Bin Location");
		administration.validateInputFieldDisplayed("Scrap Reason Code");
		administration.validateInputFieldDisplayed("Reject/RTV Reason Code");
		administration.validateInputFieldDisplayed("Destroyed in Test Reason Code");
		
		//WR-35484-MK0020.36
		masterData.clickOnWarehouseElipseIcon("Accept Location Code");
		administration.verifyFindFormPresent("locationQuery");
		clickOnButton("Query");
		administration.verifyFindFormData("locationQuery", "Location Code", locationCode);
		administration.clickOnExistingRow("Location Code", locationCode, "findLocationQueryResult");
		clickOnButton("OK");
		administration.validateInputFieldContains("Accept Location Code", locationCode);
		clickOnButton("Cancel");
		
		//WR-35484-MK0020.37
		masterData.clickOnWarehouseElipseIcon("Default Location Code");
		administration.verifyFindFormPresent("locationQuery");
		clickOnButton("Query");
		administration.verifyFindFormData("locationQuery", "Location Code", locationCode);
		administration.clickOnExistingRow("Location Code", locationCode, "findLocationQueryResult");
		clickOnButton("OK");
		administration.validateInputFieldContains("Default Location Code", locationCode);
		clickOnButton("Cancel");

		
		//WR-35484-MK0020.11 and 12
		//TODO: These requirements should be tested in a master BU and NOT a child BU
		//Steps: 
		//  1. Change BU to master if not already there
		//  2. WR-35484-MK0020.11: Go to Warehouse Query tab and make sure check box is there
		//  3. WR-35484-MK0020.12: Perform search with check box checked and ensure results include Child BU data
		
		//WR-35484-MK0020.14
		 TODO: Unsure of the best way to include a step to check the part of the requirement that mentions the 
		 * Business Unit Setup "Interface" "Enable Warehouse Item Relation" checkbox needs to be checked for this page to display.
		 
		administration.verifyTabMayPresent("Part Number Relation");
		administration.clickOnTabs("Part Number Relation");
		administration.verifyGridMayPresent("wareHousePartNumberRelationGridContainer");
		masterData.verifyWarehousePartNumberRelationColumnHeader("Part Number");
		masterData.verifyWarehousePartNumberRelationColumnHeader("Description");
		masterData.verifyWarehousePartNumberRelationColumnHeader("Trace by Serial Number");
		masterData.verifyWarehousePartNumberRelationColumnHeader("Trace By Lot Code");
		masterData.verifyWarehousePartNumberRelationColumnHeader("Trace by Shelf Life");
		masterData.verifyWarehousePartNumberRelationColumnHeader("Shelf Life");
		masterData.verifyWarehousePartNumberRelationColumnHeader("Item Type");
		masterData.verifyWarehousePartNumberRelationColumnHeader("Trace By Heat Code");
		masterData.verifyWarehousePartNumberRelationColumnHeader("Trace By Date Code");
		masterData.verifyWarehousePartNumberRelationColumnHeader("Trace By Trace Code");
		masterData.verifyWarehousePartNumberRelationColumnHeader("Revised By");
		masterData.verifyWarehousePartNumberRelationColumnHeader("Date Revised");

		//WR-35484-MK0020.16
		masterData.validatePartNumberRelationInputFieldDisplayed("Part Number Filter");

		//WR-35484-MK0020.19
		administration.verifyButtonisDisplayed("Mass Update");

		//WR-35484-MK0020.24 & WR-35484-MK0020.25
		masterData.verifyItemTypeRadioGroup("Engineering");
		masterData.verifyItemTypeRadioGroup("Manufacturing");
		masterData.verifyItemTypeRadioGroup("Repair");
		masterData.verifyItemTypeRadioSelected("Engineering");

		//WR-35484-MK0020.17
		masterData.enterDataInPartNumberRelationInputField("Part Number Filter", nonexistentPartNumber);
		administration.enterDatainInputBox("Part Number Filter", nonexistentPartNumber);
		administration.verifyTableIsEmpty(partNumberGridId);
		masterData.enterDataInPartNumberRelationInputField("Part Number Filter", partialPartNumber);
		administration.enterDatainInputBox("Part Number Filter", partialPartNumber);
		administration.verifyTableContains("Part Number", partialPartNumber, partNumberGridId);
		masterData.enterDataInPartNumberRelationInputField("Part Number Filter", "");

		//WR-35484-MK0020.18
		administration.selectRowCheckboxInGrid(partNumberGridId, "Part Number", partNumber1);
		administration.selectRowCheckboxInGrid(partNumberGridId, "Part Number", partNumber2);
		administration.verifyRowIsSelected(partNumberGridId, "Part Number", partNumber1);
		administration.verifyRowIsSelected(partNumberGridId, "Part Number", partNumber2);
		
		//WR-35484-MK0020.20
		administration.changeSelectAllCheckboxInGrid(partNumberGridId, "false");
		clickOnButton("Mass Update");
		administration.clickonPopupButton("You must select at least one record to perform a Mass Update", "OK");
		
		//WR-35484-MK0020.31
		administration.verifyButtonIsNotDisplayed("//warehousepartnumber","New");
		administration.verifyButtonIsNotDisplayed("//warehousepartnumber","Delete");*/
		
		//WR-35484-MK0020.11
/*		selectFromSettingsDropDown("Change Business Unit");
		administration.clickOnExistingBusinessUnitRow("Business Unit","Submit","submitBU");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		setup.clickOnMixedCheckbox("Allow user to Query Local Business Unit data from the Master Business Unit");
		clickOnConfigurationButton("Save", "pageContent");
		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Warehouse");
		masterData.verifyCheckboxDefaultingtoFalse("Include Child BU");*/


		
		
		//TODO: WR-35484-MK0020.21 - Blocked: Need to know how to add a part number relation to a warehouse; couldn't find it in legacy app
		selectFromSettingsDropDown("Change Business Unit");
		administration.clickonLeftMostSideButton("gridContainerBU","Business Unit", "MBU");
		administration.clickOnExistingERP("gridContainerBU","Business Unit","ERP","submitBU","Submit");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Warehouse");
		accessControl.enterQueryDetails("Warehouse", warehouse);
		clickOnButton("Ok");
		clickOnTab("Part Number Relation");
		
//WR-35484-MK0020.21
		//masterData.verifyFormAsDepicted(); 

//WR-35484-MK0020.27
testStepInfo("WR-35484-MK0020.27");		
administration.clickOnExistingRow("Part Number", partNumber1, "wareHousePartNumberRelationGridContainer");	
moveToElement(massUpdate);
clickOnButton("Mass Update");
masterData.clickOnCheckbox("Date Code");
administration.clickOnpopupOkButton("Ok", "partNumberRelationMassUpdateModal");
administration.verifyCheckboxFieldValue("wareHousePartNumberRelationGridContainer","Part Number", partNumber1, "Trace By Date Code");

//WR-35484-MK0020.28
testStepInfo("WR-35484-MK0020.28");	
administration.clickOnExistingRow("Part Number", partNumber1, "wareHousePartNumberRelationGridContainer");	
moveToElement(massUpdate);
clickOnButton("Mass Update");
masterData.clickOnCheckbox("Trace Code");
administration.clickOnpopupOkButton("Ok", "partNumberRelationMassUpdateModal");
administration.verifyCheckboxFieldValue("wareHousePartNumberRelationGridContainer","Part Number", partNumber1, "Trace By Trace Code");

//WR-35484-MK0020.29
testStepInfo("WR-35484-MK0020.29");	
administration.clickOnExistingRow("Part Number", partNumber1, "wareHousePartNumberRelationGridContainer");	
moveToElement(massUpdate);
clickOnButton("Mass Update");
masterData.clickOnCheckbox("Heat Code");
administration.clickOnpopupOkButton("Ok", "partNumberRelationMassUpdateModal");
administration.verifyCheckboxFieldValue("wareHousePartNumberRelationGridContainer","Part Number", partNumber1, "Trace By Heat Code");

		
		//TODO: WR-35484-MK0020.22 - Blocked: Need to know how to add a part number relation to a warehouse; couldn't find it in legacy app
		//TODO: WR-35484-MK0020.23 - Blocked: Need to know how to add a part number relation to a warehouse; couldn't find it in legacy app
		
		
		
		//WR-35484-MK0020.15 - Out of Scope: References interfaces, which are OOS
	//WR-35484-MK0020.26 - Out of Scope per developer comments
		//TODO: WR-35484-MK0020.27 - Blocked: Currently failed in manual testing as of 12/3/18
		//TODO: WR-35484-MK0020.28 - Blocked: Currently failed in manual testing as of 12/3/18
		//TODO: WR-35484-MK0020.29 - Blocked: Currently failed in manual testing as of 12/3/18
		//TODO: WR-35484-MK0020.30 - Blocked: Currently failed in manual testing as of 12/3/18
		//TODO: WR-35484-MK0020.33 - Blocked: Required screen/field does not exist in web; possibly OOS?
		//TODO: WR-35484-MK0020.34 - Blocked: Required screen/field does not exist in web; possibly OOS?
		//TODO: WR-35484-MK0020.35 - Blocked: Required screen/field does not exist in web; possibly OOS?
		//WR-35484-MK0020.40 - Out of Scope: This requirement is for printing reports which is not ready yet.

		if(accessControl.testFailure || administration.testFailure || setup.testFailure) {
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
