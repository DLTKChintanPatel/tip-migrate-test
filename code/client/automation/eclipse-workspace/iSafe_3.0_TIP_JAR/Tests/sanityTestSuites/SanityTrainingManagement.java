/*
[TQ-1485] Sanity test case for 'Code Maintenance' sub menu items of Training Management module
*/
package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.Administration;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.TrainingManagement;

public class SanityTrainingManagement extends ApplicationKeywords {

    private BaseClass obj;

    public SanityTrainingManagement(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1485] Sanity test case for Job Code sub-menu in Training Management
     */
    public void jobCode() {
        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        Administration administration = new Administration(obj);
        MasterData masterData = new MasterData(obj);
        TrainingManagement trainingManagement = new TrainingManagement(obj);
        String jobCode, description, updatedDescription;

        //Start: Add new 'Job Code' operation
        testStepInfo("===[Start]: Add new 'Job Code' operation===");
        clickOnSideTab(GOR.trainingManagementMenu);
        clickOnAccessControlTab(GOR.jobCodeSubMenu);
        clickOnConfigurationButton(TrainingManagement.addNewButton, TrainingManagement.divIdtmPageContainer);
        jobCode = getConfigProperty("TestDataPrefix") + getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.jobCodeLabel, jobCode);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Add new 'Job Code' operation===");
        //End: Add new 'Job Code' operation

