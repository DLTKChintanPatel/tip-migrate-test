package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.Administration;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.ReceivingInspectionModule.ReceivingInspection;

public class SanityAccessControl extends ApplicationKeywords {

    private BaseClass obj;

    public SanityAccessControl(BaseClass obj){
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1480] Sanity test case for Approval Group sub-menu in Access Control
     */
    public void approvalGroupSanityTest(){
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);

        String approvalGroup = getRandomString(4);
        String approvalGroupDescription = getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.approvalGroupSubMenu);
        clickOnTab(AccessControl.approvalGroupTabName);
        clickOnConfigurationButton(AccessControl.newButtonName, AccessControl.pageContentDivId);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId, AccessControl.approvalGroupInputFieldName, approvalGroup, false);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, approvalGroupDescription, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnTab(AccessControl.queryTabName);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId ,AccessControl.approvalGroupInputFieldName, approvalGroup, false);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, approvalGroupDescription, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.reportingDivId);
        assertEquals(getGridColumnValue(AccessControl.arrovalGroupID, AccessControl.approvalGroupColumnName), approvalGroup, "Approval Group grid approval group column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.arrovalGroupID, AccessControl.descriptionColumnName), approvalGroupDescription, "Approval Group grid description column value should be same as expected value");
        clickOnTab(AccessControl.approvalGroupTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.reportingDivId, AccessControl.approvalGroupInputFieldName, false), approvalGroup, "Approval Group input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, false), approvalGroupDescription, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        approvalGroupDescription = getRandomString(4);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, approvalGroupDescription, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnConfigurationButton(AccessControl.deleteButtonName, AccessControl.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(AccessControl.deleteRecordPopUpText, AccessControl.yesButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.reportingDivId);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, approvalGroupDescription, false);
        masterData.selectDeselectCheckboxInMasterData(AccessControl.reportingDivId, AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.reportingDivId);
        assertEquals(getGridColumnValue(AccessControl.arrovalGroupID, AccessControl.approvalGroupColumnName), approvalGroup, "Approval Group grid approval group column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.arrovalGroupID, AccessControl.descriptionColumnName), approvalGroupDescription, "Approval Group grid description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(AccessControl.reactivateButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.reportingDivId);
        masterData.selectDeselectCheckboxInMasterData(AccessControl.reportingDivId, AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.reportingDivId);
        filterGridColumn(AccessControl.approvalGroupColumnName, approvalGroup);
        clickOnGridRow(AccessControl.arrovalGroupID, approvalGroup, false);
        assertEquals(getGridColumnValue(AccessControl.arrovalGroupID, AccessControl.approvalGroupColumnName), approvalGroup, "Approval Group grid approval group column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.arrovalGroupID, AccessControl.descriptionColumnName), approvalGroupDescription, "Approval Group grid description column value should be same as expected value");
        clickOnTab(AccessControl.approvalGroupTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.reportingDivId, AccessControl.approvalGroupInputFieldName, false), approvalGroup, "Approval Group input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, false), approvalGroupDescription, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1480] Sanity test case for Approval Group sub-menu in Access Control
     */
    public void countryCodeSanityTest(){
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);

        String countryCode = getRandomString(3);
        String countryName = getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.countryCodeSubMenu);
        clickOnConfigurationButton(AccessControl.newButtonName, AccessControl.pageContentDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.countryCodeInputFieldName, countryCode, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.countryNameInputFieldName, countryName, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnTab(AccessControl.queryTabName);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.countryCodeInputFieldName, countryCode, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.countryNameInputFieldName, countryName, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        assertEquals(getGridColumnValue(AccessControl.countryCodeGridContainerDivId, AccessControl.countryCodeColumnName), countryCode, "Country Code grid Country Code column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.countryCodeGridContainerDivId, AccessControl.countryNameColumnName), countryName, "Country Code grid Country Name column value should be same as expected value");
        clickOnTab(AccessControl.countryCodeTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.countryCodeInputFieldName, false), countryCode, "Country Code input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.countryNameInputFieldName, false), countryName, "Country Name input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        countryName = getRandomString(4);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.countryNameInputFieldName, countryName, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnConfigurationButton(AccessControl.deleteButtonName, AccessControl.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(AccessControl.deleteRecordPopUpText, AccessControl.yesButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.countryNameInputFieldName, countryName, false);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        assertEquals(getGridColumnValue(AccessControl.countryCodeGridContainerDivId, AccessControl.countryCodeColumnName), countryCode, "Country Code grid Country Code column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.countryCodeGridContainerDivId, AccessControl.countryNameColumnName), countryName, "Country Code grid Country Name column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(AccessControl.reactivateButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        filterGridColumn(AccessControl.countryCodeColumnName, countryCode);
        clickOnGridRow(AccessControl.countryCodeGridContainerDivId, countryCode, false);
        assertEquals(getGridColumnValue(AccessControl.countryCodeGridContainerDivId, AccessControl.countryCodeColumnName), countryCode, "Country Code grid Country Code column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.countryCodeGridContainerDivId, AccessControl.countryNameColumnName), countryName, "Country Code grid Country Name column value should be same as expected value");
        clickOnTab(AccessControl.countryCodeTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.countryCodeInputFieldName, false), countryCode, "Country Code input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.countryNameInputFieldName, false), countryName, "Country Name input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1480] Sanity test case for Department sub-menu in Access Control
     */
    public void departmentSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);

        String departmentNumber = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String departmentCode = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String departmentName = getConfigProperty("TestDataPrefix") + getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        //Performing create and query operation
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.departmentSubMenu);
        clickOnConfigurationButton(AccessControl.newButtonName, AccessControl.pageContentDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.departmentNumberInputFieldName, departmentNumber, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.departmentCodeInputFieldName, departmentCode, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.departmentNameInputFieldName, departmentName, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnTab(AccessControl.queryTabName);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.departmentNumberInputFieldName, departmentNumber, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.departmentCodeInputFieldName, departmentCode, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.departmentNameInputFieldName, departmentName, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        assertEquals(getGridColumnValue(AccessControl.codeMaintenanceDepartmentListGridContainerDivId, AccessControl.departmentNumberColumnName), departmentNumber, "Department grid Department Number column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.codeMaintenanceDepartmentListGridContainerDivId, AccessControl.departmentCodeColumnName), departmentCode, "Department grid Department Code column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.codeMaintenanceDepartmentListGridContainerDivId, AccessControl.departmentNameColumnName), departmentName, "Department grid Department Name column value should be same as expected value");
        clickOnTab(AccessControl.departmentTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.departmentNumberInputFieldName, false), departmentNumber, "Department Number input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.departmentCodeInputFieldName, false), departmentCode, "Department Code input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.departmentNameInputFieldName, false), departmentName, "Department Name input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        departmentCode = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.departmentCodeInputFieldName, departmentCode, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnConfigurationButton(AccessControl.deleteButtonName, AccessControl.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(AccessControl.deleteRecordPopUpText, AccessControl.yesButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.departmentCodeInputFieldName, departmentCode, false);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        assertEquals(getGridColumnValue(AccessControl.codeMaintenanceDepartmentListGridContainerDivId, AccessControl.departmentNumberColumnName), departmentNumber, "Department grid Department Number column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.codeMaintenanceDepartmentListGridContainerDivId, AccessControl.departmentCodeColumnName), departmentCode, "Department grid Department Code column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.codeMaintenanceDepartmentListGridContainerDivId, AccessControl.departmentNameColumnName), departmentName, "Department grid Department Name column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(AccessControl.reactivateButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        filterGridColumn(AccessControl.departmentNumberColumnName, departmentNumber);
        clickOnGridRow(AccessControl.codeMaintenanceDepartmentListGridContainerDivId, departmentNumber, false);
        assertEquals(getGridColumnValue(AccessControl.codeMaintenanceDepartmentListGridContainerDivId, AccessControl.departmentNumberColumnName), departmentNumber, "Department grid Department Number column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.codeMaintenanceDepartmentListGridContainerDivId, AccessControl.departmentCodeColumnName), departmentCode, "Department grid Department Code column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.codeMaintenanceDepartmentListGridContainerDivId, AccessControl.departmentNameColumnName), departmentName, "Department grid Department Name column value should be same as expected value");
        clickOnTab(AccessControl.departmentTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.departmentNumberInputFieldName, false), departmentNumber, "Department Number input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.departmentCodeInputFieldName, false), departmentCode, "Department Code input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.departmentNameInputFieldName, false), departmentName, "Department Name input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1480] Sanity test case for Export Classification sub-menu in Access Control
     */
    public void exportClassificationSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);

        String exportClassification = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        //Performing create and query operation
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.exportClassificationSubMenu);
        clickOnConfigurationButton(AccessControl.newButtonName, AccessControl.pageContentDivId);
        nonconformance.setValueInSpecificField(AccessControl.pageContentDivId, AccessControl.exportClassificationInputFieldName, exportClassification, false);
        nonconformance.setValueInSpecificField(AccessControl.pageContentDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnTab(AccessControl.queryTabName);
        nonconformance.setValueInSpecificField(AccessControl.pageContentDivId, AccessControl.exportClassificationInputFieldName, exportClassification, false);
        nonconformance.setValueInSpecificField(AccessControl.pageContentDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.pageContentDivId);
        assertEquals(getGridColumnValue(AccessControl.exportClassificationGridContainerDivId, AccessControl.exportClassificationColumnName), exportClassification, "Export Classification grid Export Classification column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.exportClassificationGridContainerDivId, AccessControl.descriptionColumnName), description, "Export Classification grid Description column value should be same as expected value");
        clickOnTab(AccessControl.exportClassificationTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.pageContentDivId, AccessControl.exportClassificationInputFieldName, false), exportClassification, "Export Classification input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.pageContentDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(AccessControl.pageContentDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnConfigurationButton(AccessControl.deleteButtonName, AccessControl.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(AccessControl.deleteRecordPopUpText, AccessControl.yesButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.pageContentDivId);
        nonconformance.setValueInSpecificField(AccessControl.pageContentDivId, AccessControl.descriptionInputFieldName, description, false);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.pageContentDivId);
        assertEquals(getGridColumnValue(AccessControl.exportClassificationGridContainerDivId, AccessControl.exportClassificationColumnName), exportClassification, "Export Classification grid Export Classification column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.exportClassificationGridContainerDivId, AccessControl.descriptionColumnName), description, "Export Classification grid Description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(AccessControl.reactivateButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.pageContentDivId);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.pageContentDivId);
        filterGridColumn(AccessControl.exportClassificationColumnName, exportClassification);
        clickOnGridRow(AccessControl.exportClassificationGridContainerDivId, exportClassification, false);
        assertEquals(getGridColumnValue(AccessControl.exportClassificationGridContainerDivId, AccessControl.exportClassificationColumnName), exportClassification, "Export Classification grid Export Classification column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.exportClassificationGridContainerDivId, AccessControl.descriptionColumnName), description, "Export Classification grid Description column value should be same as expected value");
        clickOnTab(AccessControl.exportClassificationTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.pageContentDivId, AccessControl.exportClassificationInputFieldName, false), exportClassification, "Export Classification input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.pageContentDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1480] Sanity test case for Export License sub-menu in Access Control
     */
    public void exportLicenseSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        AccessControl accessControl = new AccessControl(obj);

        String exportLicense = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.exportLicenseSubMenu);
        clickOnTab(AccessControl.exportLicenseTabName);
        clickOnConfigurationButton(AccessControl.newButtonName, AccessControl.pageContentDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.exportLicenseInputFieldName, exportLicense, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnTab(AccessControl.queryTabName);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.exportLicenseInputFieldName, exportLicense, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.exportLicenseColumnName), exportLicense, "Export License grid Export License column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.descriptionColumnName), description, "Export License grid Description column value should be same as expected value");
        clickOnTab(AccessControl.exportLicenseTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.exportLicenseInputFieldName, false), exportLicense, "Export License input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnConfigurationButton(AccessControl.deleteButtonName, AccessControl.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(AccessControl.deleteRecordConfirmationPopUpText, AccessControl.yesButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.reportingDivId);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, description, false);
        accessControl.selectDeselectCheckboxWithIndexValue(AccessControl.reportingDivId, AccessControl.activeCheckboxName, false, "2");
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.reportingDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.exportLicenseColumnName), exportLicense, "Export License grid Export License column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.descriptionColumnName), description, "Export License grid Description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(AccessControl.reactivateButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.reportingDivId);
        accessControl.selectDeselectCheckboxWithIndexValue(AccessControl.reportingDivId, AccessControl.activeCheckboxName, true, "2");
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.reportingDivId);
        clickOnTab(AccessControl.listTabName);
        filterGridColumn(AccessControl.exportLicenseColumnName, exportLicense);
        clickOnGridRow(AccessControl.divIDgridListContainer, exportLicense, false);
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.exportLicenseColumnName), exportLicense, "Export License grid Export License column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.descriptionColumnName), description, "Export License grid Description column value should be same as expected value");
        clickOnTab(AccessControl.exportLicenseTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.exportLicenseInputFieldName, false), exportLicense, "Export License input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure || accessControl.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1480] Sanity test case for Job Code sub-menu in Access Control
     */
    public void jobCodeSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);

        String jobCode = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.acJobCodeSubMenu);
        clickOnTab(AccessControl.jobCodeTabName);
        clickOnConfigurationButton(AccessControl.newButtonName, AccessControl.pageContentDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.jobCodeInputFieldName, jobCode, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnTab(AccessControl.queryTabName);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.jobCodeInputFieldName, jobCode, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.jobCodeColumnName), jobCode, "Job Code grid Job Code column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.descriptionColumnName), description, "Job Code grid Description column value should be same as expected value");
        clickOnTab(AccessControl.jobCodeTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.jobCodeInputFieldName, false), jobCode, "Job Code input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnConfigurationButton(AccessControl.deleteButtonName, AccessControl.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(AccessControl.deleteRecordConfirmationPopUpText, AccessControl.yesButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        masterData.selectDeselectCheckboxInMasterData(AccessControl.printViewContainerDivId, AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.jobCodeColumnName), jobCode, "Job Code grid Job Code column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.descriptionColumnName), description, "Job Code grid Description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(AccessControl.reactivateButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        masterData.selectDeselectCheckboxInMasterData(AccessControl.printViewContainerDivId, AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        filterGridColumn(AccessControl.jobCodeColumnName, jobCode);
        clickOnGridRow(AccessControl.divIDgridListContainer, jobCode, false);
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.jobCodeColumnName), jobCode, "Job Code grid Job Code column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.descriptionColumnName), description, "Job Code grid Description column value should be same as expected value");
        clickOnTab(AccessControl.jobCodeTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.jobCodeInputFieldName, false), jobCode, "Job Code input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1480] Sanity test case for Personnel Class sub-menu in Access Control
     */
    public void personnelClassSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);

        String personnelClass = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.acPersonnelClassSubMenu);
        clickOnTab(AccessControl.personnelClassTabName);
        clickOnConfigurationButton(AccessControl.newButtonName, AccessControl.pageContentDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.personnelClassInputFieldName, personnelClass, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnTab(AccessControl.queryTabName);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.personnelClassInputFieldName, personnelClass, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.personnelClassColumnName), personnelClass, "Personnel Class grid Personnel Class column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.descriptionColumnName), description, "Personnel Class grid Description column value should be same as expected value");
        clickOnTab(AccessControl.personnelClassTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.personnelClassInputFieldName, false), personnelClass, "Personnel Class input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnConfigurationButton(AccessControl.deleteButtonName, AccessControl.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(AccessControl.deleteRecordConfirmationPopUpText, AccessControl.yesButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        masterData.selectDeselectCheckboxInMasterData(AccessControl.printViewContainerDivId, AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.personnelClassColumnName), personnelClass, "Personnel Class grid Personnel Class column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.descriptionColumnName), description, "Personnel Class grid Description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(AccessControl.reactivateButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        masterData.selectDeselectCheckboxInMasterData(AccessControl.printViewContainerDivId, AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        filterGridColumn(AccessControl.personnelClassColumnName, personnelClass);
        clickOnGridRow(AccessControl.divIDgridListContainer, personnelClass, false);
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.personnelClassColumnName), personnelClass, "Personnel Class grid Personnel Class column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.descriptionColumnName), description, "Personnel Class grid Description column value should be same as expected value");
        clickOnTab(AccessControl.personnelClassTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.personnelClassInputFieldName, false), personnelClass, "Personnel Class input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1480] Sanity test case for Personnel Type sub-menu in Access Control
     */
    public void personnelTypeSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);

        String personnelType = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.acPersonnelTypeSubMenu);
        clickOnTab(AccessControl.personnelTypeTabName);
        clickOnConfigurationButton(AccessControl.newButtonName, AccessControl.pageContentDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.personnelTypeInputFieldName, personnelType, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnTab(AccessControl.queryTabName);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.personnelTypeInputFieldName, personnelType, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.personnelTypeColumnName), personnelType, "Personnel Type grid Personnel Type column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.descriptionColumnName), description, "Personnel Type grid Description column value should be same as expected value");
        clickOnTab(AccessControl.personnelTypeTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.personnelTypeInputFieldName, false), personnelType, "Personnel Type input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnConfigurationButton(AccessControl.deleteButtonName, AccessControl.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(AccessControl.deleteRecordConfirmationPopUpText, AccessControl.yesButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        masterData.selectDeselectCheckboxInMasterData(AccessControl.printViewContainerDivId, AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.personnelTypeColumnName), personnelType, "Personnel Type grid Personnel Type column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.descriptionColumnName), description, "Personnel Type grid Description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(AccessControl.reactivateButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        masterData.selectDeselectCheckboxInMasterData(AccessControl.printViewContainerDivId, AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        filterGridColumn(AccessControl.personnelTypeColumnName, personnelType);
        clickOnGridRow(AccessControl.divIDgridListContainer, personnelType, false);
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.personnelTypeColumnName), personnelType, "Personnel Type grid Personnel Type column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.divIDgridListContainer, AccessControl.descriptionColumnName), description, "Personnel Type grid Description column value should be same as expected value");
        clickOnTab(AccessControl.personnelTypeTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.personnelTypeInputFieldName, false), personnelType, "Personnel Type input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1480] Sanity test case for Subscription Identifier sub-menu in Access Control
     */
    public void subscriptionIdentifierSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        Administration administration = new Administration(obj);

        String subscriptionIdentifier = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.subscriptionIdentifierSubMenu);
        clickOnTab(AccessControl.subscriptionIdentifierTabName);
        clickOnConfigurationButton(AccessControl.newButtonName, AccessControl.pageContentDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.subscriptionIdentifierInputFieldName, subscriptionIdentifier, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnTab(AccessControl.queryTabName);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.subscriptionIdentifierInputFieldName, subscriptionIdentifier, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.subscriptionIdentifierGridContainerDivId, AccessControl.subscriptionIdentifierColumnName), subscriptionIdentifier, "Subscription Identifier grid Subscription Identifier column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.subscriptionIdentifierGridContainerDivId, AccessControl.descriptionColumnName), description, "Subscription Identifier grid Description column value should be same as expected value");
        clickOnTab(AccessControl.subscriptionIdentifierTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.subscriptionIdentifierInputFieldName, false), subscriptionIdentifier, "Subscription Identifier input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnConfigurationButton(AccessControl.deleteButtonName, AccessControl.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(AccessControl.deleteRecordPopUpText, AccessControl.yesButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.subscriptionIdentifierGridContainerDivId, AccessControl.subscriptionIdentifierColumnName), subscriptionIdentifier, "Subscription Identifier grid Subscription Identifier column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.subscriptionIdentifierGridContainerDivId, AccessControl.descriptionColumnName), description, "Subscription Identifier grid Description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(AccessControl.reactivateButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        filterGridColumn(AccessControl.subscriptionIdentifierColumnName, subscriptionIdentifier);
        clickOnGridRow(AccessControl.subscriptionIdentifierGridContainerDivId, subscriptionIdentifier, false);
        assertEquals(getGridColumnValue(AccessControl.subscriptionIdentifierGridContainerDivId, AccessControl.subscriptionIdentifierColumnName), subscriptionIdentifier, "Subscription Identifier grid Subscription Identifier column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.subscriptionIdentifierGridContainerDivId, AccessControl.descriptionColumnName), description, "Subscription Identifier grid Description column value should be same as expected value");
        clickOnTab(AccessControl.subscriptionIdentifierTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.subscriptionIdentifierInputFieldName, false), subscriptionIdentifier, "Subscription Identifier input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1480] Sanity test case for Title/Occupation sub-menu in Access Control
     */
    public void titleOccupationSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        Administration administration = new Administration(obj);
        AccessControl accessControl = new AccessControl(obj);

        String titleOccupation = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.titleOccupationSubMenu);
        clickOnTab(AccessControl.titleOccupationTabName);
        clickOnConfigurationButton(AccessControl.newButtonName, AccessControl.pageContentDivId);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId, AccessControl.titleOccupationInputFieldName, titleOccupation, false);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnTab(AccessControl.queryTabName);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId, AccessControl.titleOccupationInputFieldName, titleOccupation, false);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.reportingDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.specificInstructionListGridContainerDivId, AccessControl.titleOccupationColumnName), titleOccupation, "Title/Occupation grid Title/Occupation column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.specificInstructionListGridContainerDivId, AccessControl.descriptionColumnName), description, "Title/Occupation grid Description column value should be same as expected value");
        clickOnTab(AccessControl.titleOccupationTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.reportingDivId, AccessControl.titleOccupationInputFieldName, false), titleOccupation, "Title/Occupation input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnConfigurationButton(AccessControl.deleteButtonName, AccessControl.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(AccessControl.deleteConfirmationPopUpText, AccessControl.yesButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.reportingDivId);
        nonconformance.setValueInSpecificField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, description, false);
        accessControl.selectDeselectCheckboxWithIndexValue(AccessControl.reportingDivId, AccessControl.activeCheckboxName, false, "2");
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.reportingDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.specificInstructionListGridContainerDivId, AccessControl.titleOccupationColumnName), titleOccupation, "Title/Occupation grid Title/Occupation column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.specificInstructionListGridContainerDivId, AccessControl.descriptionColumnName), description, "Title/Occupation grid Description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(AccessControl.reactivateButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.reportingDivId);
        accessControl.selectDeselectCheckboxWithIndexValue(AccessControl.reportingDivId, AccessControl.activeCheckboxName, true, "2");
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.reportingDivId);
        clickOnTab(AccessControl.listTabName);
        filterGridColumn(AccessControl.titleOccupationColumnName, titleOccupation);
        clickOnGridRow(AccessControl.specificInstructionListGridContainerDivId, titleOccupation, false);
        assertEquals(getGridColumnValue(AccessControl.specificInstructionListGridContainerDivId, AccessControl.titleOccupationColumnName), titleOccupation, "Title/Occupation grid Title/Occupation column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.specificInstructionListGridContainerDivId, AccessControl.descriptionColumnName), description, "Title/Occupation grid Description column value should be same as expected value");
        clickOnTab(AccessControl.titleOccupationTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.reportingDivId, AccessControl.titleOccupationInputFieldName, false), titleOccupation, "Title/Occupation input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.reportingDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || administration.testFailure || obj.testFailure || accessControl.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1480] Sanity test case for Work Shift sub-menu in Access Control
     */
    public void workShiftSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        Administration administration = new Administration(obj);
        AccessControl accessControl = new AccessControl(obj);

        String workShift = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.workShiftSubMenu);
        clickOnTab(AccessControl.workShiftTabName);
        clickOnConfigurationButton(AccessControl.newButtonName, AccessControl.pageContentDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.workShiftInputFieldName, workShift, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnTab(AccessControl.queryTabName);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.workShiftInputFieldName, workShift, false);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.CodeMaintenanceWorkShiftGridContainerDivId, AccessControl.workShiftColumnName), workShift, "Work Shift grid Work Shift column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.CodeMaintenanceWorkShiftGridContainerDivId, AccessControl.descriptionColumnName), description, "Work Shift grid Description column value should be same as expected value");
        clickOnTab(AccessControl.workShiftTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.workShiftInputFieldName, false), workShift, "Work Shift input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(AccessControl.saveButtonName, AccessControl.pageContentDivId);
        clickOnConfigurationButton(AccessControl.deleteButtonName, AccessControl.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(AccessControl.deleteRecordPopUpText, AccessControl.yesButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        nonconformance.setValueInSpecificField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, description, false);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        assertEquals(getGridColumnValue(AccessControl.CodeMaintenanceWorkShiftGridContainerDivId, AccessControl.workShiftColumnName), workShift, "Work Shift grid Work Shift column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.CodeMaintenanceWorkShiftGridContainerDivId, AccessControl.descriptionColumnName), description, "Work Shift grid Description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(AccessControl.reactivateButtonName);
        clickOnTab(AccessControl.queryTabName);
        clickOnConfigurationButton(AccessControl.clearButtonName, AccessControl.printViewContainerDivId);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(AccessControl.activeCheckboxName, true);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.printViewContainerDivId);
        clickOnTab(AccessControl.listTabName);
        filterGridColumn(AccessControl.workShiftColumnName, workShift);
        clickOnGridRow(AccessControl.CodeMaintenanceWorkShiftGridContainerDivId, workShift, false);
        assertEquals(getGridColumnValue(AccessControl.CodeMaintenanceWorkShiftGridContainerDivId, AccessControl.workShiftColumnName), workShift, "Work Shift grid Work Shift column value should be same as expected value");
        assertEquals(getGridColumnValue(AccessControl.CodeMaintenanceWorkShiftGridContainerDivId, AccessControl.descriptionColumnName), description, "Work Shift grid Description column value should be same as expected value");
        clickOnTab(AccessControl.workShiftTabName);
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.workShiftInputFieldName, false), workShift, "Work Shift input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(AccessControl.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || receivingInspection.testFailure || administration.testFailure || obj.testFailure || accessControl.testFailure) {
            this.testFailure = true;
        }
    }
}
