/***
 * [TQ-745][WR-VI-35484-0095.02] The Application shall present the 'Add Serials to an inspection' function when the 'Add Serials' is selected
 * [TQ-710][WR-VI-35484-0091.01] The Application shall disable the 'Receiving Inspection' RI Process Menu Item if the RI Module Menu Item Access -Process > Receiving Inspection Access Type is set to 'N'
 * [TQ-711][WR-VI-35484-0091.02] The Application shall allow the 'edit user' to edit the 'Receiving Inspection' RI Process Menu Item if the RI Module Menu Item Menu Item Access -Receiving InspectionAccess Type is set to 'E'
 * [TQ-744][WR-VI-35484-0095.01] The Application shall allow the user to manage the list of existing Serial Numbers via the 'Add Serials' function on the 'Set Inspection Parameters' window
 * [TQ-712][WR-VI-35484-0091.03] The Application shall allow View/Edit of a Started Inspections performed by other than the currently logged in User' is checked and the 'Started By' login ID matches the currently logged in user.
 * [TQ-713][WR-VI-35484-0091.04] The Application shall allow View/Edit of a Started Inspections performed by other than the currently logged in User' is checked and the 'Started By' login ID does not match the currently logged in user.
 * [TQ-743][WR-VI-35484-0094.60] The Application shall allow the edit user to be able to edit the 'Reinspection' checkbox
 * [TQ-742][WR-VI-35484-0094.59] The Application shall provide an editable checkbox with the label 'Reinspection' with a default ofnot checked
 * [TQ-740][WR-VI-35484-0094.10] The Application shall set the 'Site Code' dropdown to read only if the RI Parameters 'Site Code 'Lock' parameter is checked
 * [TQ-720][WR-VI-35484-0091.15] The Application Inspections Listing shall display a 'No Data' screen hint if no Inspection records are listed as a result of the query.
 * [TQ-721][WR-VI-35484-0091.17] The Application shall set focus on the first record in the list
 * [TQ-722][WR-VI-35484-0091.18] The Application shall provide the ability for the user to navigate the List
 * [TQ-739][WR-VI-35484-0094.09] The Application shall set the 'Supplier field to read only on the 'Set Inspection Parameters' screen
 * [TQ-723][WR-VI-35484-0091.19] The Application shall set the Header 'Receiver Number' and 'Quantity Received' fields based on the currently selected row
 * [TQ-724][WR-VI-35484-0093.01] The Application shall provide the ability to present the user with a 'Set Inspection Parameters' window as defined in the wireframe when the 'Initiate' function is selected and 'Inspection Status'='W' and the 'Inspection Origin'='R'
 * [TQ-729][WR-VI-35484-0093.08] The Application shall dynamically set the header of the 'Set Inspection Parameters' window to = '** First Article Inspection Required **' if the 'Inspection Type' = 'F'
 * [TQ-730][WR-VI-35484-0093.09] The Application shall dynamically set the header of the 'Set Inspection Parameters' window to = '** Standard Lot Inspection **' if the 'Inspection Type' = 'L'
 * [TQ-731][WR-VI-35484-0093.10] The Application shall dynamically set the header of the 'Set Inspection Parameters' window to = '** Periodic Inspection **' if the 'Inspection Type' = 'P'
 * [TQ-726][WR-VI-35484-0093.04] The Application shall present the 'Set Inspection Parameters' function to the user when the 'Initiate Function is selected as depicted in the Legacy Screen Show wireframeincluding the appropriate find forms
 * [TQ-728][WR-VI-35484-0093.07] The application shall provide a dropdown select of including 'F', 'L', 'P', and 'E' where the user can change from the default
 * [TQ-741][WR-VI-35484-0094.35] The Application shall display and not perform any Manufacturer validation if the RI Parameters Manufacturer validation field = 'O'
 * [TQ-732][WR-VI-35484-0093.11] The Application shall dynamically set the header of the 'Set Inspection Parameters' window to = '** Engineering Inspection **' if the 'Inspection Type' = 'E'
 * [TQ-733][WR-VI-35484-0093.12] The Application shall allow the user to cancel and close the 'Set Inspection Parameters' window
 * [TQ-727][WR-VI-35484-0093.06] The Application shall default the 'Inspection Type' field using the RI Parameter 'Default' Tab 'Default Inspection Type' value
 * [TQ-737][WR-VI-35484-0094.04] The Application shall check the Part Revision entered on the Part Revision field against the Item Master's Part Revision associated to the populated Part Number
 * [TQ-738][WR-VI-35484-0094.05] The Application shall not check the Part Revision entered on the Part Revision field if the RI Parameter'Check Part Number Revision Against Item Master only when its Part Revision is not Null'is not checked
 * [TQ-734][WR-VI-35484-0093.24] The Application shall not set the 'Manufacturer' field to equal the 'Supplier Number' value if the RI Parameters parameter Default the Manufacturer Field to the Value in the Supplier Field
 * [TQ-735][WR-VI-35484-0094.01] The Application shall populate the 'Part Revision' field on the 'Set Inspection Parameters' Part Revision field if populated on the associated Inspection
 * [TQ-736][WR-VI-35484-0094.03] The Application shall not allow edit (Type Over) of the 'Part Revision field if the RI Parameters parameter 'Allow type over of Part Revision' is not checked
 * [TQ-797][WR-VI-35484-0095.12] The Application shall allow the user to cancel and close the 'Add Serial Number to an Inspection' screenwithout selecting any Serial Numbers
 * [TQ-798][WR-VI-35484-0095.13] The Application shall provide the ability to add traceable elements to the Inspection using the 'Traceability' function on the 'Set Inspection Parameters' window
 * [TQ-801][WR-VI-35484-0095.15] The Application shall enable the 'Traceability' function on the 'Set Inspection Parameters' window if the Inspection is serialized, and one or more serial numbers have been assigned to the inspection
 * [TQ-806][WR-VI-35484-0095.16] The Application shall present the 'Serialized Traceability' style window to the user if the Inspection is serialized
 * [TQ-793][WR-VI-35484-0095.22] The Application shall prevent warn 'PREVENT-UM-0348' the user if Serial Numbers have not been recorded if the 'Trace By Serial Number' flag is selected on the Part Number
 * [TQ-790][WR-VI-35484-0095.04] The application shall present the user with 'Add Serial Numbers to an Inspection' screen with all Serial Number that have been previously transacted
 * [TQ-791][WR-VI-35484-0095.05] The Application shall not evaluate the Serial Number Part Number Combinations to check for duplicate inspections if the RI Parameter 'Allow User to Enter Duplicate Serial Number / Part Number Combinations' is set to 'N'
 * [TQ-846][WR-VI-35484-0097.01] The Application shall present the 'Identification' Tab as depicted on the Wireframe Legacy Mockup including find forms and spyglass information popups
 * [TQ-847][WR-VI-35484-0097.02] The Application shall present the 'Identification' Tab based on the UI Configuration in the RI Parameters for hidden fields and placement
 * [TQ-848][WR-VI-35484-0097.05] The Application shall set the 'Supplier field to read only on the 'Identification' Tab
 * [TQ-794][WR-VI-35484-0095.23] The Application shall prevent warn 'PREVENT-UM-0348' the user if Lot Codes have not been recorded if the 'Trace By Lot Code' flag is selected on the Part Number
 * [TQ-795][WR-VI-35484-0095.24] The Application shall prevent warn 'PREVENT-UM-0348' the user if Date Codes have not been recorded if the 'Trace By Date Code' flag is selected on the Part Number
 * [TQ-849][WR-VI-35484-0097.68] The application Program Code find form shall filter the 'Program Code' values returned based on the 'Project to Program Code relation' table as the only values returned, if the RI Parameters Code usage parameter
 * [TQ-850][WR-VI-35484-0097.69] The application Program Code find form shall not filter the 'Program Code' values returned based on the 'Project to Program Code relation' table as the only values returned, if the RI Parameters Code usage parameter
 * [TQ-792][WR-VI-35484-0095.06] The Application shall not evaluate the Serial Number Part Number Combinations to check for duplicate inspections if the RI Parameter 'Allow User to Enter Duplicate Serial Number / Part Number Combinations' is <> 'N
 * [TQ-796][WR-VI-35484-0095.25] The Application shall prevent warn 'PREVENT-UM-0348' the user if Heat Codes have not been recorded if the 'Trace By Heat Code' flag is selected on the Part Number
 * [TQ-802][WR-VI-35484-0095.28] The Application shall prevent warn 'SOFT-UM-0349' the user if Serial Numbers have not been recorded if the 'Trace By Serial Number' flag is selected on the Part Number
 * [TQ-803][WR-VI-35484-0095.29] The Application shall prevent warn 'SOFT-UM-0349' the user if Lot Codes have not been recorded if the 'Trace By Lot Code' flag is selected on the Part Number
 * [TQ-804][WR-VI-35484-0095.30] The Application shall prevent warn 'SOFT-UM-0349' the user if Date Codes have not been recorded if the 'Trace By Date Code' flag is selected on the Part Number
 * [TQ-805][WR-VI-35484-0095.31] The Application shall prevent warn 'SOFT-UM-0349' the user if Heat Codes have not been recorded if the 'Trace By Heat Code' flag is selected on the Part Number
 * [TQ-807][WR-VI-35484-0095.32] The Application shall cancel the RI Inspection Initiation and return the user to the 'Set Inspection Parameters' window when 'No' is selected on the 'SOFT-UM-0349' message
 * [TQ-860][WR-VI-35484-0097.77] The Application shall place a red * on the 'Project' field if the RI Parameter Project validation field = 'V' on the '
 * [TQ-861][WR-VI-35484-0097.78] The Application shall prevent warn 'PREVENT-UM-0060' if the 'Project' entered is not a valid active Project if the RI Parameters Project validation field = 'N'
 * [TQ-862][WR-VI-35484-0097.79] The Application shall prevent warn 'PREVENT-UM-0060' if the 'Project' entered is not a valid active Project if the RI Parameters Project validation field = 'V'
 * [TQ-851][WR-35484-MK1020.01] The application shall disable the RI > Process > Purchasing Detail menu item if the if the users RI Module Menu Item Access - Purchasing Detail Form is set to 'N'
 * [TQ-852][WR-35484-MK1020.02] The application shall allow the user to view the RI > Process > Purchasing Detail menu item if the if the users RI Module Menu Item Access - Purchasing Detail Form is set to 'V'
 * [TQ-853][WR-35484-MK1020.03] The application shall allow the user to edit the RI > Process > Purchasing Detail menu item if the if the users RI Module Menu Item Access - Purchasing Detail Form is set to 'E'
 * [TQ-854][WR-35484-MK1020.07] The Purchasing Detail screen shall place the user on the query tab on page load
 * [TQ-855][WR-35484-MK1020.53] The Purchasing Detail screen shall display a 'Shipments' tab as depicted on the 'PO Detail Shipments tab' legacy mockup located on the 'forms' tab of this document
 * [TQ-857][WR-VI-35484-0097.74] The Application shall display and not perform any Project validation if the IP Type Setup Project validation field = 'O'
 * [TQ-858][WR-VI-35484-0097.75] The Application shall set the 'Project' field to read-only if the RI Parameter 'Lock' is checked
 * [TQ-859][WR-VI-35484-0097.76] The Application shall allow the edit user to be able to edit the 'Project' field if the RI Parameter 'Lock' is not checked
 * [TQ-788][WR-VI-35484-0095.19] The Application shall create a Traceable Inspection, using a Traceable Result tab that presents the user with the Serial and /or Traceable elements listed by element and quantity based on the wireframe
 * [TQ-799][WR-VI-35484-0095.26] The Application shall cancel the RI Inspection Initiation and return the user to the 'Set Inspection Parameters' window when 'Ok' is selected on the 'PREVENT-UM-0348' message
 * [TQ-870][WR-VI-35484-0097.93] The Application shall soft warn 'SOFT-UM-0063' if the 'Contract' entered is not a valid active Contract if the RI Parameters Contract validation field = 'L'
 * [TQ-871][WR-VI-35484-0097.95] The Application shall accept the Contract field value when the 'Yes' function is selected on the 'SOFT-UM-0063' message
 * [TQ-925][WR-VI-35484-0097.03] The Application shall perform all 'RI Identification' Tab field validations' listed when the Inspection record is saved with a Status <> 'W'
 * [TQ-926][WR-VI-35484-0097.06] The Application shall set the 'Site Code' dropdown to read only if the RI Parameters 'Site Code 'Lock' parameter is checked
 * [TQ-927][WR-VI-35484-0097.07] The Application shall allow the user to select a Site Code value from the list of Site Codes associated to the Supplier field if the RI Parameters 'Site Code 'Lock' parameter is not checked
 * [TQ-867][WR-VI-35484-0097.89] The Application shall place a red * on the 'Contract' field if the RI Parameters Contract validation field = 'V'
 * [TQ-901][WR-VI-35484-0097.99] The Application shall place a red * on the PO Number, PO Release Number, PO Line Number fields RI Parameters PO Numbervalidation field = 'V'
 * [TQ-913]WR-VI-35484-0097.113] The Application shall place a red * on the Part Family function if the RI Parameters Part Familyvalidation field = 'V'
 * [TQ-928][WR-VI-35484-0097.08] The Application shall place a red * on the Supplier Number if the RI Parameter Supplier validation field = 'V'
 * [TQ-943][WR-VI-35484-0097.59] The Application shall place a red * on the 'Program Code' field if the RI Parameters Program Code validation field = 'V'
 * [TQ-949][WR-VI-35484-0097.29] The Application shall place a red * on the Manufacturer function RI Parameters Manufacturervalidation field = 'V'
 * [TQ-948][WR-VI-35484-0097.33] The Application shall soft warn 'SOFT-UM-0111' if the 'Manufacturer' entered is not a valid active Manufacturer if the RI Parameters Manufacturer validation field = 'L'
 * [TQ-950][WR-VI-35484-0097.30] The Application shall prevent warn 'PREVENT-UM-0110' if the 'Manufacturer ' entered is not a valid active Manufacturer if the RI Parameters Manufacturer validation field = 'N'
 * [TQ-952][WR-VI-35484-0097.31] The Application shall prevent warn 'PREVENT-UM-0110' if the 'Manufacturer' entered is not a valid active Manufacturer if the RI Parameters Manufacturer validation field = 'V'
 * [TQ-942][WR-VI-35484-0097.58] The Application shall display and not perform any Program Code validation if the RI Parameters Program Code validation field = 'O'
 * [TQ-944][WR-VI-35484-0097.60] The Application shall prevent warn 'PREVENT-UM-0056' if the 'Program Code' entered is not a valid active Program Code if the RI Parameters Program Code validation field = 'N'
 * [TQ-945][WR-VI-35484-0097.61] The Application shall prevent warn 'PREVENT-UM-0056' if the 'Program Code' entered is not a valid active Program Code if the RI Parameters Program Code validation field = 'V'
 * [TQ-863][WR-VI-35484-0097.81] The Application shall soft warn 'SOFT-UM-0061' if the 'Project' entered is not a valid active Project if the RI Parameters Project validation field = 'L'
 * [TQ-864][WR-VI-35484-0097.86] The Application shall set the 'Contract' field to read-only if the RI Parameter 'Lock' is checked
 * [TQ-866][WR-VI-35484-0097.88] The Application shall display and not perform any Contract validation if the RI Parameters Contract validation field = 'O'
 * [TQ-956][WR-VI-35484-0097.126] The Application shall populate the 'Part Revision' field on the 'Set Inspection Parameters' Part Revision field if populated on the associated Inspection
 * [TQ-957][WR-VI-35484-0097.127] The Application shall allow edit (Type Over) of the 'Part Revision field if the RI Parameters parameter 'Allow type over of Part Revision' is checked
 * [TQ-930][WR-VI-35484-0097.38] The Application shall display and not perform any Location Code validation if the RI Parameters Location Code validation field = 'O'
 * [TQ-931][WR-VI-35484-0097.39] The Application shall place a red * on the Location Code function if the RI Parameters Location Code validation field = 'V'
 * [TQ-932][WR-VI-35484-0097.40] The Application shall prevent warn 'PREVENT-UM-0066' if the 'Location Code ' entered is not a valid active Location Code if the RI Parameters Location Code validation field = 'N'
 * [TQ-933][WR-VI-35484-0097.41] The Application shall prevent warn 'PREVENT-UM-0066' if the 'Location Code' entered is not a valid active Location Code if the RI Parameters Location Code validation field = 'V'
 * [TQ-934][WR-VI-35484-0097.43] The Application shall soft warn 'SOFT-UM-0067' if the 'Location Code' entered is not a valid active Location Code if the RI Parameters Location Code validation field = 'L'
 * [TQ-935][WR-VI-35484-0097.45] The Application shall accept the Location Code field value when the 'Yes' function is selected on the 'SOFT-UM-0067'
 * [TQ-953][WR-VI-35484-0097.28] The Application shall display and not perform any Manufacturer validation if the RI Parameters Manufacturer validation field = 'O'
 * [TQ-961][WR-VI-35484-0097.129] The Application shall not check the Part Revision against the Item Master's Part Revision associated to the populated Part Number if the RI Parameter'Check Part Number Revision Against Item Master only when its Part...='N'
 */
