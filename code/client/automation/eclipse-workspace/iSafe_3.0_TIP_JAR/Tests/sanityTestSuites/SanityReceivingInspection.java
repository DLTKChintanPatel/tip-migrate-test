/***
 * [TQ-1488] Sanity test case for 'Code Maintenance' sub menu items of Receiving Inspection module
 */

package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.Administration;
import pages.DocumentManagement;
import pages.ReceivingInspectionModule.ReceivingInspection;
import pages.MasterData;

public class SanityReceivingInspection extends ApplicationKeywords{

    BaseClass obj;

    public SanityReceivingInspection(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1488] Sanity test case for 'Code Maintenance' sub menu items of Receiving Inspection module
     */
    public void clause() {
        obj.driver = driver;
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        DocumentManagement documentManagement = new DocumentManagement(obj);
        String clauseID, clauseIDDescription;

        clickOnSideTab(GOR.receivingInspectionMenu);
        clickOnAccessControlTab(GOR.clauseSubMenu);

        // [Start]: Create Clause ID
        testStepInfo("===[Start]: Create Clause ID===");
        clickOnTab(receivingInspection.queryTabName);
        clickOnConfigurationButton(receivingInspection.NewButtonTitle, receivingInspection.pageContentDivId);
        clauseID = getConfigProperty("TestDataPrefix")+getRandomString(6).toUpperCase();
        clauseIDDescription = getConfigProperty("TestDataPrefix")+getRandomString(6).toUpperCase();
        setValueInSpecificField(receivingInspection.clauseIDInputLabel, clauseID, false);
        setValueInSpecificField(receivingInspection.descriptionInputLabel, clauseIDDescription, false);
        clickOnConfigurationButton(receivingInspection.saveButtonTitle, receivingInspection.pageContentDivId);
        testStepInfo("===[End]: Create Clause ID===");
        // [End]: Create Clause ID

        // [Start]: Verify after create Clause ID
        testStepInfo("===[Start]: Verify after create Clause ID===");
        clickOnTab(receivingInspection.queryTabName);
        setValueInSpecificField(receivingInspection.clauseIDInputLabel, clauseID, false);
        setValueInSpecificField(receivingInspection.descriptionInputLabel, clauseIDDescription, false);
        clickOnButton(receivingInspection.OkButtonName, false);
        clickOnTab(receivingInspection.listTabName);
        assertEquals(getGridColumnValue(receivingInspection.riClauseGridContainerGridDivId, receivingInspection.clauseIDColumnName), clauseID , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(receivingInspection.riClauseGridContainerGridDivId, receivingInspection.descriptionColumnName), clauseIDDescription , "Both value should be same but they are not same");
        clickOnGridRow(receivingInspection.riClauseGridContainerGridDivId, clauseID, false);
        clickOnTab(receivingInspection.clauseIDTabName);
        assertEquals(getTextFromInputField(receivingInspection.clauseIDInputLabel), clauseID, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(receivingInspection.descriptionInputLabel), clauseIDDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after create Clause ID===");
        // [End]: Verify after create Clause ID

        // [Start]: Update & inactive Clause ID
        testStepInfo("===[Start]: Update & inactive Clause ID===");
        clauseIDDescription = getConfigProperty("TestDataPrefix")+getRandomString(6).toUpperCase();
        setValueInSpecificField(receivingInspection.descriptionInputLabel, clauseIDDescription, false);
        clickOnConfigurationButton(receivingInspection.saveButtonTitle, receivingInspection.pageContentDivId);
        clickOnConfigurationButton(receivingInspection.deleteButtonTitle, receivingInspection.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(receivingInspection.deleteRecordConfirmationMessage, receivingInspection.yesButtonName);
        testStepInfo("===[End]: Update & inactive Clause ID===");
        // [End]: Update & inactive Clause ID

        // [Start]: Verify inactive Clause ID
        testStepInfo("===[Start]: Verify inactive Clause ID===");
        clickOnTab(receivingInspection.queryTabName);
        clickOnButton(receivingInspection.clearButtonName, false);
        setValueInSpecificField(receivingInspection.descriptionInputLabel, clauseIDDescription, false);
        documentManagement.selectDeselectCheckboxInDocumentManagement(receivingInspection.activeCheckboxName, false);
        clickOnButton(receivingInspection.OkButtonName, false);
        clickOnTab(receivingInspection.listTabName);
        assertEquals(getGridColumnValue(receivingInspection.riClauseGridContainerGridDivId, receivingInspection.descriptionColumnName), clauseIDDescription , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Clause ID===");
        // [End]: Verify inactive Clause ID

        // [Start]: Activate & verify updated Clause ID
        testStepInfo("===[Start]: Activate & verify updated Clause ID===");
        clickOnGridRow(receivingInspection.riClauseGridContainerGridDivId, clauseIDDescription, false);
        clickOnButton(receivingInspection.reactivateButtonName, false);
        clickOnTab(receivingInspection.queryTabName);
        documentManagement.selectDeselectCheckboxInDocumentManagement(receivingInspection.activeCheckboxName, true);
        clickOnButton(receivingInspection.clearButtonName, false);
        clickOnButton(receivingInspection.OkButtonName, false);
        clickOnTab(receivingInspection.listTabName);
        filterGridColumn(receivingInspection.riClauseGridContainerGridDivId, receivingInspection.descriptionColumnName, clauseIDDescription);
        clickOnGridRow(receivingInspection.riClauseGridContainerGridDivId, clauseIDDescription, false);
        clickOnTab(receivingInspection.clauseIDTabName);
        assertEquals(getTextFromInputField(receivingInspection.descriptionInputLabel), clauseIDDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Clause ID===");
        // [End]: Activate & verify updated Clause ID

        if (documentManagement.testFailure || receivingInspection.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
