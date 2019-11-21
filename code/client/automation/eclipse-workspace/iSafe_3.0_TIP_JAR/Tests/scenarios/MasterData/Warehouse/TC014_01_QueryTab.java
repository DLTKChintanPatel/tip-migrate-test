package scenarios.MasterData.Warehouse;


import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.MasterData;
import pages.ReceivingInspectionModule.ReceivingInspection;
import pages.Setup;

public class TC014_01_QueryTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	MasterData masterData;
	Setup setup;
	ReceivingInspection receivingInspection;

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
        receivingInspection = new ReceivingInspection(obj);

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
        int iteration = 1;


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
		clickOnConfigurationButton("Ok","print-view-container");
		boolean verifyLocationCodeisEmpty = verifyGridIsEmpty("gridListContainer");
		if (verifyLocationCodeisEmpty){
			clickOnTab("Query");
			accessControl.clickOnActiveCheckboxtoMakeInactive("Active");
			administration.enterDatainInputBox("Location Code", locationCode);
			clickOnConfigurationButton("Ok","print-view-container");
			verifyLocationCodeisEmpty = verifyGridIsEmpty("gridListContainer");
			if(!verifyLocationCodeisEmpty){
				administration.clickOnButtonTitle("Reactivate");
			}
		}
		masterData.createNewLocationCode(verifyLocationCodeisEmpty,"Location Code", locationCode,"Description", description);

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
        clickOnConfigurationButton("Cancel", "pageContent");
		//administration.verifyDivCheckboxState("Automatically Complete all Receivers associated with this Warehouse", "false");

		//WR-35484-MK0020.42
		testStepInfo("WR-35484-MK0020.42");
		clickOnTab("Query");
        setValueInSpecificField("print-view-container", "Warehouse", warehouse, false);
        clickOnConfigurationButton("Ok","print-view-container");
        if(verifyGridIsEmpty("masterDataWarehouseListGridData")) {
            clickOnTab("Query");
            setValueInSpecificField("print-view-container", "Warehouse", warehouse, false);
            receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", false);
            clickOnConfigurationButton("Ok","print-view-container");
            if(verifyGridIsEmpty("masterDataWarehouseListGridData")){
                iteration = 2;
            }else{
                administration.clickOnButtonTitle("Reactivate");
            }
        }
        for(int i=1; i<=iteration; i++) {
            clickOnConfigurationButton("New", "pageContent");
            administration.enterDatainInputBox("Warehouse", warehouse);
            administration.enterDatainInputBox("Country", country);
            clickOnConfigurationButton("Save", "pageContent");
        }
		administration.verifyDataisAlreadyCreated("Warehouse","A duplicate record exists. Please re-enter.","A duplicate inactive record already exists in the database. Please re-enter.", "Ok", warehouse);
		clickOnConfigurationButton("Cancel", "pageContent");

		//WR-35484-MK0020.05
		testStepInfo("WR-35484-MK0020.05");
		administration.clickOnTabs("Query"); 
		administration.enterDatainInputBox("Warehouse", warehouse);
		receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", true);
		masterData.clickOnButton("Ok");
		clickOnConfigurationButton("Delete", "pageContent");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");

		//WR-35484-MK0020.09
		testStepInfo("WR-35484-MK0020.09");
		administration.clickOnTabs("Query"); 
		administration.enterDatainInputBox("Warehouse", warehouse);
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", false);
		administration.verifycheckboxStateasFalse("Active");
		masterData.clickOnButton("Ok");

		//WR-35484-MK0020.06
		testStepInfo("WR-35484-MK0020.06");
		clickOnButton("Reactivate");
		administration.clickOnTabs("Query");
		administration.enterDatainInputBox("Warehouse", warehouse);
		receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", true);
		administration.verifycheckboxStateasTrue("Active");
		masterData.clickOnButton("Ok");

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

		administration.clickOnExistingRow("Warehouse", warehouse, "masterDataWarehouseListGridData");
		clickOnConfigurationButton("Delete", "pageContent");
		masterData.clickonPopupButton("Delete Record?", "No");

		//WR-35484-MK0020.32
		testStepInfo("WR-35484-MK0020.32");
		clickOnTab("Warehouse");
		administration.validateInputFieldDisplayedI1("Warehouse");
		administration.validateInputFieldDisplayedI1("Default location code");
		administration.validateInputFieldDisplayedI1("Country");
		administration.validateInputFieldDisplayedI1("Business Unit");
		administration.validateDivCheckboxDisplayedI1("Automate Inspection for Certified and Source Inspected Receivers");
		administration.validateDivCheckboxDisplayedI1("Automatically complete all receivers associated with this warehouse");
		administration.validateInputFieldDisplayedI1("Accept Location Code");
		administration.validateInputFieldDisplayedI1("Reject/RTV Location Code");
		administration.validateInputFieldDisplayedI1("MRB Location Code");
		administration.validateInputFieldDisplayedI1("Scrap Location Code");
		administration.validateInputFieldDisplayedI1("Scrap Reason Code");
		administration.validateInputFieldDisplayedI1("Reject/RTV Reason Code");
		administration.validateInputFieldDisplayedI1("DIT Reason Code");

		//WR-35484-MK0020.36
		testStepInfo("WR-35484-MK0020.36");
		masterData.clickOnWarehouseElipseIcon("Accept Location Code");
		administration.verifyFindFormPresent("locationQuery");
		clickOnConfigurationButton("Query", "locationQuery");
		administration.verifyFindFormData("locationQuery", "Location Code", locationCode);
		administration.clickOnExistingRow("Location Code", locationCode, "findLocationQueryResult");
		clickOnConfigurationButton("Ok", "findLocationQueryResult");
		administration.validateInputFieldContains("Accept Location Code", locationCode);

		//WR-35484-MK0020.37
        //TODO: These requirements should be tested in a master BU and NOT a child BU
