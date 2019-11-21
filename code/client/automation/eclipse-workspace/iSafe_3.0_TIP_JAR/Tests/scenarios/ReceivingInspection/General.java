/***
 * [TQ-714][WR-VI-35484-0091.07] The Application Receiving Inspection Mega Menu 'Process' section shall include a Menu 'Receiving Inspection'
 * [TQ-715][WR-VI-35484-0091.09] The Application shall present the 'Receiving Inspection' menu item focused on the Receiving Inspection List tab when the enabled 'Receiving Inspection' Menu Item is launched
 * [TQ-716][WR-VI-35484-0091.10] The Application shall provide the ability to query and build an Inspection List of Inspection records with query fields as depicted in the Receiving Inspection Query Builder list of requirements
 * [TQ-717][WR-VI-35484-0091.11] The Application Query Builder shall have dedicated checkbox parameters set to unchecked except as noted
 * [TQ-718][WR-VI-35484-0091.13] The Application shall populate the 'Inspections Listing' with the results of the query
 * [TQ-719][WR-VI-35484-0091.14] The Inspections Listing shall include the columns as depicted in the Legacy Screen Shot Wireframe Mockup
 */

package scenarios.ReceivingInspection;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.ReceivingInspectionModule.ReceivingInspection;

public class General extends ApplicationKeywords{
    BaseClass obj;
    AccessControl accessControl;
    Nonconformance nonConformance;
    ReceivingInspection receivingInspection;