package scenarios.ReceivingInspection;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.ReceivingInspectionModule.ReceivingInspection;
import pages.SupplierManagementModule.SupplierMaster;

public class Process extends ApplicationKeywords {
    BaseClass obj;
    Nonconformance nonConformance;
    AccessControl accessControl;
    Administration administration;
    ReceivingInspection receivingInspection;
    NC_Type_Setup ncTypeSetup;
    MasterData masterData;
    SupplierMaster supplierMaster;

    public Process(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-745][WR-VI-35484-0095.02] The Application shall present the 'Add Serials to an inspection' function when the 'Add Serials' is selected
     * [TQ-744][WR-VI-35484-0095.01] The Application shall allow the user to manage the list of existing Serial Numbers via the 'Add Serials' function on the 'Set Inspection Parameters' window
     * [TQ-743][WR-VI-35484-0094.60] The Application shall allow the edit user to be able to edit the 'Reinspection' checkbox
     * [TQ-742][WR-VI-35484-0094.59] The Application shall provide an editable checkbox with the label 'Reinspection' with a default ofnot checked
     * [TQ-740][WR-VI-35484-0094.10] The Application shall set the 'Site Code' dropdown to read only if the RI Parameters 'Site Code 'Lock' parameter is checked
     * [TQ-739][WR-VI-35484-0094.09] The Application shall set the 'Supplier field to read only on the 'Set Inspection Parameters' screen
     * [TQ-733][WR-VI-35484-0093.12] The Application shall allow the user to cancel and close the 'Set Inspection Parameters' window
     */
    public void wR_VI_35484_0095_02(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        receivingInspection = new ReceivingInspection(obj);

        String receiverNumber;

        //Start: [TQ-745][WR-VI-35484-0095.02]
        //Start: [TQ-744][WR-VI-35484-0095.01]
        //Start: [TQ-743][WR-VI-35484-0094.60]
        //Start: [TQ-742][WR-VI-35484-0094.59]
        //Start: [TQ-740][WR-VI-35484-0094.10]
        //Start: [TQ-739][WR-VI-35484-0094.09]
        //Start: [TQ-733][WR-VI-35484-0093.12]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Site Code", "lock");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");

        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate","pageContent");
        isSpecificFieldDisabled("Supplier","RIInitiationParentId", false);
        //End: [TQ-739][WR-VI-35484-0094.09]
        isSpecificFieldDisabled("Site Code","RIInitiationParentId", true);
        //End: [TQ-740][WR-VI-35484-0094.10]

        clickOnButton("Add Serials");
        isSpecificPopUpPresent("Add Serials to an Inspection", "riserialnumber");
        //End: [TQ-745][WR-VI-35484-0095.02]
        nonConformance.setValueInSpecificField("Starting serial number", "1", true);
        nonConformance.setValueInSpecificField("Ending Serial Number", "1", true);
        clickOnConfigurationButton("Add","riserialnumber");
        assertEquals(getGridColumnValue("RIAddRemoveSerialNumberGridContainer", "Serial Number"),"1","Add serial grid Serial Number column value should be 1");
        clickOnGridRow("RIAddRemoveSerialNumberGridContainer", null, true);
        clickOnConfigurationButton("Remove","riserialnumber");
        nonConformance.setValueInSpecificField("Starting serial number", "2", true);
        nonConformance.setValueInSpecificField("Ending Serial Number", "2", true);
        clickOnConfigurationButton("Add","riserialnumber");
        assertEquals(getGridColumnValue("RIAddRemoveSerialNumberGridContainer", "Serial Number"),"2","Add serial grid Serial Number column value should be 2");
        //End: [TQ-744][WR-VI-35484-0095.01]
        clickOnConfigurationButton("Cancel","riserialnumber");
        isSpecificCheckboxCheckedUnchecked("Re-Inspection", "RIInitiationParentId", false, false);
        //End: [TQ-742][WR-VI-35484-0094.59]
        nonConformance.verifySelectDeselectCheckbox("Re-Inspection", true, "RIInitiationParentId");
        isSpecificCheckboxCheckedUnchecked("Re-Inspection", "RIInitiationParentId", true, false);
        //End: [TQ-743][WR-VI-35484-0094.60]
        clickOnAccessControlButton("Cancel", "riinitiationmodal");
        receivingInspection.isSpecificPopUpNotVisibleInRIModule("Set Inspection Parameters", "riinitiationmodal", 5);
        //End: [TQ-733][WR-VI-35484-0093.12]

        //Revert back
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Site Code", "lock");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }
    }
    
    /***
	 * [TQ-710][WR-VI-35484-0091.01] The Application shall disable the 'Receiving Inspection' RI Process Menu Item if the RI Module Menu Item Access -Process > Receiving Inspection Access Type is set to 'N'
	 * [TQ-711][WR-VI-35484-0091.02] The Application shall allow the 'edit user' to edit the 'Receiving Inspection' RI Process Menu Item if the RI Module Menu Item Menu Item Access -Receiving InspectionAccess Type is set to 'E'
	 */	
	public void wR_VI_35484_0091_01() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonConformance =new Nonconformance(obj);
		administration = new Administration(obj);

