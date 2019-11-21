package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.Administration;
import pages.CorrectiveAction;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SanityCorrectiveAction extends ApplicationKeywords {

    private BaseClass obj;

    public SanityCorrectiveAction(BaseClass obj){
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1482] Sanity test case for Category sub-menu in Corrective Action
     */
    public void categorySanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);

        String categoryCode = getRandomString(5);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnSideTab(GOR.correctiveActionMenu);
        clickOnAccessControlTab(GOR.caCategorySubMenu);
        clickOnTab(CorrectiveAction.caCategoryTabName);
        clickOnConfigurationButton(CorrectiveAction.newButtonName, CorrectiveAction.pageContentDivId);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.caCategoryCodeInputFieldName, categoryCode, false);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(CorrectiveAction.saveButtonName, CorrectiveAction.pageContentDivId);
        clickOnTab(CorrectiveAction.queryTabName);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.categoryCodeInputFieldName, categoryCode, false);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(CorrectiveAction.okButtonName, CorrectiveAction.printViewContainerDivId);
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.caCategoryCodeColumnName), categoryCode, "CA Category grid CA Category Code column value should be same as expected value");
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.descriptionColumnName), description, "CA Category Group grid description column value should be same as expected value");
        clickOnTab(CorrectiveAction.caCategoryTabName);
        assertEquals(nonconformance.getTextFromInputField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.caCategoryCodeInputFieldName, false), categoryCode, "CA Category Code input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(CorrectiveAction.saveButtonName, CorrectiveAction.pageContentDivId);
        clickOnConfigurationButton(CorrectiveAction.deleteButtonName, CorrectiveAction.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(CorrectiveAction.deleteRecordPopUpText, CorrectiveAction.yesButtonName);
        clickOnTab(CorrectiveAction.queryTabName);
        clickOnConfigurationButton(CorrectiveAction.clearButtonName, CorrectiveAction.printViewContainerDivId);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.descriptionInputFieldName, description, false);
        masterData.selectDeselectCheckboxInMasterData(CorrectiveAction.printViewContainerDivId, CorrectiveAction.activeCheckboxName, false);
        clickOnConfigurationButton(CorrectiveAction.okButtonName, CorrectiveAction.printViewContainerDivId);
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.caCategoryCodeColumnName), categoryCode, "CA Category grid CA Category Code column value should be same as expected value");
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.descriptionColumnName), description, "CA Category grid description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(CorrectiveAction.reactivateButtonName);
        clickOnTab(CorrectiveAction.queryTabName);
        clickOnConfigurationButton(CorrectiveAction.clearButtonName, CorrectiveAction.printViewContainerDivId);
        masterData.selectDeselectCheckboxInMasterData(CorrectiveAction.printViewContainerDivId, CorrectiveAction.activeCheckboxName, true);
        clickOnConfigurationButton(CorrectiveAction.okButtonName, CorrectiveAction.printViewContainerDivId);
        filterGridColumn(CorrectiveAction.caCategoryCodeColumnName, categoryCode);
        clickOnGridRow(CorrectiveAction.arrovalGroupID, categoryCode, false);
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.caCategoryCodeColumnName), categoryCode, "CA Category grid CA Category Code column value should be same as expected value");
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.descriptionColumnName), description, "CA Category grid description column value should be same as expected value");
        clickOnTab(CorrectiveAction.caCategoryTabName);
        assertEquals(nonconformance.getTextFromInputField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.caCategoryCodeInputFieldName, false), categoryCode, "CA Category input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(CorrectiveAction.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1482] Sanity test case for Human Factor Category sub-menu in Corrective Action
     */
    public void humanFactorCategorySanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);

        String humanFactorCategory = getRandomString(7);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnSideTab(GOR.correctiveActionMenu);
        clickOnAccessControlTab(GOR.humanFactorCategorySubMenu);
        clickOnTab(CorrectiveAction.humanFactorCategoryTabName);
        clickOnConfigurationButton(CorrectiveAction.newButtonName, CorrectiveAction.pageContentDivId);
        nonconformance.setValueInSpecificField(CorrectiveAction.reportingDivId, CorrectiveAction.humanFactorCategoryInputFieldName, humanFactorCategory, false);
        nonconformance.setValueInSpecificField(CorrectiveAction.reportingDivId, CorrectiveAction.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(CorrectiveAction.saveButtonName, CorrectiveAction.pageContentDivId);
        clickOnTab(CorrectiveAction.queryTabName);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.humanFactorCategoryInputFieldName, humanFactorCategory, false);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(CorrectiveAction.okButtonName, CorrectiveAction.printViewContainerDivId);
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.humanFactorCategoryColumnName), humanFactorCategory, "Human Factor Category grid Human Factor Category column value should be same as expected value");
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.descriptionColumnName), description, "Human Factor Category Group grid description column value should be same as expected value");
        clickOnTab(CorrectiveAction.humanFactorCategoryTabName);
        assertEquals(nonconformance.getTextFromInputField(CorrectiveAction.reportingDivId, CorrectiveAction.humanFactorCategoryInputFieldName, false), humanFactorCategory, "Human Factor Category input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(CorrectiveAction.reportingDivId, CorrectiveAction.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(CorrectiveAction.reportingDivId, CorrectiveAction.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(CorrectiveAction.saveButtonName, CorrectiveAction.pageContentDivId);
        clickOnConfigurationButton(CorrectiveAction.deleteButtonName, CorrectiveAction.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(CorrectiveAction.deleteRecordPopUpText, CorrectiveAction.yesButtonName);
        clickOnTab(CorrectiveAction.queryTabName);
        clickOnConfigurationButton(CorrectiveAction.clearButtonName, CorrectiveAction.printViewContainerDivId);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.descriptionInputFieldName, description, false);
        masterData.selectDeselectCheckboxInMasterData(CorrectiveAction.printViewContainerDivId, CorrectiveAction.activeCheckboxName, false);
        clickOnConfigurationButton(CorrectiveAction.okButtonName, CorrectiveAction.printViewContainerDivId);
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.humanFactorCategoryColumnName), humanFactorCategory, "Human Factor Category grid Human Factor Category Code column value should be same as expected value");
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.descriptionColumnName), description, "Human Factor Category grid description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(CorrectiveAction.reactivateButtonName);
        clickOnTab(CorrectiveAction.queryTabName);
        clickOnConfigurationButton(CorrectiveAction.clearButtonName, CorrectiveAction.printViewContainerDivId);
        masterData.selectDeselectCheckboxInMasterData(CorrectiveAction.printViewContainerDivId, CorrectiveAction.activeCheckboxName, true);
        clickOnConfigurationButton(CorrectiveAction.okButtonName, CorrectiveAction.printViewContainerDivId);
        filterGridColumn(CorrectiveAction.humanFactorCategoryColumnName, humanFactorCategory);
        clickOnGridRow(CorrectiveAction.arrovalGroupID, humanFactorCategory, false);
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.humanFactorCategoryColumnName), humanFactorCategory, "Human Factor Category grid Human Factor Category Code column value should be same as expected value");
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.descriptionColumnName), description, "Human Factor Category grid description column value should be same as expected value");
        clickOnTab(CorrectiveAction.humanFactorCategoryTabName);
        assertEquals(nonconformance.getTextFromInputField(CorrectiveAction.reportingDivId, CorrectiveAction.humanFactorCategoryInputFieldName, false), humanFactorCategory, "Human Factor Category input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(CorrectiveAction.reportingDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1482] Sanity test case for Risk Assessment Level sub-menu in Corrective Action
     */
    public void riskAssessmentLevelSanityTest() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);

        String riskAssessmentLevel = getConfigProperty("TestDataPrefix") + getRandomString(4);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(4);

        testStepInfo("=== Start: Performing create and query operation ===");
        clickOnSideTab(GOR.correctiveActionMenu);
        clickOnAccessControlTab(GOR.aiskAssessmentLevelSubMenu);
        clickOnTab(CorrectiveAction.riskAssessmentLevelTabName);
        clickOnConfigurationButton(CorrectiveAction.newButtonName, CorrectiveAction.pageContentDivId);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.riskAssessmentLevelInputFieldName, riskAssessmentLevel, false);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(CorrectiveAction.saveButtonName, CorrectiveAction.pageContentDivId);
        clickOnTab(CorrectiveAction.queryTabName);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.riskAssessmentLevelInputFieldName, riskAssessmentLevel, false);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(CorrectiveAction.okButtonName, CorrectiveAction.printViewContainerDivId);
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.riskAssessmentLevelColumnName), riskAssessmentLevel, "Risk Assessment Level grid Risk Assessment Level column value should be same as expected value");
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.descriptionColumnName), description, "Risk Assessment Level Group grid description column value should be same as expected value");
        clickOnTab(CorrectiveAction.riskAssessmentLevelTabName);
        assertEquals(nonconformance.getTextFromInputField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.riskAssessmentLevelInputFieldName, false), riskAssessmentLevel, "Risk Assessment Level input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing create and query operation ===");

        testStepInfo("=== Start: Performing edit, delete and query operation ===");
        description = getConfigProperty("TestDataPrefix") + getRandomString(4);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.descriptionInputFieldName, description, false);
        clickOnConfigurationButton(CorrectiveAction.saveButtonName, CorrectiveAction.pageContentDivId);
        clickOnConfigurationButton(CorrectiveAction.deleteButtonName, CorrectiveAction.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(CorrectiveAction.deleteRecordPopUpText, CorrectiveAction.yesButtonName);
        clickOnTab(CorrectiveAction.queryTabName);
        clickOnConfigurationButton(CorrectiveAction.clearButtonName, CorrectiveAction.printViewContainerDivId);
        nonconformance.setValueInSpecificField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.descriptionInputFieldName, description, false);
        masterData.selectDeselectCheckboxInMasterData(CorrectiveAction.printViewContainerDivId, CorrectiveAction.activeCheckboxName, false);
        clickOnConfigurationButton(CorrectiveAction.okButtonName, CorrectiveAction.printViewContainerDivId);
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.riskAssessmentLevelColumnName), riskAssessmentLevel, "Risk Assessment Level grid Risk Assessment Level Code column value should be same as expected value");
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.descriptionColumnName), description, "Risk Assessment Level grid description column value should be same as expected value");
        testStepInfo("=== End: Performing edit, delete and query operation ===");

        testStepInfo("=== Start: Performing reactivate and query operation ===");
        clickOnButton(CorrectiveAction.reactivateButtonName);
        clickOnTab(CorrectiveAction.queryTabName);
        clickOnConfigurationButton(CorrectiveAction.clearButtonName, CorrectiveAction.printViewContainerDivId);
        masterData.selectDeselectCheckboxInMasterData(CorrectiveAction.printViewContainerDivId, CorrectiveAction.activeCheckboxName, true);
        clickOnConfigurationButton(CorrectiveAction.okButtonName, CorrectiveAction.printViewContainerDivId);
        filterGridColumn(CorrectiveAction.riskAssessmentLevelColumnName, riskAssessmentLevel);
        clickOnGridRow(CorrectiveAction.arrovalGroupID, riskAssessmentLevel, false);
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.riskAssessmentLevelColumnName), riskAssessmentLevel, "Risk Assessment Level grid Risk Assessment Level Code column value should be same as expected value");
        assertEquals(getGridColumnValue(CorrectiveAction.arrovalGroupID, CorrectiveAction.descriptionColumnName), description, "Risk Assessment Level grid description column value should be same as expected value");
        clickOnTab(CorrectiveAction.riskAssessmentLevelTabName);
        assertEquals(nonconformance.getTextFromInputField(CorrectiveAction.printViewContainerDivId, CorrectiveAction.riskAssessmentLevelInputFieldName, false), riskAssessmentLevel, "Risk Assessment Level input field value should be same as expected value");
        assertEquals(nonconformance.getTextFromInputField(CorrectiveAction.printViewContainerDivId, AccessControl.descriptionInputFieldName, false), description, "Description input field value should be same as expected value");
        testStepInfo("=== End: Performing reactivate and query operation ===");

        if (nonconformance.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