    public General(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-714][WR-VI-35484-0091.07] The Application Receiving Inspection Mega Menu 'Process' section shall include a Menu 'Receiving Inspection'
     * [TQ-715][WR-VI-35484-0091.09] The Application shall present the 'Receiving Inspection' menu item focused on the Receiving Inspection List tab when the enabled 'Receiving Inspection' Menu Item is launched
     * [TQ-716][WR-VI-35484-0091.10] The Application shall provide the ability to query and build an Inspection List of Inspection records with query fields as depicted in the Receiving Inspection Query Builder list of requirements
     * [TQ-717][WR-VI-35484-0091.11] The Application Query Builder shall have dedicated checkbox parameters set to unchecked except as noted
     * [TQ-718][WR-VI-35484-0091.13] The Application shall populate the 'Inspections Listing' with the results of the query
     * [TQ-719][WR-VI-35484-0091.14] The Inspections Listing shall include the columns as depicted in the Legacy Screen Shot Wireframe Mockup
     */
    public void wR_VI_35484_0091_07(){
        obj.driver = driver;
        accessControl = new AccessControl(obj);
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);
        String receiverNumber;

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
            nonConformance.selectDropdownMenu("E");
            clickOnButton("Default All", false);
            clickOnTab("Menu Item Access", false);
            clickOnAccessControlButton("Save","tab_identification");
            clickOnTab("Security Group List");
        }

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
        assertEquals(receivingInspection.getCheckboxStatusFromReceivingInspection("Waiting Inspection", true), true, "'Waiting Inspection' Checkbox should be checked by default, but found unchecked");
        assertEquals(receivingInspection.getCheckboxStatusFromReceivingInspection("Started Inspection", true), false, "'Started Inspection' Checkbox should be unchecked by default, but found checked");
        assertEquals(receivingInspection.getCheckboxStatusFromReceivingInspection("Completed Inspection", true), false, "'Completed Inspection' Checkbox should be unchecked by default, but found checked");
        assertEquals(receivingInspection.getCheckboxStatusFromReceivingInspection("Waiting Source Inspection", true), false, "'Waiting Source Inspection' Checkbox should be unchecked by default, but found checked");
        assertEquals(receivingInspection.getCheckboxStatusFromReceivingInspection("Started Source Inspection", true), false, "'Started Source Inspection' Checkbox should be unchecked by default, but found checked");
        assertEquals(receivingInspection.getCheckboxStatusFromReceivingInspection("Completed Source Inspection", true), false, "'Completed Source Inspection' Checkbox should be unchecked by default, but found checked");
        assertEquals(receivingInspection.getCheckboxStatusFromReceivingInspection("Skippable", true), false, "'Skippable' Checkbox should be unchecked by default, but found checked");
        nonConformance.selectQueryOption("Receiver Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(receiverNumber.toUpperCase());
        receivingInspection.selectDeselectCheckboxInReceivingInspection("Started Inspection", true);
        nonConformance.clickOnAccessControlButton("Find","queryFind");
        iSExpectedColumnPresentInGrid("Receiver Number");
        iSExpectedColumnPresentInGrid("RISN");
        iSExpectedColumnPresentInGrid("Inspection Origin");
        iSExpectedColumnPresentInGrid("Inspection Status");
        iSExpectedColumnPresentInGrid("Priority");
        iSExpectedColumnPresentInGrid("Part is on hold");
        iSExpectedColumnPresentInGrid("Part Number");
        iSExpectedColumnPresentInGrid("Part Description");
        iSExpectedColumnPresentInGrid("Lot Quantity");
        iSExpectedColumnPresentInGrid("Part Criticality Code");
        iSExpectedColumnPresentInGrid("Part Family");
        iSExpectedColumnPresentInGrid("Supplier");
        iSExpectedColumnPresentInGrid("Supplier Name");
        iSExpectedColumnPresentInGrid("Site Code");
        iSExpectedColumnPresentInGrid("Supplier Part Number");
        iSExpectedColumnPresentInGrid("Manufacturer");
        iSExpectedColumnPresentInGrid("Manufacturer Part Number");
        iSExpectedColumnPresentInGrid("Manufacturer Cage Code");
        iSExpectedColumnPresentInGrid("Date MRP Needed");
        iSExpectedColumnPresentInGrid("Unit Of Measure");
        iSExpectedColumnPresentInGrid("PO Number");
        iSExpectedColumnPresentInGrid("Release Number");
        iSExpectedColumnPresentInGrid("PO Line Number");
        iSExpectedColumnPresentInGrid("PO Unit Cost");
        iSExpectedColumnPresentInGrid("Receipt Line");
        iSExpectedColumnPresentInGrid("Inspected By");
        iSExpectedColumnPresentInGrid("Inspected By Name");
        iSExpectedColumnPresentInGrid("Date Inspection Started");
        iSExpectedColumnPresentInGrid("Quantity Accepted");
        iSExpectedColumnPresentInGrid("Quantity RTV");
        iSExpectedColumnPresentInGrid("Quantity NCR");
        iSExpectedColumnPresentInGrid("Quantity Scrapped");
        iSExpectedColumnPresentInGrid("Quantity Destroyed In Test");
        iSExpectedColumnPresentInGrid("Factory Code");
        iSExpectedColumnPresentInGrid("Country of Origin");
        //Grid behaviour hava been changed, hance following column names have been comment out.
//        iSExpectedColumnPresentInGrid("Country of Melt");
//        iSExpectedColumnPresentInGrid("Work Order");
//        iSExpectedColumnPresentInGrid("Operation Step Order");
//        iSExpectedColumnPresentInGrid("Operation Step Order Description");
//        iSExpectedColumnPresentInGrid("Location Code");
//        iSExpectedColumnPresentInGrid("Buyer");
//        iSExpectedColumnPresentInGrid("Warehouse");
//        iSExpectedColumnPresentInGrid("Date Completed");
//        iSExpectedColumnPresentInGrid("Project");
//        iSExpectedColumnPresentInGrid("Contract");
//        iSExpectedColumnPresentInGrid("Part Revision");
//        iSExpectedColumnPresentInGrid("Quantity Open");
//        iSExpectedColumnPresentInGrid("Inspection Required");
//        iSExpectedColumnPresentInGrid("Date Received");
//        iSExpectedColumnPresentInGrid("Time Spent");
//        iSExpectedColumnPresentInGrid("Commodity Code");
//        iSExpectedColumnPresentInGrid("Part Group");
//        iSExpectedColumnPresentInGrid("Current Operation");
//        iSExpectedColumnPresentInGrid("Current Operation Description");
//        iSExpectedColumnPresentInGrid("Host Order Number");
//        iSExpectedColumnPresentInGrid("Serialized Receipt");
//        iSExpectedColumnPresentInGrid("Date Source Inserted");
//        iSExpectedColumnPresentInGrid("Inspection Type");
//        iSExpectedColumnPresentInGrid("Started By");
//        iSExpectedColumnPresentInGrid("Revised By");
//        iSExpectedColumnPresentInGrid("Automated Receiver");
//        iSExpectedColumnPresentInGrid("Program Code");
//        iSExpectedColumnPresentInGrid("Re-Inspection");
//        iSExpectedColumnPresentInGrid("Has Inspector's Remark Attachment");
//        iSExpectedColumnPresentInGrid("Alternate Rejection Document");
//        iSExpectedColumnPresentInGrid("Date Created");
//        iSExpectedColumnPresentInGrid("PO Contract Header");
//        iSExpectedColumnPresentInGrid("PO Contract Line Item");
//        iSExpectedColumnPresentInGrid("PO Priority Rating");
//        iSExpectedColumnPresentInGrid("Sales Order Number");
//        iSExpectedColumnPresentInGrid("Sales Order Line Number");
//        iSExpectedColumnPresentInGrid("Customer");
//        iSExpectedColumnPresentInGrid("Host Organization");
//        iSExpectedColumnPresentInGrid("Skippable");
//        iSExpectedColumnPresentInGrid("Lots Skipped");
//        iSExpectedColumnPresentInGrid("Skip Lots");
//        iSExpectedColumnPresentInGrid("Qualifying Lots Completed");
//        iSExpectedColumnPresentInGrid("Qualifying Lots Requested");
//        iSExpectedColumnPresentInGrid("Source Inspection");
        receivingInspection.clickOnReceivingInspectionGridRow("", true);
        clickOnTab("Identification");
        assertEquals( nonConformance.getTextFromInputField("Receiver Number"), receiverNumber.toUpperCase(), "Receiver Number field is empty, but it should have some value");

        if (accessControl.testFailure || receivingInspection.testFailure || nonConformance.testFailure ) {
            this.testFailure = true;
        }
    }
}
