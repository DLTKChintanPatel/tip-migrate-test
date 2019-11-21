package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.*;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.ReceivingInspectionModule.ReceivingInspection;

public class SanityComplaintHandling extends ApplicationKeywords {

    private BaseClass obj;

    public SanityComplaintHandling(BaseClass obj){
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1483] Sanity test case for Cost / Work Type sub-menu in Complaint Handling
     */
    public void costWorkTypeSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        Administration administration = new Administration(obj);

        String costWorkType = getRandomString(7);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        clickOnSideTab(GOR.complaintHandlingMenu);
        clickOnAccessControlTab(GOR.costWorkTypeSubMenu);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnTab(ComplaintHandling.formViewTabName);
        clickOnConfigurationButton(ComplaintHandling.newButtonName, ComplaintHandling.pageContentDivId);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.costWorkTypeInputFieldName, costWorkType, false);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.saveButtonName, ComplaintHandling.pageContentDivId);
        clickOnTab(ComplaintHandling.queryTabName);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.costWorkTypeInputFieldName, costWorkType, false);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.reportingDivId);
        assertEquals(getGridColumnValue(ComplaintHandling.costWorkTypeGridContainerDivID, ComplaintHandling.costWorkTypeColumnName), costWorkType, "Cost / Work Type grid Cost / Work Type column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.costWorkTypeGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Cost / Work Type Group grid description column value should be same as expected value");
        clickOnTab(ComplaintHandling.formViewTabName);
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.reportingDivId, ComplaintHandling.costWorkTypeInputFieldName, false), costWorkType, "Cost / Work Type input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.saveButtonName, ComplaintHandling.pageContentDivId);
        clickOnConfigurationButton(ComplaintHandling.deleteButtonName, ComplaintHandling.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(ComplaintHandling.deleteRecordPopUpText, ComplaintHandling.yesButtonName);
        clickOnTab(ComplaintHandling.queryTabName);
        clickOnConfigurationButton(ComplaintHandling.clearButtonName, ComplaintHandling.reportingDivId);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.reportingDivId);
        assertEquals(getGridColumnValue(ComplaintHandling.costWorkTypeGridContainerDivID, ComplaintHandling.costWorkTypeColumnName), costWorkType, "Cost / Work Type grid Cost / Work Type column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.costWorkTypeGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Cost / Work Type grid description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(ComplaintHandling.reactivateButtonName);
        clickOnTab(ComplaintHandling.queryTabName);
        clickOnConfigurationButton(ComplaintHandling.clearButtonName, ComplaintHandling.reportingDivId);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.reportingDivId);
        filterGridColumn(ComplaintHandling.costWorkTypeColumnName, costWorkType);
        clickOnGridRow(ComplaintHandling.costWorkTypeGridContainerDivID, costWorkType, false);
        assertEquals(getGridColumnValue(ComplaintHandling.costWorkTypeGridContainerDivID, ComplaintHandling.costWorkTypeColumnName), costWorkType, "Cost / Work Type grid Cost / Work Type column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.costWorkTypeGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Cost / Work Type grid description column value should be same as expected value");
        clickOnTab(ComplaintHandling.formViewTabName);
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.reportingDivId, ComplaintHandling.costWorkTypeInputFieldName, false), costWorkType, "Cost / Work Type input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.reportingDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1483] Sanity test case for Customer Type sub-menu in Complaint Handling
     */
    public void customerTypeSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        Administration administration = new Administration(obj);

        String customerType = getRandomString(6);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        clickOnSideTab(GOR.complaintHandlingMenu);
        clickOnAccessControlTab(GOR.customerTypeSubMenu);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnTab(ComplaintHandling.formViewTabName);
        clickOnConfigurationButton(ComplaintHandling.newButtonName, ComplaintHandling.pageContentDivId);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.customerTypeInputFieldName, customerType, false);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.saveButtonName, ComplaintHandling.pageContentDivId);
        clickOnTab(ComplaintHandling.queryTabName);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.customerTypeInputFieldName, customerType, false);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.reportingDivId);
        assertEquals(getGridColumnValue(ComplaintHandling.customerTypeGridContainerDivID, ComplaintHandling.customerTypeColumnName), customerType, "Customer Type grid Customer Type column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.customerTypeGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Customer Type Group grid description column value should be same as expected value");
        clickOnTab(ComplaintHandling.formViewTabName);
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.reportingDivId, ComplaintHandling.customerTypeInputFieldName, false), customerType, "Customer Type input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.saveButtonName, ComplaintHandling.pageContentDivId);
        clickOnConfigurationButton(ComplaintHandling.deleteButtonName, ComplaintHandling.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(ComplaintHandling.deleteRecordPopUpText, ComplaintHandling.yesButtonName);
        clickOnTab(ComplaintHandling.queryTabName);
        clickOnConfigurationButton(ComplaintHandling.clearButtonName, ComplaintHandling.reportingDivId);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.reportingDivId);
        assertEquals(getGridColumnValue(ComplaintHandling.customerTypeGridContainerDivID, ComplaintHandling.customerTypeColumnName), customerType, "Customer Type grid Customer Type column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.customerTypeGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Customer Type grid description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(ComplaintHandling.reactivateButtonName);
        clickOnTab(ComplaintHandling.queryTabName);
        clickOnConfigurationButton(ComplaintHandling.clearButtonName, ComplaintHandling.reportingDivId);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.reportingDivId);
        filterGridColumn(ComplaintHandling.customerTypeColumnName, customerType);
        clickOnGridRow(ComplaintHandling.customerTypeGridContainerDivID, customerType, false);
        assertEquals(getGridColumnValue(ComplaintHandling.customerTypeGridContainerDivID, ComplaintHandling.customerTypeColumnName), customerType, "Customer Type grid Customer Type column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.customerTypeGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Customer Type grid description column value should be same as expected value");
        clickOnTab(ComplaintHandling.formViewTabName);
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.reportingDivId, ComplaintHandling.customerTypeInputFieldName, false), customerType, "Customer Type input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.reportingDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1483] Sanity test case for Environment sub-menu in Complaint Handling
     */
    public void environmentSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        Administration administration = new Administration(obj);

        String environment = getRandomString(7);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        clickOnSideTab(GOR.complaintHandlingMenu);
        clickOnAccessControlTab(GOR.environmentSubMenu);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnTab(ComplaintHandling.environmentTabName);
        clickOnConfigurationButton(ComplaintHandling.newButtonName, ComplaintHandling.pageContentDivId);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.environmentInputFieldName, environment, false);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.saveButtonName, ComplaintHandling.pageContentDivId);
        clickOnTab(ComplaintHandling.queryTabName);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.environmentInputFieldName, environment, false);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.printViewContainerDivId);
        assertEquals(getGridColumnValue(ComplaintHandling.environmentListGridContainerDivID, ComplaintHandling.environmentColumnName), environment, "Environment grid Environment column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.environmentListGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Environment Group grid description column value should be same as expected value");
        clickOnTab(ComplaintHandling.environmentTabName);
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.environmentInputFieldName, false), environment, "Environment input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.saveButtonName, ComplaintHandling.pageContentDivId);
        clickOnConfigurationButton(ComplaintHandling.deleteButtonName, ComplaintHandling.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(ComplaintHandling.deleteRecordPopUpText, ComplaintHandling.yesButtonName);
        clickOnTab(ComplaintHandling.queryTabName);
        clickOnConfigurationButton(ComplaintHandling.clearButtonName, ComplaintHandling.printViewContainerDivId);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.printViewContainerDivId);
        assertEquals(getGridColumnValue(ComplaintHandling.environmentListGridContainerDivID, ComplaintHandling.environmentColumnName), environment, "Environment grid Environment column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.environmentListGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Environment grid description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(ComplaintHandling.reactivateButtonName);
        clickOnTab(ComplaintHandling.queryTabName);
        clickOnConfigurationButton(ComplaintHandling.clearButtonName, ComplaintHandling.printViewContainerDivId);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.printViewContainerDivId);
        filterGridColumn(ComplaintHandling.environmentColumnName, environment);
        clickOnGridRow(ComplaintHandling.environmentListGridContainerDivID, environment, false);
        assertEquals(getGridColumnValue(ComplaintHandling.environmentListGridContainerDivID, ComplaintHandling.environmentColumnName), environment, "Environment grid Environment column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.environmentListGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Environment grid description column value should be same as expected value");
        clickOnTab(ComplaintHandling.environmentTabName);
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.environmentInputFieldName, false), environment, "Environment input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1483] Sanity test case for Event Location sub-menu in Complaint Handling
     */
    public void eventLocationSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        Administration administration = new Administration(obj);

        String eventLocation = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        clickOnSideTab(GOR.complaintHandlingMenu);
        clickOnAccessControlTab(GOR.eventLocationSubMenu);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnTab(ComplaintHandling.eventLocationTabName);
        clickOnConfigurationButton(ComplaintHandling.newButtonName, ComplaintHandling.pageContentDivId);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.eventLocationInputFieldName, eventLocation, false);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.saveButtonName, ComplaintHandling.pageContentDivId);
        clickOnTab(ComplaintHandling.queryTabName);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.eventLocationInputFieldName, eventLocation, false);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.printViewContainerDivId);
        assertEquals(getGridColumnValue(ComplaintHandling.eventLocationListGridContainerDivID, ComplaintHandling.eventLocationColumnName), eventLocation, "Event Location grid Event Location column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.eventLocationListGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Event Location Group grid description column value should be same as expected value");
        clickOnTab(ComplaintHandling.eventLocationTabName);
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.eventLocationInputFieldName, false), eventLocation, "Event Location input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.saveButtonName, ComplaintHandling.pageContentDivId);
        clickOnConfigurationButton(ComplaintHandling.deleteButtonName, ComplaintHandling.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(ComplaintHandling.deleteRecordPopUpText, ComplaintHandling.yesButtonName);
        clickOnTab(ComplaintHandling.queryTabName);
        clickOnConfigurationButton(ComplaintHandling.clearButtonName, ComplaintHandling.printViewContainerDivId);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.printViewContainerDivId);
        assertEquals(getGridColumnValue(ComplaintHandling.eventLocationListGridContainerDivID, ComplaintHandling.eventLocationColumnName), eventLocation, "Event Location grid Event Location column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.eventLocationListGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Event Location grid description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(ComplaintHandling.reactivateButtonName);
        clickOnTab(ComplaintHandling.queryTabName);
        clickOnConfigurationButton(ComplaintHandling.clearButtonName, ComplaintHandling.printViewContainerDivId);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.printViewContainerDivId);
        filterGridColumn(ComplaintHandling.eventLocationColumnName, eventLocation);
        clickOnGridRow(ComplaintHandling.eventLocationListGridContainerDivID, eventLocation, false);
        assertEquals(getGridColumnValue(ComplaintHandling.eventLocationListGridContainerDivID, ComplaintHandling.eventLocationColumnName), eventLocation, "Event Location grid Event Location column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.eventLocationListGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Event Location grid description column value should be same as expected value");
        clickOnTab(ComplaintHandling.eventLocationTabName);
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.eventLocationInputFieldName, false), eventLocation, "Event Location input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1483] Sanity test case for Manufacturer Site sub-menu in Complaint Handling
     */
    public void manufacturerSiteSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        Administration administration = new Administration(obj);

        String manufacturerSite  = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        clickOnSideTab(GOR.complaintHandlingMenu);
        clickOnAccessControlTab(GOR.manufacturerSiteSubMenu);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnTab(ComplaintHandling.manufacturerSiteTabName);
        clickOnConfigurationButton(ComplaintHandling.newButtonName, ComplaintHandling.pageContentDivId);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.manufacturerSiteInputFieldName, manufacturerSite, false);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.saveButtonName, ComplaintHandling.pageContentDivId);
        clickOnTab(ComplaintHandling.queryTabName);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.manufacturerSiteInputFieldName, manufacturerSite, false);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.printViewContainerDivId);
        assertEquals(getGridColumnValue(ComplaintHandling.manufacturerSiteListGridContainerDivID, ComplaintHandling.manufacturerSiteColumnName), manufacturerSite, "Manufacturer Site grid Manufacturer Site column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.manufacturerSiteListGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Manufacturer Site Group grid description column value should be same as expected value");
        clickOnTab(ComplaintHandling.manufacturerSiteTabName);
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.manufacturerSiteInputFieldName, false), manufacturerSite, "Manufacturer Site input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.saveButtonName, ComplaintHandling.pageContentDivId);
        clickOnConfigurationButton(ComplaintHandling.deleteButtonName, ComplaintHandling.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(ComplaintHandling.deleteRecordPopUpText, ComplaintHandling.yesButtonName);
        clickOnTab(ComplaintHandling.queryTabName);
        clickOnConfigurationButton(ComplaintHandling.clearButtonName, ComplaintHandling.printViewContainerDivId);
        nonconformance.setValueInSpecificField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.printViewContainerDivId);
        assertEquals(getGridColumnValue(ComplaintHandling.manufacturerSiteListGridContainerDivID, ComplaintHandling.manufacturerSiteColumnName), manufacturerSite, "Manufacturer Site grid Manufacturer Site column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.manufacturerSiteListGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Manufacturer Site grid description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(ComplaintHandling.reactivateButtonName);
        clickOnTab(ComplaintHandling.queryTabName);
        clickOnConfigurationButton(ComplaintHandling.clearButtonName, ComplaintHandling.printViewContainerDivId);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.printViewContainerDivId);
        filterGridColumn(ComplaintHandling.manufacturerSiteColumnName, manufacturerSite);
        clickOnGridRow(ComplaintHandling.manufacturerSiteListGridContainerDivID, manufacturerSite, false);
        assertEquals(getGridColumnValue(ComplaintHandling.manufacturerSiteListGridContainerDivID, ComplaintHandling.manufacturerSiteColumnName), manufacturerSite, "Manufacturer Site grid Manufacturer Site column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.manufacturerSiteListGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Manufacturer Site grid description column value should be same as expected value");
        clickOnTab(ComplaintHandling.manufacturerSiteTabName);
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.printViewContainerDivId, ComplaintHandling.manufacturerSiteInputFieldName, false), manufacturerSite, "Manufacturer Site input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1483] Sanity test case for Source Code sub-menu in Complaint Handling
     */
    public void sourceCodeSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        Administration administration = new Administration(obj);

        String sourceCode = getRandomString(7);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        clickOnSideTab(GOR.complaintHandlingMenu);
        clickOnAccessControlTab(GOR.sourceCodeSubMenu);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnTab(ComplaintHandling.formViewTabName);
        clickOnConfigurationButton(ComplaintHandling.newButtonName, ComplaintHandling.pageContentDivId);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.sourceCodeInputFieldName, sourceCode, false);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.saveButtonName, ComplaintHandling.pageContentDivId);
        clickOnTab(ComplaintHandling.queryTabName);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.sourceCodeInputFieldName, sourceCode, false);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.reportingDivId);
        assertEquals(getGridColumnValue(ComplaintHandling.sourceCodeGridContainerDivID, ComplaintHandling.sourceCodeColumnName), sourceCode, "Source Code grid Source Code column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.sourceCodeGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Source Code Group grid description column value should be same as expected value");
        clickOnTab(ComplaintHandling.formViewTabName);
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.reportingDivId, ComplaintHandling.sourceCodeInputFieldName, false), sourceCode, "Source Code input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(ComplaintHandling.saveButtonName, ComplaintHandling.pageContentDivId);
        clickOnConfigurationButton(ComplaintHandling.deleteButtonName, ComplaintHandling.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(ComplaintHandling.deleteRecordPopUpText, ComplaintHandling.yesButtonName);
        clickOnTab(ComplaintHandling.queryTabName);
        clickOnConfigurationButton(ComplaintHandling.clearButtonName, ComplaintHandling.reportingDivId);
        nonconformance.setValueInSpecificField(ComplaintHandling.reportingDivId, ComplaintHandling.descriptionInputFieldName, description, false);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.reportingDivId);
        assertEquals(getGridColumnValue(ComplaintHandling.sourceCodeGridContainerDivID, ComplaintHandling.sourceCodeColumnName), sourceCode, "Source Code grid Source Code column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.sourceCodeGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Source Code grid description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(ComplaintHandling.reactivateButtonName);
        clickOnTab(ComplaintHandling.queryTabName);
        clickOnConfigurationButton(ComplaintHandling.clearButtonName, ComplaintHandling.reportingDivId);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(ComplaintHandling.okButtonName, ComplaintHandling.reportingDivId);
        filterGridColumn(ComplaintHandling.sourceCodeColumnName, sourceCode);
        clickOnGridRow(ComplaintHandling.sourceCodeGridContainerDivID, sourceCode, false);
        assertEquals(getGridColumnValue(ComplaintHandling.sourceCodeGridContainerDivID, ComplaintHandling.sourceCodeColumnName), sourceCode, "Source Code grid Source Code column value should be same as expected value");
        assertEquals(getGridColumnValue(ComplaintHandling.sourceCodeGridContainerDivID, ComplaintHandling.descriptionColumnName), description, "Source Code grid description column value should be same as expected value");
        clickOnTab(ComplaintHandling.formViewTabName);
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.reportingDivId, ComplaintHandling.sourceCodeInputFieldName, false), sourceCode, "Source Code input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(ComplaintHandling.reportingDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