        //Start: Query and verify information of the newly added 'Job Code'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Job Code'===");
        clickOnTab(TrainingManagement.queryTab);
        nonConformance.setValueInSpecificField(TrainingManagement.jobCodeLabel, jobCode);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, jobCode, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.jobCodeColumn), jobCode, "Newly Added 'Job Code' ' not found in the grid");
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), description, "Description of the Newly Added 'Job Code' ' not found in the grid");
        clickOnTab(TrainingManagement.jobCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.jobCodeLabel), jobCode, "Code of the Newly Added 'Job Code' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionLabel), description, "Description of the Newly Added 'Job Code' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Job Code'===");
        //End: Query and verify information of the newly added 'Job Code'

        //Start: Update description of the newly added 'Job Code'
        testStepInfo("===[Start]: Update description of the newly added 'Job Code'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, updatedDescription, false);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Update description of the newly added 'Job Code'===");
        //End: Update description of the newly added 'Job Code'

        //Start: Make inactive and verify inactive 'Job Code'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Job Code'===");
        clickOnConfigurationButton(TrainingManagement.deleteButton, TrainingManagement.divIdtmPageContainer);
        administration.clickonDeletePopupButtoninApprovalGroup(TrainingManagement.deleteConfirmationMessage, TrainingManagement.yesButton);
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        nonConformance.setValueInSpecificField(TrainingManagement.jobCodeLabel, jobCode);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, false);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.jobCodeColumn), jobCode, "Inactive 'Job Code' ' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Job Code'===");
        //End: Make inactive and verify inactive 'Job Code'

        //Start: Reactivate inactive 'Job Code'
        testStepInfo("===[Start]: Reactivate inactive 'Job Code'===");
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, jobCode, false);
        masterData.clickOnQueryButton(TrainingManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Job Code'===");
        //End: Reactivate inactive 'Job Code'


        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Job Code'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Job Code'===");
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        filterGridColumn(TrainingManagement.jobCodeColumn, jobCode);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, jobCode, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), updatedDescription, "Description of the reactivated 'Job Code' is not updated and displayed in grid");
        clickOnTab(TrainingManagement.jobCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionColumn), updatedDescription, "Description of the reactivated 'Job Code' is not updated and displayed in details page");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Job Code'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Job Code'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure || trainingManagement.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1485] Sanity test case for Personnel Class sub-menu in Training Management
     */
    public void personnelClass() {
        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        Administration administration = new Administration(obj);
        MasterData masterData = new MasterData(obj);
        TrainingManagement trainingManagement = new TrainingManagement(obj);
        String personnelClass, description, updatedDescription;

        //Start: Add new 'Personnel Class' operation
        testStepInfo("===[Start]: Add new 'Personnel Class' operation===");
        clickOnSideTab(GOR.trainingManagementMenu);
        clickOnAccessControlTab(GOR.personnelClassSubMenu);
        clickOnConfigurationButton(TrainingManagement.addNewButton, TrainingManagement.divIdtmPageContainer);
        personnelClass = getConfigProperty("TestDataPrefix") + getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.personnelClassLabel, personnelClass);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Add new 'Personnel Class' operation===");
        //End: Add new 'Personnel Class' operation

        //Start: Query and verify information of the newly added 'Personnel Class'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Personnel Class'===");
        clickOnTab(TrainingManagement.queryTab);
        nonConformance.setValueInSpecificField(TrainingManagement.personnelClassLabel, personnelClass, false);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description, false);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, personnelClass, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.personnelClassColumn), personnelClass, "Newly Added 'Personnel Class' ' not found in the grid");
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), description, "Description of the Newly Added 'Personnel Class' ' not found in the grid");
        clickOnTab(TrainingManagement.personnelClassTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.personnelClassLabel), personnelClass, "Code of the Newly Added 'Personnel Class' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionLabel), description, "Description of the Newly Added 'Personnel Class' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Personnel Class'===");
        //End: Query and verify information of the newly added 'Personnel Class'

        //Start: Update description of the newly added 'Personnel Class'
        testStepInfo("===[Start]: Update description of the newly added 'Personnel Class'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, updatedDescription, false);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Update description of the newly added 'Personnel Class'===");
        //End: Update description of the newly added 'Personnel Class'

        //Start: Make inactive and verify inactive 'Personnel Class'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Personnel Class'===");
        clickOnConfigurationButton(TrainingManagement.deleteButton, TrainingManagement.divIdtmPageContainer);
        administration.clickonDeletePopupButtoninApprovalGroup(TrainingManagement.deleteConfirmationMessage, TrainingManagement.yesButton);
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        nonConformance.setValueInSpecificField(TrainingManagement.personnelClassLabel, personnelClass, false);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, false);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.personnelClassLabel), personnelClass, "Inactive 'Personnel Class' ' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Personnel Class'===");
        //End: Make inactive and verify inactive 'Personnel Class'

        //Start: Reactivate inactive 'Personnel Class'
        testStepInfo("===[Start]: Reactivate inactive 'Personnel Class'===");
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, personnelClass, false);
        masterData.clickOnQueryButton(TrainingManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Personnel Class'===");
        //End: Reactivate inactive 'Personnel Class'


        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Personnel Class'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Personnel Class'===");
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        filterGridColumn(TrainingManagement.personnelClassColumn, personnelClass);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, personnelClass, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionLabel), updatedDescription, "Description of the reactivated 'Personnel Class' is not updated and displayed in grid");
        clickOnTab(TrainingManagement.personnelClassTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionLabel), updatedDescription, "Description of the reactivated 'Personnel Class' is not updated and displayed in details page");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Personnel Class'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Personnel Class'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure || trainingManagement.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1485] Sanity test case for Personnel Type sub-menu in Training Management
     */
    public void personnelType() {
        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        Administration administration = new Administration(obj);
        MasterData masterData = new MasterData(obj);
        TrainingManagement trainingManagement = new TrainingManagement(obj);
        String personnelType, description, updatedDescription;

        //Start: Add new 'Personnel Type' operation
        testStepInfo("===[Start]: Add new 'Personnel Type' operation===");
        clickOnSideTab(GOR.trainingManagementMenu);
        clickOnAccessControlTab(GOR.personnelTypeSubMenu);
        clickOnConfigurationButton(TrainingManagement.addNewButton, TrainingManagement.divIdtmPageContainer);
        personnelType = getConfigProperty("TestDataPrefix") + getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.personnelTypeLabel, personnelType);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Add new 'Personnel Type' operation===");
        //End: Add new 'Personnel Type' operation

        //Start: Query and verify information of the newly added 'Personnel Type'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Personnel Type'===");
        clickOnTab(TrainingManagement.queryTab);
        nonConformance.setValueInSpecificField(TrainingManagement.personnelTypeLabel, personnelType, false);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description, false);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, personnelType, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.personnelTypeColumn), personnelType, "Newly Added 'Personnel Type' not found in the grid");
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), description, "Description of the Newly Added 'Personnel Type' not found in the grid");
        clickOnTab(TrainingManagement.personnelTypeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.personnelTypeLabel), personnelType, "Code of the Newly Added 'Personnel Type' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionLabel), description, "Description of the Newly Added 'Personnel Type' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Personnel Type'===");
        //End: Query and verify information of the newly added 'Personnel Type'

        //Start: Update description of the newly added 'Personnel Type'
        testStepInfo("===[Start]: Update description of the newly added 'Personnel Type'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, updatedDescription, false);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Update description of the newly added 'Personnel Type'===");
        //End: Update description of the newly added 'Personnel Type'

        //Start: Make inactive and verify inactive 'Personnel Type'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Personnel Type'===");
        clickOnConfigurationButton(TrainingManagement.deleteButton, TrainingManagement.divIdtmPageContainer);
        administration.clickonDeletePopupButtoninApprovalGroup(TrainingManagement.deleteConfirmationMessage, TrainingManagement.yesButton);
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        nonConformance.setValueInSpecificField(TrainingManagement.personnelTypeLabel, personnelType, false);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, false);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.personnelTypeColumn), personnelType, "Inactive 'Personnel Type' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Personnel Type'===");
        //End: Make inactive and verify inactive 'Personnel Type'

        //Start: Reactivate inactive 'Personnel Type'
        testStepInfo("===[Start]: Reactivate inactive 'Personnel Type'===");
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, personnelType, false);
        masterData.clickOnQueryButton(TrainingManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Personnel Type'===");
        //End: Reactivate inactive 'Personnel Type'


        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Personnel Type'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Personnel Type'===");
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        filterGridColumn(TrainingManagement.personnelTypeColumn, personnelType);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, personnelType, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), updatedDescription, "Description of the reactivated 'Personnel Type' is not updated and displayed in grid");
        clickOnTab(TrainingManagement.personnelTypeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionLabel), updatedDescription, "Description of the reactivated 'Personnel Type' is not updated and displayed in details page");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Personnel Type'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Personnel Type'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure || trainingManagement.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1485] Sanity test case for Skill Classification sub-menu in Training Management
     */
    public void skillClassification() {
        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        Administration administration = new Administration(obj);
        MasterData masterData = new MasterData(obj);
        TrainingManagement trainingManagement = new TrainingManagement(obj);
        String skillClassification, description, updatedDescription;

        //Start: Add new 'Skill Classification' operation
        testStepInfo("===[Start]: Add new 'Skill Classification' operation===");
        clickOnSideTab(GOR.trainingManagementMenu);
        clickOnAccessControlTab(GOR.skillClassificationSubMenu);
        clickOnConfigurationButton(TrainingManagement.addNewButton, TrainingManagement.divIdtmPageContainer);
        skillClassification = getConfigProperty("TestDataPrefix") + getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.skillClassificationLabel, skillClassification);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Add new 'Skill Classification' operation===");
        //End: Add new 'Skill Classification' operation

        //Start: Query and verify information of the newly added 'Skill Classification'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Skill Classification'===");
        clickOnTab(TrainingManagement.queryTab);
        nonConformance.setValueInSpecificField(TrainingManagement.skillClassificationLabel, skillClassification, false);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description, false);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, skillClassification, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.skillClassificationColumn), skillClassification, "Newly Added 'Skill Classification' not found in the grid");
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), description, "Description of the Newly Added 'Skill Classification' not found in the grid");
        clickOnTab(TrainingManagement.skillClassificationTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.skillClassificationLabel), skillClassification, "Code of the Newly Added 'Skill Classification' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionLabel), description, "Description of the Newly Added 'Skill Classification' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Skill Classification'===");
        //End: Query and verify information of the newly added 'Skill Classification'

        //Start: Update description of the newly added 'Skill Classification'
        testStepInfo("===[Start]: Update description of the newly added 'Skill Classification'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, updatedDescription, false);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Update description of the newly added 'Skill Classification'===");
        //End: Update description of the newly added 'Skill Classification'

        //Start: Make inactive and verify inactive 'Skill Classification'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Skill Classification'===");
        clickOnConfigurationButton(TrainingManagement.deleteButton, TrainingManagement.divIdtmPageContainer);
        administration.clickonDeletePopupButtoninApprovalGroup(TrainingManagement.deleteConfirmationMessage, TrainingManagement.yesButton);
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        nonConformance.setValueInSpecificField(TrainingManagement.skillClassificationLabel, skillClassification, false);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, false);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.skillClassificationColumn), skillClassification, "Inactive 'Skill Classification' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Skill Classification'===");
        //End: Make inactive and verify inactive 'Skill Classification'

        //Start: Reactivate inactive 'Skill Classification'
        testStepInfo("===[Start]: Reactivate inactive 'Skill Classification'===");
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, skillClassification, false);
        masterData.clickOnQueryButton(TrainingManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Skill Classification'===");
        //End: Reactivate inactive 'Skill Classification'


        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Skill Classification'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Skill Classification'===");
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        filterGridColumn(TrainingManagement.skillClassificationColumn, skillClassification);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, skillClassification, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), updatedDescription, "Description of the reactivated 'Skill Classification' is not updated and displayed in grid");
        clickOnTab(TrainingManagement.skillClassificationTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionLabel), updatedDescription, "Description of the reactivated 'Skill Classification' is not updated and displayed in details page");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Skill Classification'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Skill Classification'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure || trainingManagement.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1485] Sanity test case for Survey Follow-Up Frequency sub-menu in Training Management
     */
    public void surveyFollowUpFrequency() {
        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        Administration administration = new Administration(obj);
        MasterData masterData = new MasterData(obj);
        TrainingManagement trainingManagement = new TrainingManagement(obj);
        String surveyFollowUpFrequency, description, updatedDescription;

        //Start: Add new 'Survey Follow-up Frequency' operation
        testStepInfo("===[Start]: Add new 'Survey Follow-up Frequency' operation===");
        clickOnSideTab(GOR.trainingManagementMenu);
        clickOnAccessControlTab(GOR.surveyFollowupFrequencySubMenu);
        clickOnConfigurationButton(TrainingManagement.addNewButton, TrainingManagement.divIdtmPageContainer);
        surveyFollowUpFrequency = getConfigProperty("TestDataPrefix") + getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.surveyFollowUpFrequencyLabel, surveyFollowUpFrequency);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Add new 'Survey Follow-up Frequency' operation===");
        //End: Add new 'Survey Follow-up Frequency' operation

        //Start: Query and verify information of the newly added 'Survey Follow-up Frequency'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Survey Follow-up Frequency'===");
        clickOnTab(TrainingManagement.queryTab);
        nonConformance.setValueInSpecificField(TrainingManagement.surveyFollowUpFrequencyLabel, surveyFollowUpFrequency);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, surveyFollowUpFrequency, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.surveyFollowUpFrequencyColumn), surveyFollowUpFrequency, "Newly Added 'Survey Follow-up Frequency' not found in the grid");
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), description, "Description of the Newly Added 'Survey Follow-up Frequency' not found in the grid");
        clickOnTab(TrainingManagement.surveyFollowUpFrequencyTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.surveyFollowUpFrequencyLabel), surveyFollowUpFrequency, "Code of the Newly Added 'Survey Follow-up Frequency' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionLabel), description, "Description of the Newly Added 'Survey Follow-up Frequency' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Survey Follow-up Frequency'===");
        //End: Query and verify information of the newly added 'Survey Follow-up Frequency'

        //Start: Update description of the newly added 'Survey Follow-up Frequency'
        testStepInfo("===[Start]: Update description of the newly added 'Survey Follow-up Frequency'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, updatedDescription, false);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Update description of the newly added 'Survey Follow-up Frequency'===");
        //End: Update description of the newly added 'Survey Follow-up Frequency'

        //Start: Make inactive and verify inactive 'Survey Follow-up Frequency'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Survey Follow-up Frequency'===");
        clickOnConfigurationButton(TrainingManagement.deleteButton, TrainingManagement.divIdtmPageContainer);
        administration.clickonDeletePopupButtoninApprovalGroup(TrainingManagement.deleteConfirmationMessage, TrainingManagement.yesButton);
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        nonConformance.setValueInSpecificField(TrainingManagement.surveyFollowUpFrequencyLabel, surveyFollowUpFrequency);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, false);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.surveyFollowUpFrequencyColumn), surveyFollowUpFrequency, "Inactive 'Survey Follow-up Frequency' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Survey Follow-up Frequency'===");
        //End: Make inactive and verify inactive 'Survey Follow-up Frequency'

        //Start: Reactivate inactive 'Survey Follow-up Frequency'
        testStepInfo("===[Start]: Reactivate inactive 'Survey Follow-up Frequency'===");
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, surveyFollowUpFrequency, false);
        masterData.clickOnQueryButton(TrainingManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Survey Follow-up Frequency'===");
        //End: Reactivate inactive 'Survey Follow-up Frequency'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Survey Follow-up Frequency'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Survey Follow-up Frequency'===");
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        filterGridColumn(TrainingManagement.surveyFollowUpFrequencyColumn, surveyFollowUpFrequency);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, surveyFollowUpFrequency, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), updatedDescription, "Description of the reactivated 'Survey Follow-up Frequency' is not updated and displayed in grid");
        clickOnTab(TrainingManagement.surveyFollowUpFrequencyTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionColumn), updatedDescription, "Description of the reactivated 'Survey Follow-up Frequency' is not updated and displayed in details page");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Survey Follow-up Frequency'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Survey Follow-up Frequency'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure || trainingManagement.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1485] Sanity test case for Training Method sub-menu in Training Management
     */
    public void trainingMethod() {
        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        Administration administration = new Administration(obj);
        MasterData masterData = new MasterData(obj);
        TrainingManagement trainingManagement = new TrainingManagement(obj);
        String trainingMethod, description, updatedDescription;

        //Start: Add new 'Training Method' operation
        testStepInfo("===[Start]: Add new 'Training Method' operation===");
        clickOnSideTab(GOR.trainingManagementMenu);
        clickOnAccessControlTab(GOR.trainingMethodSubMenu);
        clickOnConfigurationButton(TrainingManagement.addNewButton, TrainingManagement.divIdtmPageContainer);
        trainingMethod = getConfigProperty("TestDataPrefix") + getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.trainingMethodLabel, trainingMethod);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Add new 'Training Method' operation===");
        //End: Add new 'Training Method' operation

        //Start: Query and verify information of the newly added 'Training Method'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Training Method'===");
        clickOnTab(TrainingManagement.queryTab);
        nonConformance.setValueInSpecificField(TrainingManagement.trainingMethodLabel, trainingMethod);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, trainingMethod, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.trainingMethodColumn), trainingMethod, "Newly Added 'Training Method' not found in the grid");
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), description, "Description of the Newly Added 'Training Method' not found in the grid");
        clickOnTab(TrainingManagement.trainingMethodTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.trainingMethodLabel), trainingMethod, "Code of the Newly Added 'Training Method' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionLabel), description, "Description of the Newly Added 'Training Method' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Training Method'===");
        //End: Query and verify information of the newly added 'Training Method'

        //Start: Update description of the newly added 'Training Method'
        testStepInfo("===[Start]: Update description of the newly added 'Training Method'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, updatedDescription, false);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Update description of the newly added 'Training Method'===");
        //End: Update description of the newly added 'Training Method'

        //Start: Make inactive and verify inactive 'Training Method'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Training Method'===");
        clickOnConfigurationButton(TrainingManagement.deleteButton, TrainingManagement.divIdtmPageContainer);
        administration.clickonDeletePopupButtoninApprovalGroup(TrainingManagement.deleteConfirmationMessage, TrainingManagement.yesButton);
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        nonConformance.setValueInSpecificField(TrainingManagement.trainingMethodLabel, trainingMethod);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, false);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.trainingMethodColumn), trainingMethod, "Inactive 'Training Method' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Training Method'===");
        //End: Make inactive and verify inactive 'Training Method'

        //Start: Reactivate inactive 'Training Method'
        testStepInfo("===[Start]: Reactivate inactive 'Training Method'===");
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, trainingMethod, false);
        masterData.clickOnQueryButton(TrainingManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Training Method'===");
        //End: Reactivate inactive 'Training Method'


        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Training Method'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Training Method'===");
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        filterGridColumn(TrainingManagement.trainingMethodColumn, trainingMethod);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, trainingMethod, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), updatedDescription, "Description of the reactivated 'Training Method' is not updated and displayed in grid");
        clickOnTab(TrainingManagement.trainingMethodTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionColumn), updatedDescription, "Description of the reactivated 'Training Method' is not updated and displayed in details page");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Training Method'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Training Method'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure || trainingManagement.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1485] Sanity test case for Training Room Setup sub-menu in Training Management
     */
    public void trainingRoomSetup() {
        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        Administration administration = new Administration(obj);
        MasterData masterData = new MasterData(obj);
        TrainingManagement trainingManagement = new TrainingManagement(obj);
        String trainingRoomSetup, description, updatedDescription;

        //Start: Add new 'Training Room Setup' operation
        testStepInfo("===[Start]: Add new 'Training Room Setup' operation===");
        clickOnSideTab(GOR.trainingManagementMenu);
        clickOnAccessControlTab(GOR.trainingRoomSetupSubMenu);
        clickOnConfigurationButton(TrainingManagement.addNewButton, TrainingManagement.divIdtmPageContainer);
        trainingRoomSetup = getConfigProperty("TestDataPrefix") + getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.trainingRoomSetupLabel, trainingRoomSetup);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Add new 'Training Room Setup' operation===");
        //End: Add new 'Training Room Setup' operation

        //Start: Query and verify information of the newly added 'Training Room Setup'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Training Room Setup'===");
        clickOnTab(TrainingManagement.queryTab);
        nonConformance.setValueInSpecificField(TrainingManagement.trainingRoomSetupLabel, trainingRoomSetup);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, trainingRoomSetup, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.trainingRoomSetupColumn), trainingRoomSetup, "Newly Added 'Training Room Setup' not found in the grid");
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), description, "Description of the Newly Added 'Training Room Setup' not found in the grid");
        clickOnTab(TrainingManagement.trainingRoomSetupTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.trainingRoomSetupLabel), trainingRoomSetup, "Code of the Newly Added 'Training Room Setup' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionLabel), description, "Description of the Newly Added 'Training Room Setup' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Training Room Setup'===");
        //End: Query and verify information of the newly added 'Training Room Setup'

        //Start: Update description of the newly added 'Training Room Setup'
        testStepInfo("===[Start]: Update description of the newly added 'Training Room Setup'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, updatedDescription, false);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Update description of the newly added 'Training Room Setup'===");
        //End: Update description of the newly added 'Training Room Setup'

        //Start: Make inactive and verify inactive 'Training Room Setup'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Training Room Setup'===");
        clickOnConfigurationButton(TrainingManagement.deleteButton, TrainingManagement.divIdtmPageContainer);
        administration.clickonDeletePopupButtoninApprovalGroup(TrainingManagement.deleteConfirmationMessage, TrainingManagement.yesButton);
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        nonConformance.setValueInSpecificField(TrainingManagement.trainingRoomSetupLabel, trainingRoomSetup);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, false);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.trainingRoomSetupColumn), trainingRoomSetup, "Inactive 'Training Room Setup' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Training Room Setup'===");
        //End: Make inactive and verify inactive 'Training Room Setup'

        //Start: Reactivate inactive 'Training Room Setup'
        testStepInfo("===[Start]: Reactivate inactive 'Training Room Setup'===");
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, trainingRoomSetup, false);
        masterData.clickOnQueryButton(TrainingManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Training Room Setup'===");
        //End: Reactivate inactive 'Training Room Setup'


        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Training Room Setup'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Training Room Setup'===");
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        filterGridColumn(TrainingManagement.trainingRoomSetupColumn, trainingRoomSetup);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, trainingRoomSetup, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), updatedDescription, "Description of the reactivated 'Training Room Setup' is not updated and displayed in grid");
        clickOnTab(TrainingManagement.trainingRoomSetupTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionColumn), updatedDescription, "Description of the reactivated 'Training Room Setup' is not updated and displayed in details page");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Training Room Setup'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Training Room Setup'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure || trainingManagement.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1485] Sanity test case for Training Type sub-menu in Training Management
     */
    public void trainingType() {
        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        Administration administration = new Administration(obj);
        MasterData masterData = new MasterData(obj);
        TrainingManagement trainingManagement = new TrainingManagement(obj);
        String trainingType, description, updatedDescription;

        //Start: Add new 'Training Type' operation
        testStepInfo("===[Start]: Add new 'Training Type' operation===");
        clickOnSideTab(GOR.trainingManagementMenu);
        clickOnAccessControlTab(GOR.trainingTypeSubMenu);
        clickOnConfigurationButton(TrainingManagement.addNewButton, TrainingManagement.divIdtmPageContainer);
        trainingType = getConfigProperty("TestDataPrefix") + getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.trainingTypeLabel, trainingType);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Add new 'Training Type' operation===");
        //End: Add new 'Training Type' operation

        //Start: Query and verify information of the newly added 'Training Type'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Training Type'===");
        clickOnTab(TrainingManagement.queryTab);
        nonConformance.setValueInSpecificField(TrainingManagement.trainingTypeLabel, trainingType);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, trainingType, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.trainingTypeColumn), trainingType, "Newly Added 'Training Type' not found in the grid");
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), description, "Description of the Newly Added 'Training Type' not found in the grid");
        clickOnTab(TrainingManagement.trainingTypeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.trainingTypeLabel), trainingType, "Code of the Newly Added 'Training Type' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionLabel), description, "Description of the Newly Added 'Training Type' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Training Type'===");
        //End: Query and verify information of the newly added 'Training Type'

        //Start: Update description of the newly added 'Training Type'
        testStepInfo("===[Start]: Update description of the newly added 'Training Type'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(TrainingManagement.descriptionLabel, updatedDescription, false);
        clickOnConfigurationButton(TrainingManagement.saveButton, TrainingManagement.divIdtmPageContainer);
        testStepInfo("===[End]: Update description of the newly added 'Training Type'===");
        //End: Update description of the newly added 'Training Type'

        //Start: Make inactive and verify inactive 'Training Type'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Training Type'===");
        clickOnConfigurationButton(TrainingManagement.deleteButton, TrainingManagement.divIdtmPageContainer);
        administration.clickonDeletePopupButtoninApprovalGroup(TrainingManagement.deleteConfirmationMessage, TrainingManagement.yesButton);
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        nonConformance.setValueInSpecificField(TrainingManagement.trainingTypeLabel, trainingType);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, false);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.trainingTypeColumn), trainingType, "Inactive 'Training Type' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Training Type'===");
        //End: Make inactive and verify inactive 'Training Type'

        //Start: Reactivate inactive 'Training Type'
        testStepInfo("===[Start]: Reactivate inactive 'Training Type'===");
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, trainingType, false);
        masterData.clickOnQueryButton(TrainingManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Training Type'===");
        //End: Reactivate inactive 'Training Type'


        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Training Type'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Training Type'===");
        clickOnTab(TrainingManagement.queryTab);
        masterData.clickOnQueryButton(TrainingManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, TrainingManagement.activeCheckbox, true);
        masterData.clickOnQueryButton(TrainingManagement.okButton);
        clickOnTab(TrainingManagement.listTab);
        filterGridColumn(TrainingManagement.trainingTypeColumn, trainingType);
        clickOnGridRow(TrainingManagement.divIdprintviewcontainer, trainingType, false);
        assertEquals(getGridColumnValue(TrainingManagement.divIdprintviewcontainer, TrainingManagement.descriptionColumn), updatedDescription, "Description of the reactivated 'Training Type' is not updated and displayed in grid");
        clickOnTab(TrainingManagement.trainingTypeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(TrainingManagement.descriptionColumn), updatedDescription, "Description of the reactivated 'Training Type' is not updated and displayed in details page");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Training Type'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify description for the updated 'Training Type'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure || trainingManagement.testFailure) {
            this.testFailure = true;
        }
    }
}
