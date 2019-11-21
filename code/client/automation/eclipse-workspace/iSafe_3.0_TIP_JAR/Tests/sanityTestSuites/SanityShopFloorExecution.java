/**
 * [TQ-1508] Sanity test case for 'Code Maintenance' sub menu items of Shop Floor Execution module
 */
package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.ReceivingInspectionModule.ReceivingInspection;
import pages.ShopFloorExecution;
import pages.MasterData;

public class SanityShopFloorExecution extends ApplicationKeywords {

    private BaseClass obj;

    public SanityShopFloorExecution(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1508] Sanity test case for 'Code Maintenance' sub menu items of Shop Floor Execution module[Operation Code]
     */
    public void operationCode() {
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String operationCode, description, updatedDescription;

        //Start: Add new 'Operation Code' operation
        testStepInfo("===[Start]: Add new 'Operation Code' operation===");
        clickOnSideTab(GOR.shopFloorExecutionMenu);
        clickOnAccessControlTab(GOR.operationCodeSubMenu);
        clickOnConfigurationButton(ShopFloorExecution.addNewButton, ShopFloorExecution.divIdPageContent);
        operationCode = getConfigProperty("TestDataPrefix") + getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        setValueInSpecificField(ShopFloorExecution.operationCodeLabel, operationCode);
        setValueInSpecificField(ShopFloorExecution.descriptionLabel, description);
        clickOnConfigurationButton(ShopFloorExecution.saveButton, ShopFloorExecution.divIdPageContent);
        testStepInfo("===[End]: Add new 'Operation Code' operation===");
        //End: Add new 'Operation Code' operation

        //Start: Query and verify information of the newly added 'Operation Code'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Operation Code'===");
        clickOnTab(ShopFloorExecution.queryTab);
        setValueInSpecificField(ShopFloorExecution.operationCodeLabel, operationCode);
        setValueInSpecificField(ShopFloorExecution.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, ShopFloorExecution.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(ShopFloorExecution.okButton);
        clickOnTab(ShopFloorExecution.listTab);
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdOperationCodeListGridContainer, ShopFloorExecution.operationCodeColumn), operationCode, "Newly Added 'Operation Code' not found in the grid");
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdOperationCodeListGridContainer, ShopFloorExecution.descriptionColumn), description, "Description of the Newly Added 'Operation Code' not found in the grid");
        clickOnGridRow(ShopFloorExecution.divIdOperationCodeListGridContainer, operationCode, false);
        administration.clickOnTabs(ShopFloorExecution.operationCodeTab, ShopFloorExecution.listIdOpeartionCode);
        assertEquals(masterData.getValueFromItemMasterInputField(ShopFloorExecution.operationCodeLabel), operationCode, "Information of the Newly Added 'Operation Code' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(ShopFloorExecution.descriptionLabel), description, "Description of the Newly Added 'Operation Code' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Operation Code'===");
        //End: Query and verify information of the newly added 'Operation Code'

        //Start: Update description of the newly added 'Operation Code'
        testStepInfo("===[Start]: Update description of the newly added 'Operation Code'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        setValueInSpecificField(ShopFloorExecution.descriptionLabel, updatedDescription);
        clickOnConfigurationButton(ShopFloorExecution.saveButton, ShopFloorExecution.divIdPageContent);
        testStepInfo("===[End]: Update description of the newly added 'Operation Code'===");
        //End: Update description of the newly added 'Operation Code'

        //Start: Make inactive and verify inactive 'Operation Code'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Operation Code'===");
        clickOnConfigurationButton(ShopFloorExecution.deleteButton, ShopFloorExecution.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(ShopFloorExecution.areYouSuredeleteConfirmationMessage, ShopFloorExecution.yesButton);
        clickOnTab(ShopFloorExecution.queryTab);
        masterData.clickOnQueryButton(ShopFloorExecution.clearButton);
        setValueInSpecificField(ShopFloorExecution.operationCodeLabel, operationCode);
        masterData.selectDeselectCheckboxInMasterData(null, ShopFloorExecution.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(ShopFloorExecution.okButton);
        clickOnTab(ShopFloorExecution.listTab);
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdOperationCodeListGridContainer, ShopFloorExecution.operationCodeColumn), operationCode, "Inactive 'Operation Code' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Operation Code'===");
        //End: Make inactive and verify inactive 'Operation Code'

        //Start: Reactivate inactive 'Operation Code'
        testStepInfo("===[Start]: Reactivate inactive 'Operation Code'===");
        clickOnGridRow(ShopFloorExecution.divIdOperationCodeListGridContainer, operationCode, false);
        administration.clickOnButtonTitle(ShopFloorExecution.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Operation Code'===");
        //End: Reactivate inactive 'Operation Code'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Operation Code'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Operation Code'===");
        clickOnTab(ShopFloorExecution.queryTab);
        masterData.clickOnQueryButton(ShopFloorExecution.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, ShopFloorExecution.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(ShopFloorExecution.okButton);
        clickOnTab(ShopFloorExecution.listTab);
        filterGridColumn(ShopFloorExecution.operationCodeColumn, operationCode);
        clickOnGridRow(ShopFloorExecution.divIdOperationCodeListGridContainer, operationCode, false);
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdOperationCodeListGridContainer, ShopFloorExecution.descriptionColumn), updatedDescription, "'Description' of the 'Operation Code' not updated");
        administration.clickOnTabs(ShopFloorExecution.operationCodeTab, ShopFloorExecution.listIdOpeartionCode);
        assertEquals(masterData.getValueFromItemMasterInputField(ShopFloorExecution.descriptionLabel), updatedDescription, "Description of the Newly Added 'Operation Code' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Operation Code'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Operation Code'

        if (testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }

    }

    /***
     * [TQ-1508] Sanity test case for 'Code Maintenance' sub menu items of Shop Floor Execution module[Specific Instructions]
     */
    public void specificInstructions() {
        Administration administration = new Administration(obj);
        NC_Type_Setup nc_Type_Setup = new NC_Type_Setup(obj);
        MasterData masterData = new MasterData(obj);
        String operationCode, partNumber, stepOrder, displayOrder, updatedDisplayOrder;

        //Start: Add new 'Specific Instructions' operation
        testStepInfo("===[Start]: Add new 'Specific Instructions' operation===");
        clickOnSideTab(GOR.shopFloorExecutionMenu);
        clickOnAccessControlTab(GOR.specificInstructionsSubMenu);
        administration.clickOnTabs(ShopFloorExecution.specificInstructionsTab, ShopFloorExecution.listIdSpecificinstruction);
        clickOnConfigurationButton(ShopFloorExecution.addNewButton, ShopFloorExecution.divIdPageContent);
        nc_Type_Setup.clickOnTripleDot(ShopFloorExecution.operationCodeLabel);
        clickOnConfigurationButton(ShopFloorExecution.queryButton, ShopFloorExecution.divIdfindOperationQuery);
        clickOnGridRow(ShopFloorExecution.divIdoperationListGridContainer, null, true); //By default, we are clicking on first item. So, clickItemText not required.
        operationCode = getGridColumnValue(ShopFloorExecution.divIdoperationListGridContainer, ShopFloorExecution.operationCodeColumn);
        clickOnConfigurationButton(ShopFloorExecution.okButton, ShopFloorExecution.divIdfindOperationQueryResult);
        nc_Type_Setup.clickOnTripleDot(ShopFloorExecution.partNumberLabel);
        clickOnConfigurationButton(ShopFloorExecution.queryButton, ShopFloorExecution.divIdfindPartNumberQuery);
        clickOnGridRow(ShopFloorExecution.divIdpartNumberListGridContainer, null, true); //By default, we are clicking on first item. So, clickItemText not required.
        partNumber = getGridColumnValue(ShopFloorExecution.divIdpartNumberListGridContainer, ShopFloorExecution.partNumberColumn);
        clickOnConfigurationButton(ShopFloorExecution.okButton, ShopFloorExecution.divIdfindPartNumberQueryResult);
        stepOrder = getRandomNumericValue(6);
        displayOrder = getRandomNumericValue(6);
        setValueInSpecificField(ShopFloorExecution.stepOrderLabel, stepOrder);
        setValueInSpecificField(ShopFloorExecution.displayOrderLabel, displayOrder);
        clickOnConfigurationButton(ShopFloorExecution.saveButton, ShopFloorExecution.divIdPageContent);
        testStepInfo("===[End]: Add new 'Specific Instructions' operation===");
        //End: Add new 'Specific Instructions' operation

        //Start: Query and verify information of the newly added 'Specific Instructions'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Specific Instructions'===");
        clickOnTab(ShopFloorExecution.queryTab);
        setValueInSpecificField(ShopFloorExecution.divIdreporting, ShopFloorExecution.operationCodeLabel, operationCode, false);
        setValueInSpecificField(ShopFloorExecution.divIdreporting, ShopFloorExecution.partNumberLabel, partNumber, false);
        setValueInSpecificField(ShopFloorExecution.divIdreporting, ShopFloorExecution.stepOrderLabel, stepOrder, false);
        masterData.selectDeselectCheckboxInMasterData(null, ShopFloorExecution.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(ShopFloorExecution.okButton);
        clickOnTab(ShopFloorExecution.listTab);
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdspecificInstructionListGridContainer, ShopFloorExecution.operationCodeColumn), operationCode, "'Operation Code' of the newly added 'Specific Instruction' not found or not correct");
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdspecificInstructionListGridContainer, ShopFloorExecution.partNumberColumn), partNumber, "'Part Number' of the newly added 'Specific Instruction' not found or not correct");
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdspecificInstructionListGridContainer, ShopFloorExecution.stepOrderColumn), stepOrder, "'Step Order' of the newly added 'Specific Instruction' not found or not correct");
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdspecificInstructionListGridContainer, ShopFloorExecution.displayOrderColumn), displayOrder, "'Display Order' of the newly added 'Specific Instruction' not found or not correct");
        clickOnGridRow(ShopFloorExecution.divIdspecificInstructionListGridContainer, operationCode, false);
        administration.clickOnTabs(ShopFloorExecution.specificInstructionsTab, ShopFloorExecution.listIdSpecificinstruction);
        assertEquals(masterData.getValueFromItemMasterInputField(ShopFloorExecution.operationCodeLabel), operationCode, "'Operation Code' of the newly added 'Specific Instruction' not found or not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(ShopFloorExecution.partNumberLabel), partNumber, "'Part Number' of the newly added 'Specific Instruction' not found or not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(ShopFloorExecution.stepOrderLabel), stepOrder, "'Step Order' of the newly added 'Specific Instruction' not found or not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(ShopFloorExecution.displayOrderLabel), displayOrder, "'Display Order' of the newly added 'Specific Instruction' not found or not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Specific Instructions'===");
        //End: Query and verify information of the newly added 'Specific Instructions'

        //Start: Update priority sequence of the newly added 'Specific Instructions'
        testStepInfo("===[Start]: Update priority sequence of the newly added 'Specific Instructions'===");
        updatedDisplayOrder = String.valueOf(Integer.parseInt(displayOrder) + 1);
        setValueInSpecificField(ShopFloorExecution.displayOrderLabel, updatedDisplayOrder);
        clickOnConfigurationButton(ShopFloorExecution.saveButton, ShopFloorExecution.divIdPageContent);
        testStepInfo("===[End]:  Update priority sequence of the newly added 'Specific Instructions'===");
        //End: Update priority sequence of the newly added 'Specific Instructions'

        //Start: Make inactive and verify inactive 'Specific Instructions'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Specific Instructions'===");
        clickOnConfigurationButton(ShopFloorExecution.deleteButton, ShopFloorExecution.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(ShopFloorExecution.deleteRecordConfirmationMessage, ShopFloorExecution.yesButton);
        clickOnTab(ShopFloorExecution.queryTab);
        masterData.clickOnQueryButton(ShopFloorExecution.clearButton);
        setValueInSpecificField(ShopFloorExecution.divIdreporting, ShopFloorExecution.operationCodeLabel, operationCode, false);
        setValueInSpecificField(ShopFloorExecution.divIdreporting, ShopFloorExecution.stepOrderLabel, stepOrder, false);
        masterData.selectDeselectCheckboxInMasterData(null, ShopFloorExecution.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(ShopFloorExecution.okButton);
        clickOnTab(ShopFloorExecution.listTab);
        updatedDisplayOrder = String.valueOf(Integer.parseInt(updatedDisplayOrder) + 1); //We incremented the updatedDisplayOrder value because 'Display Order' value increases by 1 after each inactivate/reactivate operation
        filterGridColumn(ShopFloorExecution.divIdspecificInstructionListGridContainer, ShopFloorExecution.displayOrderColumn, updatedDisplayOrder);
        assertEquals(masterData.getValueFromItemMasterInputField(ShopFloorExecution.operationCodeColumn), operationCode, "'Operation Code' of the inactive 'Specific Instruction' not found or not correct");
        testStepInfo("===[End]:Make inactive and verify inactive 'Specific Instructions'===");
        //End: Make inactive and verify inactive 'Specific Instructions'

        //Start: Reactivate inactive 'Specific Instructions'
        testStepInfo("===[Start]: Reactivate inactive 'Specific Instructions'===");
        clickOnGridRow(ShopFloorExecution.divIdspecificInstructionListGridContainer, operationCode, false);
        administration.clickOnTabs(ShopFloorExecution.specificInstructionsTab, ShopFloorExecution.listIdSpecificinstruction);
        administration.clickOnButtonTitle(ShopFloorExecution.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Specific Instructions'===");
        //End: Reactivate inactive 'Specific Instructions'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Specific Instructions'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Specific Instructions'===");
        clickOnTab(ShopFloorExecution.queryTab);
        masterData.clickOnQueryButton(ShopFloorExecution.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, ShopFloorExecution.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(ShopFloorExecution.okButton);
        clickOnTab(ShopFloorExecution.listTab);
        updatedDisplayOrder = String.valueOf(Integer.parseInt(updatedDisplayOrder) + 1); //We incremented the updatedDisplayOrder value because 'Display Order' value increases by 1 after each inactivate/reactivate operation
        filterGridColumn(ShopFloorExecution.divIdspecificInstructionListGridContainer, ShopFloorExecution.operationCodeColumn, operationCode);
        filterGridColumn(ShopFloorExecution.divIdspecificInstructionListGridContainer, ShopFloorExecution.displayOrderColumn, updatedDisplayOrder);
        clickOnGridRow(ShopFloorExecution.divIdspecificInstructionListGridContainer, operationCode, false);
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdspecificInstructionListGridContainer, ShopFloorExecution.displayOrderColumn), updatedDisplayOrder, "'Display Order' of the 'Specific Instructions' not updated");
        administration.clickOnTabs(ShopFloorExecution.specificInstructionsTab, ShopFloorExecution.listIdSpecificinstruction);
        assertEquals(masterData.getValueFromItemMasterInputField(ShopFloorExecution.displayOrderLabel), updatedDisplayOrder, "'Display Order' of the 'Specific Instructions' not updated");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Specific Instructions'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Specific Instructions'

        if (testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1508] Sanity test case for 'Code Maintenance' sub menu items of Shop Floor Execution module[SFE Work Order Priority]
     */
    public void sfeWorkOrderPriority() {
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        String priority, prioritySequence, updatedprioritySequence;

        //Start: Add new 'SFE Work Order Priority' operation
        testStepInfo("===[Start]: Add new 'SFE Work Order Priority' operation===");
        clickOnSideTab(GOR.shopFloorExecutionMenu);
        clickOnAccessControlTab(GOR.sfeWorkOrderPrioritySubMenu);
        clickOnConfigurationButton(ShopFloorExecution.addNewButton, ShopFloorExecution.divIdPageContent);
        priority = getConfigProperty("TestDataPrefix") + getRandomString(6);
        prioritySequence = getRandomNumericValue(6);
        setValueInSpecificField(ShopFloorExecution.priorityLabel, priority);
        setValueInSpecificField(ShopFloorExecution.prioritySequenceLabel, prioritySequence);
        clickOnConfigurationButton(ShopFloorExecution.saveButton, ShopFloorExecution.divIdPageContent);
        testStepInfo("===[End]: Add new 'SFE Work Order Priority' operation===");
        //End: Add new 'SFE Work Order Priority' operation

        //Start: Query and verify information of the newly added 'SFE Work Order Priority'
        testStepInfo("===[Start]: Query and verify information of the newly added 'SFE Work Order Priority'===");
        clickOnTab(ShopFloorExecution.queryTab);
        setValueInSpecificField(ShopFloorExecution.priorityLabel, priority);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(ShopFloorExecution.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(ShopFloorExecution.okButton);
        clickOnTab(ShopFloorExecution.listTab);
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdsfeWorkOrderPriorityGridContainer, ShopFloorExecution.priorityLabel), priority, "Newly Added 'Priority' not found in the grid");
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdsfeWorkOrderPriorityGridContainer, ShopFloorExecution.prioritySequenceLabel), prioritySequence, "'Priority Sequence' of the Newly Added 'Priority' not found in the grid");
        clickOnGridRow(ShopFloorExecution.divIdsfeWorkOrderPriorityGridContainer, priority, false);
        clickOnTab(ShopFloorExecution.sfeWorkOrderPriorityTab);
        assertEquals(masterData.getValueFromItemMasterInputField(ShopFloorExecution.priorityLabel), priority, "Information of the Newly Added 'Priority' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(ShopFloorExecution.prioritySequenceLabel), prioritySequence, "'Priority Sequence' of the Newly Added 'Priority' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'SFE Work Order Priority'===");
        //End: Query and verify information of the newly added 'SFE Work Order Priority'

        //Start: Update priority sequence of the newly added 'SFE Work Order Priority'
        testStepInfo("===[Start]: Update priority sequence of the newly added 'SFE Work Order Priority'===");
        updatedprioritySequence = getRandomNumericValue(6);
        setValueInSpecificField(ShopFloorExecution.prioritySequenceLabel, updatedprioritySequence);
        clickOnConfigurationButton(ShopFloorExecution.saveButton, ShopFloorExecution.divIdPageContent);
        testStepInfo("===[End]:  Update priority sequence of the newly added 'SFE Work Order Priority'===");
        //End: Update priority sequence of the newly added 'SFE Work Order Priority'

        //Start: Make inactive and verify inactive 'SFE Work Order Priority'
        testStepInfo("===[Start]: Make inactive and verify inactive 'SFE Work Order Priority'===");
        clickOnConfigurationButton(ShopFloorExecution.deleteButton, ShopFloorExecution.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(ShopFloorExecution.deleteRecordConfirmationMessage, ShopFloorExecution.yesButton);
        clickOnTab(ShopFloorExecution.queryTab);
        masterData.clickOnQueryButton(ShopFloorExecution.clearButton);
        setValueInSpecificField(ShopFloorExecution.priorityLabel, priority);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(ShopFloorExecution.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(ShopFloorExecution.okButton);
        clickOnTab(ShopFloorExecution.listTab);
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdsfeWorkOrderPriorityGridContainer, ShopFloorExecution.priorityColumn), priority, "Inactive 'Priority' not found in the grid");
        testStepInfo("===[End]:Make inactive and verify inactive 'SFE Work Order Priority'===");
        //End: Make inactive and verify inactive 'SFE Work Order Priority'

        //Start: Reactivate inactive 'SFE Work Order Priority'
        testStepInfo("===[Start]: Reactivate inactive 'SFE Work Order Priority'===");
        clickOnGridRow(ShopFloorExecution.divIdsfeWorkOrderPriorityGridContainer, priority, false);
        masterData.clickOnQueryButton(ShopFloorExecution.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'SFE Work Order Priority'===");
        //End: Reactivate inactive 'SFE Work Order Priority'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'SFE Work Order Priority'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'SFE Work Order Priority'===");
        clickOnTab(ShopFloorExecution.queryTab);
        masterData.clickOnQueryButton(ShopFloorExecution.clearButton);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(ShopFloorExecution.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(ShopFloorExecution.okButton);
        clickOnTab(ShopFloorExecution.listTab);
        filterGridColumn(ShopFloorExecution.priorityColumn, priority);
        clickOnGridRow(ShopFloorExecution.divIdsfeWorkOrderPriorityGridContainer, priority, false);
        assertEquals(getGridColumnValue(ShopFloorExecution.divIdsfeWorkOrderPriorityGridContainer, ShopFloorExecution.prioritySequenceColumn), updatedprioritySequence, "'Priority Sequence' of the Priority not updated");
        clickOnTab(ShopFloorExecution.sfeWorkOrderPriorityTab);
        assertEquals(masterData.getValueFromItemMasterInputField(ShopFloorExecution.prioritySequenceLabel), updatedprioritySequence, "'Priority Sequence' of the Newly Added 'Priority' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'SFE Work Order Priority'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'SFE Work Order Priority'

        if (testFailure || obj.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure) {
            this.testFailure = true;
        }

    }
}
