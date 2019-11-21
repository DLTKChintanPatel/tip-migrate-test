/***
 * [TQ-1493] Sanity test case for 'Code Maintenance' sub menu items of Serialized Test & Inspection module
 */


package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.Administration;
import pages.DocumentManagement;
import pages.SerializedTestInspection;
import pages.MasterData;

public class SanitySerializedTestInspection extends ApplicationKeywords {

    BaseClass obj;

    public SanitySerializedTestInspection(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1493] Sanity test case for 'Code Maintenance' sub menu items of Serialized Test & Inspection module
     */
    public void sTISpecificInstructions() {
        obj.driver = driver;
        SerializedTestInspection serializedTestInspection = new SerializedTestInspection(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        DocumentManagement documentManagement = new DocumentManagement(obj);
        String stepOrder, subStepOrder, displayOrder;

        clickOnSideTab(GOR.serializedTestInspectionMenu);
        clickOnAccessControlTab(GOR.specificInstructionsSubMenu);

        // [Start]: Create Specific Instruction
        testStepInfo("===[Start]: Create Specific Instructions===");
        administration.clickOnTabs(serializedTestInspection.specificInstructionsTabName, serializedTestInspection.specificinstructionLiID);
        clickOnConfigurationButton(serializedTestInspection.NewButtonTitle, serializedTestInspection.pageContentDivId);
        stepOrder = getRandomNumericValue(8);
        subStepOrder = getRandomNumericValue(8);
        clickOnDots(serializedTestInspection.operationCodeInputLabel);
        clickOnConfigurationButton(serializedTestInspection.queryButtonName, serializedTestInspection.findOperationQueryDivID);
        clickOnGridRow(serializedTestInspection.operationListGridContainerGridDivId, "", true);
        clickOnConfigurationButton(serializedTestInspection.okButtonName, serializedTestInspection.findOperationQueryResultDivID);
        setValueInSpecificField(serializedTestInspection.stepOrderInputLabel, stepOrder, false);
        setValueInSpecificField(serializedTestInspection.subStepOrderInputLabel, subStepOrder, false);
        clickOnConfigurationButton(serializedTestInspection.saveButtonTitle, serializedTestInspection.pageContentDivId);
        testStepInfo("===[End]: Create Specific Instructions===");
        // [End]: Create Specific Instruction

        // [Start]: Verify after create Specific Instruction
        testStepInfo("===[Start]: Verify after creating Specific Instruction===");
        clickOnTab(serializedTestInspection.queryTabName);
        setValueInSpecificField(serializedTestInspection.specificInstructionSplitterDivID, serializedTestInspection.stepOrderInputLabel, stepOrder, false);
        setValueInSpecificField(serializedTestInspection.specificInstructionSplitterDivID, serializedTestInspection.subStepOrderInputLabel, subStepOrder, false);
        clickOnConfigurationButton(serializedTestInspection.okButtonName, serializedTestInspection.reportingDivID);
        clickOnTab(serializedTestInspection.listTabName);
        filterGridColumn(serializedTestInspection.specificInstructionListGridDivId, serializedTestInspection.stepOrderColumnName, stepOrder);
        assertEquals(getGridColumnValue(serializedTestInspection.specificInstructionListGridDivId, serializedTestInspection.stepOrderColumnName), stepOrder , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(serializedTestInspection.specificInstructionListGridDivId, serializedTestInspection.subStepOrderColumnName), subStepOrder , "Both value should be same but they are not same");
        clickOnGridRow(serializedTestInspection.specificInstructionListGridDivId, stepOrder, false);
        administration.clickOnTabs(serializedTestInspection.specificInstructionsTabName, serializedTestInspection.specificinstructionLiID);
        assertEquals(getTextFromInputField(serializedTestInspection.stepOrderInputLabel), stepOrder, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(serializedTestInspection.subStepOrderInputLabel), subStepOrder, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after creating Specific Instruction===");
        // [End]: Verify after create Specific Instruction

        // [Start]: Update & inactive Clause ID
        testStepInfo("===[Start]: Update & inactive Specific Instruction===");
        displayOrder = getRandomNumericValue(6);
        setValueInSpecificField(serializedTestInspection.displayOrderInputLabel, displayOrder, false);
        clickOnConfigurationButton(serializedTestInspection.saveButtonTitle, serializedTestInspection.pageContentDivId);
        clickOnConfigurationButton(serializedTestInspection.deleteButtonTitle, serializedTestInspection.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(serializedTestInspection.areYouSureDeleteConfirmationMessage, serializedTestInspection.yesButtonName);
        testStepInfo("===[End]: Update & inactive Specific Instruction===");
        // [End]: Update & inactive Clause ID

        // [Start]: Verify inactive Specific Instruction
        testStepInfo("===[Start]: Verify inactive Specific Instruction===");
        clickOnTab(serializedTestInspection.queryTabName);
        clickOnButton(serializedTestInspection.clearButtonName, false);
        setValueInSpecificField(serializedTestInspection.specificInstructionSplitterDivID, serializedTestInspection.stepOrderInputLabel, stepOrder, false);
        documentManagement.selectDeselectCheckboxInDocumentManagement(serializedTestInspection.activeCheckboxName, false);
        clickOnConfigurationButton(serializedTestInspection.okButtonName, serializedTestInspection.reportingDivID);
        clickOnTab(serializedTestInspection.listTabName);
        filterGridColumn(serializedTestInspection.specificInstructionListGridDivId, serializedTestInspection.stepOrderColumnName, stepOrder);
        String updatedDisplayOrder = String.valueOf(Integer.parseInt(displayOrder)+1);
        assertEquals(getGridColumnValue(serializedTestInspection.specificInstructionListGridDivId, serializedTestInspection.displayOrderColumnName), updatedDisplayOrder, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Specific Instruction===");
        // [End]: Verify inactive Specific Instruction

        // [Start]: Activate & verify updated Specific Instruction
        testStepInfo("===[Start]: Activate & verify updated Specific Instruction===");
        clickOnGridRow(serializedTestInspection.specificInstructionListGridDivId, updatedDisplayOrder, false);
        administration.clickOnTabs(serializedTestInspection.specificInstructionsTabName, serializedTestInspection.specificinstructionLiID);
        clickOnButton(serializedTestInspection.reactivateButtonName, false);
        clickOnTab(serializedTestInspection.queryTabName);
        documentManagement.selectDeselectCheckboxInDocumentManagement(serializedTestInspection.activeCheckboxName, true);
        clickOnButton(serializedTestInspection.clearButtonName, false);
        clickOnConfigurationButton(serializedTestInspection.okButtonName, serializedTestInspection.reportingDivID);
        clickOnTab(serializedTestInspection.listTabName);
        updatedDisplayOrder = String.valueOf(Integer.parseInt(displayOrder)+2);
        filterGridColumn(serializedTestInspection.specificInstructionListGridDivId, serializedTestInspection.displayOrderColumnName, updatedDisplayOrder);
        clickOnGridRow(serializedTestInspection.specificInstructionListGridDivId, updatedDisplayOrder, false);
        administration.clickOnTabs(serializedTestInspection.specificInstructionsTabName, serializedTestInspection.specificinstructionLiID);
        assertEquals(getTextFromInputField(serializedTestInspection.specificInstructionSplitterDivID, serializedTestInspection.displayOrderInputLabel, false), updatedDisplayOrder, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Specific Instruction===");
        // [End]: Activate & verify updated Specific Instruction

        if (documentManagement.testFailure || serializedTestInspection.testFailure || masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