//		testStepInfo("WR-35484-MK0020.37");
//		scrollToTop();
//		masterData.clickOnWarehouseElipseIcon("Default location code");
//		administration.verifyFindFormPresent("locationQuery");
//		clickOnConfigurationButton("Query", "locationQuery");
//		administration.verifyFindFormData("locationQuery", "Location Code", locationCode);
//		administration.clickOnExistingRow("Location Code", locationCode, "findLocationQueryResult");
//		clickOnConfigurationButton("Ok", "findLocationQueryResult");
//		administration.validateInputFieldContains("Default location code", locationCode);

		//WR-35484-MK0020.12
		//TODO: These requirements should be tested in a master BU and NOT a child BU
		//Steps: 
		//  1. Change BU to master if not already there
		//  2. WR-35484-MK0020.11: Go to Warehouse Query tab and make sure check box is there
		//  3. WR-35484-MK0020.12: Perform search with check box checked and ensure results include Child BU data

		//WR-35484-MK0020.14
		/*	testStepInfo("WR-35484-MK0020.14");
	//	 TODO: Unsure of the best way to include a step to check the part of the requirement that mentions the 
	//	 * Business Unit Setup "Interface" "Enable Warehouse Item Relation" checkbox needs to be checked for this page to display.

		administration.verifyTabMayPresentI1("Part Number Relation");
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
		  testStepInfo("WR-35484-MK0020.16");
		masterData.validatePartNumberRelationInputFieldDisplayed("Part Number Filter");

		//WR-35484-MK0020.19
		  testStepInfo("WR-35484-MK0020.19");
		administration.verifyButtonisDisplayed("Mass Update");

		//WR-35484-MK0020.24 & WR-35484-MK0020.25
		  testStepInfo("WR-35484-MK0020.24 & WR-35484-MK0020.25");
		masterData.verifyItemTypeRadioGroup("Engineering");
		masterData.verifyItemTypeRadioGroup("Manufacturing");
		masterData.verifyItemTypeRadioGroup("Repair");
		masterData.verifyItemTypeRadioSelected("Engineering");

		//WR-35484-MK0020.17
	 	testStepInfo("WR-35484-MK0020.17");
		masterData.enterDataInPartNumberRelationInputField("Part Number Filter", nonexistentPartNumber);
		administration.enterDatainInputBox("Part Number Filter", nonexistentPartNumber);
		administration.verifyTableIsEmpty(partNumberGridId);
		masterData.enterDataInPartNumberRelationInputField("Part Number Filter", partialPartNumber);
		administration.enterDatainInputBox("Part Number Filter", partialPartNumber);
		administration.verifyTableContains("Part Number", partialPartNumber, partNumberGridId);
		masterData.enterDataInPartNumberRelationInputField("Part Number Filter", "");

		//WR-35484-MK0020.18
		testStepInfo("WR-35484-MK0020.18");
		administration.selectRowCheckboxInGrid(partNumberGridId, "Part Number", partNumber1);
		administration.selectRowCheckboxInGrid(partNumberGridId, "Part Number", partNumber2);
		administration.verifyRowIsSelected(partNumberGridId, "Part Number", partNumber1);
		administration.verifyRowIsSelected(partNumberGridId, "Part Number", partNumber2);

		//WR-35484-MK0020.20
		testStepInfo("WR-35484-MK0020.20");
		administration.changeSelectAllCheckboxInGrid(partNumberGridId, "false");
		clickOnButton("Mass Update");
		administration.clickonPopupButton("You must select at least one record to perform a Mass Update", "OK");

		//WR-35484-MK0020.31
		testStepInfo("WR-35484-MK0020.31");
		administration.verifyButtonIsNotDisplayed("//warehousepartnumber","New");
		administration.verifyButtonIsNotDisplayed("//warehousepartnumber","Delete");

		//WR-35484-MK0020.11
		testStepInfo("WR-35484-MK0020.11");
		selectFromSettingsDropDown("Change Business Unit");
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
		masterData.verifyCheckboxDefaultingtoFalse("Include Child BU");

		//TODO: WR-35484-MK0020.21 - Blocked: Need to know how to add a part number relation to a warehouse; couldn't find it in legacy app
		testStepInfo("WR-35484-MK0020.21");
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
 testStepInfo("WR-35484-MK0020.21");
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
		 */
		if(accessControl.testFailure || administration.testFailure || setup.testFailure || masterData.testFailure || receivingInspection.testFailure) {
			this.testFailure = true;
		}
	}
}
