/***
 *  Pre-requisite to create new data for Receiving Inspection
 */

package scenarios.ReceivingInspection;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.ReceivingInspectionModule.ReceivingInspection;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

import java.util.Arrays;
import java.util.List;

public class ReceivingInspectionTestDataLoad extends ApplicationKeywords {

    BaseClass obj;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;
    AccessControl accessControl;
    MasterData masterData;
    ReceivingInspection receivingInspection;
    SupplierMaster supplierMaster;
    SupplierManagement supplierManagement;

    public ReceivingInspectionTestDataLoad(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    public void prerequisite() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        accessControl = new AccessControl(obj);
        masterData = new MasterData(obj);
        receivingInspection = new ReceivingInspection(obj);
        supplierMaster = new SupplierMaster(obj);
        supplierManagement = new SupplierManagement(obj);
        ncSetup = new NC_Type_Setup(obj);

        String[] commonCriteriaList = retrieve("CommonCriteriaList").split(",");
        String[] partNumberList = retrieve("PartNumberList").split(",");
        String[] partGroupList = retrieve("PartGroupList").split(",");
        String[] commodityCodeList = retrieve("CommodityCodeList").split(",");
        String[] specificCriteriaList = retrieve("SpecificCriteriaList").split(",");
        String[] supplierNumberList = retrieve("SupplierNumberList").split(",");
        String[] manufacturerList = retrieve("ManufacturerList").split(",");
        boolean activeStatus;

//  Creating Commodity Code
        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Commodity Code");
        for (String commodityCode: commodityCodeList){
            clickOnTab("Query");
            masterData.selectDeselectCheckboxInMasterData("","Active", true);
            nonConformance.setValueInSpecificField("print-view-container", "Commodity Code", commodityCode, false);
            clickOnConfigurationButton("Ok", "print-view-container");
            clickOnTab("List");
            if (verifyGridIsEmpty(masterData.divIDcommodityCodeListGridContainer) || !commodityCode.equalsIgnoreCase(getGridColumnValue(masterData.divIDcommodityCodeListGridContainer, "Commodity Code", 10))){
                clickOnTab("Query");
                masterData.selectDeselectCheckboxInMasterData("","Active", false);
                nonConformance.setValueInSpecificField("print-view-container", "Commodity Code", commodityCode, false);
                clickOnConfigurationButton("Ok", "print-view-container");
                clickOnTab("List");
                if (verifyGridIsEmpty(masterData.divIDcommodityCodeListGridContainer) || !commodityCode.equalsIgnoreCase(getGridColumnValue(masterData.divIDcommodityCodeListGridContainer, "Commodity Code", 10))){
                    clickOnConfigurationButton("New", "pageContent");
                    masterData.setValueInSpecificField("print-view-container", "Commodity Code", commodityCode, false);
                    clickOnConfigurationButton("Save", "pageContent");
                }else{
                    clickOnButton("Reactivate");
                }
            }
        }

//  Creating Part Group
        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Part Group");
        for (String partGroup: partGroupList){
            clickOnTab("Query");
            masterData.selectDeselectCheckboxInMasterData("","Active", true);
            nonConformance.setValueInSpecificField("print-view-container", "Part Group", partGroup, false);
            clickOnConfigurationButton("Ok", "print-view-container");
            clickOnTab("List");
            if (verifyGridIsEmpty(masterData.divIDpartGroupListGridContainer) || !partGroup.equalsIgnoreCase(getGridColumnValue(masterData.divIDpartGroupListGridContainer, "Part Group", 10))){
                clickOnTab("Query");
                masterData.selectDeselectCheckboxInMasterData("","Active", false);
                nonConformance.setValueInSpecificField("print-view-container", "Part Group", partGroup, false);
                clickOnConfigurationButton("Ok", "print-view-container");
                clickOnTab("List");
                if (verifyGridIsEmpty(masterData.divIDpartGroupListGridContainer) || !partGroup.equalsIgnoreCase(getGridColumnValue(masterData.divIDpartGroupListGridContainer, "Part Group", 10))){
                    clickOnConfigurationButton("New", "pageContent");
                    masterData.setValueInSpecificField("print-view-container","Part Group", partGroup, false);
                    clickOnConfigurationButton("Save", "pageContent");
                }else{
                    clickOnButton("Reactivate");
                }
            }
        }

//  Creating Part Number with Part Group & Commodity Code
        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Item Master");
        for (int i=0; i < partNumberList.length; i++ ){
            clickOnTab("Query");
            masterData.selectDeselectPartNumberActiveCheckboxInItemMaster(true);
            masterData.setValueIntoItemMasterInputField("itemMasterQuery","Part Number", partNumberList[i]);
            clickOnConfigurationButton("Ok", "itemMasterQuery");
            clickOnTab("List");
            if (verifyGridIsEmpty(masterData.divIDitemMasterListGridContainer) || !partNumberList[i].equalsIgnoreCase(getGridColumnValue(masterData.divIDitemMasterListGridContainer,"Part Number", 10))){
                clickOnTab("Query");
                masterData.selectDeselectPartNumberActiveCheckboxInItemMaster(false);
                masterData.setValueIntoItemMasterInputField("itemMasterQuery","Part Number", partNumberList[i]);
                clickOnConfigurationButton("Ok", "itemMasterQuery");
                clickOnTab("List");
                if (verifyGridIsEmpty(masterData.divIDitemMasterListGridContainer) || !partNumberList[i].equalsIgnoreCase(getGridColumnValue(masterData.divIDitemMasterListGridContainer,"Part Number", 10))){
                    clickOnConfigurationButton("New", "pageContent");
                    masterData.setValueIntoItemMasterInputField("itemMasterPartNumber","Part Number", partNumberList[i]);
                    masterData.setValueIntoItemMasterInputField("Part Revision","1");
                    masterData.setValueIntoItemMasterInputField("Commodity Code", commodityCodeList[i]);
                    masterData.setValueIntoItemMasterInputField("Part Group", partGroupList[i]);
                    clickOnConfigurationButton("Save", "pageContent");
                }else{
                    clickOnButton("Activate");
                }
            }
        }

//  Creating Manufacturer
        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Manufacturer");
        for(String manufacture : manufacturerList){
            receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", true);
            nonConformance.setValueInSpecificField("Manufacturer", manufacture);
            clickOnConfigurationButton("Ok", "print-view-container");

            activeStatus = getGridColumnValue("manufacturerCodeMaintenanceGridContainer", "Manufacturer", 5).equals(manufacture);
            if(!activeStatus) {
                clickOnTab("Query");
                receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", false);
                nonConformance.setValueInSpecificField("Manufacturer", manufacture);
                clickOnConfigurationButton("Ok", "print-view-container");
                if(verifyGridIsEmpty("manufacturerCodeMaintenanceGridContainer") || !getGridColumnValue("manufacturerCodeMaintenanceGridContainer", "Manufacturer", 5).equals(manufacture)){
                    clickOnConfigurationButton("New", "pageContent");
                    nonConformance.setValueInSpecificField("Manufacturer", manufacture);
                    ncSetup.clickOnTripleDot("Country");
                    clickOnConfigurationButton("Query", "findCountryCodeQuery");
                    ncSetup.clickOnfirstRowinFindForm("countryCodeListGridContainer");
                    accessControl.clickOnOkButtonForFindProject("findCountryCodeQueryResult", "Ok");
                    clickOnConfigurationButton("Save", "pageContent");
                }else{
                    clickOnButton("Reactivate");
                }
            }
            clickOnTab("Query");
        }

//  Creating Supplier Number
        clickOnSideTab("Supplier Management");
        clickOnAccessControlTab("Supplier Master");
        for(String supplierNumber : supplierNumberList){
            nonConformance.selectQueryOption("Supplier Number");
            nonConformance.selectQueryConditionOption("Equals");
            nonConformance.insertDataInSearchField(supplierNumber);
            clickOnButton("Find");
            if(verifyGridIsEmpty("smListGridContainer") || !getGridColumnValue("smListGridContainer", "Supplier", 5).equals(supplierNumber)){
                clickOnConfigurationButton("Create", "pageContent");
                nonConformance.setValueInSpecificField("Supplier", supplierNumber);
                selectDropDownValue("SR Category", "DEFAULT", false);
                selectDropDownValue("Sub-tier Type", "Primary", false);
				clickOnConfigurationButton("Save", "pageContent");
				clickOnTab("Query");
				clickOnButton("Find");
				clickOnButton("Find");
				filterGridColumn("Supplier", supplierNumber);
				clickOnGridRow("smListGridContainer", "1");
				clickOnTab("Address");
				supplierMaster.clickButton("New");
				setValueInSpecificField("SMAddressParentId", "Site Code", "100", false);
				clickOnConfigurationButton("Save", "pageContent");
				clickOnTab("Status Update");
				supplierManagement.clickOnPlusInSm();
				selectDropdownValueIntoGridColumnFirstRow("smSupplierStatusGridContainer", "Supplier Status", "APPROVED");
				setValueIntoGridColumnFirstRow("smSupplierStatusGridContainer", "Reason Status Changed", getRandomString(4));
                clickOnConfigurationButton("Save", "pageContent");
            }
            clickOnTab("Query");
        }

//  Creating Common Criteria
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Common Criteria");
        for(String commonCriteria : commonCriteriaList){
            nonConformance.setValueInSpecificField("reporting","Common Criteria Code", commonCriteria, true);
            clickOnConfigurationButton("Ok", "reporting");
            if(verifyGridIsEmpty("riCommonCriteriaListGridContainer") || !getGridColumnValue("riCommonCriteriaListGridContainer", "Common Criteria Code", 5).equals(commonCriteria)){
                clickOnConfigurationButton("New", "pageContent");
                nonConformance.setValueInSpecificField("specificCritDetailScreen","Common Criteria Code", commonCriteria, true);
                nonConformance.verifySelectDeselectCheckbox("First Article", true);
                nonConformance.verifySelectDeselectCheckbox("Periodic Inspection", true);
                nonConformance.verifySelectDeselectCheckbox("Source Inspection", true);
                nonConformance.verifySelectDeselectCheckbox("Standard Lot", true);
                nonConformance.verifySelectDeselectCheckbox("Engineering", true);
                nonConformance.verifySelectDeselectCheckbox("Certified", true);
                nonConformance.setValueInSpecificField("Quantity or %", "1");
                clickOnConfigurationButton("Save", "pageContent");
                if(receivingInspection.isSpecificButtonDisplayed("reactivateRiCommCriteriaParentWarningModal", "Yes")){
                    clickOnConfigurationButton("Yes", "reactivateRiCommCriteriaParentWarningModal");
                }
            }
            clickOnTab("Query");
        }

//  Creating Part Group to Common Relation
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Part Group to Common Relation");
        String[] commonCriterias = new String[0];
        for(String partGroup : partGroupList){
            nonConformance.setValueInSpecificField("tab_commodity_query","Part Group", partGroup, true);
            clickOnConfigurationButton("Ok", "tab_commodity_query");
            clickOnTab("Common Criteria Relation");
            String[] commonCriteriaCodeList = getAllGridColumnValue("riPartGroupToCommonCritListGridContainer", "Common Criteria Code");
            List<String> commonCriteriaCodeArrList = Arrays.asList(commonCriteriaCodeList);

            if(partGroup.equals(partGroupList[0])){
                commonCriterias = new String[]{commonCriteriaList[0], commonCriteriaList[1]};
            }else if(partGroup.equals(partGroupList[1])){
                commonCriterias = new String[]{commonCriteriaList[2], commonCriteriaList[3]};
            }else if(partGroup.equals(partGroupList[2])){
                commonCriterias = new String[]{commonCriteriaList[0], commonCriteriaList[1], commonCriteriaList[2]};
            }
            for(String commonCriteria : commonCriterias){
                if(!commonCriteriaCodeArrList.contains(commonCriteria)) {
                    clickOnButton("Insert Multiple");
                    nonConformance.setValueInSpecificField("findCommonCriteriaQuery", "Common Criteria Code", commonCriteria, true);
                    clickOnConfigurationButton("Query", "findCommonCriteriaQuery");
                    clickOnGridRow("commonCriteriaListGridContainer", "", true);
                    clickOnConfigurationButton("Ok", "findCommonCriteriaQueryResult");
                    if (receivingInspection.isSpecificButtonDisplayed("partGroupCritWarningModal", "Ok")) {
                        clickOnConfigurationButton("Ok", "partGroupCritWarningModal");
                    }
                }
            }
            clickOnTab("Query");
        }

//  Commodity to Common Relation
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Commodity To Common Relation");
        String[] commodityCodeCommonCriterias = new String[0];
        for(String commodityCode : commodityCodeList){
            nonConformance.setValueInSpecificField("tab_commodity_query","Commodity Code", commodityCode, true);
            clickOnConfigurationButton("Ok", "tab_commodity_query");
            clickOnTab("Common Criteria Relation");
            String[] commonCriteriaCodeList = getAllGridColumnValue("riCommodityToCommonCritListGridContainer", "Common Criteria Code");
            List<String> commonCriteriaCodeArrList = Arrays.asList(commonCriteriaCodeList);

            if(commodityCode.equals(commodityCodeList[0])){
                commodityCodeCommonCriterias = new String[]{commonCriteriaList[3], commonCriteriaList[4]};
            }else if(commodityCode.equals(commodityCodeList[1])){
                commodityCodeCommonCriterias = new String[]{commonCriteriaList[0], commonCriteriaList[1]};
            }else if(commodityCode.equals(commodityCodeList[2])){
                commodityCodeCommonCriterias = new String[]{commonCriteriaList[2], commonCriteriaList[3], commonCriteriaList[4]};
            }
            for(String commonCriteria : commodityCodeCommonCriterias){
                if(!commonCriteriaCodeArrList.contains(commonCriteria)) {
                    clickOnButton("Insert Multiple");
                    nonConformance.setValueInSpecificField("findCommonCriteriaQuery", "Common Criteria Code", commonCriteria, true);
                    clickOnConfigurationButton("Query", "findCommonCriteriaQuery");
                    clickOnGridRow("commonCriteriaListGridContainer", "", true);
                    clickOnConfigurationButton("Ok", "findCommonCriteriaQueryResult");
                    if (receivingInspection.isSpecificButtonDisplayed("commodityCritWarningModal", "Ok")) {
                        clickOnConfigurationButton("Ok", "commodityCritWarningModal");
                    }
                }
            }
            clickOnTab("Query");
        }

//Creating Specific Criteria with some combinations of Part Number, Supplier Number & Manufacturer
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Specific Criteria");
        for (int i=0; i < specificCriteriaList.length; i++ ){
            clickOnTab("Query");
            masterData.selectDeselectCheckboxInMasterData("","Active", true);
            nonConformance.setValueInSpecificField("reporting", "Specific Criteria Code", specificCriteriaList[i], false);
            clickOnConfigurationButton("Ok", "reporting");
            clickOnTab("List");
            if (verifyGridIsEmpty(receivingInspection.divIDriSpecificCriteriaListGridContainer) || !specificCriteriaList[i].equalsIgnoreCase(getGridColumnValue(receivingInspection.divIDriSpecificCriteriaListGridContainer,"Specific Criteria Code", 10))){
                clickOnTab("Query");
                masterData.selectDeselectCheckboxInMasterData("","Active", false);
                nonConformance.setValueInSpecificField("reporting", "Specific Criteria Code", specificCriteriaList[i], false);
                clickOnConfigurationButton("Ok", "reporting");
                clickOnTab("List");
                if (verifyGridIsEmpty(receivingInspection.divIDriSpecificCriteriaListGridContainer) || !specificCriteriaList[i].equalsIgnoreCase(getGridColumnValue(receivingInspection.divIDriSpecificCriteriaListGridContainer,"Specific Criteria Code", 10))){
                    clickOnTab("Specific Criteria");
                    clickOnConfigurationButton("New", "navBar");
                    nonConformance.clearSpecificInputField("Manufacturer", false);
                    nonConformance.setValueInSpecificField("specificCritDetailScreen", "Specific Criteria Code", specificCriteriaList[i], false);
                    nonConformance.verifySelectDeselectCheckbox("First Article", true);
                    nonConformance.verifySelectDeselectCheckbox("Periodic Inspection", true);
                    nonConformance.verifySelectDeselectCheckbox("Source Inspection", true);
                    nonConformance.verifySelectDeselectCheckbox("Standard Lot", true);
                    nonConformance.verifySelectDeselectCheckbox("Engineering", true);
                    nonConformance.verifySelectDeselectCheckbox("Certified", true);
                    nonConformance.setValueInSpecificField("Quantity or %", "1", false);
                    if (i<3){
                        nonConformance.setValueInSpecificField("Part Number", partNumberList[0], false);
                        if(i!=2) {
                            nonConformance.setValueInSpecificField("Supplier", supplierNumberList[0], false);
                        }
                        if(i==1){
                            nonConformance.setValueInSpecificField("Manufacturer", manufacturerList[0]);
                        }
                    } else{
                        nonConformance.setValueInSpecificField("Part Number", partNumberList[1], false);
                        if(i!=5) {
                            nonConformance.setValueInSpecificField("Supplier", supplierNumberList[1], false);
                        }
                        if(i==4){
                            nonConformance.setValueInSpecificField("Manufacturer", manufacturerList[1]);
                        }
                    }
                    clickOnConfigurationButton("Save", "navBar");
                }else{
                    clickOnButton("Reactivate");
                }
            }
        }
        if (supplierMaster.testFailure || nonConformance.testFailure || ncSetup.testFailure || obj.testFailure || accessControl.testFailure || masterData.testFailure || supplierManagement.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }
    }
}