        String loginId = getConfigProperty("UserName");
        String[] securityGroupList;

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Login Id");
        nonConformance.setValueInSpecificField("Login Id", loginId);
        nonConformance.clickOnAccessControlButton("Ok","reporting");
        isSpecificColumnPresent("accessControlLoginIdListGridContainer","Login Id");
        clickOnTab("Security Group List");
        isSpecificColumnPresent("loginIdSecurityGroupListGridContainer","Security Group");
        securityGroupList = getAllGridColumnValue("loginIdSecurityGroupListGridContainer", "Security Group");

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "RI", false, true);
        for (String securityGroup : securityGroupList) {
            clickOnTab("Menu Item Access");
            clickOnTab("Security Group List");
            filterGridColumn("Security Group", securityGroup);
            accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
            clickOnTab("Menu Item Access");
            nonConformance.selectDropdownMenu("N");
            clickOnButton("Default All", false);
            clickOnTab("Menu Item Access", false);
            clickOnAccessControlButton("Save","tab_identification");
            clickOnTab("Security Group List");
        }

		reLogin();
		administration.verifyACTabMayNotPresent("Receiving Inspection");
		
		// Enable RI menu
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "RI", false, true);
        for (String securityGroup : securityGroupList) {
            clickOnTab("Menu Item Access");
            clickOnTab("Security Group List");
            filterGridColumn("Security Group", securityGroup);
            accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
            clickOnTab("Menu Item Access");
            nonConformance.selectDropdownMenu("E");
            clickOnButton("Default All", false);
            clickOnTab("Menu Item Access", false);
            clickOnAccessControlButton("Save","tab_identification");
            clickOnTab("Security Group List");
        }

        reLogin();
        clickOnSideTab("Receiving Inspection");
		administration.verifyACTabMayPresent("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");

		if (accessControl.testFailure || administration.testFailure || nonConformance.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
	
	/***
     * [TQ-712][WR-VI-35484-0091.03] The Application shall allow View/Edit of a Started Inspections performed by other than the currently logged in User' is checked and the 'Started By' login ID matches the currently logged in user.
	 * [TQ-713][WR-VI-35484-0091.04] The Application shall allow View/Edit of a Started Inspections performed by other than the currently logged in User' is checked and the 'Started By' login ID does not match the currently logged in user.
     */
    public void wR_VI_35484_0091_03(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);

        String receiverNumber;

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");

        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate","pageContent");
        
        clickOnAccessControlButton("Ok", "riinitiationmodal");
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");        
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");

        clickOnTab("Identification");
        nonConformance.setValueInSpecificField("PO Number", "40");
        clickOnConfigurationButton("Save","pageContent");
        
        logout();
        login(getConfigProperty("secondUsername"), getConfigProperty("secondUserPassword"));
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");        
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        waitForLoadingSpinner();
        clickOnButton("Find");
        waitForLoadingSpinner();

        clickOnTab("Identification");
        nonConformance.setValueInSpecificField("PO Number", "20");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-720][WR-VI-35484-0091.15] The Application Inspections Listing shall display a 'No Data' screen hint if no Inspection records are listed as a result of the query.
	 * [TQ-721][WR-VI-35484-0091.17] The Application shall set focus on the first record in the list
	 * [TQ-722][WR-VI-35484-0091.18] The Application shall provide the ability for the user to navigate the List
     */
    public void wR_VI_35484_0091_15(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);

        String receiverNumber;
        receiverNumber = getConfigProperty("TestDataPrefix") + getRandomString(6);

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");
        receivingInspection.verifyTableIsEmptyReceivingInspectionListPage();
              
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Which is not blank");
        clickOnButton("Find");
        clickOnButton("Find");
        receivingInspection.iSExpectedRowSelectedInRIGrid("1");
        
        receivingInspection.clickOnReceivingInspectionGridRow("5");
        receivingInspection.iSExpectedRowSelectedInRIGrid("5");
        
        
        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }
    }
    /***
     * [TQ-729][WR-VI-35484-0093.08] The Application shall dynamically set the header of the 'Set Inspection Parameters' window to = '** First Article Inspection Required **' if the 'Inspection Type' = 'F'
     * [TQ-730][WR-VI-35484-0093.09] The Application shall dynamically set the header of the 'Set Inspection Parameters' window to = '** Standard Lot Inspection **' if the 'Inspection Type' = 'L'
     * [TQ-731][WR-VI-35484-0093.10] The Application shall dynamically set the header of the 'Set Inspection Parameters' window to = '** Periodic Inspection **' if the 'Inspection Type' = 'P'
     * [TQ-732][WR-VI-35484-0093.11] The Application shall dynamically set the header of the 'Set Inspection Parameters' window to = '** Engineering Inspection **' if the 'Inspection Type' = 'E'
     */
    public void wR_VI_35484_0093_08(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);

        String receiverNumber;
        String[] defaultInspectionTypeList = {"F - First Article", "L - Lot by Lot", "P - Periodic", "E - Engineering"};

        for (String defaultInspectionType : defaultInspectionTypeList){
            clickOnSideTab("Receiving Inspection");
            clickOnAccessControlTab("RI Parameters");
            clickOnTab("Default");
            selectDropDownValue("Default Inspection Type", defaultInspectionType, false, false, true);
            clickOnConfigurationButton("Save","pageContent");

            reLogin();
            clickOnSideTab("Receiving Inspection");
            clickOnAccessControlTab("Receiving Inspection Maintenance");
            clickOnConfigurationButton("New","pageContent");
            clickOnRadioButton("Receiving Inspection", true);
            clickOnConfigurationButton("Ok", "createRiModal");
            receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
            nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
            clickOnDots("Part Number");
            clickOnConfigurationButton("Query", "findPartNumberQuery");
            clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
            nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
            clickOnTab("Date Detail");
            nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
            nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
            clickOnConfigurationButton("Save","pageContent");

            clickOnSideTab("Receiving Inspection");
            clickOnAccessControlTab("Receiving Inspection");
            nonConformance.selectQueryOption("Receiver Number");
            nonConformance.selectQueryConditionOption("Equals");
            nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
            clickOnButton("Find");
            clickOnButton("Find");

            clickOnTab("Identification");
            clickOnConfigurationButton("Initiate","pageContent");
            switch (defaultInspectionType) {
                case "F - First Article":
                    receivingInspection.isPopupHeaderPresentInSetInspectionParametersPopup("**First Article Inspection Required**");
                    break;
                case "L - Lot by Lot":
                    receivingInspection.isPopupHeaderPresentInSetInspectionParametersPopup("**Standard Lot Inspection**");
                    break;
                case "P - Periodic":
                    receivingInspection.isPopupHeaderPresentInSetInspectionParametersPopup("**Periodic Inspection**");
                    break;
                case "E - Engineering":
                    receivingInspection.isPopupHeaderPresentInSetInspectionParametersPopup("**Engineering Inspection**");
            }
            clickOnAccessControlButton("Cancel", "riinitiationmodal");
        }

        //Revert back
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Default");
        selectDropDownValue("Default Inspection Type", "L - Lot by Lot", false);
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }
    }

    
    /***
     * [TQ-723][WR-VI-35484-0091.19] The Application shall set the Header 'Receiver Number' and 'Quantity Received' fields based on the currently selected row
     * [TQ-724][WR-VI-35484-0093.01] The Application shall provide the ability to present the user with a 'Set Inspection Parameters' window as defined in the wireframe when the 'Initiate' function is selected and 'Inspection Status'='W' and the 'Inspection Origin'='R'
     * [TQ-725][WR-VI-35484-0093.03] The Application shall disable the 'Initiate' function when the 'Inspection Status' <> 'W' for the selected Inspection
     */
    public void wR_VI_35484_0091_19(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);

        String receiverNumber;
        String lotQuantityNumber = "4";

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", lotQuantityNumber, false);
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");        
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");
        assertEquals(nonConformance.GetStatus("Receiver Number"), receiverNumber.toUpperCase(), "Expected Receiver Number is not matched with actual number.");
        assertEquals(nonConformance.GetStatus("Quantity Received"), lotQuantityNumber, "Expected Quantity Number is not matched with actual number.");
        
        clickOnTab("Identification");
        assertEquals(nonConformance.getTextFromInputField("Inspection Origin"), "R", "Expected Origin is not matched with actual one.");
        assertEquals(nonConformance.getTextFromInputField("Inspection Status"), "W", "Expected Status is not matched with actual one.");
        
        clickOnConfigurationButton("Initiate","pageContent");
        isSpecificPopUpPresent("Set Inspection Parameters", "riinitiationmodal");
        clickOnAccessControlButton("Ok", "riinitiationmodal"); 
        
        clickOnTab("Identification");
        assertNotEquals(nonConformance.getTextFromInputField("Inspection Status"), "W", "Expected Status is matched with actual one.");
        nonConformance.isButtonDisabled("Initiate");
        
        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-726][WR-VI-35484-0093.04] The Application shall present the 'Set Inspection Parameters' function to the user when the 'Initiate Function is selected as depicted in the Legacy Screen Show wireframeincluding the appropriate find forms
     * [TQ-728][WR-VI-35484-0093.07] The application shall provide a dropdown select of including 'F', 'L', 'P', and 'E' where the user can change from the default
     * [TQ-741][WR-VI-35484-0094.35] The Application shall display and not perform any Manufacturer validation if the RI Parameters Manufacturer validation field = 'O'
     */
    public void wR_VI_35484_0093_04(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);
        masterData = new MasterData(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String receiverNumber, partNumber;

        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnAccessControlButton("Ok", "itemMasterQuery");
        filterGridColumn("On Hold", "F");
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");


        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","check-circle-o");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","shield");
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Default");
        selectDropDownValue("Default Inspection Type", "F - First Article", false);
        assertEquals(getSelectedTextFromDropDown("Default Inspection Type"), "F - First Article", "'Default Inspection Type' current is not 'F - First Article'");
        selectDropDownValue("Default Inspection Type", "L - Lot by Lot", false);
        assertEquals(getSelectedTextFromDropDown("Default Inspection Type"), "L - Lot by Lot", "'Default Inspection Type' current is not 'L - Lot by Lot'");
        selectDropDownValue("Default Inspection Type", "P - Periodic", false);
        assertEquals(getSelectedTextFromDropDown("Default Inspection Type"), "P - Periodic", "'Default Inspection Type' current is not 'P - Periodic'");
        selectDropDownValue("Default Inspection Type", "E - Engineering", false);
        assertEquals(getSelectedTextFromDropDown("Default Inspection Type"), "E - Engineering", "'Default Inspection Type' current is not 'E - Engineering'");
        clickOnConfigurationButton("Cancel","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        receivingInspection.setValueIntoFindPartNumberPopUpInputFields("Part Number", partNumber, true);
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Started Inspection", true);
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        nonConformance.clickOnAccessControlButton("Find","queryFind");
        receivingInspection.getRINumber();

        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate","pageContent");
        isSpecificPopUpPresent("Set Inspection Parameters", "riinitiationmodal");
        nonConformance.clearSpecificInputField("Manufacturer", false);
        nonConformance.clickOnAccessControlButton("Ok","riinitiationmodal");

        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure || masterData.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-727][WR-VI-35484-0093.06] The Application shall default the 'Inspection Type' field using the RI Parameter 'Default' Tab 'Default Inspection Type' value
     * [TQ-737][WR-VI-35484-0094.04] The Application shall check the Part Revision entered on the Part Revision field against the Item Master's Part Revision associated to the populated Part Number
     * [TQ-738][WR-VI-35484-0094.05] The Application shall not check the Part Revision entered on the Part Revision field if the RI Parameter'Check Part Number Revision Against Item Master only when its Part Revision is not Null'is not checked
     */
    public void wR_VI_35484_0093_06(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);
        masterData = new MasterData(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String receiverNumber, defaultInspectionType, partNumber;
        String[] splittedInspectionType;

        //Start : [TQ-727][WR-VI-35484-0093.06]
        //Start : [TQ-737][WR-VI-35484-0094.04]
        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnAccessControlButton("Ok", "itemMasterQuery");
        filterGridColumn("On Hold", "F");
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");
        masterData.clickOnItemMasterListGridRow(partNumber, false);
        clickOnTab("Part Number");
        if(!masterData.getValueFromItemMasterInputField("Part Revision").equals("2")) {
            masterData.setValueIntoItemMasterInputField("Part Revision", "2");
            clickOnConfigurationButton("Save", "pageContent");
        }

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Default");
        defaultInspectionType = getSelectedTextFromDropDown("Default Inspection Type");
        splittedInspectionType = defaultInspectionType.split(" ");
        clickOnTab("Validation");
        selectDropDownValue("Check Part Number Revision Against Item Master Only When Its Part Revision is Not Null", "N", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        receivingInspection.setValueIntoFindPartNumberPopUpInputFields("Part Number", partNumber, true);
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        nonConformance.setValueInSpecificField("Part Revision", "3");
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Started Inspection", true);
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        nonConformance.clickOnAccessControlButton("Find","queryFind");
        receivingInspection.getRINumber();

        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate","pageContent");
        isSpecificPopUpPresent("Set Inspection Parameters", "riinitiationmodal");
        assertEquals(receivingInspection.getSelectedTextFromInspectionParametersPopupDropdown("Inspection Type"), splittedInspectionType[0], "Expected dropdown value for 'Inspection Type' is'"+splittedInspectionType[0]+"' but found '"+receivingInspection.getSelectedTextFromInspectionParametersPopupDropdown("Inspection Type")+"'");
        nonConformance.clickOnAccessControlButton("Cancel","riinitiationmodal");
        //End : [TQ-727][WR-VI-35484-0093.06]
        //End : [TQ-737][WR-VI-35484-0094.04]

        //Start : [TQ-738][WR-VI-35484-0094.05]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Validation");
        selectDropDownValue("Check Part Number Revision Against Item Master Only When Its Part Revision is Not Null", "M", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        receivingInspection.setValueIntoFindPartNumberPopUpInputFields("Part Number", partNumber, true);
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        nonConformance.setValueInSpecificField("Part Revision", "3");
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");
        nonConformance.iSSpecificPopUpMessageVisible("Part Revision does not match current Revision. Do you wish to continue?","riconfirmmodal");
        nonConformance.clickInWarningMessageButton("Yes", "riconfirmmodal");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Validation");
        selectDropDownValue("Check Part Number Revision Against Item Master Only When Its Part Revision is Not Null", "P", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        receivingInspection.setValueIntoFindPartNumberPopUpInputFields("Part Number", partNumber, true);
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        nonConformance.setValueInSpecificField("Part Revision", "3");
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");
        nonConformance.iSSpecificPopUpMessageVisible("Part Revision does not match current Revision.","riinspwarningmodal");
        nonConformance.clickInWarningMessageButton("Ok", "riinspwarningmodal");
        //End : [TQ-738][WR-VI-35484-0094.05]

        //Revert back 'Check Part Number Revision Against Item Master Only When Its Part Revision is Not Null' value to 'N'.
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Validation");
        selectDropDownValue("Check Part Number Revision Against Item Master Only When Its Part Revision is Not Null", "N", false);
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure || masterData.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-734][WR-VI-35484-0093.24] The Application shall not set the 'Manufacturer' field to equal the 'Supplier Number' value if the RI Parameters parameter Default the Manufacturer Field to the Value in the Supplier Field
     * [TQ-735][WR-VI-35484-0094.01] The Application shall populate the 'Part Revision' field on the 'Set Inspection Parameters' Part Revision field if populated on the associated Inspection
     * [TQ-736][WR-VI-35484-0094.03] The Application shall not allow edit (Type Over) of the 'Part Revision field if the RI Parameters parameter 'Allow type over of Part Revision' is not checked
     */
    public void wR_VI_35484_0093_24() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);
        masterData = new MasterData(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        String receiverNumber;
        String partNumber, partRevision;

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Default");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Default the Manufacturer Field to the Value in the Supplier Field on the 'Set Inspection Parameters' Screen", false);
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnTab("Query");
        nonConformance.clickOnQueryOkButton();
        masterData.clickOnItemMasterListGridRow("", true);
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");
        clickOnTab("Part Number");
        partRevision = nonConformance.getTextFromInputField("Part Revision");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New", "pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        nonConformance.setValueInSpecificField("Part Number", partNumber, false);
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30, "MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");

        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate", "pageContent");

        assertEquals(receivingInspection.getTextFromPopUpForRI("Part Revision"), partRevision, "Expected Popup Field value is not matched with actual one.");

        assertEquals(receivingInspection.getTextFromPopUpForRI("Manufacturer"), "", "Expected Popup Field value is not matched with actual one.");

        nonConformance.isReadOnly("partRevisionInitiation", "Part Revision");

        clickOnAccessControlButton("Ok", "riinitiationmodal");


        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-797][WR-VI-35484-0095.12] The Application shall allow the user to cancel and close the 'Add Serial Number to an Inspection' screenwithout selecting any Serial Numbers
     * [TQ-798][WR-VI-35484-0095.13] The Application shall provide the ability to add traceable elements to the Inspection using the 'Traceability' function on the 'Set Inspection Parameters' window
     * [TQ-801][WR-VI-35484-0095.15] The Application shall enable the 'Traceability' function on the 'Set Inspection Parameters' window if the Inspection is serialized, and one or more serial numbers have been assigned to the inspection
     * [TQ-806][WR-VI-35484-0095.16] The Application shall present the 'Serialized Traceability' style window to the user if the Inspection is serialized
     */
    public void wR_VI_35484_0095_12(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);
        masterData = new MasterData(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String receiverNumber, partNumber;

        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnAccessControlButton("Ok", "itemMasterQuery");
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");
        masterData.clickOnItemMasterListGridRow("",true);
        clickOnTab("Part Number");
        nonConformance.verifySelectDeselectCheckbox("Serial Number", true);
        clickOnConfigurationButton("Save","navBar");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Validation");
        selectDropDownValue("Check Part Number Revision Against Item Master Only When Its Part Revision is Not Null", "P", false);
        clickOnConfigurationButton("Save","pageContent");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Comments Required When Editing RI Maintenance", false);

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        receivingInspection.setValueIntoFindPartNumberPopUpInputFields("Part Number", partNumber, true);
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Started Inspection", true);
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        nonConformance.clickOnAccessControlButton("Find","queryFind");
        receivingInspection.getRINumber();

        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate","pageContent");
        isSpecificPopUpPresent("Set Inspection Parameters", "riinitiationmodal");
        nonConformance.clickOnAccessControlButton("Add Serials","riinitiationmodal");
        clickOnConfigurationButton("Cancel","riserialnumber");
        isSpecificPopUpPresent("Set Inspection Parameters", "riinitiationmodal");
        nonConformance.clickOnAccessControlButton("Traceability", "riinitiationmodal");
        isSpecificPopUpPresent("Traceable Element Entry", "riTraceabilityModal");
        nonConformance.clickOnAccessControlButton("Cancel","riTraceabilityModal");
        nonConformance.clickOnAccessControlButton("Cancel","riinitiationmodal");

        //Revert back settings
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Validation");
        selectDropDownValue("Check Part Number Revision Against Item Master Only When Its Part Revision is Not Null", "N", false);
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure || masterData.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-793][WR-VI-35484-0095.22] The Application shall prevent warn 'PREVENT-UM-0348' the user if Serial Numbers have not been recorded if the 'Trace By Serial Number' flag is selected on the Part Number
     * [TQ-794][WR-VI-35484-0095.23] The Application shall prevent warn 'PREVENT-UM-0348' the user if Lot Codes have not been recorded if the 'Trace By Lot Code' flag is selected on the Part Number
     * [TQ-795][WR-VI-35484-0095.24] The Application shall prevent warn 'PREVENT-UM-0348' the user if Date Codes have not been recorded if the 'Trace By Date Code' flag is selected on the Part Number
     * [TQ-796][WR-VI-35484-0095.25] The Application shall prevent warn 'PREVENT-UM-0348' the user if Heat Codes have not been recorded if the 'Trace By Heat Code' flag is selected on the Part Number
     * [TQ-802][WR-VI-35484-0095.28] The Application shall prevent warn 'SOFT-UM-0349' the user if Serial Numbers have not been recorded if the 'Trace By Serial Number' flag is selected on the Part Number
     * [TQ-803][WR-VI-35484-0095.29] The Application shall prevent warn 'SOFT-UM-0349' the user if Lot Codes have not been recorded if the 'Trace By Lot Code' flag is selected on the Part Number
     * [TQ-804][WR-VI-35484-0095.30] The Application shall prevent warn 'SOFT-UM-0349' the user if Date Codes have not been recorded if the 'Trace By Date Code' flag is selected on the Part Number
     * [TQ-805][WR-VI-35484-0095.31] The Application shall prevent warn 'SOFT-UM-0349' the user if Heat Codes have not been recorded if the 'Trace By Heat Code' flag is selected on the Part Number
     * [TQ-807][WR-VI-35484-0095.32] The Application shall cancel the RI Inspection Initiation and return the user to the 'Set Inspection Parameters' window when 'No' is selected on the 'SOFT-UM-0349' message
     * [TQ-799][WR-VI-35484-0095.26] The Application shall cancel the RI Inspection Initiation and return the user to the 'Set Inspection Parameters' window when 'Ok' is selected on the 'PREVENT-UM-0348' message
     */
    public void wR_VI_35484_0095_22() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        receivingInspection = new ReceivingInspection(obj);
        masterData = new MasterData(obj);

        String partNumber;
        String receiverNumber;
        String[] invokeTraceabilityControlItems = {"P", "M"};
        String[] traceByCheckboxItemList= {"Serial Number", "Lot Code", "Date Code", "Heat Code"};

        //Start: [TQ-793][WR-VI-35484-0095.22]
        //Start: [TQ-794][WR-VI-35484-0095.23]
        //Start: [TQ-795][WR-VI-35484-0095.24]
        //Start: [TQ-796][WR-VI-35484-0095.25]
        //Start: [TQ-802][WR-VI-35484-0095.28]
        //Start: [TQ-803][WR-VI-35484-0095.29]
        //Start: [TQ-804][WR-VI-35484-0095.30]
        //Start: [TQ-805][WR-VI-35484-0095.31]
        //Start: [TQ-807][WR-VI-35484-0095.32]
        //Start: [TQ-799][WR-VI-35484-0095.26]

        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnAccessControlButton("Ok", "itemMasterQuery");
        filterGridColumn("On Hold", "F");
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");
        masterData.clickOnItemMasterListGridRow(partNumber, false);

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New", "pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        receivingInspection.setValueIntoFindPartNumberPopUpInputFields("Part Number", partNumber, true);
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        nonConformance.setValueInSpecificField("Part Revision", "3");
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save", "pageContent");

        for(String invokeTraceabilityControlItem : invokeTraceabilityControlItems) {
            clickOnSideTab("Receiving Inspection");
            clickOnAccessControlTab("RI Parameters");
            clickOnTab("Validation");
            selectDropDownValue("Invoke Traceability Control in Receiving Inspection", invokeTraceabilityControlItem, false);
            clickOnConfigurationButton("Save", "pageContent");

            for (String traceByCheckboxItem : traceByCheckboxItemList) {
                clickOnSideTab("Master Data");
                clickOnAccessControlTab("Item Master");
                clickOnAccessControlButton("Ok", "itemMasterQuery");
                filterGridColumn("On Hold", "F");
                partNumber = masterData.getItemMasterListGridColumnValue("Part Number");
                masterData.clickOnItemMasterListGridRow(partNumber, false);
                clickOnTab("Part Number");

                for (String traceByCheckbox : traceByCheckboxItemList) {
                    if (traceByCheckbox.equals(traceByCheckboxItem)) {
                        nonConformance.verifySelectDeselectCheckbox(traceByCheckbox, true);
                    } else {
                        nonConformance.verifySelectDeselectCheckbox(traceByCheckbox, false);
                    }
                }
                clickOnConfigurationButton("Save", "pageContent");

                clickOnSideTab("Receiving Inspection");
                clickOnAccessControlTab("Receiving Inspection");
                nonConformance.selectQueryOption("Receiver Number");
                nonConformance.selectQueryConditionOption("Equals");
                nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
                clickOnButton("Find");
                clickOnButton("Find");

                clickOnTab("Identification");
                clickOnConfigurationButton("Initiate", "pageContent");

                clickOnButton("Traceability");
                clickOnConfigurationButton("New", "pageContent");

                setValueIntoGridColumnFirstRow("RIAddRemoveTraceabilityGridContainer", "Quantity", "1");

                clickOnAccessControlButton("Ok", "riTraceabilityModal");

                switch(invokeTraceabilityControlItem){
                    case "P":
                        nonConformance.iSSpecificPopUpMessageVisible("The Part Number Associated to the Inspection requires Traceable Elements (" + traceByCheckboxItem + ") that have not been provided. Please add the required Traceable Elements", "modal-content ng-scope", true);
                        clickOnConfigurationButton("Ok", "modal-content ng-scope", true);
                        break;
                    case "M":
                        nonConformance.iSSpecificPopUpMessageVisible("The Part Number Associated to the Inspection requires Traceable Elements (" + traceByCheckboxItem + ") that have not been provided. Do you wish to continue?", "modal-content ng-scope", true);
                        clickOnConfigurationButton("No", "modal-content ng-scope", true);
                        clickOnAccessControlButton("Cancel", "riTraceabilityModal");
                        break;
                }
                clickOnAccessControlButton("Cancel", "riinitiationmodal");
            }
        }
        //End: [TQ-793][WR-VI-35484-0095.22]
        //End: [TQ-794][WR-VI-35484-0095.23]
        //End: [TQ-795][WR-VI-35484-0095.24]
        //End: [TQ-796][WR-VI-35484-0095.25]
        //End: [TQ-802][WR-VI-35484-0095.28]
        //End: [TQ-803][WR-VI-35484-0095.29]
        //End: [TQ-804][WR-VI-35484-0095.30]
        //End: [TQ-805][WR-VI-35484-0095.31]
        //End: [TQ-807][WR-VI-35484-0095.32]
        //End: [TQ-799][WR-VI-35484-0095.26]

        //Revert back
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Validation");
        selectDropDownValue("Invoke Traceability Control in Receiving Inspection", "N", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnAccessControlButton("Ok", "itemMasterQuery");
        filterGridColumn("On Hold", "F");
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");
        masterData.clickOnItemMasterListGridRow(partNumber, false);
        clickOnTab("Part Number");

        for (String traceByCheckbox : traceByCheckboxItemList) {
            nonConformance.verifySelectDeselectCheckbox(traceByCheckbox, false);
        }
        clickOnConfigurationButton("Save", "pageContent");

        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure || ncTypeSetup.testFailure || masterData.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-790][WR-VI-35484-0095.04] The application shall present the user with 'Add Serial Numbers to an Inspection' screen with all Serial Number that have been previously transacted
     * [TQ-791][WR-VI-35484-0095.05] The Application shall not evaluate the Serial Number Part Number Combinations to check for duplicate inspections if the RI Parameter 'Allow User to Enter Duplicate Serial Number / Part Number Combinations' is set to 'N'
     */
    public void wR_VI_35484_0095_04(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);
        masterData = new MasterData(obj);
        String receiverNumber;
        String partNumber;
        String lotQuantity = "1";
        String[] serialNumbers;

        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnAccessControlButton("Ok", "itemMasterQuery");
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Validation");
        selectDropDownValue("Allow User to Enter Duplicate Serial Number / Part Number Combinations", "N", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        nonConformance.setValueInSpecificField("Part Number", partNumber, false);
        nonConformance.setValueInSpecificField("Lot Quantity", lotQuantity, false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");
        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate","pageContent");
        clickOnButton("Add Serials");
        /* Start: [TQ-790][WR-VI-35484-0095.04] */
        assertEquals(receivingInspection.getValueFromAddSerialsToAnInspectionPopUp("Part Number"), partNumber, "Expected Popup Field value is not matched with actual one.");
        assertEquals(receivingInspection.getValueFromAddSerialsToAnInspectionPopUp("Lot Qty"), lotQuantity, "Expected Popup Field value is not matched with actual one.");
        /* End: [TQ-790][WR-VI-35484-0095.04] */
        /* Start: [TQ-791][WR-VI-35484-0095.05] */
        nonConformance.setValueInSpecificField("Starting serial number", lotQuantity, true);
        nonConformance.setValueInSpecificField("Ending Serial Number", lotQuantity, true);
        clickOnConfigurationButton("Add","riserialnumber");
        nonConformance.setValueInSpecificField("Starting serial number", lotQuantity, true);
        nonConformance.setValueInSpecificField("Ending Serial Number", lotQuantity, true);
        clickOnConfigurationButton("Add","riserialnumber");
        serialNumbers = getAllGridColumnValue("RIAddRemoveSerialNumberGridContainer", "Serial Number");
        assertEquals(Integer.toString(serialNumbers.length), "2","The Application should not evaluate the Serial Number Part Number Combinations to check for duplicate inspections.");
        /* End: [TQ-791][WR-VI-35484-0095.05] */
        clickOnConfigurationButton("Cancel","riserialnumber");
        clickOnAccessControlButton("Cancel", "riinitiationmodal");

        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure || masterData.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-846][WR-VI-35484-0097.01] The Application shall present the 'Identification' Tab as depicted on the Wireframe Legacy Mockup including find forms and spyglass information popups
     * [TQ-847][WR-VI-35484-0097.02] The Application shall present the 'Identification' Tab based on the UI Configuration in the RI Parameters for hidden fields and placement
     * [TQ-848][WR-VI-35484-0097.05] The Application shall set the 'Supplier field to read only on the 'Identification' Tab
     */
    public void wR_VI_35484_0097_01(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        receivingInspection = new ReceivingInspection(obj);

        String receiverNumber;
        String[] uiConfigCriticalLabelList, ncModuleCriticalLabelList;
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        uiConfigCriticalLabelList = ncTypeSetup.listOfVisibleLabelsUIConfiguration("CriticalView");
                
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");        
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Which is not blank");
        clickOnButton("Find");
        clickOnButton("Find");
        receivingInspection.iSExpectedRowSelectedInRIGrid("1");
        waitForLoadingSpinner();
        
        receivingInspection.clickOnReceivingInspectionGridRow("5");
        receivingInspection.iSExpectedRowSelectedInRIGrid("5");
        waitForLoadingSpinner();

        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");        
        clickOnButton("Find");
        clickOnTab("Identification");
        ncModuleCriticalLabelList = ncTypeSetup.listOfVisibleLabelsNCModule("CriticalView");
        
        ncTypeSetup.verifyVisibleListsFromTwoString(uiConfigCriticalLabelList, ncModuleCriticalLabelList);
        
        clickOnConfigurationButton("Initiate","pageContent");
        isSpecificPopUpPresent("Set Inspection Parameters", "riinitiationmodal");
        clickOnAccessControlButton("Ok", "riinitiationmodal"); 
        
        clickOnTab("Identification");
        assertNotEquals(nonConformance.getTextFromInputField("Inspection Status"), "W", "Expected Status is matched with actual one.");
        nonConformance.isReadOnly("supplier", "Supplier");
        
        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-792][WR-VI-35484-0095.06] The Application shall not evaluate the Serial Number Part Number Combinations to check for duplicate inspections if the RI Parameter 'Allow User to Enter Duplicate Serial Number / Part Number Combinations' is <> 'N
     */
    public void wR_VI_35484_0095_06(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);
        masterData = new MasterData(obj);
        String receiverNumber;
        String partNumber;
        String lotQuantity = "1";
        String[] serialNumbers;

        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnAccessControlButton("Ok", "itemMasterQuery");
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Validation");
        selectDropDownValue("Allow User to Enter Duplicate Serial Number / Part Number Combinations", "M", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        nonConformance.setValueInSpecificField("Part Number", partNumber, false);
        nonConformance.setValueInSpecificField("Lot Quantity", lotQuantity, false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");
        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate","pageContent");
        clickOnButton("Add Serials");
        nonConformance.setValueInSpecificField("Starting serial number", lotQuantity, true);
        nonConformance.setValueInSpecificField("Ending Serial Number", lotQuantity, true);
        clickOnConfigurationButton("Add","riserialnumber");
        nonConformance.setValueInSpecificField("Starting serial number", lotQuantity, true);
        nonConformance.setValueInSpecificField("Ending Serial Number", lotQuantity, true);
        clickOnConfigurationButton("Add","riserialnumber");
        serialNumbers = getAllGridColumnValue("RIAddRemoveSerialNumberGridContainer", "Serial Number");
        assertEquals(Integer.toString(serialNumbers.length), "2","The Application should not evaluate the Serial Number Part Number Combinations to check for duplicate inspections.");
        clickOnConfigurationButton("Cancel","riserialnumber");
        clickOnAccessControlButton("Cancel", "riinitiationmodal");

        //Revert back settings
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Validation");
        selectDropDownValue("Allow User to Enter Duplicate Serial Number / Part Number Combinations", "N", false);
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure || masterData.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-809][WR-VI-35484-0096.01] The Application shall evaluate the RI Parameters parameter 'Display RI History, NC History, or Both for Begin / Continue / and Edit Completed Inspection Menu Items' and do not display any modal history window, if the parameter = 'N'
     * [TQ-810][WR-VI-35484-0096.02] The Application shall present the user with a RI History window only if the RI Parameters parameter 'Display RI History,NC History,or Both for Begin/Continue/and Edit Completed Inspection Menu Items', if the parameter = 'R'
     * [TQ-813][WR-VI-35484-0096.03] The Application shall present the user with a NC History window only if the RI Parameters parameter 'Display RI History,NC History,or Both for Begin/Continue/ and Edit Completed Inspection Menu Items', if the parameter='C'
     * [TQ-814][WR-VI-35484-0096.04] The Application shall present the user with a RI / NC History window if the RI Parameters parameter 'Display RI History, NC History, or Both for Begin / Continue / and Edit Completed Inspection Menu Items', if the parameter='B'
     */
    public void wR_VI_35484_0096_01(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        String receiverNumber;
        String partNumber;
        String lotQuantity = "1";
        String[] options = {"N - None", "C - NC", "R - RI", "B - Both"};

        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnAccessControlButton("Ok", "itemMasterQuery");
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");

        for(String option: options){
            clickOnSideTab("Receiving Inspection");
            clickOnAccessControlTab("RI Parameters");
            selectDropDownValue("Display RI History, NC History, or both for Begin / Continue and Edit Completed Inspection Menu Items", option, false);
            clickOnConfigurationButton("Save", "pageContent");
            reLogin();

            clickOnSideTab("Receiving Inspection");
            clickOnAccessControlTab("Receiving Inspection Maintenance");
            clickOnConfigurationButton("New", "pageContent");
            clickOnRadioButton("Receiving Inspection", true);
            clickOnConfigurationButton("Ok", "createRiModal");
            receiverNumber = getConfigProperty("TestDataPrefix") + getRandomString(6);
            nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
            nonConformance.setValueInSpecificField("Part Number", partNumber, false);
            nonConformance.setValueInSpecificField("Lot Quantity", lotQuantity, false);
            clickOnTab("Date Detail");
            nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
            nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
            clickOnConfigurationButton("Save", "pageContent");

            clickOnSideTab("Receiving Inspection");
            clickOnAccessControlTab("Receiving Inspection");
            nonConformance.selectQueryOption("Receiver Number");
            nonConformance.selectQueryConditionOption("Equals");
            nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
            clickOnButton("Find");
            clickOnButton("Find");
            clickOnTab("Identification");
            clickOnConfigurationButton("Initiate", "pageContent");
            clickOnAccessControlButton("Ok", "riinitiationmodal");
            /* Start: [TQ-809][WR-VI-35484-0096.01] */
            if(option.equals("N - None")) {
                isSpecificColumnPresent("receivingInspectionCriteriaGridContainer", "Criteria Code");
            }
            /* End: [TQ-809][WR-VI-35484-0096.01] */
            /* Start: [TQ-813][WR-VI-35484-0096.03] */
            else if(option.equals("C - NC")){
                isSpecificColumnPresent("RiNcHistoryListGridContainer", "NC Number");
                clickOnAccessControlButton("Ok", "riNcHistoryModal");
            }
            /* End: [TQ-813][WR-VI-35484-0096.03] */
            /* Start: [TQ-810][WR-VI-35484-0096.02] */
            else if(option.equals("R - RI")){
                isSpecificColumnPresent("RIHistoryListGridContainer", "Inspection Type");
                clickOnAccessControlButton("Ok", "riNcHistoryModal");
            }
            /* End: [TQ-810][WR-VI-35484-0096.02] */
            /* Start: [TQ-814][WR-VI-35484-0096.04] */
            else if(option.equals("B - Both")){
                isSpecificColumnPresent("RIHistoryListGridContainer", "Inspection Type");
                isSpecificColumnPresent("RiNcHistoryListGridContainer", "NC Number");
                clickOnAccessControlButton("Ok", "riNcHistoryModal");
            }
            /* End: [TQ-814][WR-VI-35484-0096.04] */
        }

        /* Revert back RI Parameters settings*/
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        selectDropDownValue("Display RI History, NC History, or both for Begin / Continue and Edit Completed Inspection Menu Items", "N - None", false);
        clickOnConfigurationButton("Save", "pageContent");

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure) {
            this.testFailure = true;
        }
    }
    
    /***
     * [TQ-849][WR-VI-35484-0097.68] The application Program Code find form shall filter the 'Program Code' values returned based on the 'Project to Program Code relation' table as the only values returned, if the RI Parameters Code usage parameter
     * [TQ-850][WR-VI-35484-0097.69] The application Program Code find form shall not filter the 'Program Code' values returned based on the 'Project to Program Code relation' table as the only values returned, if the RI Parameters Code usage parameter
     * 
     */
    public void wR_VI_35484_0097_68(){
        obj.driver = driver;
        accessControl = new AccessControl(obj);
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        receivingInspection = new ReceivingInspection(obj);

        String receiverNumber;
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");        
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Project to Program Relation");
        nonConformance.setValueInSpecificField("Project", "Testing", false);
        clickOnAccessControlButton("Ok","pageContent");
        clickOnTab("Program Code Relation");        
        accessControl.deleteAllItemsFromTable();
        waitForLoadingSpinner();
        accessControl.insertCodeRelationRow("ENOSIS_TEST01");        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Code Usage");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Use Project to Program Code Relation", true);        
        clickOnTab("UI Configuration");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Program Code", "shield");
        clickOnConfigurationButton("Save","pageContent");
                        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");        
        clickOnButton("Find");
        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate","pageContent");
        isSpecificPopUpPresent("Set Inspection Parameters", "riinitiationmodal");
        clickOnAccessControlButton("Ok", "riinitiationmodal"); 
        
        clickOnTab("Identification");
        assertNotEquals(nonConformance.getTextFromInputField("Inspection Status"), "W", "Expected Status is matched with actual one.");
        nonConformance.setValueInSpecificField("Project", "TESTING", false);
        nonConformance.setValueInSpecificField("Program Code", "ENOSIS_TEST02", false);
        clickOnConfigurationButton("Save","pageContent");
        
        nonConformance.iSSpecificPopUpMessageVisible("Please enter a valid Program Code before continuing","riinspwarningmodal");
        nonConformance.clickInWarningMessageButton("Ok", "riinspwarningmodal");
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");        
        clickOnButton("Find");
        clickOnTab("Identification");
        
        nonConformance.setValueInSpecificField("Project", "TESTING", false);
        nonConformance.setValueInSpecificField("Program Code", "ENOSIS_TEST01", false);
        clickOnConfigurationButton("Save","pageContent");
        
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Code Usage");
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Use Project to Program Code Relation", false);        
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Program Code", "shield");
        clickOnConfigurationButton("Save","pageContent");        
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");        
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");        
        clickOnButton("Find");
        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate","pageContent");
        isSpecificPopUpPresent("Set Inspection Parameters", "riinitiationmodal");
        clickOnAccessControlButton("Ok", "riinitiationmodal"); 
//        By default the history popup module will be selected to N in Activation tab. (11-09-2019) need to delete once the prerequisite is created for RI
//        clickOnAccessControlButton("Ok", "riNcHistoryModal");
        
        clickOnTab("Identification");
        assertNotEquals(nonConformance.getTextFromInputField("Inspection Status"), "W", "Expected Status is matched with actual one.");
        nonConformance.setValueInSpecificField("Project", "TESTING", false);
        nonConformance.setValueInSpecificField("Program Code", "ENOSIS_TEST02", false);
        clickOnConfigurationButton("Save","pageContent");
        
        
        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-851][WR-35484-MK1020.01] The application shall disable the RI > Process > Purchasing Detail menu item if the if the users RI Module Menu Item Access - Purchasing Detail Form is set to 'N'
     * [TQ-852][WR-35484-MK1020.02] The application shall allow the user to view the RI > Process > Purchasing Detail menu item if the if the users RI Module Menu Item Access - Purchasing Detail Form is set to 'V'
     * [TQ-853][WR-35484-MK1020.03] The application shall allow the user to edit the RI > Process > Purchasing Detail menu item if the if the users RI Module Menu Item Access - Purchasing Detail Form is set to 'E'
     * [TQ-854][WR-35484-MK1020.07] The Purchasing Detail screen shall place the user on the query tab on page load
     * [TQ-855][WR-35484-MK1020.53] The Purchasing Detail screen shall display a 'Shipments' tab as depicted on the 'PO Detail Shipments tab' legacy mockup located on the 'forms' tab of this document
     */
    public void wR_35484_MK1020_01(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        administration = new Administration(obj);
        accessControl = new AccessControl(obj);
        String[] securityGroups;
        String[] options = {"N", "V", "E"};

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Login Id");
        nonConformance.setValueInSpecificField("Login Id", getConfigProperty("UserName"));
        nonConformance.clickOnAccessControlButton("Ok","reporting");
        clickOnTab("Security Group List");
        securityGroups = getAllGridColumnValue("loginIdSecurityGroupListGridContainer", "Security Group");

        for(String option : options) {
            clickOnSideTab("Access Control");
            clickOnAccessControlTab("Menu Item Access");
            selectDropDownValue("Module", "RI", false, true);
            for (String securityGroup : securityGroups) {
                clickOnTab("Menu Item Access");
                clickOnTab("Security Group List");
                filterGridColumn("Security Group", securityGroup);
                accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
                clickOnTab("Menu Item Access");
                administration.clickonMenuItemAccessDropdownIcon("Access Type", "Purchasing Detail", "tab_identification", "Form");
                administration.clickonMenuItemAccessDropdownOption("Access Type", option);
                administration.scrollUpMenuItemAccess();
                clickOnTab("Menu Item Access", false);
                clickOnAccessControlButton("Save", "tab_identification");
                clickOnTab("Security Group List");
            }
            reLogin();

            if(option.equals("N")) {
                clickOnSideTab("Receiving Inspection");
                /*Start: [TQ-851][WR-35484-MK1020.01]*/
                administration.verifyACTabMayNotPresent("Purchasing Detail");
                /*End: [TQ-851][WR-35484-MK1020.01]*/
                clickOnAccessControlTab("RI Parameters");
            }
            else {
                clickOnSideTab("Receiving Inspection");
                /* Start: [TQ-852][WR-35484-MK1020.02][TQ-853][WR-35484-MK1020.03] */
                administration.verifyACTabMayPresent("Purchasing Detail");
                /* End: [TQ-852][WR-35484-MK1020.02][TQ-853][WR-35484-MK1020.03] */
                clickOnAccessControlTab("Purchasing Detail");
            }
        }
        /* Start: [TQ-854][WR-35484-MK1020.07] */
        assertEquals(nonConformance.isSpecificInputFieldVisible("PO Number", 1, true),true,"Query tab is not loaded by default");
        /* End: [TQ-854][WR-35484-MK1020.07] */
        /* Start: [TQ-855][WR-35484-MK1020.53] */
        clickOnTab("Shipments");
        /* End: [TQ-855][WR-35484-MK1020.53] */

        /* Revert back Access Control settings*/
        reLogin();
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "RI", false, true);
        for (String securityGroup : securityGroups) {
            clickOnTab("Menu Item Access");
            clickOnTab("Security Group List");
            filterGridColumn("Security Group", securityGroup);
            accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
            clickOnTab("Menu Item Access");
            administration.clickonMenuItemAccessDropdownIcon("Access Type", "Purchasing Detail", "tab_identification", "Form");
            administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
            administration.scrollUpMenuItemAccess();
            clickOnTab("Menu Item Access", false);
            clickOnAccessControlButton("Save", "tab_identification");
            clickOnTab("Security Group List");
        }

        if (nonConformance.testFailure || obj.testFailure || administration.testFailure || accessControl.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-788][WR-VI-35484-0095.19] The Application shall create a Traceable Inspection, using a Traceable Result tab that presents the user with the Serial and /or Traceable elements listed by element and quantity based on the wireframe
     */
    public void wR_VI_35484_0095_19() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);
        masterData = new MasterData(obj);

        String partNumber;
        String receiverNumber;

        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnConfigurationButton("Ok", "itemMasterQuery");
        filterGridColumn("On Hold", "F");
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");
        masterData.clickOnItemMasterListGridRow(partNumber, false);
        clickOnTab("Part Number");
        nonConformance.verifySelectDeselectCheckbox("Serial Number", true);
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        receivingInspection.setValueIntoFindPartNumberPopUpInputFields("Part Number", partNumber, true);
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");

        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate","pageContent");
        clickOnButton("Add Serials");
        isSpecificPopUpPresent("Add Serials to an Inspection", "riserialnumber");
        nonConformance.setValueInSpecificField("Starting serial number", "1", true);
        nonConformance.setValueInSpecificField("Ending Serial Number", "1", true);
        clickOnConfigurationButton("Add","riserialnumber");
        assertEquals(getGridColumnValue("RIAddRemoveSerialNumberGridContainer", "Serial Number"),"1","Add serial grid Serial Number column value should be 1");
        clickOnGridRow("RIAddRemoveSerialNumberGridContainer", null, true);
        clickOnConfigurationButton("Remove","riserialnumber");
        nonConformance.setValueInSpecificField("Starting serial number", "1", true);
        nonConformance.setValueInSpecificField("Ending Serial Number", "1", true);
        clickOnConfigurationButton("Add","riserialnumber");
        assertEquals(getGridColumnValue("RIAddRemoveSerialNumberGridContainer", "Serial Number"),"1","Add serial grid Serial Number column value should be 2");
        clickOnConfigurationButton("Ok","riserialnumber");

        clickOnButton("Traceability");
        setValueIntoGridColumnFirstRow("RIAddRemoveTraceabilityGridContainer", "Date Code", "1");
        setValueIntoGridColumnFirstRow("RIAddRemoveTraceabilityGridContainer", "Lot Code", "1");
        setValueIntoGridColumnFirstRow("RIAddRemoveTraceabilityGridContainer", "Heat Code", "1");
        setValueIntoGridColumnFirstRow("RIAddRemoveTraceabilityGridContainer", "Quantity", "1");
        clickOnAccessControlButton("Ok", "riTraceabilityModal");
        clickOnAccessControlButton("Cancel", "riinitiationmodal");

        //Revert back
        reLogin();
        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnAccessControlButton("Ok", "itemMasterQuery");
        filterGridColumn("On Hold", "F");
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");
        masterData.clickOnItemMasterListGridRow(partNumber, false);
        clickOnTab("Part Number");
        nonConformance.verifySelectDeselectCheckbox("Serial Number", false);
        clickOnConfigurationButton("Save", "pageContent");

        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure || masterData.testFailure) {
            this.testFailure = true;
        }
    }
   
    /***
     * [TQ-860][WR-VI-35484-0097.77] The Application shall place a red * on the 'Project' field if the RI Parameter Project validation field = 'V' on the '
     * [TQ-861][WR-VI-35484-0097.78] The Application shall prevent warn 'PREVENT-UM-0060' if the 'Project' entered is not a valid active Project if the RI Parameters Project validation field = 'N'
     * [TQ-862][WR-VI-35484-0097.79] The Application shall prevent warn 'PREVENT-UM-0060' if the 'Project' entered is not a valid active Project if the RI Parameters Project validation field = 'V'
     * 
     */
    public void wR_VI_35484_0097_77() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        String receiverNumber;
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New", "pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "Project", "shield");
        clickOnConfigurationButton("Save", "pageContent");
        // Need to remove this 2 lines from code once the bug is fix of UI config
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Project", "shield");
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");

        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate", "pageContent");
        clickOnAccessControlButton("Ok", "riinitiationmodal");
        clickOnTab("Identification");
        assertEquals(ncTypeSetup.labelFieldMandatoryVerifications("Project"), true, "Label is not Mandatory");
        nonConformance.setValueInSpecificField("PO Line Number", "12345", false);
        clickOnConfigurationButton("Save", "pageContent");
        isSpecificPopUpPresent("Please enter a valid Project before continuing", "riinspwarningmodal");
        clickOnAccessControlButton("Ok", "riinspwarningmodal");
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project", "shield");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Project", "check-circle-o");
        clickOnConfigurationButton("Save", "pageContent");
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        
        clickOnTab("Identification");
        nonConformance.setValueInSpecificField("PO Line Number", "12345", false);
        clickOnConfigurationButton("Save", "pageContent");
        
        //Revert back
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project", "check-circle-o");
        clickOnConfigurationButton("Save", "pageContent");
        
        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }
    
     /***
     * [TQ-857][WR-VI-35484-0097.74] The Application shall display and not perform any Project validation if the IP Type Setup Project validation field = 'O'
     * [TQ-858][WR-VI-35484-0097.75] The Application shall set the 'Project' field to read-only if the RI Parameter 'Lock' is checked
     * [TQ-859][WR-VI-35484-0097.76] The Application shall allow the edit user to be able to edit the 'Project' field if the RI Parameter 'Lock' is not checked
     */
    public void wR_VI_35484_0097_74(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String receiverNumber, randomNumberValue;

        // Start: [TQ-857][WR-VI-35484-0097.74]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project", "lock");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project", "eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project", "check-circle-o");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project", "shield");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        randomNumberValue = getRandomString(6).toUpperCase();
        receiverNumber = getConfigProperty("TestDataPrefix")+ randomNumberValue;
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        nonConformance.setValueInSpecificField("Project", randomNumberValue, false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Identification");
        assertEquals(nonConformance.getTextFromInputField("Project", false), randomNumberValue, "Project is not same as expected");
        // End: [TQ-857][WR-VI-35484-0097.74]

        // Start: [TQ-858][WR-VI-35484-0097.75]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Project", "lock");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");

        // Bug: Project field should be disabled when it is locked in UI Configuration, but the field is not disabled. [TQ-811: Bug 3 and Bug 4 in comment]
        isSpecificFieldDisabled("Project", false);
        // End: [TQ-858][WR-VI-35484-0097.75]

        // Start: [TQ-859][WR-VI-35484-0097.76]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project", "lock");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        nonConformance.setValueInSpecificField("Project", randomNumberValue, false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Identification");
        assertEquals(nonConformance.getTextFromInputField("Project", false), randomNumberValue, "Project is not same as expected");
        // End: [TQ-859][WR-VI-35484-0097.76]


        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-870][WR-VI-35484-0097.93] The Application shall soft warn 'SOFT-UM-0063' if the 'Contract' entered is not a valid active Contract if the RI Parameters Contract validation field = 'L'
     * [TQ-871][WR-VI-35484-0097.95] The Application shall accept the Contract field value when the 'Yes' function is selected on the 'SOFT-UM-0063' message
     */
    public void wR_VI_35484_0097_93() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String receiverNumber;

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New", "pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "Contract", "eye");
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");

        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate", "pageContent");
        clickOnAccessControlButton("Ok", "riinitiationmodal");
        clickOnTab("Identification");
        nonConformance.setValueInSpecificField("Contract", "12345", false);
        clickOnConfigurationButton("Save", "pageContent");
        /* Start: [TQ-870][WR-VI-35484-0097.93] */
        isSpecificPopUpPresent("The Contract entered is not valid. Do you wish to continue?", "riconfirmmodal");
        /* End: [TQ-870][WR-VI-35484-0097.93] */
        /* Start: [TQ-871][WR-VI-35484-0097.95] */
        clickOnAccessControlButton("Yes", "riconfirmmodal");
        /* End: [TQ-871][WR-VI-35484-0097.95] */

        /* Revert back RI Parameters settings */
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract", "eye");
        clickOnConfigurationButton("Save", "pageContent");

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-925][WR-VI-35484-0097.03] The Application shall perform all 'RI Identification' Tab field validations' listed when the Inspection record is saved with a Status <> 'W'
     * [TQ-926][WR-VI-35484-0097.06] The Application shall set the 'Site Code' dropdown to read only if the RI Parameters 'Site Code 'Lock' parameter is checked
     * [TQ-927][WR-VI-35484-0097.07] The Application shall allow the user to select a Site Code value from the list of Site Codes associated to the Supplier field if the RI Parameters 'Site Code 'Lock' parameter is not checked
     * [TQ-948][WR-VI-35484-0097.33] The Application shall soft warn 'SOFT-UM-0111' if the 'Manufacturer' entered is not a valid active Manufacturer if the RI Parameters Manufacturer validation field = 'L'
     * [TQ-950][WR-VI-35484-0097.30] The Application shall prevent warn 'PREVENT-UM-0110' if the 'Manufacturer ' entered is not a valid active Manufacturer if the RI Parameters Manufacturer validation field = 'N'
     * [TQ-952][WR-VI-35484-0097.31] The Application shall prevent warn 'PREVENT-UM-0110' if the 'Manufacturer' entered is not a valid active Manufacturer if the RI Parameters Manufacturer validation field = 'V'
     * [TQ-863][WR-VI-35484-0097.81] The Application shall soft warn 'SOFT-UM-0061' if the 'Project' entered is not a valid active Project if the RI Parameters Project validation field = 'L'
     * [TQ-864][WR-VI-35484-0097.86] The Application shall set the 'Contract' field to read-only if the RI Parameter 'Lock' is checked
     * [TQ-866][WR-VI-35484-0097.88] The Application shall display and not perform any Contract validation if the RI Parameters Contract validation field = 'O'
     */
    public void wR_VI_35484_0097_03(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        receivingInspection = new ReceivingInspection(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String receiverNumber,manufacturer;
        String partNumber;
        String lotQuantity = "1";

        // Start: [TQ-925][WR-VI-35484-0097.03]
        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnAccessControlButton("Ok", "itemMasterQuery");
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","eye");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Manufacturer","check-circle-o");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","shield");
        clickOnConfigurationButton("Save","pageContent");
        // Start: [TQ-926][WR-VI-35484-0097.06]
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Site Code","lock");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        nonConformance.setValueInSpecificField("Part Number", partNumber, false);
        nonConformance.setValueInSpecificField("Lot Quantity", lotQuantity, false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");
        clickOnGridRow("receivingInspectionGridContainer",receiverNumber.toUpperCase(),true);
        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate","pageContent");
        clickOnAccessControlButton("Ok", "riinitiationmodal");
        clickOnTab("Identification");
        nonConformance.setValueInSpecificField("Manufacturer", "  ", false);
        clickOnConfigurationButton("Save","pageContent");
        isSpecificFieldDisabled("Site Code", true);
        // End: [TQ-926][WR-VI-35484-0097.06]

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Manufacturer","shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","check-circle-o");
        clickOnConfigurationButton("Save","pageContent");
        // Start: [TQ-927][WR-VI-35484-0097.07]
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Site Code","lock");
        clickOnConfigurationButton("Save","pageContent");


        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Started Inspection", true);
        clickOnButton("Find");
        clickOnButton("Find");
        clickOnGridRow("receivingInspectionGridContainer",receiverNumber.toUpperCase(),true);
        clickOnTab("Identification");
        isSpecificFieldEnabled("Site Code", true);
        // End: [TQ-927][WR-VI-35484-0097.07]
        clickOnConfigurationButton("Save","pageContent");
        manufacturer = getConfigProperty("TestDataPrefix")+getRandomString(6);
        nonConformance.setValueInSpecificField("Manufacturer", manufacturer.toUpperCase(), false);
        nonConformance.setValueInSpecificField("Manufacturer", " ", false);
        clickOnConfigurationButton("Save","pageContent");
        nonConformance.iSSpecficPopUpDisplayed("Please enter a valid Manufacturer before continuing", "riinspwarningmodal", true);
        clickOnConfigurationButton("Ok","riinspwarningmodal");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Manufacturer","eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","check-circle-o");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Started Inspection", true);
        clickOnButton("Find");
        clickOnButton("Find");
        clickOnGridRow("receivingInspectionGridContainer",receiverNumber.toUpperCase(),true);
        clickOnTab("Identification");
        nonConformance.setValueInSpecificField("Manufacturer", manufacturer.toUpperCase(), false);
        nonConformance.setValueInSpecificField("Manufacturer", " ", false);
        clickOnConfigurationButton("Save","pageContent");
        nonConformance.iSSpecficPopUpDisplayed("The Manufacturer entered is not valid. Do you wish to continue?", "riconfirmmodal", true);
        clickOnConfigurationButton("No","riconfirmmodal");
        // End: [TQ-925][WR-VI-35484-0097.03]

        //Revert back settings
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","check-circle-o");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Site Code","lock");
        clickOnConfigurationButton("Save","pageContent");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer","check-circle-o");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Site Code","lock");
        clickOnConfigurationButton("Save","pageContent");

        //Start: [TQ-863][WR-VI-35484-0097.81]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Project","eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project","shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project","check-circle-o");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project","lock");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Started Inspection", true);
        clickOnButton("Find");
        clickOnButton("Find");
        clickOnGridRow("receivingInspectionGridContainer",receiverNumber.toUpperCase(),true);
        clickOnTab("Identification");
        nonConformance.setValueInSpecificField("Project", "  ", false);
        clickOnConfigurationButton("Save","pageContent");
        nonConformance.iSSpecficPopUpDisplayed("The Project entered is not valid. Do you wish to continue?", "riconfirmmodal", true);
        clickOnConfigurationButton("No","riconfirmmodal");
        // End: [TQ-863][WR-VI-35484-0097.81]

        //Revert back settings
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project","eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project","shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project","check-circle-o");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project","lock");
        clickOnConfigurationButton("Save","pageContent");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project","eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project","shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project","check-circle-o");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Project","lock");
        clickOnConfigurationButton("Save","pageContent");

        //Start: [TQ-864][WR-VI-35484-0097.86]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract","eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract","shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract","check-circle-o");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Contract","lock");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Started Inspection", true);
        clickOnButton("Find");
        clickOnButton("Find");
        clickOnGridRow("receivingInspectionGridContainer",receiverNumber.toUpperCase(),true);
        clickOnTab("Identification");
        nonConformance.isReadOnly("contract", "Contract");
        // End: [TQ-864][WR-VI-35484-0097.86]

        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract","eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract","shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract","check-circle-o");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract","lock");
        clickOnConfigurationButton("Save","pageContent");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract","eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract","shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract","check-circle-o");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract","lock");
        clickOnConfigurationButton("Save","pageContent");

        //Start: [TQ-866][WR-VI-35484-0097.88]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Started Inspection", true);
        clickOnButton("Find");
        clickOnButton("Find");
        clickOnGridRow("receivingInspectionGridContainer",receiverNumber.toUpperCase(),true);
        clickOnTab("Identification");
        nonConformance.setValueInSpecificField("Contract", "  ", false);
        clickOnConfigurationButton("Save","pageContent");
        //End: [TQ-866][WR-VI-35484-0097.88]

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }
    
    /***
     * [TQ-867][WR-VI-35484-0097.89] The Application shall place a red * on the 'Contract' field if the RI Parameters Contract validation field = 'V'
     * [TQ-901][WR-VI-35484-0097.99] The Application shall place a red * on the PO Number, PO Release Number, PO Line Number fields RI Parameters PO Numbervalidation field = 'V'
     * [TQ-913]WR-VI-35484-0097.113] The Application shall place a red * on the Part Family function if the RI Parameters Part Familyvalidation field = 'V'
     * [TQ-928][WR-VI-35484-0097.08] The Application shall place a red * on the Supplier Number if the RI Parameter Supplier validation field = 'V'
     * [TQ-943][WR-VI-35484-0097.59] The Application shall place a red * on the 'Program Code' field if the RI Parameters Program Code validation field = 'V'
     * [TQ-949][WR-VI-35484-0097.29] The Application shall place a red * on the Manufacturer function RI Parameters Manufacturervalidation field = 'V'
     * 
     */
    public void mandatoryFieldValidation() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        String receiverNumber;
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New", "pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save", "pageContent");
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "Contract", "shield");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "PO Number", "shield");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "Part Family", "shield");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "Supplier", "shield");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "Program Code", "shield");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "Manufacturer", "shield");
        clickOnConfigurationButton("Save", "pageContent");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "Contract", "shield");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "PO Number", "shield");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "Part Family", "shield");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "Supplier", "shield");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "Program Code", "shield");
        ncTypeSetup.SelectLabelUIConfigurationMIcons( "Manufacturer", "shield");
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");

        clickOnTab("Identification");
        assertEquals(ncTypeSetup.labelFieldMandatoryVerifications("Contract"), true, "Contract Label is not Mandatory");
        assertEquals(ncTypeSetup.labelFieldMandatoryVerifications("PO Number"), true, "PO Number Label is not Mandatory");
        assertEquals(ncTypeSetup.labelFieldMandatoryVerifications("Release Number"), true, "Release Number Label is not Mandatory");
        assertEquals(ncTypeSetup.labelFieldMandatoryVerifications("PO Line Number"), true, "PO Line Number Label is not Mandatory");
        assertEquals(ncTypeSetup.labelFieldMandatoryVerifications("Supplier"), true, "Supplier Label is not Mandatory");
        assertEquals(ncTypeSetup.labelFieldMandatoryVerifications("Program Code"), true, "Program Code Label is not Mandatory");
        assertEquals(ncTypeSetup.labelFieldMandatoryVerifications("Manufacturer"), true, "Manufacturer Label is not Mandatory");
        assertEquals(ncTypeSetup.labelFieldMandatoryVerifications("Part Family"), true, "Part Family Label is not Mandatory");
        
        //Revert back
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Contract", "shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("PO Number", "shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Part Family", "shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Supplier", "shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Program Code", "shield");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer", "shield");
        clickOnConfigurationButton("Save", "pageContent");
        
        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-942][WR-VI-35484-0097.58] The Application shall display and not perform any Program Codevalidation if the RI Parameters Program Code validation field = 'O'
     * [TQ-944][WR-VI-35484-0097.60] The Application shall prevent warn 'PREVENT-UM-0056' if the 'Program Code' entered is not a valid active Program Code if the RI Parameters Program Code validation field = 'N'
     * [TQ-945][WR-VI-35484-0097.61] The Application shall prevent warn 'PREVENT-UM-0056' if the 'Program Code' entered is not a valid active Program Code if the RI Parameters Program Code validation field = 'V'
     */
    public void wR_VI_35484_0097_58() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        receivingInspection = new ReceivingInspection(obj);
        String receiverNumber;
        String[] configIcons = {"shield", "eye", "check-circle-o"};

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New", "pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save", "pageContent");

        for(String configIcon : configIcons) {
            clickOnSideTab("Receiving Inspection");
            clickOnAccessControlTab("RI Parameters");
            clickOnTab("UI Configuration");
            ncTypeSetup.SelectLabelUIConfigurationMIcons("Program Code", configIcon);
            clickOnConfigurationButton("Save", "pageContent");

            clickOnSideTab("Receiving Inspection");
            clickOnAccessControlTab("Receiving Inspection");
            nonConformance.selectQueryOption("Receiver Number");
            if(!configIcon.equals("shield")){
                receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
            }
            nonConformance.selectQueryConditionOption("Equals");
            nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
            clickOnButton("Find");
            clickOnButton("Find");

            clickOnTab("Identification");
            if(configIcon.equals("shield")) {
                clickOnConfigurationButton("Initiate", "pageContent");
                clickOnAccessControlButton("Ok", "riinitiationmodal");
                clickOnTab("Identification");
            }
            if(configIcon.equals("shield")) {
                /* Start: [TQ-945][WR-VI-35484-0097.61] */
                nonConformance.setValueInSpecificField("Program Code", getRandomString(5), false);
                clickOnConfigurationButton("Save", "pageContent");
                isSpecificPopUpPresent("Please enter a valid Program Code before continuing", "riinspwarningmodal");
                clickOnAccessControlButton("Ok", "riinspwarningmodal");
                /* End: [TQ-945][WR-VI-35484-0097.61] */
            }
            else if(configIcon.equals("eye")) {
                nonConformance.setValueInSpecificField("Program Code", getRandomString(5), false);
                clickOnConfigurationButton("Save", "pageContent");
                isSpecificPopUpPresent("The Program Code entered is not valid. Do you wish to continue?", "riconfirmmodal");
                clickOnAccessControlButton("Yes", "riconfirmmodal");

            }
            else if(configIcon.equals("check-circle-o")) {
                /* Start: [TQ-944][WR-VI-35484-0097.60] */
                nonConformance.setValueInSpecificField("Program Code", getRandomString(5), false);
                clickOnConfigurationButton("Save", "pageContent");
                isSpecificPopUpPresent("Please enter a valid Program Code before continuing", "riinspwarningmodal");
                clickOnAccessControlButton("Ok", "riinspwarningmodal");
                /* End: [TQ-944][WR-VI-35484-0097.60] */
            }
        }

        /* Revert back RI Parameters settings*/
        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Program Code", "eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Program Code", "eye");
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        clickOnButton("Find");
        clickOnButton("Find");
        clickOnTab("Identification");
        /* Start: [TQ-942][WR-VI-35484-0097.58] */
        nonConformance.setValueInSpecificField("Program Code", "", false);
        clickOnConfigurationButton("Save", "pageContent");
        assertEquals(nonConformance.getTextFromInputField("Program Code",true), "","Program Code field should be empty");
        /* End: [TQ-942][WR-VI-35484-0097.58] */

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-956][WR-VI-35484-0097.126] The Application shall populate the 'Part Revision' field on the 'Set Inspection Parameters' Part Revision field if populated on the associated Inspection
     * [TQ-957][WR-VI-35484-0097.127] The Application shall allow edit (Type Over) of the 'Part Revision field if the RI Parameters parameter 'Allow type over of Part Revision' is checked
     */
    public void wR_VI_35484_0097_126(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);
        supplierMaster = new  SupplierMaster(obj);
        masterData = new MasterData(obj);
        String receiverNumber, partNumber, partRevisionNumber;

        /* Start: [TQ-957][WR-VI-35484-0097.127] */
        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        clickOnAccessControlButton("Ok", "itemMasterQuery");
        partNumber = masterData.getItemMasterListGridColumnValue("Part Number");
        partRevisionNumber = masterData.getItemMasterListGridColumnValue("Part Revision");
        System.out.println("partNumber :"+ partNumber);
        System.out.println("partRevisionNumber :"+ partRevisionNumber);

        /* Start: [TQ-956][WR-VI-35484-0097.126] */
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Validation");
        nonConformance.verifySelectDeselectCheckbox("Allow Type Over of Part Revision", true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix")+getRandomString(6).toUpperCase();
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        nonConformance.setValueInSpecificField("partNumberQuery", "Part Number", partNumber, true);
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnGridRow(supplierMaster.divIDpartNumberListGridContainer, partNumber, false);
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber);
        clickOnButton("Find");
        clickOnButton("Find");

        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate","pageContent");
        assertEquals(partRevisionNumber, nonConformance.getTextFromInputField("Part Revision"),"Both part revision number is not same");
        /* End: [TQ-956][WR-VI-35484-0097.126] */
        nonConformance.setValueInSpecificField("RIInitiationParentId","Part Revision", "3", false);
        /* End: [TQ-957][WR-VI-35484-0097.127] */
        clickOnAccessControlButton("Cancel", "riinitiationmodal");

        reLogin();
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Validation");
        nonConformance.verifySelectDeselectCheckbox("Allow Type Over of Part Revision", false);
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure || supplierMaster.testFailure) {
            this.testFailure = true;
        }
    }
    
    /***
     * [TQ-930][WR-VI-35484-0097.38] The Application shall display and not perform any Location Code validation if the RI Parameters Location Code validation field = 'O'
     * [TQ-931][WR-VI-35484-0097.39] The Application shall place a red * on the Location Code function if the RI Parameters Location Code validation field = 'V'
     * [TQ-932][WR-VI-35484-0097.40] The Application shall prevent warn 'PREVENT-UM-0066' if the 'Location Code ' entered is not a valid active Location Code if the RI Parameters Location Code validation field = 'N'
     * [TQ-933][WR-VI-35484-0097.41] The Application shall prevent warn 'PREVENT-UM-0066' if the 'Location Code' entered is not a valid active Location Code if the RI Parameters Location Code validation field = 'V'
     * [TQ-934][WR-VI-35484-0097.43] The Application shall soft warn 'SOFT-UM-0067' if the 'Location Code' entered is not a valid active Location Code if the RI Parameters Location Code validation field = 'L'
     * [TQ-935][WR-VI-35484-0097.45] The Application shall accept the Location Code field value when the 'Yes' function is selected on the 'SOFT-UM-0067'
     */
    public void wR_VI_35484_0097_38(){
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        receivingInspection = new ReceivingInspection(obj);
        String receiverNumber, receiver2ndNumber,randomNumberValue, randomNumber2ndValue;

        // Start: [TQ-930][WR-VI-35484-0097.38]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Location Code", "check-circle-o");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Location Code", "eye");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Location Code", "shield");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        randomNumberValue = getRandomString(6).toUpperCase();
        receiverNumber = getConfigProperty("TestDataPrefix")+ randomNumberValue;
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        nonConformance.setValueInSpecificField("Location Code", randomNumberValue, false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Identification");
        assertEquals(nonConformance.getTextFromInputField("Location Code", false), randomNumberValue, "Project is not same as expected");
        // End: [TQ-930][WR-VI-35484-0097.38]

        // Start: [TQ-932][WR-VI-35484-0097.40]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New","pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        randomNumber2ndValue = getRandomString(6).toUpperCase();
        receiver2ndNumber = getConfigProperty("TestDataPrefix")+ randomNumber2ndValue;
        nonConformance.setValueInSpecificField("Receiver Number", receiver2ndNumber, false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        clickOnDots("Supplier");
        clickOnConfigurationButton("Query", "findSupplierQuery");
        clickOnConfigurationButton("Ok", "findSupplierQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save","pageContent");
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Location Code", "check-circle-o");
        clickOnConfigurationButton("Save","pageContent");
        
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiver2ndNumber.toUpperCase());
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
        clickOnButton("Find");
        clickOnButton("Find");  
        waitForLoadingSpinner();
        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate", "pageContent");
        clickOnAccessControlButton("Ok", "riinitiationmodal");
        clickOnTab("Identification");
        nonConformance.setValueInSpecificField("Location Code", randomNumber2ndValue, false);
        clickOnConfigurationButton("Save","pageContent");
        nonConformance.iSSpecficPopUpDisplayed("Please enter a valid Location Code before continuing", "riinspwarningmodal", true);
        clickOnConfigurationButton("Ok","riinspwarningmodal");
        // End: [TQ-932][WR-VI-35484-0097.40]
        
        reLogin();
        
        // Start: [TQ-931][WR-VI-35484-0097.39]
        // Start: [TQ-933][WR-VI-35484-0097.41]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Location Code", "check-circle-o");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Location Code", "shield");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiver2ndNumber.toUpperCase());
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
        clickOnButton("Find");
        clickOnButton("Find");        
        clickOnTab("Identification");
        assertEquals(ncTypeSetup.labelFieldMandatoryVerifications("Location Code"), true, "Location Code Label is not Mandatory");
        nonConformance.setValueInSpecificField("Location Code", randomNumber2ndValue + "AGAIN", false);
        clickOnConfigurationButton("Save","pageContent");
        nonConformance.iSSpecficPopUpDisplayed("Please enter a valid Location Code before continuing", "riinspwarningmodal", true);
        clickOnConfigurationButton("Ok","riinspwarningmodal");
        // End: [TQ-931][WR-VI-35484-0097.39]
        // End: [TQ-933][WR-VI-35484-0097.41]
        
        reLogin();
        
        // Start: [TQ-934][WR-VI-35484-0097.43]
        // Start: [TQ-935][WR-VI-35484-0097.45]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Location Code", "shield");
        ncTypeSetup.SelectLabelUIConfigurationMIcons("Location Code", "eye");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiver2ndNumber.toUpperCase());
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
        clickOnButton("Find");
        clickOnButton("Find");        
        clickOnTab("Identification");
        nonConformance.setValueInSpecificField("Location Code", randomNumber2ndValue + "AGAIN", false);
        clickOnConfigurationButton("Save","pageContent");
        nonConformance.iSSpecficPopUpDisplayed("The Location Code entered is not valid. Do you wish to continue?", "riconfirmmodal", true);
        clickOnConfigurationButton("No","riconfirmmodal");
        // End: [TQ-934][WR-VI-35484-0097.43]
        // End: [TQ-935][WR-VI-35484-0097.45]
        
        // Revert settings
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");
        ncTypeSetup.deSelectLabelUIConfigurationMIcons("Location Code", "eye");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-953][WR-VI-35484-0097.28] The Application shall display and not perform any Manufacturer validation if the RI Parameters Manufacturer validation field = 'O'
     */
    public void wR_VI_35484_0097_28() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        receivingInspection = new ReceivingInspection(obj);
        String receiverNumber, manufacturer, updatedManufacturer;
        String[] configIcons = {"shield", "eye", "check-circle-o"};

        // Start: [TQ-953][WR-VI-35484-0097.28]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("UI Configuration");

        for(String configIcon : configIcons) {
            ncTypeSetup.deSelectLabelUIConfigurationMIcons("Manufacturer", configIcon);
        }
        clickOnConfigurationButton("Save", "pageContent");


        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New", "pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");
        receiverNumber = getConfigProperty("TestDataPrefix") + getRandomString(6).toUpperCase();
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber, false);
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        manufacturer = getConfigProperty("TestDataPrefix") + getRandomString(6).toUpperCase();
        nonConformance.setValueInSpecificField("Manufacturer", manufacturer, false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");


        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save", "pageContent");


        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber);
        clickOnButton("Find");

        receivingInspection.clickOnReceivingInspectionGridRow("1");
        clickOnTab("Identification");
        clickOnConfigurationButton("Initiate", "pageContent");
        clickOnConfigurationButton("Ok", "riinitiationmodal");
        clickOnTab("Identification");
        updatedManufacturer = getConfigProperty("TestDataPrefix") + getRandomString(6).toUpperCase();
        nonConformance.setValueInSpecificField("Manufacturer", updatedManufacturer, false);
        clickOnConfigurationButton("Save", "pageContent");


        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber);
        clickOnButton("Find");

        receivingInspection.clickOnReceivingInspectionGridRow("1");
        clickOnTab("Identification");

        assertEquals(nonConformance.getTextFromInputField("Manufacturer",true), updatedManufacturer,"Manufacturer should be updated successfully");
        /* End: [TQ-953][WR-VI-35484-0097.28] */

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-961][WR-VI-35484-0097.129] The Application shall not check the Part Revision against the Item Master's Part Revision associated to the populated Part Number if the RI Parameter'Check Part Number Revision Against Item Master only when its Part...='N'
     */
    public void wR_VI_35484_0097_129() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        receivingInspection = new ReceivingInspection(obj);
        String dropdownValue, receiverNumber, partRevision;
        String[] configIcons = {"shield", "eye", "check-circle-o"};

        //Start: [TQ-961][WR-VI-35484-0097.129]
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("RI Parameters");
        clickOnTab("Validation");
        selectDropDownValue("Check Part Number Revision Against Item Master Only When Its Part Revision is Not Null","N",false, false);
        clickOnConfigurationButton("Save", "pageContent");


        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");
        clickOnConfigurationButton("New", "pageContent");
        clickOnRadioButton("Receiving Inspection", true);
        clickOnConfigurationButton("Ok", "createRiModal");

        receiverNumber = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField("Receiver Number", receiverNumber.toUpperCase(), false);
        clickOnDots("Part Number");
        clickOnConfigurationButton("Query", "findPartNumberQuery");
        clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
        nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
        partRevision = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField("Part Revision", partRevision.toUpperCase(), false);
        clickOnTab("Date Detail");
        nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber);
        clickOnButton("Find");

        receivingInspection.clickOnReceivingInspectionGridRow("1");
        clickOnTab("Identification");
        assertEquals(nonConformance.getTextFromInputField("Part Revision",true), partRevision,"Part Revision number which was set earlier should be displayed");
        // End: [TQ-961][WR-VI-35484-0097.129]

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }
    }
}
