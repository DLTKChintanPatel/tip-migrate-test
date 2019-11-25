package scenarios.ReceivingInspection;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.ReceivingInspectionModule.ReceivingInspection;

public class CreateReceivingInspectionWithPreloadedData extends ApplicationKeywords {

    BaseClass obj;
    Nonconformance nonConformance;
    ReceivingInspection receivingInspection;

    public CreateReceivingInspectionWithPreloadedData(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    @SuppressWarnings("static-access")
    public void createRI() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        receivingInspection = new ReceivingInspection(obj);

        String[] riNumberList = retrieve("RI_Number").split(",");
        String[] partNumberList = retrieve("PartNumberList").split(",");
        String[] supplierNumberList = retrieve("SupplierNumberList").split(",");
        String[] manufacturerList = retrieve("ManufacturerList").split(",");
        String[] commonCriteriaList = retrieve("CommonCriteriaList").split(",");
        String[] partGroupList = retrieve("PartGroupList").split(",");
        String[] commodityCodeList = retrieve("CommodityCodeList").split(",");

//Create RI
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection Maintenance");

        for (String riNumber: riNumberList){
            clickOnTab("List");
            receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
            nonConformance.selectQueryOption("Receiver Number");
            nonConformance.selectQueryConditionOption("Equals");
            nonConformance.insertDataInSearchField(riNumber.toUpperCase());
            clickOnButton("Find");
            clickOnTab("List");
            if (verifyGridIsEmpty(receivingInspection.divIDreceivingInspectionMaintenanceGridContainer) || !riNumber.equalsIgnoreCase(getGridColumnValue(receivingInspection.divIDreceivingInspectionMaintenanceGridContainer, "Receiver Number", 10))){
                clickOnConfigurationButton("New","pageContent");
                clickOnRadioButton("Receiving Inspection", true);
                clickOnConfigurationButton("Ok", "createRiModal");
                nonConformance.setValueInSpecificField("Receiver Number", riNumber, false);
                nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
                if(riNumber.equalsIgnoreCase(riNumberList[0]) || riNumber.equalsIgnoreCase(riNumberList[1]) || riNumber.equalsIgnoreCase(riNumberList[2])){
                    clickOnDots("Part Number");
                    receivingInspection.setValueIntoFindPartNumberPopUpInputFields("Part Number", partNumberList[0], true);
                    clickOnConfigurationButton("Query", "findPartNumberQuery");
                    clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
                }
                else if(riNumber.equalsIgnoreCase(riNumberList[3]) || riNumber.equalsIgnoreCase(riNumberList[4]) || riNumber.equalsIgnoreCase(riNumberList[5])){
                    clickOnDots("Part Number");
                    receivingInspection.setValueIntoFindPartNumberPopUpInputFields("Part Number", partNumberList[1], true);
                    clickOnConfigurationButton("Query", "findPartNumberQuery");
                    clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
                }
                if(riNumber.equalsIgnoreCase(riNumberList[0]) || riNumber.equalsIgnoreCase(riNumberList[1])){
                    clickOnDots("Supplier");
                    setValueIntoPopUpInputFields("findSupplierQuery", "Supplier", supplierNumberList[0], true);
                    clickOnConfigurationButton("Query", "findSupplierQuery");
                    clickOnConfigurationButton("Ok", "findSupplierQueryResult");
                }
                else if(riNumber.equalsIgnoreCase(riNumberList[3]) || riNumber.equalsIgnoreCase(riNumberList[4])){
                    clickOnDots("Supplier");
                    setValueIntoPopUpInputFields("findSupplierQuery", "Supplier", supplierNumberList[1], true);
                    clickOnConfigurationButton("Query", "findSupplierQuery");
                    clickOnConfigurationButton("Ok", "findSupplierQueryResult");
                }
                if(riNumber.equalsIgnoreCase(riNumberList[1])){
                    clickOnDots("Manufacturer");
                    setValueIntoPopUpInputFields("findManufacturerQuery", "Manufacturer", manufacturerList[0], true);
                    clickOnConfigurationButton("Query", "findManufacturerQuery");
                    clickOnConfigurationButton("Ok", "findManufacturerQueryResult");
                }
                else if(riNumber.equalsIgnoreCase(riNumberList[4])){
                    clickOnDots("Manufacturer");
                    setValueIntoPopUpInputFields("findManufacturerQuery", "Manufacturer", manufacturerList[1], true);
                    clickOnConfigurationButton("Query", "findManufacturerQuery");
                    clickOnConfigurationButton("Ok", "findManufacturerQueryResult");
                }
                clickOnTab("Date Detail");
                nonConformance.setValueInSpecificField("Date Received", nonConformance.getCurrentDate("MM/dd/yyyy"), false);
                nonConformance.setValueInSpecificField("Date MRP Needed", nonConformance.getFutureDate(30,"MM/dd/yyyy"), false);
                clickOnConfigurationButton("Save","pageContent");
            }
        }

//Verify Relation Between Specific Criteria and (Part Number, Supplier Number & Manufacturer)
        clickOnSideTab("Receiving Inspection");
        clickOnAccessControlTab("Receiving Inspection");
        for (String riNumber: riNumberList){
            clickOnTab("List");
            receivingInspection.selectDeselectCheckboxInReceivingInspection("Waiting Inspection", false);
            nonConformance.selectQueryOption("Receiver Number");
            nonConformance.selectQueryConditionOption("Equals");
            nonConformance.insertDataInSearchField(riNumber.toUpperCase());
            clickOnButton("Find");
            if (!verifyGridIsEmpty(receivingInspection.divIDreceivingInspectionGridContainer) || riNumber.equals(getGridColumnValue(receivingInspection.divIDreceivingInspectionGridContainer, "Receiver Number", 10))){
                clickOnTab("Identification");
                if(!isSpecificButtonDisabled("Initiate")) {
                    clickOnConfigurationButton("Initiate","pageContent");
                    isSpecificPopUpPresent("Set Inspection Parameters", "riinitiationmodal");
                    nonConformance.clickOnAccessControlButton("Ok","riinitiationmodal");
                }
                clickOnTab("Identification");
                if(riNumber.equalsIgnoreCase(riNumberList[0])){
                    receivingInspection.isSpecificTextAvailableInInputField("Part Number", true, partNumberList[0]);
                    receivingInspection.isSpecificTextAvailableInInputField("Supplier", true, supplierNumberList[0]);
                    receivingInspection.isSpecificTextAvailableInInputField("Part Group", true, partGroupList[0]);
                    receivingInspection.isSpecificTextAvailableInInputField("Commodity Code", true, commodityCodeList[0]);
                }else if(riNumber.equalsIgnoreCase(riNumberList[1])){
                    receivingInspection.isSpecificTextAvailableInInputField("Part Number", true, partNumberList[0]);
                    receivingInspection.isSpecificTextAvailableInInputField("Supplier", true, supplierNumberList[0]);
                    receivingInspection.isSpecificTextAvailableInInputField("Part Group", true, partGroupList[0]);
                    receivingInspection.isSpecificTextAvailableInInputField("Manufacturer", true, manufacturerList[0]);
                    receivingInspection.isSpecificTextAvailableInInputField("Commodity Code", true, commodityCodeList[0]);
                }else if(riNumber.equalsIgnoreCase(riNumberList[2])){
                    receivingInspection.isSpecificTextAvailableInInputField("Part Number", true, partNumberList[0]);
                    receivingInspection.isSpecificTextAvailableInInputField("Part Group", true, partGroupList[0]);
                    receivingInspection.isSpecificTextAvailableInInputField("Commodity Code", true, commodityCodeList[0]);
                }else if(riNumber.equalsIgnoreCase(riNumberList[3])){
                    receivingInspection.isSpecificTextAvailableInInputField("Part Number", true, partNumberList[1]);
                    receivingInspection.isSpecificTextAvailableInInputField("Supplier", true, supplierNumberList[1]);
                    receivingInspection.isSpecificTextAvailableInInputField("Part Group", true, partGroupList[1]);
                    receivingInspection.isSpecificTextAvailableInInputField("Commodity Code", true, commodityCodeList[1]);
                }else if(riNumber.equalsIgnoreCase(riNumberList[4])){
                    receivingInspection.isSpecificTextAvailableInInputField("Part Number", true, partNumberList[1]);
                    receivingInspection.isSpecificTextAvailableInInputField("Supplier", true, supplierNumberList[1]);
                    receivingInspection.isSpecificTextAvailableInInputField("Part Group", true, partGroupList[1]);
                    receivingInspection.isSpecificTextAvailableInInputField("Manufacturer", true, manufacturerList[1]);
                    receivingInspection.isSpecificTextAvailableInInputField("Commodity Code", true, commodityCodeList[1]);
                }else if(riNumber.equalsIgnoreCase(riNumberList[5])){
                    receivingInspection.isSpecificTextAvailableInInputField("Part Number", true, partNumberList[1]);
                    receivingInspection.isSpecificTextAvailableInInputField("Part Group", true, partGroupList[1]);
                    receivingInspection.isSpecificTextAvailableInInputField("Commodity Code", true, commodityCodeList[1]);
                }
                clickOnTab("Criteria");
            } else {
                testStepFailed("RI Number" + riNumber + " was not created successfully");
            }

            if (!verifyGridIsEmpty(receivingInspection.divIDreceivingInspectionCriteriaGridContainer)){
                String[] criteriaCodeList = getAllGridColumnValue(receivingInspection.divIDreceivingInspectionCriteriaGridContainer, "Criteria Code");
                if(riNumber.equalsIgnoreCase(riNumberList[3]) || riNumber.equalsIgnoreCase(riNumberList[4]) || riNumber.equalsIgnoreCase(riNumberList[5])){
                    for(String criteriaCode : criteriaCodeList) {
                        if(criteriaCode.equalsIgnoreCase(commonCriteriaList[0]) || criteriaCode.equalsIgnoreCase(commonCriteriaList[1]) || criteriaCode.equalsIgnoreCase(commonCriteriaList[2]) || criteriaCode.equalsIgnoreCase(commonCriteriaList[3])) {
                            testStepPassed("Criteria Code Found: " + criteriaCode + " For RI Number: " + riNumber);
                        }
                        else
                            testStepFailed("Expected Criteria: " + criteriaCode + " not found for Ri Number: " + riNumber);
                    }
                } else if(riNumber.equalsIgnoreCase(riNumberList[0]) || riNumber.equalsIgnoreCase(riNumberList[1]) || riNumber.equalsIgnoreCase(riNumberList[2])){
                    for(String criteriaCode : criteriaCodeList) {
                        if(criteriaCode.equalsIgnoreCase(commonCriteriaList[0]) || criteriaCode.equalsIgnoreCase(commonCriteriaList[1]) || criteriaCode.equalsIgnoreCase(commonCriteriaList[3]) || criteriaCode.equalsIgnoreCase(commonCriteriaList[4])) {
                            testStepPassed("Criteria Code Found: " + criteriaCode + " For RI Number: " + riNumber);
                        }
                        else
                            testStepFailed("Expected Criteria: " +criteriaCode+ " not found for Ri Number: " + riNumber);
                    }
                }
                else
                    testStepFailed("Expected Criteria not found for Ri Number: " + riNumber + "Criteria Code list is expected something else but found: " + String.valueOf(criteriaCodeList.length));
            }
            else {
                testStepFailed("There is no Criteria for Ri Number: " + riNumber);
            }
        }

        if (nonConformance.testFailure || obj.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }
    }
}
