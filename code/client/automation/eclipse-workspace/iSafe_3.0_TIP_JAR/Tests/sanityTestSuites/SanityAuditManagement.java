/***
 * [TQ-1481] Sanity test case for 'Code Maintenance' sub menu items of Audit Management module[Audit Objective Comments]
 */
package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.Administration;
import pages.AuditManagement;

public class SanityAuditManagement extends ApplicationKeywords {

    BaseClass obj;
    AuditManagement auditManagement;
    Administration administration;

    public SanityAuditManagement(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1481] Sanity test case for 'Code Maintenance' sub menu items of Audit Management module[Audit Objective Comments]
     */
    public void auditObjectiveComments() {
        obj.driver = driver;
        auditManagement = new AuditManagement(obj);
        administration = new Administration(obj);
        String auditObjectiveCommentDescription;

        // [Start]: Create Audit Objective Comment
        testStepInfo("===[Start]: Create Audit Objective Comment===");
        clickOnSideTab(GOR.auditManagementMenu);
        clickOnAccessControlTab(GOR.auditObjectiveCommentsSubMenu);
        clickOnTab(auditManagement.listTabName);
        clickOnConfigurationButton(auditManagement.NewButtonTitle, auditManagement.pageContentDivId);
        auditObjectiveCommentDescription = getConfigProperty("TestDataPrefix") + getRandomString(4);
        setValueInSpecificField(auditManagement.descriptionInputLabel, auditObjectiveCommentDescription, false);
        clickOnConfigurationButton(auditManagement.saveButtonTitle, auditManagement.pageContentDivId);
        testStepInfo("===[End]: Create Audit Objective Comment===");
        // [End]: Create Audit Objective Comment

        // [Start]: Verify after creating Audit Objective Comment
        testStepInfo("===[Start]: Verify after creating Audit Objective Comment===");
        clickOnTab(auditManagement.listTabName);
        setValueInSpecificField(auditManagement.descriptionInputLabel, auditObjectiveCommentDescription, false);
        clickOnButton(auditManagement.queryButtonName, false);
        assertEquals(getGridColumnValue(auditManagement.auditObjectCommentsGridDivId, auditManagement.descriptionColumnName), auditObjectiveCommentDescription , "Both value should be same but they are not same");
        clickOnGridRow(auditManagement.auditObjectCommentsGridDivId, auditObjectiveCommentDescription, false);
        clickOnTab(auditManagement.formTabName);
        //
        clickOnTab(auditManagement.listTabName);
        clickOnTab(auditManagement.formTabName);
        //
        assertEquals(getTextFromInputField(auditManagement.descriptionInputLabel), auditObjectiveCommentDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after creating Audit Objective Comment===");
        // [End]: Verify after creating Audit Objective Comment

        // [Start]: Update & inactive Audit Objective Comment
        testStepInfo("===[Start]: Update & inactive  Audit Objective Comment===");
        auditObjectiveCommentDescription = getConfigProperty("TestDataPrefix") + getRandomString(4);
        setValueInSpecificField(auditManagement.descriptionInputLabel, auditObjectiveCommentDescription, false);
        clickOnConfigurationButton(auditManagement.saveButtonTitle, auditManagement.pageContentDivId);
        clickOnConfigurationButton(auditManagement.deleteButtonTitle, auditManagement.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(auditManagement.deleteRecordConfirmationMessage, auditManagement.yesButtonName);
        testStepInfo("===[End]: Update & inactive Audit Objective Comment===");
        // [End]: Update & inactive Audit Objective Comment

        // [Start]: Verify inactive Audit Objective Comment
        testStepInfo("===[Start]: Verify inactive Audit Objective Comment===");
        clickOnTab(auditManagement.listTabName);
        setValueInSpecificField(auditManagement.descriptionInputLabel, auditObjectiveCommentDescription, false);
        auditManagement.selectDeselectCheckboxInAuditManagement("",auditManagement.activeStatusCheckboxName, false, false);
        clickOnButton(auditManagement.queryButtonName, false);
        assertEquals(getGridColumnValue(auditManagement.auditObjectCommentsGridDivId, auditManagement.descriptionColumnName), auditObjectiveCommentDescription , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Audit Objective Comment===");
        // [End]: Verify inactive Audit Objective Comment

        // [Start]: Activate & verify updated Audit Objective Comment
        testStepInfo("===[Start]: Activate & verify updated Audit Objective Comment===");
        clickOnGridRow(auditManagement.auditObjectCommentsGridDivId, auditObjectiveCommentDescription, false);
        clickOnButton(auditManagement.reactivateButtonName, false);
        auditManagement.selectDeselectCheckboxInAuditManagement("",auditManagement.activeStatusCheckboxName, true, false);
        clickOnButton(auditManagement.clearButtonName, false);
        clickOnButton(auditManagement.queryButtonName, false);
        filterGridColumn(auditManagement.auditObjectCommentsGridDivId, auditManagement.descriptionColumnName, auditObjectiveCommentDescription);
        clickOnGridRow(auditManagement.auditObjectCommentsGridDivId, auditObjectiveCommentDescription, false);
        clickOnTab(auditManagement.formTabName);
        assertEquals(getTextFromInputField(auditManagement.descriptionInputLabel), auditObjectiveCommentDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Audit Objective Comment===");
        // [End]: Activate & verify updated Audit Objective Comment

        if (auditManagement.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1481] Sanity test case for 'Code Maintenance' sub menu items of Audit Management module[Pass or Fail Code]
     */
    public void passOrFailCode() {
        obj.driver = driver;
        auditManagement = new AuditManagement(obj);
        administration = new Administration(obj);
        String passOrFailCodeName, passOrFailCodeDescription;

        clickOnSideTab(GOR.auditManagementMenu);
        clickOnAccessControlTab(GOR.passOrFailCodeSubMenu);

        // [Start]: Create Audit Objective Comment
        testStepInfo("===[Start]: Create Pass or Fail Code===");
        clickOnTab(auditManagement.listTabName);
        clickOnConfigurationButton(auditManagement.NewButtonTitle, auditManagement.pageContentDivId);
        passOrFailCodeName = getRandomString(8).toUpperCase();
        passOrFailCodeDescription = getConfigProperty("TestDataPrefix") + getRandomString(4);
        setValueInSpecificField(auditManagement.passOrFailCodeInputLabel, passOrFailCodeName, false);
        setValueInSpecificField(auditManagement.descriptionInputLabel, passOrFailCodeDescription, false);
        selectDropDownValue(auditManagement.statusDropdownLabel, "P", false, false);
        clickOnConfigurationButton(auditManagement.saveButtonTitle, auditManagement.pageContentDivId);
        testStepInfo("===[End]: Create Pass or Fail Code===");
        // [End]: Create Pass or Fail Code

        // [Start]: Verify after creating Pass or Fail Code
        testStepInfo("===[Start]: Verify after creating Pass or Fail Code===");
        clickOnTab(auditManagement.listTabName);
        setValueInSpecificField(auditManagement.passOrFailCodeInputLabel, passOrFailCodeName, false);
        setValueInSpecificField(auditManagement.descriptionInputLabel, passOrFailCodeDescription, false);
        selectDropDownValue(auditManagement.statusDropdownLabel, "P", false, false);
        clickOnButton(auditManagement.queryButtonName, false);
        assertEquals(getGridColumnValue(auditManagement.passorFailCodesGridDivId, auditManagement.passorFailCodeColumnName), passOrFailCodeName , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(auditManagement.passorFailCodesGridDivId, auditManagement.descriptionColumnName), passOrFailCodeDescription , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(auditManagement.passorFailCodesGridDivId, auditManagement.statusColumnName), "P" , "Both value should be same but they are not same");
        clickOnGridRow(auditManagement.passorFailCodesGridDivId, passOrFailCodeName, false);
        clickOnTab(auditManagement.formTabName);
        //
        clickOnTab(auditManagement.listTabName);
        clickOnTab(auditManagement.formTabName);
        //
        assertEquals(getTextFromInputField(auditManagement.passorFailCodeColumnName), passOrFailCodeName, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(auditManagement.descriptionColumnName), passOrFailCodeDescription, "Both value should be same but they are not same");
        assertEquals(getSelectedTextFromDropDown(auditManagement.statusDropdownLabel), "P", "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after creating Pass or Fail Code===");
        // [End]: Verify after creating Pass or Fail Code

        // [Start]: Update & inactive Pass or Fail Code
        testStepInfo("===[Start]: Update & inactive Pass or Fail Code===");
        passOrFailCodeDescription = getConfigProperty("TestDataPrefix") + getRandomString(4);
        setValueInSpecificField(auditManagement.descriptionInputLabel, passOrFailCodeDescription, false);
        clickOnConfigurationButton(auditManagement.saveButtonTitle, auditManagement.pageContentDivId);
        clickOnConfigurationButton(auditManagement.deleteButtonTitle, auditManagement.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(auditManagement.deleteRecordConfirmationMessage, auditManagement.yesButtonName);
        testStepInfo("===[End]: Update & inactive Pass or Fail Code===");
        // [End]: Update & inactive Pass or Fail Code

        // [Start]: Verify inactive Pass or Fail Code
        testStepInfo("===[Start]: Verify inactive Pass or Fail Code===");
        clickOnTab(auditManagement.listTabName);
        clickOnButton(auditManagement.clearButtonName, false);
        setValueInSpecificField(auditManagement.descriptionInputLabel, passOrFailCodeDescription, false);
        auditManagement.selectDeselectCheckboxInAuditManagement("",auditManagement.activeStatusCheckboxName, false, false);
        clickOnButton(auditManagement.queryButtonName, false);
        assertEquals(getGridColumnValue(auditManagement.passorFailCodesGridDivId, auditManagement.descriptionColumnName), passOrFailCodeDescription , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Pass or Fail Code===");
        // [End]: Verify inactive Pass or Fail Code

        // [Start]: Activate & verify updated Pass or Fail Code
        testStepInfo("===[Start]: Activate & verify updated Pass or Fail Code===");
        clickOnGridRow(auditManagement.passorFailCodesGridDivId, passOrFailCodeDescription, false);
        clickOnButton(auditManagement.reactivateButtonName, false);
        auditManagement.selectDeselectCheckboxInAuditManagement("",auditManagement.activeStatusCheckboxName, true, false);
        clickOnButton(auditManagement.clearButtonName, false);
        clickOnButton(auditManagement.queryButtonName, false);
        filterGridColumn(auditManagement.passorFailCodesGridDivId, auditManagement.descriptionColumnName, passOrFailCodeDescription);
        clickOnGridRow(auditManagement.passorFailCodesGridDivId, passOrFailCodeDescription, false);
        clickOnTab(auditManagement.formTabName);
        assertEquals(getTextFromInputField(auditManagement.descriptionInputLabel), passOrFailCodeDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Pass or Fail Code===");
        // [End]: Activate & verify updated Pass or Fail Code

        if (auditManagement.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
