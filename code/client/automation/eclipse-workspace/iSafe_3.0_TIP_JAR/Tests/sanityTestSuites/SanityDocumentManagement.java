/***
 * [TQ-1484] Sanity test case for 'Code Maintenance' sub menu items of Document Management module
 */

package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.Administration;
import pages.DocumentManagement;
import pages.MasterData;

public class SanityDocumentManagement extends ApplicationKeywords{

    BaseClass obj;

    public SanityDocumentManagement(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1484] Sanity test case for 'Code Maintenance' sub menu items of Document Management module[DM Category]
     */
    public void dMCategory() {
        obj.driver = driver;
        DocumentManagement documentManagement = new DocumentManagement(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String dMCategoryName, dMCategoryDescription;

        clickOnSideTab(GOR.documentManagementMenu);
        clickOnAccessControlTab(GOR.dMCategorySubMenu);

        // [Start]: Create DM Category
        testStepInfo("===[Start]: Create DM Category===");
        clickOnTab(documentManagement.queryTabName);
        clickOnConfigurationButton(documentManagement.NewButtonTitle, documentManagement.pageContentDivId);
        dMCategoryName = getConfigProperty("TestDataPrefix")+getRandomString(4).toUpperCase();
        dMCategoryDescription = getConfigProperty("TestDataPrefix")+getRandomString(4).toUpperCase();
        setValueInSpecificField(documentManagement.dMCategoryInputLabelIndMCategorytab, dMCategoryName, false);
        setValueInSpecificField(documentManagement.descriptionInputLabel, dMCategoryDescription, false);
        clickOnConfigurationButton(documentManagement.saveButtonTitle, documentManagement.pageContentDivId);
        testStepInfo("===[End]: Create DM Category===");
        // [End]: Create DM Category

        // [Start]: Verify after create DM Category
        testStepInfo("===[Start]: Verify after create DM Category===");
        clickOnTab(documentManagement.queryTabName);
        setValueInSpecificField(documentManagement.dMCategoryInputLabelInQuerytab, dMCategoryName, false);
        setValueInSpecificField(documentManagement.descriptionInputLabel, dMCategoryDescription, false);
        clickOnButton(documentManagement.OkButtonName, false);
        clickOnTab(documentManagement.listTabName);
        assertEquals(getGridColumnValue(documentManagement.dMCategoryGridDivId, documentManagement.dMCategoryCodeColumnName), dMCategoryName , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(documentManagement.dMCategoryGridDivId, documentManagement.dMdescriptionColumnName), dMCategoryDescription , "Both value should be same but they are not same");
        clickOnGridRow(documentManagement.dMCategoryGridDivId, dMCategoryName, false);
        clickOnTab(documentManagement.dMCategoryTabName);
        assertEquals(getTextFromInputField(documentManagement.dMCategoryInputLabelIndMCategorytab), dMCategoryName, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(documentManagement.descriptionInputLabel), dMCategoryDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after create DM Category===");
        // [End]: Verify after create DM Category

        // [Start]: Update & inactive DM Category
        testStepInfo("===[Start]: Update & inactive DM Category===");
        dMCategoryDescription = getConfigProperty("TestDataPrefix")+getRandomString(4).toUpperCase();
        setValueInSpecificField(documentManagement.descriptionInputLabel, dMCategoryDescription, false);
        clickOnConfigurationButton(documentManagement.saveButtonTitle, documentManagement.pageContentDivId);
        clickOnConfigurationButton(documentManagement.deleteButtonTitle, documentManagement.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(documentManagement.deleteRecordConfirmationMessage, documentManagement.yesButtonName);
        testStepInfo("===[End]: Update & inactive DM Category===");
        // [End]: Update & inactive DM Category

        // [Start]: Verify inactive DM Category
        testStepInfo("===[Start]: Verify inactive DM Category===");
        clickOnTab(documentManagement.queryTabName);
        clickOnButton(documentManagement.clearButtonName, false);
        setValueInSpecificField(documentManagement.descriptionInputLabel, dMCategoryDescription, false);
        masterData.selectDeselectCheckboxInMasterData("",documentManagement.activeCheckboxName, false);
        clickOnButton(documentManagement.OkButtonName, false);
        clickOnTab(documentManagement.listTabName);
        assertEquals(getGridColumnValue(documentManagement.dMCategoryGridDivId, documentManagement.dMdescriptionColumnName), dMCategoryDescription , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive DM Category===");
        // [End]: Verify inactive DM Category

        // [Start]: Activate & verify updated DM Category
        testStepInfo("===[Start]: Activate & verify updated DM Category===");
        clickOnGridRow(documentManagement.dMCategoryGridDivId, dMCategoryDescription, false);
        clickOnButton(documentManagement.reactivateButtonName, false);
        administration.clickonDeletePopupButtoninApprovalGroup(documentManagement.reactivateConfirmationMessage, documentManagement.yesButtonName);
        clickOnTab(documentManagement.queryTabName);
        masterData.selectDeselectCheckboxInMasterData("",documentManagement.activeCheckboxName, true);
        clickOnButton(documentManagement.clearButtonName, false);
        clickOnButton(documentManagement.OkButtonName, false);
        clickOnTab(documentManagement.listTabName);
        filterGridColumn(documentManagement.dMCategoryGridDivId, documentManagement.dMdescriptionColumnName, dMCategoryDescription);
        clickOnGridRow(documentManagement.dMCategoryGridDivId, dMCategoryDescription, false);
        clickOnTab(documentManagement.dMCategoryTabName);
        assertEquals(getTextFromInputField(documentManagement.descriptionInputLabel), dMCategoryDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated DM Category===");
        // [End]: Activate & verify updated DM Category

        if (documentManagement.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1484] Sanity test case for 'Code Maintenance' sub menu items of Document Management module[Keyword]
     */
    public void keyword() {
        obj.driver = driver;
        DocumentManagement documentManagement = new DocumentManagement(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String keywordName;

        clickOnSideTab(GOR.documentManagementMenu);
        clickOnAccessControlTab(GOR.keywordSubMenu);

        // [Start]: Create Keyword Name
        testStepInfo("===[Start]: Create Keyword Name===");
        clickOnTab(documentManagement.queryTabName);
        clickOnConfigurationButton(documentManagement.NewButtonTitle, documentManagement.pageContentDivId);
        keywordName = getConfigProperty("TestDataPrefix")+getRandomString(4).toUpperCase();
        setValueInSpecificField(documentManagement.keywordInputLabel, keywordName, false);
        clickOnConfigurationButton(documentManagement.saveButtonTitle, documentManagement.pageContentDivId);
        testStepInfo("===[End]: Create Keyword Name===");
        // [End]: Create Keyword Name

        // [Start]: Verify after create Keyword Name
        testStepInfo("===[Start]: Verify after create Keyword Name===");
        clickOnTab(documentManagement.queryTabName);
        setValueInSpecificField(documentManagement.keywordInputLabel, keywordName, false);
        clickOnButton(documentManagement.OkButtonName, false);
        clickOnTab(documentManagement.listTabName);
        assertEquals(getGridColumnValue(documentManagement.keywordListGridContainerGridDivId, documentManagement.keywordCodeColumnName), keywordName , "Both value should be same but they are not same");
        clickOnGridRow(documentManagement.keywordListGridContainerGridDivId, keywordName, false);
        clickOnTab(documentManagement.formViewTabName);
        assertEquals(getTextFromInputField(documentManagement.keywordInputLabel), keywordName, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after create Keyword Name===");
        // [End]: Verify after create Keyword Name

        // [Start]: Update & inactive Keyword Name
        testStepInfo("===[Start]: Update & inactive Keyword Name===");
        documentManagement.selectDeselectCheckboxInDocumentManagement(documentManagement.allowKeywordChckboxLabelName, true);
        clickOnConfigurationButton(documentManagement.saveButtonTitle, documentManagement.pageContentDivId);
        clickOnConfigurationButton(documentManagement.deleteButtonTitle, documentManagement.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(documentManagement.deleteRecordConfirmationMessage, documentManagement.yesButtonName);
        testStepInfo("===[End]: Update & inactive Keyword Name===");
        // [End]: Update & inactive Keyword Name

        // [Start]: Verify inactive Keyword Name
        testStepInfo("===[Start]: Verify inactive Keyword Name===");
        clickOnTab(documentManagement.queryTabName);
        clickOnButton(documentManagement.clearButtonName, false);
        setValueInSpecificField(documentManagement.keywordInputLabel, keywordName, false);
        masterData.selectDeselectCheckboxInMasterData("",documentManagement.activeCheckboxName, false);
        clickOnButton(documentManagement.OkButtonName, false);
        clickOnTab(documentManagement.listTabName);
        assertEquals(getGridColumnValue(documentManagement.keywordListGridContainerGridDivId, documentManagement.keywordCodeColumnName), keywordName , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Keyword Name===");
        // [End]: Verify inactive Keyword Name

        // [Start]: Activate & verify updated Keyword Name
        testStepInfo("===[Start]: Activate & verify updated Keyword Name===");
        clickOnGridRow(documentManagement.keywordListGridContainerGridDivId, keywordName, false);
        clickOnButton(documentManagement.reactivateButtonName, false);
        administration.clickonDeletePopupButtoninApprovalGroup(documentManagement.reactivateConfirmationMessage, documentManagement.yesButtonName);
        clickOnTab(documentManagement.queryTabName);
        masterData.selectDeselectCheckboxInMasterData("",documentManagement.activeCheckboxName, true);
        clickOnButton(documentManagement.clearButtonName, false);
        clickOnButton(documentManagement.OkButtonName, false);
        clickOnTab(documentManagement.listTabName);
        filterGridColumn(documentManagement.keywordListGridContainerGridDivId, documentManagement.keywordCodeColumnName, keywordName);
        assertEquals(getGridColumnValue(documentManagement.keywordListGridContainerGridDivId, documentManagement.allowKeywordChckboxLabelName), "T", "Both value should be same but they are not same");
        clickOnGridRow(documentManagement.keywordListGridContainerGridDivId, keywordName, false);
        clickOnTab(documentManagement.formViewTabName);
        assertEquals(getTextFromInputField(documentManagement.keywordInputLabel), keywordName, "Both value should be same but they are not same");
        assertEquals(documentManagement.getCheckboxStatusFromDocumentManagement(documentManagement.allowKeywordChckboxLabelName), true, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Keyword Name===");
        // [End]: Activate & verify updated Keyword Name

        if (documentManagement.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1484] Sanity test case for 'Code Maintenance' sub menu items of Document Management module[Task Code]
     */
    public void taskCode() {
        obj.driver = driver;
        DocumentManagement documentManagement = new DocumentManagement(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String taskCodeName, taskCodeDesctiption;

        clickOnSideTab(GOR.documentManagementMenu);
        clickOnAccessControlTab(GOR.dmtaskCodeSubMenu);

        // [Start]: Create Task Code
        testStepInfo("===[Start]: Create Task Code===");
        clickOnTab(documentManagement.queryTabName);
        clickOnConfigurationButton(documentManagement.NewButtonTitle, documentManagement.pageContentDivId);
        taskCodeName = getRandomString(6);
        taskCodeDesctiption = getRandomString(6);
        setValueInSpecificField(documentManagement.taskCodeInputLabel, taskCodeName, false);
        setValueInSpecificField(documentManagement.taskCodeDescriptionInputLabel, taskCodeDesctiption, false);
        clickOnConfigurationButton(documentManagement.saveButtonTitle, documentManagement.pageContentDivId);
        testStepInfo("===[End]: Create Task Code===");
        // [End]: Create Task Code

        // [Start]: Verify after create Task Code
        testStepInfo("===[Start]: Verify after create Task Code===");
        clickOnTab(documentManagement.queryTabName);
        setValueInSpecificField(documentManagement.taskCodeInputLabel, taskCodeName, false);
        setValueInSpecificField(documentManagement.taskCodeDescriptionInputLabel, taskCodeDesctiption, false);
        clickOnButton(documentManagement.OkButtonName, false);
        clickOnTab(documentManagement.listTabName);
        assertEquals(getGridColumnValue(documentManagement.taskCodeGridContainerGridDivId, documentManagement.TaskCodeColumnName), taskCodeName , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(documentManagement.taskCodeGridContainerGridDivId, documentManagement.taskCodeDescriptionColumnName), taskCodeDesctiption , "Both value should be same but they are not same");
        clickOnGridRow(documentManagement.taskCodeGridContainerGridDivId, taskCodeName, false);
        clickOnTab(documentManagement.formViewTabName);
        assertEquals(getTextFromInputField(documentManagement.taskCodeInputLabel), taskCodeName, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(documentManagement.taskCodeDescriptionInputLabel), taskCodeDesctiption, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after create Task Code===");
        // [End]: Verify after create Task Code

        // [Start]: Update & inactive Task Code
        testStepInfo("===[Start]: Update & inactive Task Code===");
        taskCodeDesctiption = getRandomString(6);
        setValueInSpecificField(documentManagement.taskCodeDescriptionInputLabel, taskCodeDesctiption, false);
        clickOnConfigurationButton(documentManagement.saveButtonTitle, documentManagement.pageContentDivId);
        clickOnConfigurationButton(documentManagement.deleteButtonTitle, documentManagement.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(documentManagement.deleteRecordConfirmationMessage, documentManagement.yesButtonName);
        testStepInfo("===[End]: Update & inactive Task Code===");
        // [End]: Update & inactive Task Code

        // [Start]: Verify inactive Task Code
        testStepInfo("===[Start]: Verify inactive Task Code===");
        clickOnTab(documentManagement.queryTabName);
        clickOnButton(documentManagement.clearButtonName, false);
        setValueInSpecificField(documentManagement.taskCodeDescriptionInputLabel, taskCodeDesctiption, false);
        masterData.selectDeselectCheckboxInMasterData("",documentManagement.activeCheckboxName, false);
        clickOnButton(documentManagement.OkButtonName, false);
        clickOnTab(documentManagement.listTabName);
        assertEquals(getGridColumnValue(documentManagement.taskCodeGridContainerGridDivId, documentManagement.taskCodeDescriptionColumnName), taskCodeDesctiption , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Task Code===");
        // [End]: Verify inactive Task Code

        // [Start]: Activate & verify updated Task Code
        testStepInfo("===[Start]: Activate & verify updated Task Code===");
        clickOnGridRow(documentManagement.taskCodeGridContainerGridDivId, taskCodeDesctiption, false);
        clickOnButton(documentManagement.reactivateButtonName, false);
        clickOnTab(documentManagement.queryTabName);
        masterData.selectDeselectCheckboxInMasterData("",documentManagement.activeCheckboxName, true);
        clickOnButton(documentManagement.clearButtonName, false);
        clickOnButton(documentManagement.OkButtonName, false);
        clickOnTab(documentManagement.listTabName);
        filterGridColumn(documentManagement.taskCodeGridContainerGridDivId, documentManagement.taskCodeDescriptionColumnName, taskCodeDesctiption);
        clickOnGridRow(documentManagement.taskCodeGridContainerGridDivId, taskCodeDesctiption, false);
        clickOnTab(documentManagement.formViewTabName);
        assertEquals(getTextFromInputField(documentManagement.taskCodeDescriptionInputLabel), taskCodeDesctiption, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Task Code===");
        // [End]: Activate & verify updated Task Code

        if (documentManagement.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
