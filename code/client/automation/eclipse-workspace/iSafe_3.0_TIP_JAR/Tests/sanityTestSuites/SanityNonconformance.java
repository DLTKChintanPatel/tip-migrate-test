/*
[TQ-1489] Sanity test case for 'Code Maintenance' sub menu items of Nonconformance module
*/
package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.Administration;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.CodeMaintenance;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SanityNonconformance extends ApplicationKeywords {

    private BaseClass obj;

    public SanityNonconformance(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1486] Sanity test case for Disposition Code sub-menu in Nonconformance
     */
    public void dispositionCode() {
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String dispositionCode, description;
        String dropDownValue = CodeMaintenance.dropDownItemA;
        String updatedDropDownValue = CodeMaintenance.dropDownItemD;

        //Start: Add new 'Disposition Code' operation
        testStepInfo("===[Start]: Add new 'Disposition Code' operation===");
        clickOnSideTab(GOR.nonconformanceMenu);
        clickOnAccessControlTab(GOR.dispositionCodeSubMenu);
        clickOnConfigurationButton(CodeMaintenance.addNewButton, CodeMaintenance.divIdPageContent);
        dispositionCode = getRandomString(3);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonconformance.setValueInSpecificField(CodeMaintenance.dispositionCodeLabel, dispositionCode);
        nonconformance.setValueInSpecificField(CodeMaintenance.descriptionLabel, description);
        selectDropDownValue(CodeMaintenance.mrpDispositionCodeDropDown, dropDownValue, false);
        clickOnConfigurationButton(CodeMaintenance.saveButton, CodeMaintenance.divIdPageContent);
        testStepInfo("===[End]: Add new 'Disposition Code' operation===");
        //End: Add new 'Disposition Code' operation

        //Start: Query and verify information of the newly added 'Disposition Code'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Disposition Code'===");
        clickOnTab(CodeMaintenance.queryTab);
        nonconformance.setValueInSpecificField(CodeMaintenance.dispositionCodeLabel, dispositionCode);
        nonconformance.setValueInSpecificField(CodeMaintenance.descriptionLabel, description);
        selectDropDownValue(CodeMaintenance.mrpDispositionCodeDropDown, dropDownValue, false);
        masterData.selectDeselectCheckboxInMasterData(null, CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(CodeMaintenance.okButton);
        clickOnTab(CodeMaintenance.listTab);
        clickOnGridRow(CodeMaintenance.divIdPrintViewContainer, dispositionCode, false);
        assertEquals(getGridColumnValue(CodeMaintenance.divIdPrintViewContainer, CodeMaintenance.dispositionCodeColumn), dispositionCode, "Newly added 'Disposition Code' not found in the grid");
        assertEquals(getGridColumnValue(CodeMaintenance.divIdPrintViewContainer, CodeMaintenance.descriptionColumn), description, "'Description' of the newly added 'Disposition Code' not found in the grid");
        clickOnTab(CodeMaintenance.dispositionCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(CodeMaintenance.dispositionCodeLabel), dispositionCode, "Newly added 'Disposition Code' not found or information is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(CodeMaintenance.descriptionLabel), description, "'Description' of the newly added 'Disposition Code' not found  or information is not correct");
        assertEquals(getSelectedTextFromDropDown(CodeMaintenance.mrpDispositionCodeDropDown), dropDownValue, "'MRP Disposition Code' of the newly added 'Disposition Code' not found  or information is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Disposition Code'===");
        //End: Query and verify information of the newly added 'Disposition Code'

        //Start: Update description of the newly added 'Disposition Code'
        testStepInfo("===[Start]: Update description of the newly added 'Disposition Code'===");
        selectDropDownValue(CodeMaintenance.mrpDispositionCodeDropDown, updatedDropDownValue, false);
        clickOnConfigurationButton(CodeMaintenance.saveButton, CodeMaintenance.divIdPageContent);
        testStepInfo("===[End]: Update description of the newly added 'Disposition Code'===");
        //End: Update description of the newly added 'Disposition Code'

        //Start: Make inactive and verify inactive 'Disposition Code'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Disposition Code'===");
        clickOnConfigurationButton(CodeMaintenance.deleteButton, CodeMaintenance.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(CodeMaintenance.deleteConfirmationMessage, CodeMaintenance.yesButton);
        clickOnTab(CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(CodeMaintenance.clearButton);
        nonconformance.setValueInSpecificField(CodeMaintenance.dispositionCodeLabel, dispositionCode);
        masterData.selectDeselectCheckboxInMasterData(null, CodeMaintenance.activeCheckbox, false);
        masterData.clickOnQueryButton(CodeMaintenance.okButton);
        clickOnTab(CodeMaintenance.listTab);
        assertEquals(getGridColumnValue(CodeMaintenance.divIdPrintViewContainer, CodeMaintenance.dispositionCodeColumn), dispositionCode, "Inactive 'Disposition Code' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Disposition Code'===");
        //End: Make inactive and verify inactive 'Disposition Code'

        //Start: Reactivate inactive 'Disposition Code'
        testStepInfo("===[Start]: Reactivate inactive 'Disposition Code'===");
        clickOnGridRow(CodeMaintenance.divIdPrintViewContainer, dispositionCode, false);
        masterData.clickOnQueryButton(CodeMaintenance.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Disposition Code'===");
        //End: Reactivate inactive 'Disposition Code'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify drop-down for the updated 'Disposition Code'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify drop-down for the updated 'Disposition Code'===");
        clickOnTab(CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(CodeMaintenance.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(CodeMaintenance.okButton);
        clickOnTab(CodeMaintenance.listTab);
        filterGridColumn(CodeMaintenance.dispositionCodeColumn, dispositionCode);
        clickOnGridRow(CodeMaintenance.divIdPrintViewContainer, dispositionCode, false);
        assertEquals(getGridColumnValue(CodeMaintenance.divIdPrintViewContainer, CodeMaintenance.mrpDispositionCodeColumn), updatedDropDownValue, "'MRP Disposition Code' of the 'Disposition Code' not updated");
        clickOnTab(CodeMaintenance.dispositionCodeTab);
        assertEquals(getSelectedTextFromDropDown(CodeMaintenance.mrpDispositionCodeDropDown), updatedDropDownValue, "'MRP Disposition Code' of the 'Disposition Code' not updated");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify drop-down for the updated 'Disposition Code'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify drop-down for the updated 'Disposition Code'

        if (nonconformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Standard Closure sub-menu in Nonconformance
     */
    public void standardClosure(){

        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String description, comment, updatedComment;

        //Start: Add new 'Standard Closure' operation
        testStepInfo("===[Start]: Add new 'Standard Closure' operation===");
        clickOnSideTab(GOR.nonconformanceMenu);
        clickOnAccessControlTab(GOR.standardClosureSubMenu);
        clickOnConfigurationButton(CodeMaintenance.addNewButton, CodeMaintenance.divIdPageContent);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        comment = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonconformance.setValueInSpecificField(CodeMaintenance.descriptionLabel, description);
        nonconformance.setValueInParagraphField(CodeMaintenance.commentsLabel, comment);
        clickOnConfigurationButton(CodeMaintenance.saveButton, CodeMaintenance.divIdPageContent);
        testStepInfo("===[End]: Add new 'Standard Closure' operation===");
        //End: Add new 'Standard Closure' operation

        //Start: Query and verify information of the newly added 'Standard Closure'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Standard Closure'===");
        clickOnTab(CodeMaintenance.queryTab);
        nonconformance.setValueInSpecificField(CodeMaintenance.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(CodeMaintenance.okButton);
        clickOnTab(CodeMaintenance.listTab);
        clickOnGridRow(CodeMaintenance.divIdPrintViewContainer, description, false);
        assertEquals(getGridColumnValue(CodeMaintenance.divIdPrintViewContainer, CodeMaintenance.descriptionColumn), description, "'Description' of the newly added 'Standard Closure' not found in the grid");
        clickOnTab(CodeMaintenance.standardClosureTab);
        assertEquals(masterData.getValueFromItemMasterInputField(CodeMaintenance.descriptionLabel), description, "'Description' of the newly added 'Standard Closure' not found  or information is not correct");
        assertEquals(nonconformance.getValueFromParagraphField(CodeMaintenance.commentsLabel), comment, "'Comments' of the newly added 'Standard Closure' not found  or information is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Standard Closure'===");
        //End: Query and verify information of the newly added 'Standard Closure'

        //Start: Update description of the newly added 'Standard Closure'
        testStepInfo("===[Start]: Add new 'Standard Closure' operation===");
        updatedComment = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonconformance.setValueInParagraphField(CodeMaintenance.commentsLabel, updatedComment);
        clickOnConfigurationButton(CodeMaintenance.saveButton, CodeMaintenance.divIdPageContent);
        testStepInfo("===[End]: Add new 'Standard Closure' operation===");
        //End: Update description of the newly added 'Standard Closure'

        //Start: Make inactive and verify inactive 'Standard Closure'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Standard Closure'===");
        clickOnConfigurationButton(CodeMaintenance.deleteButton, CodeMaintenance.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(CodeMaintenance.deleteConfirmationMessage, CodeMaintenance.yesButton);
        clickOnTab(CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(CodeMaintenance.clearButton);
        nonconformance.setValueInSpecificField(CodeMaintenance.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, CodeMaintenance.activeCheckbox, false);
        masterData.clickOnQueryButton(CodeMaintenance.okButton);
        clickOnTab(CodeMaintenance.listTab);
        assertEquals(getGridColumnValue(CodeMaintenance.divIdPrintViewContainer, CodeMaintenance.descriptionColumn), description, "'Description' of the inactive 'Standard Closure' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Standard Closure'===");
        //End: Make inactive and verify inactive 'Standard Closure'

        //Start: Reactivate inactive 'Standard Closure'
        testStepInfo("===[Start]: Reactivate inactive 'Standard Closure'===");
        clickOnGridRow(CodeMaintenance.divIdPrintViewContainer, description, false);
        masterData.clickOnQueryButton(CodeMaintenance.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Standard Closure'===");
        //End: Reactivate inactive 'Standard Closure'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Standard Closure'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Standard Closure'===");
        clickOnTab(CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(CodeMaintenance.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(CodeMaintenance.okButton);
        clickOnTab(CodeMaintenance.listTab);
        filterGridColumn(CodeMaintenance.descriptionColumn, description);
        clickOnGridRow(CodeMaintenance.divIdPrintViewContainer, description, false);
        clickOnTab(CodeMaintenance.standardClosureTab);
        assertEquals(nonconformance.getValueFromParagraphField(CodeMaintenance.commentsLabel), updatedComment, "'Comments' of the newly added 'Standard Closure' not found  or information is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Standard Closure'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Standard Closure'

        if (nonconformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Standard Disposition sub-menu in Nonconformance
     */
    public void standardDisposition(){

        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String description, comment, updatedComment;

        //Start: Add new 'Standard Disposition' operation
        testStepInfo("===[Start]: Add new 'Standard Disposition' operation===");
        clickOnSideTab(GOR.nonconformanceMenu);
        clickOnAccessControlTab(GOR.standardDispositionSubMenu);
        clickOnConfigurationButton(CodeMaintenance.addNewButton, CodeMaintenance.divIdPageContent);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        comment = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonconformance.setValueInSpecificField(CodeMaintenance.descriptionLabel, description);
        nonconformance.setValueInParagraphField(CodeMaintenance.commentsLabel, comment);
        clickOnConfigurationButton(CodeMaintenance.saveButton, CodeMaintenance.divIdPageContent);
        testStepInfo("===[End]: Add new 'Standard Disposition' operation===");
        //End: Add new 'Standard Disposition' operation

        //Start: Query and verify information of the newly added 'Standard Disposition'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Standard Disposition'===");
        clickOnTab(CodeMaintenance.queryTab);
        nonconformance.setValueInSpecificField(CodeMaintenance.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(CodeMaintenance.okButton);
        clickOnTab(CodeMaintenance.listTab);
        clickOnGridRow(CodeMaintenance.divIdPrintViewContainer, description, false);
        assertEquals(getGridColumnValue(CodeMaintenance.divIdPrintViewContainer, CodeMaintenance.descriptionColumn), description, "'Description' of the newly added 'Standard Disposition' not found in the grid");
        clickOnTab(CodeMaintenance.standardDispositionTab);
        assertEquals(masterData.getValueFromItemMasterInputField(CodeMaintenance.descriptionLabel), description, "'Description' of the newly added 'Standard Disposition' not found  or information is not correct");
        assertEquals(nonconformance.getValueFromParagraphField(CodeMaintenance.commentsLabel), comment, "'Comments' of the newly added 'Standard Disposition' not found  or information is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Standard Disposition'===");
        //End: Query and verify information of the newly added 'Standard Disposition'

        //Start: Update description of the newly added 'Standard Disposition'
        testStepInfo("===[Start]: Update description of the newly added 'Standard Disposition'===");
        updatedComment = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonconformance.setValueInParagraphField(CodeMaintenance.commentsLabel, updatedComment);
        clickOnConfigurationButton(CodeMaintenance.saveButton, CodeMaintenance.divIdPageContent);
        testStepInfo("===[End]: Update description of the newly added 'Standard Disposition'===");
        //End: Update description of the newly added 'Standard Disposition'

        //Start: Make inactive and verify inactive 'Standard Disposition'
        testStepInfo("===[Start]: Add new 'Standard Disposition' operation===");
        clickOnConfigurationButton(CodeMaintenance.deleteButton, CodeMaintenance.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(CodeMaintenance.deleteConfirmationMessage, CodeMaintenance.yesButton);
        clickOnTab(CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(CodeMaintenance.clearButton);
        nonconformance.setValueInSpecificField(CodeMaintenance.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, CodeMaintenance.activeCheckbox, false);
        masterData.clickOnQueryButton(CodeMaintenance.okButton);
        clickOnTab(CodeMaintenance.listTab);
        assertEquals(getGridColumnValue(CodeMaintenance.divIdPrintViewContainer, CodeMaintenance.descriptionColumn), description, "'Description' of the inactive 'Standard Disposition' not found in the grid");
        testStepInfo("===[End]: Add new 'Standard Disposition' operation===");
        //End: Make inactive and verify inactive 'Standard Disposition'

        //Start: Reactivate inactive 'Standard Disposition'
        testStepInfo("===[Start]: Reactivate inactive 'Standard Disposition'===");
        clickOnGridRow(CodeMaintenance.divIdPrintViewContainer, description, false);
        masterData.clickOnQueryButton(CodeMaintenance.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Standard Disposition'===");
        //End: Reactivate inactive 'Standard Disposition'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Standard Disposition'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Standard Disposition'===");
        clickOnTab(CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(CodeMaintenance.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(CodeMaintenance.okButton);
        clickOnTab(CodeMaintenance.listTab);
        filterGridColumn(CodeMaintenance.descriptionColumn, description);
        clickOnGridRow(CodeMaintenance.divIdPrintViewContainer, description, false);
        clickOnTab(CodeMaintenance.standardDispositionTab);
        assertEquals(nonconformance.getValueFromParagraphField(CodeMaintenance.commentsLabel), updatedComment, "'Comments' of the newly added 'Standard Disposition' not found  or information is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Standard Disposition'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Standard Disposition'

        if (nonconformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Task Code sub-menu in Nonconformance
     */
    public void taskCode() {

        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String taskCode, description, updatedDescription, dispositionTaskInstruction, updatedDispositionTaskInstruction;

        //Start: Add new 'Task Code' operation
        testStepInfo("===[Start]: Add new 'Task Code' operation===");
        clickOnSideTab(GOR.nonconformanceMenu);
        clickOnAccessControlTab(GOR.ncTaskCodeSubMenu);
        clickOnConfigurationButton(CodeMaintenance.addNewButton, CodeMaintenance.divIdPageContent);
        taskCode = getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        dispositionTaskInstruction = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonconformance.setValueInSpecificField(CodeMaintenance.taskCodeLabel, taskCode);
        nonconformance.setValueInSpecificField(CodeMaintenance.descriptionLabel, description);
        nonconformance.setValueInParagraphField(CodeMaintenance.dispositionTaskInstructionsLabel, dispositionTaskInstruction);
        clickOnConfigurationButton(CodeMaintenance.saveButton, CodeMaintenance.divIdPageContent);
        testStepInfo("===[End]: Add new 'Task Code' operation===");
        //End: Add new 'Task Code' operation

        //Start: Query and verify information of the newly added 'Task Code'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Task Code'===");
        clickOnTab(CodeMaintenance.queryTab);
        nonconformance.setValueInSpecificField(CodeMaintenance.taskCodeLabel, taskCode, true);
        nonconformance.setValueInSpecificField(CodeMaintenance.descriptionLabel, description, true);
        masterData.selectDeselectCheckboxInMasterData(null, CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(CodeMaintenance.okButton);
        clickOnTab(CodeMaintenance.listTab);
        clickOnGridRow(CodeMaintenance.divIdPrintViewContainer, taskCode, false);
        assertEquals(getGridColumnValue(CodeMaintenance.divIdPrintViewContainer, CodeMaintenance.taskCodeColumn), taskCode, "'Task Code' of the newly added task code not found in the grid");
        assertEquals(getGridColumnValue(CodeMaintenance.divIdPrintViewContainer, CodeMaintenance.descriptionColumn), description, "'Description' of the newly added task code not found in the grid");
        clickOnTab(CodeMaintenance.taskCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(CodeMaintenance.descriptionLabel), description, "'Description' of the newly added task code not found  or information is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(CodeMaintenance.taskCodeLabel), taskCode, "'Task Code' of the newly added task code not found  or information is not correct");
        assertEquals(nonconformance.getValueFromParagraphField(CodeMaintenance.dispositionTaskInstructionsLabel), dispositionTaskInstruction, "'Disposition Task Instructions' of the newly added task code not found  or information is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Task Code'===");
        //End: Query and verify information of the newly added 'Task Code'

        //Start: Update description of the newly added 'Task Code'
        testStepInfo("===[Start]: Update description of the newly added 'Task Code'===");
        updatedDispositionTaskInstruction = getConfigProperty("TestDataPrefix") + getRandomString(6);
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonconformance.setValueInSpecificField(CodeMaintenance.descriptionLabel, updatedDescription);
        nonconformance.setValueInParagraphField(CodeMaintenance.dispositionTaskInstructionsLabel, updatedDispositionTaskInstruction);
        clickOnConfigurationButton(CodeMaintenance.saveButton, CodeMaintenance.divIdPageContent);
        testStepInfo("===[End]: Update description of the newly added 'Task Code'===");
        //End: Update description of the newly added 'Task Code'

        //Start: Make inactive and verify inactive 'Task Code'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Task Code'===");
        clickOnConfigurationButton(CodeMaintenance.deleteButton, CodeMaintenance.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(CodeMaintenance.deleteConfirmationMessage, CodeMaintenance.yesButton);
        clickOnTab(CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(CodeMaintenance.clearButton);
        nonconformance.setValueInSpecificField(CodeMaintenance.taskCodeLabel, taskCode, true);
        masterData.selectDeselectCheckboxInMasterData(null, CodeMaintenance.activeCheckbox, false);
        masterData.clickOnQueryButton(CodeMaintenance.okButton);
        clickOnTab(CodeMaintenance.listTab);
        assertEquals(getGridColumnValue(CodeMaintenance.divIdPrintViewContainer, CodeMaintenance.taskCodeColumn), taskCode, "Inactive task code not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Task Code'===");
        //End: Make inactive and verify inactive 'Task Code'

        //Start: Reactivate inactive 'Task Code'
        testStepInfo("===[Start]: Reactivate inactive 'Task Code'===");
        clickOnGridRow(CodeMaintenance.divIdPrintViewContainer, taskCode, false);
        masterData.clickOnQueryButton(CodeMaintenance.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Task Code'===");
        //End: Reactivate inactive 'Task Code'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify drop-down for the updated 'Task Code'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify drop-down for the updated 'Task Code'===");
        clickOnTab(CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(CodeMaintenance.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(CodeMaintenance.okButton);
        clickOnTab(CodeMaintenance.listTab);
        filterGridColumn(CodeMaintenance.taskCodeColumn, taskCode);
        clickOnGridRow(CodeMaintenance.divIdPrintViewContainer, taskCode, false);
        assertEquals(getGridColumnValue(CodeMaintenance.divIdPrintViewContainer, CodeMaintenance.descriptionColumn), updatedDescription, "Updated description' of the newly added task code not found in the grid");
        clickOnTab(CodeMaintenance.taskCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(CodeMaintenance.descriptionLabel), updatedDescription, "Updated 'Description' of the newly added task code not found in the grid");
        assertEquals(nonconformance.getValueFromParagraphField(CodeMaintenance.dispositionTaskInstructionsLabel), updatedDispositionTaskInstruction, "Updated 'Disposition Task Instructions' of the newly added task code not found  or information is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify drop-down for the updated 'Task Code'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify drop-down for the updated 'Task Code'

        if (nonconformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }
}
