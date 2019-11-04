package scenarios.ReceivingInspection;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.ReceivingInspectionModule.ReceivingInspection;

import java.util.Arrays;
import java.util.List;

public class CreateReceivingInspectionWithPreloadedData extends ApplicationKeywords {

    BaseClass obj;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;
    AccessControl accessControl;
    MasterData masterData;
    ReceivingInspection receivingInspection;

    public CreateReceivingInspectionWithPreloadedData(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    @SuppressWarnings("static-access")
	public void createRI() {
    	obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncSetup = new NC_Type_Setup(obj);
        accessControl = new AccessControl(obj);
        masterData = new MasterData(obj);
        receivingInspection = new ReceivingInspection(obj);

        String[] riNumberList = retrieve("RI_Number").split(",");
        String[] partNumberList = retrieve("PartNumberList").split(",");
        String[] specificCriteriaList = retrieve("SpecificCriteriaList").split(",");
        String[] supplierNumberList = retrieve("SupplierNumberList").split(",");
        String[] manufacturerList = retrieve("ManufacturerList").split(",");
        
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
            if (verifyGridIsEmpty(receivingInspection.divIDreceivingInspectionMaintenanceGridContainer) || riNumber.equals(getGridColumnValue(receivingInspection.divIDreceivingInspectionMaintenanceGridContainer, "Receiver Number", 10))){
            	clickOnConfigurationButton("New","pageContent");
                clickOnRadioButton("Receiving Inspection", true);
                clickOnConfigurationButton("Ok", "createRiModal");
                nonConformance.setValueInSpecificField("Receiver Number", riNumber, false);
                nonConformance.setValueInSpecificField("Lot Quantity", "1", false);
                if(riNumber.contains("1") || riNumber.contains("2") || riNumber.contains("3")){
                    clickOnDots("Part Number");
                    receivingInspection.setValueIntoFindPartNumberPopUpInputFields("Part Number", partNumberList[0], true);
                    clickOnConfigurationButton("Query", "findPartNumberQuery");
                    clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
                }
                else if(riNumber.contains("4") || riNumber.contains("5") || riNumber.contains("6")){
                    clickOnDots("Part Number");
                    receivingInspection.setValueIntoFindPartNumberPopUpInputFields("Part Number", partNumberList[1], true);
                    clickOnConfigurationButton("Query", "findPartNumberQuery");
                    clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
                } 
                if(riNumber.contains("1") || riNumber.contains("2")){
                	clickOnDots("Supplier");
                	setValueIntoPopUpInputFields("findSupplierQuery", "Supplier", supplierNumberList[0], true);
                    clickOnConfigurationButton("Query", "findSupplierQuery");
                    clickOnConfigurationButton("Ok", "findSupplierQueryResult");
                }
                else if(riNumber.contains("4") || riNumber.contains("5")){
                	clickOnDots("Supplier");
                	setValueIntoPopUpInputFields("findSupplierQuery", "Supplier", supplierNumberList[1], true);
                    clickOnConfigurationButton("Query", "findSupplierQuery");
                    clickOnConfigurationButton("Ok", "findSupplierQueryResult");
                }                
                if(riNumber.contains("2")){
                	clickOnDots("Manufacturer");
                	setValueIntoPopUpInputFields("findManufacturerQuery", "Manufacturer", manufacturerList[0], true);
                	clickOnConfigurationButton("Query", "findManufacturerQuery");
                    clickOnConfigurationButton("Ok", "findManufacturerQueryResult");
                }
                else if(riNumber.contains("5")){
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
            	if(isSpecificFieldIsDisable("PO Number", "RIIdentificationParentId", false)) {
            		clickOnConfigurationButton("Initiate","pageContent");
                    isSpecificPopUpPresent("Set Inspection Parameters", "riinitiationmodal");
                    nonConformance.clickOnAccessControlButton("Ok","riinitiationmodal");
            	}  
            	else
            		clickOnTab("Criteria");
            }
            
            if (!verifyGridIsEmpty(receivingInspection.divIDreceivingInspectionCriteriaGridContainer)){
            	String[] criteriaCodeList = getAllGridColumnValue(receivingInspection.divIDreceivingInspectionCriteriaGridContainer, "Criteria Code");
            	if(riNumber.contains("3") && criteriaCodeList.length == 3){
            		for(String criteriaCode : criteriaCodeList) {
            			if(criteriaCode == specificCriteriaList[0] || criteriaCode == specificCriteriaList[1] || criteriaCode == specificCriteriaList[2]) {
            				testStepPassed("Criteria Code Found: " + criteriaCode + " For RI Number: " + riNumber);
            			}
            			else
            				testStepFailed("Expected Criteria: " + criteriaCode + " not found for Ri Number: " + riNumber);
            		}
            	}
            	else if(riNumber.contains("6") && criteriaCodeList.length == 3){
            		for(String criteriaCode : criteriaCodeList) {
            			if(criteriaCode == specificCriteriaList[3] || criteriaCode == specificCriteriaList[4] || criteriaCode == specificCriteriaList[5]) {
            				testStepPassed("Criteria Code Found: " + criteriaCode + " For RI Number: " + riNumber);
            			}
            			else
            				testStepFailed("Expected Criteria: " +criteriaCode+ " not found for Ri Number: " + riNumber);
            		}
            	}
            	else if(riNumber.contains("1") && criteriaCodeList.length == 2){
            		for(String criteriaCode : criteriaCodeList) {
            			if(criteriaCode == specificCriteriaList[0] || criteriaCode == specificCriteriaList[1]) {
            				testStepPassed("Criteria Code Found: " + criteriaCode + " For RI Number: " + riNumber);
            			}
            			else
            				testStepFailed("Expected Criteria: " +criteriaCode+ " not found for Ri Number: " + riNumber);
            		}
            	}
            	else if(riNumber.contains("4") && criteriaCodeList.length == 2){
            		for(String criteriaCode : criteriaCodeList) {
            			if(criteriaCode == specificCriteriaList[3] || criteriaCode == specificCriteriaList[4]) {
            				testStepPassed("Criteria Code Found: " + criteriaCode + " For RI Number: " + riNumber);
            			}
            			else
            				testStepFailed("Expected Criteria: " +criteriaCode+ " not found for Ri Number: " + riNumber);
            		}
            	}
            	else if(riNumber.contains("2") && criteriaCodeList.length == 1){
            		for(String criteriaCode : criteriaCodeList) {
            			if(criteriaCode == specificCriteriaList[1]) {
            				testStepPassed("Criteria Code Found: " + criteriaCode + " For RI Number: " + riNumber);
            			}
            			else
            				testStepFailed("Expected Criteria: " +criteriaCode+ " not found for Ri Number: " + riNumber);
            		}
            	}
            	else if(riNumber.contains("5") && criteriaCodeList.length == 1){
            		for(String criteriaCode : criteriaCodeList) {
            			if(criteriaCode == specificCriteriaList[4]) {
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
        
        if (nonConformance.testFailure || ncSetup.testFailure || obj.testFailure || accessControl.testFailure || masterData.testFailure) {
            this.testFailure = true;
        }
    }
}
