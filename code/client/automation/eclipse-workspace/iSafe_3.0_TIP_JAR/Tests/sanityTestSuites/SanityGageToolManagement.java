/*
[TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module
*/
package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.Administration;
import pages.GageToolManagement;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SanityGageToolManagement extends ApplicationKeywords {

    private BaseClass obj;

    public SanityGageToolManagement(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1486] Sanity test case for Asset Category sub-menu in Gage/Tool Management
     */
    public void assetCategory() {

        Nonconformance nonConformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String categoryCode, description, updatedDescription;

        //Start: Add new 'Asset Category' operation
        testStepInfo("===[Start]: Add new 'Asset Category' operation===");
        clickOnSideTab(GOR.gageToolManagementMenu);
        waitForLoadingSpinner();
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true); //dropdownValue is not required. We are selecting the first item from the dropdown by default
        clickOnAccessControlTab(GOR.assetCategorySubMenu);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        categoryCode = getRandomString(5); //Maximum allowed character limit for 'Category Code' is 5
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.categoryCodeLabel, categoryCode);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Add new 'Asset Category' operation===");
        //End: Add new 'Asset Category' operation

        //Start: Query and verify information of the newly added 'Asset Category'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Asset Category'===");
        clickOnTab(GageToolManagement.queryTab);
        nonConformance.setValueInSpecificField(GageToolManagement.assetCategoryLabel, categoryCode);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, categoryCode, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.assetCategoryColumn), categoryCode, "Newly Added 'Asset Category' not found in the grid");
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), description, "Description of the Newly Added 'Asset Category' not found in the grid");
        clickOnTab(GageToolManagement.assetCategoryTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.categoryCodeLabel), categoryCode, "Information of the Newly Added 'Asset Category' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), description, "Description of the Newly Added 'Asset Category' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Asset Category'===");
        //End: Query and verify information of the newly added 'Asset Category'

        //Start: Update description of the newly added 'Asset Category'
        testStepInfo("===[Start]: Update description of the newly added 'Asset Category'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, updatedDescription);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Update description of the newly added 'Asset Category'===");
        //End: Update description of the newly added 'Asset Category'

        //Start: Make inactive and verify inactive 'Asset Category'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Asset Category'===");
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, GageToolManagement.yesButton);
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        nonConformance.setValueInSpecificField(GageToolManagement.assetCategoryLabel, categoryCode);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.assetCategoryColumn), categoryCode, "Inactive 'Asset Category' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Asset Category'===");
        //End: Make inactive and verify inactive 'Asset Category'

        //Start: Reactivate inactive 'Asset Category'
        testStepInfo("===[Start]: Reactivate inactive 'Asset Category'===");
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, categoryCode, false);
        masterData.clickOnQueryButton(GageToolManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Asset Category'===");
        //End: Reactivate inactive 'Asset Category'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Category'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Category'===");
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.assetCategoryColumn, categoryCode);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, categoryCode, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), updatedDescription, "'Description' of the 'Asset Category' not updated");
        clickOnTab(GageToolManagement.assetCategoryTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), updatedDescription, "Description of the Newly Added 'Asset Category' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Category'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Category'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Asset Classification sub-menu in Gage/Tool Management
     */
    public void assetClassification() {

        Nonconformance nonConformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String assetClassification, description, updatedDescription;

        //Start: Add new 'Asset Classification' operation
        testStepInfo("===[Start]: Add new 'Asset Classification' operation===");
        clickOnSideTab(GOR.gageToolManagementMenu);
        waitForLoadingSpinner();
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true); //dropdownValue is not required. We are selecting the first item from the dropdown by default
        clickOnAccessControlTab(GOR.assetClassificationSubMenu);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        assetClassification = getRandomString(5); //Maximum allowed character limit for 'Asset Classification' is 5
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.assetClassificationLabel, assetClassification);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Add new 'Asset Classification' operation===");
        //End: Add new 'Asset Classification' operation

        //Start: Query and verify information of the newly added 'Asset Classification'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Asset Classification'===");
        clickOnTab(GageToolManagement.queryTab);
        nonConformance.setValueInSpecificField(GageToolManagement.assetClassificationLabel, assetClassification);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, assetClassification, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.assetClassificationColumn), assetClassification, "Newly Added 'Asset Classification' not found in the grid");
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), description, "Description of the Newly Added 'Asset Classification' not found in the grid");
        clickOnTab(GageToolManagement.assetClassificationTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.assetClassificationLabel), assetClassification, "Information of the Newly Added 'Asset Classification' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), description, "Description of the Newly Added 'Asset Classification' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Asset Classification'===");
        //End: Query and verify information of the newly added 'Asset Classification'

        //Start: Update description of the newly added 'Asset Classification'
        testStepInfo("===[Start]: Update description of the newly added 'Asset Classification'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, updatedDescription);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Update description of the newly added 'Asset Classification'===");
        //End: Update description of the newly added 'Asset Classification'

        //Start: Make inactive and verify inactive 'Asset Classification'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Asset Classification'===");
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, GageToolManagement.yesButton);
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        nonConformance.setValueInSpecificField(GageToolManagement.assetClassificationLabel, assetClassification);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.assetClassificationColumn), assetClassification, "Inactive 'Asset Classification' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Asset Classification'===");
        //End: Make inactive and verify inactive 'Asset Classification'

        //Start: Reactivate inactive 'Asset Classification'
        testStepInfo("===[Start]: Reactivate inactive 'Asset Classification'===");
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, assetClassification, false);
        masterData.clickOnQueryButton(GageToolManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Asset Classification'===");
        //End: Reactivate inactive 'Asset Classification'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Classification'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Classification'===");
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.assetClassificationColumn, assetClassification);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, assetClassification, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), updatedDescription, "'Description' of the 'Asset Classification' not updated");
        clickOnTab(GageToolManagement.assetClassificationTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), updatedDescription, "Description of the Newly Added 'Asset Classification' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Classification'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Classification'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Asset Criticality Code sub-menu in Gage/Tool Management
     */
    public void assetCriticalityCode() {

        Nonconformance nonConformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String assetCriticalityCode, description, updatedDescription;

        //Start: Add new 'Asset Criticality Code' operation
        testStepInfo("===[Start]: Add new 'Asset Criticality Code' operation===");
        clickOnSideTab(GOR.gageToolManagementMenu);
        waitForLoadingSpinner();
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true); //dropdownValue is not required. We are selecting the first item from the dropdown by default
        clickOnAccessControlTab(GOR.assetCriticalityCodeSubMenu);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        assetCriticalityCode = getRandomString(5); //Maximum allowed character limit for 'Asset Criticality Code' is 5
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.assetCriticalityCodeLabel, assetCriticalityCode);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Add new 'Asset Criticality Code' operation===");
        //End: Add new 'Asset Criticality Code' operation

        //Start: Query and verify information of the newly added 'Asset Criticality Code'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Asset Criticality Code'===");
        clickOnTab(GageToolManagement.queryTab);
        nonConformance.setValueInSpecificField(GageToolManagement.assetCriticalityCodeLabel, assetCriticalityCode);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, assetCriticalityCode, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.assetCriticalityCodeColumn), assetCriticalityCode, "Newly Added 'Asset Criticality Code' not found in the grid");
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), description, "Description of the Newly Added 'Asset Criticality Code' not found in the grid");
        clickOnTab(GageToolManagement.assetCriticalityCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.assetCriticalityCodeLabel), assetCriticalityCode, "Information of the Newly Added 'Asset Criticality Code' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), description, "Description of the Newly Added 'Asset Criticality Code' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Asset Criticality Code'===");
        //End: Query and verify information of the newly added 'Asset Criticality Code'

        //Start: Update description of the newly added 'Asset Criticality Code'
        testStepInfo("===[Start]: Update description of the newly added 'Asset Criticality Code'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, updatedDescription);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Update description of the newly added 'Asset Criticality Code'===");
        //End: Update description of the newly added 'Asset Criticality Code'

        //Start: Make inactive and verify inactive 'Asset Criticality Code'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Asset Criticality Code'===");
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, GageToolManagement.yesButton);
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        nonConformance.setValueInSpecificField(GageToolManagement.assetCriticalityCodeLabel, assetCriticalityCode);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.assetCriticalityCodeColumn), assetCriticalityCode, "Inactive 'Asset Criticality Code' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Asset Criticality Code'===");
        //End: Make inactive and verify inactive 'Asset Criticality Code'

        //Start: Reactivate inactive 'Asset Criticality Code'
        testStepInfo("===[Start]: Reactivate inactive 'Asset Criticality Code'===");
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, assetCriticalityCode, false);
        masterData.clickOnQueryButton(GageToolManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Asset Criticality Code'===");
        //End: Reactivate inactive 'Asset Criticality Code'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Criticality Code'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Criticality Code'===");
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.assetCriticalityCodeColumn, assetCriticalityCode);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, assetCriticalityCode, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), updatedDescription, "'Description' of the 'Asset Criticality Code' not updated");
        clickOnTab(GageToolManagement.assetCriticalityCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), updatedDescription, "Description of the Newly Added 'Asset Criticality Code' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Criticality Code'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Criticality Code'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Asset Limitation sub-menu in Gage/Tool Management
     */
    public void assetLimitation() {

        Nonconformance nonConformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String assetLimitation, description, updatedDescription;

        //Start: Add new 'Asset Limitation' operation
        testStepInfo("===[Start]: Add new 'Asset Limitation' operation===");
        clickOnSideTab(GOR.gageToolManagementMenu);
        waitForLoadingSpinner();
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true); //dropdownValue is not required. We are selecting the first item from the dropdown by default
        clickOnAccessControlTab(GOR.assetLimitationSubMenu);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        assetLimitation = getRandomString(5); //Maximum allowed character limit for 'Asset Limitation' is 5
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.assetLimitationLabel, assetLimitation);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Add new 'Asset Limitation' operation===");
        //End: Add new 'Asset Limitation' operation

        //Start: Query and verify information of the newly added 'Asset Limitation'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Asset Limitation'===");
        clickOnTab(GageToolManagement.queryTab);
        nonConformance.setValueInSpecificField(GageToolManagement.assetLimitationLabel, assetLimitation);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, assetLimitation, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.assetLimitationColumn), assetLimitation, "Newly Added 'Asset Limitation' not found in the grid");
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), description, "Description of the Newly Added 'Asset Limitation' not found in the grid");
        clickOnTab(GageToolManagement.assetLimitationTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.assetLimitationLabel), assetLimitation, "Information of the Newly Added 'Asset Limitation' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), description, "Description of the Newly Added 'Asset Limitation' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Asset Limitation'===");
        //End: Query and verify information of the newly added 'Asset Limitation'

        //Start: Update description of the newly added 'Asset Limitation'
        testStepInfo("===[Start]: Update description of the newly added 'Asset Limitation'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, updatedDescription);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Update description of the newly added 'Asset Limitation'===");
        //End: Update description of the newly added 'Asset Limitation'

        //Start: Make inactive and verify inactive 'Asset Limitation'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Asset Limitation'===");
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, GageToolManagement.yesButton);
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        nonConformance.setValueInSpecificField(GageToolManagement.assetLimitationLabel, assetLimitation);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.assetLimitationColumn), assetLimitation, "Inactive 'Asset Limitation' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Asset Limitation'===");
        //End: Make inactive and verify inactive 'Asset Limitation'

        //Start: Reactivate inactive 'Asset Limitation'
        testStepInfo("===[Start]: Reactivate inactive 'Asset Limitation'===");
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, assetLimitation, false);
        masterData.clickOnQueryButton(GageToolManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Asset Limitation'===");
        //End: Reactivate inactive 'Asset Limitation'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Limitation'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Limitation'===");
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.assetLimitationColumn, assetLimitation);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, assetLimitation, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), updatedDescription, "'Description' of the 'Asset Limitation' not updated");
        clickOnTab(GageToolManagement.assetLimitationTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), updatedDescription, "Description of the Newly Added 'Asset Limitation' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Limitation'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Limitation'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Asset Status sub-menu in Gage/Tool Management
     */
    public void assetStatus() {

        Nonconformance nonConformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String assetStatus, description, updatedDescription;

        //Start: Add new 'Asset Status' operation
        testStepInfo("===[Start]: Add new 'Asset Status' operation===");
        clickOnSideTab(GOR.gageToolManagementMenu);
        waitForLoadingSpinner();
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true); //dropdownValue is not required. We are selecting the first item from the dropdown by default
        clickOnAccessControlTab(GOR.assetStatusSubMenu);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        assetStatus = getRandomString(4); //Maximum allowed character limit for 'Asset Status' is 4
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.assetStatusLabel, assetStatus);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Add new 'Asset Status' operation===");
        //End: Add new 'Asset Status' operation

        //Start: Query and verify information of the newly added 'Asset Status'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Asset Status'===");
        clickOnTab(GageToolManagement.queryTab);
        nonConformance.setValueInSpecificField(GageToolManagement.assetStatusLabel, assetStatus);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, assetStatus, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.assetStatusColumn), assetStatus, "Newly Added 'Asset Status' not found in the grid");
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), description, "Description of the Newly Added 'Asset Status' not found in the grid");
        clickOnTab(GageToolManagement.formViewTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.assetStatusLabel), assetStatus, "Information of the Newly Added 'Asset Status' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), description, "Description of the Newly Added 'Asset Status' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Asset Status'===");
        //End: Query and verify information of the newly added 'Asset Status'

        //Start: Update description of the newly added 'Asset Status'
        testStepInfo("===[Start]: Update description of the newly added 'Asset Status'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, updatedDescription);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Update description of the newly added 'Asset Status'===");
        //End: Update description of the newly added 'Asset Status'

        //Start: Make inactive and verify inactive 'Asset Status'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Asset Status'===");
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, GageToolManagement.yesButton);
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        nonConformance.setValueInSpecificField(GageToolManagement.assetStatusLabel, assetStatus);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.assetStatusColumn), assetStatus, "Inactive 'Asset Status' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Asset Status'===");
        //End: Make inactive and verify inactive 'Asset Status'

        //Start: Reactivate inactive 'Asset Status'
        testStepInfo("===[Start]: Reactivate inactive 'Asset Status'===");
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, assetStatus, false);
        masterData.clickOnQueryButton(GageToolManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Asset Status'===");
        //End: Reactivate inactive 'Asset Status'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Status'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Status'===");
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.assetStatusColumn, assetStatus);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, assetStatus, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), updatedDescription, "'Description' of the 'Asset Status' not updated");
        clickOnTab(GageToolManagement.formViewTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), updatedDescription, "Description of the Newly Added 'Asset Status' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Status'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Asset Status'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Federal Supply Classification sub-menu in Gage/Tool Management
     */
    public void federalSupplyClassification() {

        Nonconformance nonConformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String federalSupplyClassification, description, updatedDescription;

        //Start: Add new 'Federal Supply Classification' operation
        testStepInfo("===[Start]: Add new 'Federal Supply Classification' operation===");
        clickOnSideTab(GOR.gageToolManagementMenu);
        waitForLoadingSpinner();
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true); //dropdownValue is not required. We are selecting the first item from the dropdown by default
        clickOnAccessControlTab(GOR.federalSupplyClassificationSubMenu);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        federalSupplyClassification = getRandomString(5); //Maximum allowed character limit for 'Federal Supply Classification' is 5
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.federalSupplyClassificationLabel, federalSupplyClassification);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Add new 'Federal Supply Classification' operation===");
        //End: Add new 'Federal Supply Classification' operation

        //Start: Query and verify information of the newly added 'Federal Supply Classification'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Federal Supply Classification'===");
        clickOnTab(GageToolManagement.queryTab);
        nonConformance.setValueInSpecificField(GageToolManagement.federalSupplyClassificationLabel, federalSupplyClassification);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, federalSupplyClassification, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.federalSupplyClassificationColumn), federalSupplyClassification, "Newly Added 'Federal Supply Classification' not found in the grid");
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), description, "Description of the Newly Added 'Federal Supply Classification' not found in the grid");
        clickOnTab(GageToolManagement.federalSupplyClassificationTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.federalSupplyClassificationLabel), federalSupplyClassification, "Information of the Newly Added 'Federal Supply Classification' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), description, "Description of the Newly Added 'Federal Supply Classification' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Federal Supply Classification'===");
        //End: Query and verify information of the newly added 'Federal Supply Classification'

        //Start: Update description of the newly added 'Federal Supply Classification'
        testStepInfo("===[Start]: Update description of the newly added 'Federal Supply Classification'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, updatedDescription);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Update description of the newly added 'Federal Supply Classification'===");
        //End: Update description of the newly added 'Federal Supply Classification'

        //Start: Make inactive and verify inactive 'Federal Supply Classification'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Federal Supply Classification'===");
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, GageToolManagement.yesButton);
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        nonConformance.setValueInSpecificField(GageToolManagement.federalSupplyClassificationLabel, federalSupplyClassification);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.federalSupplyClassificationColumn), federalSupplyClassification, "Inactive 'Federal Supply Classification' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Federal Supply Classification'===");
        //End: Make inactive and verify inactive 'Federal Supply Classification'

        //Start: Reactivate inactive 'Federal Supply Classification'
        testStepInfo("===[Start]: Reactivate inactive 'Federal Supply Classification'===");
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, federalSupplyClassification, false);
        masterData.clickOnQueryButton(GageToolManagement.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Federal Supply Classification'===");
        //End: Reactivate inactive 'Federal Supply Classification'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Federal Supply Classification'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Federal Supply Classification'===");
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.federalSupplyClassificationColumn, federalSupplyClassification);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, federalSupplyClassification, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), updatedDescription, "'Description' of the 'Federal Supply Classification' not updated");
        clickOnTab(GageToolManagement.federalSupplyClassificationTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), updatedDescription, "Description of the Newly Added 'Federal Supply Classification' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Federal Supply Classification'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Federal Supply Classification'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Federal Supply Code sub-menu in Gage/Tool Management
     */
    public void federalSupplyCode() {

        Nonconformance nonConformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String federalSupplyCode, description, updatedDescription;

        //Start: Add new 'Federal Supply Code'operation
        testStepInfo("===[Start]:  Add new 'Federal Supply Code'operation===");
        clickOnSideTab(GOR.gageToolManagementMenu);
        waitForLoadingSpinner();
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true); //dropdownValue is not required. We are selecting the first item from the dropdown by default
        clickOnAccessControlTab(GOR.federalSupplyCodeSubMenu);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        federalSupplyCode = getRandomString(5); //Maximum allowed character limit for 'Federal Supply Code'is 5
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.federalSupplyCodeLabel, federalSupplyCode);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]:  Add new 'Federal Supply Code'operation===");
        //End: Add new 'Federal Supply Code'operation

        //Start: Query and verify information of the newly added 'Federal Supply Code'
        testStepInfo("===[Start]:  Query and verify information of the newly added 'Federal Supply Code'===");
        clickOnTab(GageToolManagement.queryTab);
        nonConformance.setValueInSpecificField(GageToolManagement.federalSupplyCodeLabel, federalSupplyCode);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, federalSupplyCode, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.federalSupplyCodeColumn), federalSupplyCode, "Newly Added 'Federal Supply Code'not found in the grid");
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), description, "Description of the Newly Added 'Federal Supply Code'not found in the grid");
        clickOnTab(GageToolManagement.federalSupplyCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.federalSupplyCodeLabel), federalSupplyCode, "Information of the Newly Added 'Federal Supply Code'is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), description, "Description of the Newly Added 'Federal Supply Code'is not correct");
        testStepInfo("===[End]:  Query and verify information of the newly added 'Federal Supply Code'===");
        //End: Query and verify information of the newly added 'Federal Supply Code'

        //Start: Update description of the newly added 'Federal Supply Code'
        testStepInfo("===[Start]:  Update description of the newly added 'Federal Supply Code'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(GageToolManagement.descriptionLabel, updatedDescription);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]:  Update description of the newly added 'Federal Supply Code'===");
        //End: Update description of the newly added 'Federal Supply Code'

        //Start: Make inactive and verify inactive 'Federal Supply Code'
        testStepInfo("===[Start]:  Make inactive and verify inactive 'Federal Supply Code'===");
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, GageToolManagement.yesButton);
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        nonConformance.setValueInSpecificField(GageToolManagement.federalSupplyCodeLabel, federalSupplyCode);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.federalSupplyCodeColumn), federalSupplyCode, "Inactive 'Federal Supply Code'not found in the grid");
        testStepInfo("===[End]:  Make inactive and verify inactive 'Federal Supply Code'===");
        //End: Make inactive and verify inactive 'Federal Supply Code'

        //Start: Reactivate inactive 'Federal Supply Code'
        testStepInfo("===[Start]:  Reactivate inactive 'Federal Supply Code'===");
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, federalSupplyCode, false);
        masterData.clickOnQueryButton(GageToolManagement.reactivateButton);
        testStepInfo("===[End]:  Reactivate inactive 'Federal Supply Code'===");
        //End: Reactivate inactive 'Federal Supply Code'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Federal Supply Code'
        testStepInfo("===[Start]:  Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Federal Supply Code'===");
        clickOnTab(GageToolManagement.queryTab);
        masterData.clickOnQueryButton(GageToolManagement.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, GageToolManagement.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(GageToolManagement.okButton);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.federalSupplyCodeColumn, federalSupplyCode);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, federalSupplyCode, false);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), updatedDescription, "'Description' of the 'Federal Supply Code'not updated");
        clickOnTab(GageToolManagement.federalSupplyCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(GageToolManagement.descriptionLabel), updatedDescription, "Description of the Newly Added 'Federal Supply Code'is not correct");
        testStepInfo("===[End]:  Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Federal Supply Code'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Federal Supply Code'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module[Industrial Security Classification]
     */
    public void industrialSecurityClassification(){

        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String industrialSecurityClassificationName, industrialSecurityClassificationdescription;

        clickOnSideTab(GOR.gageToolManagementMenu);
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true, false);
        clickOnAccessControlTab(GOR.industrialSecurityClassificationSubMenu);

        // [Start]: Create Industrial Security Classification
        testStepInfo("===[Start]: Create Industrial Security Classification===");
        clickOnTab(GageToolManagement.queryTab);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        industrialSecurityClassificationName = getRandomString(5);
        industrialSecurityClassificationdescription = getConfigProperty("TestDataPrefix")+ getRandomString(4);
        setValueInSpecificField(GageToolManagement.industrialSecurityClassificationLabel, industrialSecurityClassificationName, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, industrialSecurityClassificationdescription, false);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Create Industrial Security Classification===");
        // [End]: Create Industrial Security Classification

        // [Start]: Verify after create Industrial Security Classification
        testStepInfo("===[Start]: Verify after create Industrial Security Classification===");
        clickOnTab(GageToolManagement.queryTab);
        setValueInSpecificField(GageToolManagement.industrialSecurityClassificationLabel, industrialSecurityClassificationName, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, industrialSecurityClassificationdescription, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.assetCategoryGridContainerGridDivId, GageToolManagement.industrialSecurityClassificationColumn), industrialSecurityClassificationName , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(GageToolManagement.assetCategoryGridContainerGridDivId, GageToolManagement.descriptionColumn), industrialSecurityClassificationdescription , "Both value should be same but they are not same");
        clickOnGridRow(GageToolManagement.assetCategoryGridContainerGridDivId, industrialSecurityClassificationName, false);
        clickOnTab(GageToolManagement.industrialSecurityClassificationTab);
        assertEquals(getTextFromInputField(GageToolManagement.industrialSecurityClassificationLabel), industrialSecurityClassificationName, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(GageToolManagement.descriptionLabel), industrialSecurityClassificationdescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after create Industrial Security Classification===");
        // [End]: Verify after create Industrial Security Classification

        // [Start]: Update & inactive Industrial Security Classification
        testStepInfo("===[Start]: Update & inactive Industrial Security Classification===");
        industrialSecurityClassificationdescription = getConfigProperty("TestDataPrefix") + getRandomString(4).toUpperCase();
        setValueInSpecificField(GageToolManagement.descriptionColumn, industrialSecurityClassificationdescription, false);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, "Yes");
        testStepInfo("===[End]: Update & inactive Industrial Security Classification===");
        // [End]: Update & inactive Industrial Security Classification

        // [Start]: Verify inactive Industrial Security Classification
        testStepInfo("===[Start]: Verify inactive Industrial Security Classification===");
        clickOnTab(GageToolManagement.queryTab);
        clickOnButton(GageToolManagement.clearButton, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, industrialSecurityClassificationdescription, false);
        masterData.selectDeselectCheckboxInMasterData("",GageToolManagement.activeCheckbox, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.assetCategoryGridContainerGridDivId, GageToolManagement.descriptionColumn), industrialSecurityClassificationdescription , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Industrial Security Classification===");
        // [End]: Verify inactive Industrial Security Classification

        // [Start]: Activate & verify updated Industrial Security Classification
        testStepInfo("===[Start]: Activate & verify updated Industrial Security Classification===");
        clickOnGridRow(GageToolManagement.assetCategoryGridContainerGridDivId, industrialSecurityClassificationdescription, false);
        clickOnButton(GageToolManagement.reactivateButton, false);
        clickOnTab(GageToolManagement.queryTab);
        masterData.selectDeselectCheckboxInMasterData("",GageToolManagement.activeCheckbox, true);
        clickOnButton(GageToolManagement.clearButton, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.assetCategoryGridContainerGridDivId, GageToolManagement.descriptionColumn, industrialSecurityClassificationdescription);
        clickOnGridRow(GageToolManagement.assetCategoryGridContainerGridDivId, industrialSecurityClassificationdescription, false);
        clickOnTab(GageToolManagement.industrialSecurityClassificationTab);
        assertEquals(getTextFromInputField(GageToolManagement.descriptionLabel), industrialSecurityClassificationdescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Industrial Security Classification===");
        // [End]: Activate & verify updated Industrial Security Classification

        if (masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module[Interval Type]
     */
    public void intervalType(){

        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String intervalTypeName, intervalTypeDescription;

        clickOnSideTab(GOR.gageToolManagementMenu);
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true, false);
        clickOnAccessControlTab(GOR.intervalTypeSubMenu);

        // [Start]: Create Interval Type
        testStepInfo("===[Start]: Create Interval Type===");
        clickOnTab(GageToolManagement.queryTab);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        intervalTypeName = getRandomString(5);
        intervalTypeDescription = getConfigProperty("TestDataPrefix")+ getRandomString(4);
        setValueInSpecificField(GageToolManagement.intervalTypeLabel, intervalTypeName, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, intervalTypeDescription, false);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Create Interval Type===");
        // [End]: Create Interval Type

        // [Start]: Verify after create Interval Type
        testStepInfo("===[Start]: Verify after create Interval Type===");
        clickOnTab(GageToolManagement.queryTab);
        setValueInSpecificField(GageToolManagement.intervalTypeLabel, intervalTypeName, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, intervalTypeDescription, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.intervalTypeGridContainerGridDivId, GageToolManagement.intervalTypeColumn), intervalTypeName , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(GageToolManagement.intervalTypeGridContainerGridDivId, GageToolManagement.descriptionColumn), intervalTypeDescription , "Both value should be same but they are not same");
        clickOnGridRow(GageToolManagement.intervalTypeGridContainerGridDivId, intervalTypeName, false);
        clickOnTab(GageToolManagement.intervalTypeTab);
        assertEquals(getTextFromInputField(GageToolManagement.intervalTypeLabel), intervalTypeName, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(GageToolManagement.descriptionLabel), intervalTypeDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after create Interval Type===");
        // [End]: Verify after create Interval Type

        // [Start]: Update & inactive Interval Type
        testStepInfo("===[Start]: Update & inactive Interval Type===");
        intervalTypeDescription = getConfigProperty("TestDataPrefix") + getRandomString(4).toUpperCase();
        setValueInSpecificField(GageToolManagement.descriptionColumn, intervalTypeDescription, false);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, "Yes");
        testStepInfo("===[End]: Update & inactive Interval Type===");
        // [End]: Update & inactive Interval Type

        // [Start]: Verify inactive Interval Type
        testStepInfo("===[Start]: Verify inactive Interval Type===");
        clickOnTab(GageToolManagement.queryTab);
        clickOnButton(GageToolManagement.clearButton, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, intervalTypeDescription, false);
        masterData.selectDeselectCheckboxInMasterData("",GageToolManagement.activeCheckbox, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.intervalTypeGridContainerGridDivId, GageToolManagement.descriptionColumn), intervalTypeDescription , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Interval Type===");
        // [End]: Verify inactive Interval Type

        // [Start]: Activate & verify updated Interval Type
        testStepInfo("===[Start]: Activate & verify updated Interval Type===");
        clickOnGridRow(GageToolManagement.intervalTypeGridContainerGridDivId, intervalTypeDescription, false);
        clickOnButton(GageToolManagement.reactivateButton, false);
        clickOnTab(GageToolManagement.queryTab);
        masterData.selectDeselectCheckboxInMasterData("",GageToolManagement.activeCheckbox, true);
        clickOnButton(GageToolManagement.clearButton, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.intervalTypeGridContainerGridDivId, GageToolManagement.descriptionColumn, intervalTypeDescription);
        clickOnGridRow(GageToolManagement.intervalTypeGridContainerGridDivId, intervalTypeDescription, false);
        clickOnTab(GageToolManagement.intervalTypeTab);
        assertEquals(getTextFromInputField(GageToolManagement.descriptionLabel), intervalTypeDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Interval Type===");
        // [End]: Activate & verify updated Interval Type

        if (masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module[Procedure Code]
     */
    public void procedureCode(){

        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String intervalTypeName, intervalTypeDescription;

        clickOnSideTab(GOR.gageToolManagementMenu);
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true, false);
        clickOnAccessControlTab(GOR.procedureCodeSubMenu);

        // [Start]: Create Procedure Code
        testStepInfo("===[Start]: Create Procedure Code===");
        clickOnTab(GageToolManagement.queryTab);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        intervalTypeName = getConfigProperty("TestDataPrefix") + getRandomString(5);
        intervalTypeDescription = getConfigProperty("TestDataPrefix")+ getRandomString(5);
        setValueInSpecificField(GageToolManagement.procedureCodeLabel, intervalTypeName, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, intervalTypeDescription, false);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Create Procedure Code===");
        // [End]: Create Procedure Code

        // [Start]: Verify after create Procedure Code
        testStepInfo("===[Start]: Verify after create Procedure Code===");
        clickOnTab(GageToolManagement.queryTab);
        setValueInSpecificField(GageToolManagement.procedureCodeLabel, intervalTypeName, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, intervalTypeDescription, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.procedureCodeGridContainerGridDivId, GageToolManagement.procedureCodeColumn), intervalTypeName , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(GageToolManagement.procedureCodeGridContainerGridDivId, GageToolManagement.descriptionColumn), intervalTypeDescription , "Both value should be same but they are not same");
        clickOnGridRow(GageToolManagement.procedureCodeGridContainerGridDivId, intervalTypeName, false);
        clickOnTab(GageToolManagement.procedureCodeTab);
        assertEquals(getTextFromInputField(GageToolManagement.procedureCodeLabel), intervalTypeName, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(GageToolManagement.descriptionLabel), intervalTypeDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after create Procedure Code===");
        // [End]: Verify after create Procedure Code

        // [Start]: Update & inactive Procedure Code
        testStepInfo("===[Start]: Update & inactive Procedure Code===");
        intervalTypeDescription = getConfigProperty("TestDataPrefix") + getRandomString(4).toUpperCase();
        setValueInSpecificField(GageToolManagement.descriptionColumn, intervalTypeDescription, false);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, "Yes");
        testStepInfo("===[End]: Update & inactive Procedure Code===");
        // [End]: Update & inactive Procedure Code

        // [Start]: Verify inactive Procedure Code
        testStepInfo("===[Start]: Verify inactive Procedure Code===");
        clickOnTab(GageToolManagement.queryTab);
        clickOnButton(GageToolManagement.clearButton, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, intervalTypeDescription, false);
        masterData.selectDeselectCheckboxInMasterData("",GageToolManagement.activeCheckbox, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.procedureCodeGridContainerGridDivId, GageToolManagement.descriptionColumn), intervalTypeDescription , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Procedure Code===");
        // [End]: Verify inactive Procedure Code

        // [Start]: Activate & verify updated Procedure Code
        testStepInfo("===[Start]: Activate & verify updated Procedure Code===");
        clickOnGridRow(GageToolManagement.procedureCodeGridContainerGridDivId, intervalTypeDescription, false);
        clickOnButton(GageToolManagement.reactivateButton, false);
        clickOnTab(GageToolManagement.queryTab);
        masterData.selectDeselectCheckboxInMasterData("",GageToolManagement.activeCheckbox, true);
        clickOnButton(GageToolManagement.clearButton, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.procedureCodeGridContainerGridDivId, GageToolManagement.descriptionColumn, intervalTypeDescription);
        clickOnGridRow(GageToolManagement.procedureCodeGridContainerGridDivId, intervalTypeDescription, false);
        clickOnTab(GageToolManagement.procedureCodeTab);
        assertEquals(getTextFromInputField(GageToolManagement.descriptionLabel), intervalTypeDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Procedure Code===");
        // [End]: Activate & verify updated Procedure Code

        if (masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module[Repair]
     */
    public void repair(){

        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String repairName, repairDescription;

        clickOnSideTab(GOR.gageToolManagementMenu);
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true, false);
        clickOnAccessControlTab(GOR.repairSubMenu);

        // [Start]: Create Repair
        testStepInfo("===[Start]: Create Repair===");
        clickOnTab(GageToolManagement.queryTab);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        repairName = getRandomString(5);
        repairDescription = getConfigProperty("TestDataPrefix") + getRandomString(5);
        setValueInSpecificField(GageToolManagement.repairLabel, repairName, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, repairDescription, false);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Create Repair===");
        // [End]: Create Repair

        // [Start]: Verify after create Repair
        testStepInfo("===[Start]: Verify after create Repair===");
        clickOnTab(GageToolManagement.queryTab);
        setValueInSpecificField(GageToolManagement.repairLabel, repairName, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, repairDescription, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.repairGridContainerGridDivId, GageToolManagement.repairColumn), repairName , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(GageToolManagement.repairGridContainerGridDivId, GageToolManagement.descriptionColumn), repairDescription , "Both value should be same but they are not same");
        clickOnGridRow(GageToolManagement.repairGridContainerGridDivId, repairName, false);
        clickOnTab(GageToolManagement.repairTab);
        assertEquals(getTextFromInputField(GageToolManagement.repairLabel), repairName, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(GageToolManagement.descriptionLabel), repairDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after create Repair===");
        // [End]: Verify after create Repair

        // [Start]: Update & inactive Repair
        testStepInfo("===[Start]: Update & inactive Repair===");
        repairDescription = getConfigProperty("TestDataPrefix") + getRandomString(4).toUpperCase();
        setValueInSpecificField(GageToolManagement.descriptionColumn, repairDescription, false);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, "Yes");
        testStepInfo("===[End]: Update & inactive Repair===");
        // [End]: Update & inactive Repair

        // [Start]: Verify inactive Repair
        testStepInfo("===[Start]: Verify inactive Repair===");
        clickOnTab(GageToolManagement.queryTab);
        clickOnButton(GageToolManagement.clearButton, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, repairDescription, false);
        masterData.selectDeselectCheckboxInMasterData("",GageToolManagement.activeCheckbox, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.repairGridContainerGridDivId, GageToolManagement.descriptionColumn), repairDescription , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Repair===");
        // [End]: Verify inactive Repair

        // [Start]: Activate & verify updated Repair
        testStepInfo("===[Start]: Activate & verify updated Repair===");
        clickOnGridRow(GageToolManagement.repairGridContainerGridDivId, repairDescription, false);
        clickOnButton(GageToolManagement.reactivateButton, false);
        clickOnTab(GageToolManagement.queryTab);
        masterData.selectDeselectCheckboxInMasterData("",GageToolManagement.activeCheckbox, true);
        clickOnButton(GageToolManagement.clearButton, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.repairGridContainerGridDivId, GageToolManagement.descriptionColumn, repairDescription);
        clickOnGridRow(GageToolManagement.repairGridContainerGridDivId, repairDescription, false);
        clickOnTab(GageToolManagement.repairTab);
        assertEquals(getTextFromInputField(GageToolManagement.descriptionLabel), repairDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Repair===");
        // [End]: Activate & verify updated Repair

        if (masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module[Stock Room]
     */
    public void stockRoom(){

        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String stockRoomName, stockRoomDescription;

        clickOnSideTab(GOR.gageToolManagementMenu);
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true, false);
        clickOnAccessControlTab(GOR.stockRoomSubMenu);

        // [Start]: Create Stock Room
        testStepInfo("===[Start]: Create Stock Room===");
        clickOnTab(GageToolManagement.queryTab);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        stockRoomName = getRandomString(2);
        stockRoomDescription = getConfigProperty("TestDataPrefix") + getRandomString(5);
        setValueInSpecificField(GageToolManagement.stockRoomLabel, stockRoomName, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, stockRoomDescription, false);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Create Stock Room===");
        // [End]: Create Stock Room

        // [Start]: Verify after create Stock Room
        testStepInfo("===[Start]: Verify after create Stock Room===");
        clickOnTab(GageToolManagement.queryTab);
        setValueInSpecificField(GageToolManagement.stockRoomLabel, stockRoomName, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, stockRoomDescription, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.stockRoomColumn), stockRoomName , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), stockRoomDescription , "Both value should be same but they are not same");
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, stockRoomName, false);
        clickOnTab(GageToolManagement.stockRoomTab);
        assertEquals(getTextFromInputField(GageToolManagement.stockRoomLabel), stockRoomName, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(GageToolManagement.descriptionLabel), stockRoomDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after create Stock Room===");
        // [End]: Verify after create Stock Room

        // [Start]: Update & inactive Stock Room
        testStepInfo("===[Start]: Update & inactive Stock Room===");
        stockRoomDescription = getConfigProperty("TestDataPrefix") + getRandomString(5);
        setValueInSpecificField(GageToolManagement.descriptionColumn, stockRoomDescription, false);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, "Yes");
        testStepInfo("===[End]: Update & inactive Stock Room===");
        // [End]: Update & inactive Stock Room

        // [Start]: Verify inactive Stock Room
        testStepInfo("===[Start]: Verify inactive Stock Room===");
        clickOnTab(GageToolManagement.queryTab);
        clickOnButton(GageToolManagement.clearButton, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, stockRoomDescription, false);
        masterData.selectDeselectCheckboxInMasterData("",GageToolManagement.activeCheckbox, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn), stockRoomDescription , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Stock Room===");
        // [End]: Verify inactive Stock Room

        // [Start]: Activate & verify updated Stock Room
        testStepInfo("===[Start]: Activate & verify updated Stock Room===");
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, stockRoomDescription, false);
        clickOnButton(GageToolManagement.reactivateButton, false);
        clickOnTab(GageToolManagement.queryTab);
        masterData.selectDeselectCheckboxInMasterData("",GageToolManagement.activeCheckbox, true);
        clickOnButton(GageToolManagement.clearButton, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.divIdPrintViewContainer, GageToolManagement.descriptionColumn, stockRoomDescription);
        clickOnGridRow(GageToolManagement.divIdPrintViewContainer, stockRoomDescription, false);
        clickOnTab(GageToolManagement.stockRoomTab);
        assertEquals(getTextFromInputField(GageToolManagement.descriptionLabel), stockRoomDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Stock Room===");
        // [End]: Activate & verify updated Stock Room

        if (masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module[Stock Room Location]
     */
    public void stockRoomLocation(){

        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String stockRoomLocationName, stockRoomLocationDescription, stockRoomDropDownValue, toolTypeDropDownValue;

        clickOnSideTab(GOR.gageToolManagementMenu);
        selectDropDownValue(GageToolManagement.selectedToolTypeDropdown, null, true, false);
        clickOnAccessControlTab(GOR.stockRoomLocationSubMenu);

        // [Start]: Create Stock Room Location
        testStepInfo("===[Start]: Create Stock Room Location===");
        clickOnTab(GageToolManagement.queryTab);
        clickOnConfigurationButton(GageToolManagement.addNewButton, GageToolManagement.divIdPageContent);
        stockRoomLocationName = getRandomString(2);
        stockRoomLocationDescription = getConfigProperty("TestDataPrefix") + getRandomString(5);
        setValueInSpecificField(GageToolManagement.stockRoomLocationLabel, stockRoomLocationName, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, stockRoomLocationDescription, false);
        selectDropDownValue(GageToolManagement.stockRoomLabel, "", true, true);
        selectDropDownValue(GageToolManagement.toolTypeLabel, "", true, true);
        stockRoomDropDownValue = getSelectedTextFromDropDown(GageToolManagement.stockRoomLabel);
        toolTypeDropDownValue = getSelectedTextFromDropDown(GageToolManagement.toolTypeLabel);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        testStepInfo("===[End]: Create Stock Room Location===");
        // [End]: Create Stock Room Location

        // [Start]: Verify after create Stock Room Location
        testStepInfo("===[Start]: Verify after create Stock Room Location===");
        clickOnTab(GageToolManagement.queryTab);
        setValueInSpecificField(GageToolManagement.stockRoomLocationLabel, stockRoomLocationName, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, stockRoomLocationDescription, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.assetStatusGridContainerGridDivId, GageToolManagement.stockRoomLocationColumn), stockRoomLocationName , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(GageToolManagement.assetStatusGridContainerGridDivId, GageToolManagement.descriptionColumn), stockRoomLocationDescription , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(GageToolManagement.assetStatusGridContainerGridDivId, GageToolManagement.stockRoomColumn), stockRoomDropDownValue , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(GageToolManagement.assetStatusGridContainerGridDivId, GageToolManagement.assetTypeColumn), toolTypeDropDownValue , "Both value should be same but they are not same");
        clickOnGridRow(GageToolManagement.assetStatusGridContainerGridDivId, stockRoomLocationName, false);
        clickOnTab(GageToolManagement.stockRoomLocationTab);
        assertEquals(getTextFromInputField(GageToolManagement.stockRoomLocationLabel), stockRoomLocationName, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(GageToolManagement.descriptionLabel), stockRoomLocationDescription, "Both value should be same but they are not same");
        assertEquals(getSelectedTextFromDropDown(GageToolManagement.stockRoomLabel), stockRoomDropDownValue, "Both value should be same but they are not same");
        assertEquals(getSelectedTextFromDropDown(GageToolManagement.toolTypeLabel), toolTypeDropDownValue, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after create Stock Room Location===");
        // [End]: Verify after create Stock Room Location

        // [Start]: Update & inactive Stock Room Location
        testStepInfo("===[Start]: Update & inactive Stock Room Location===");
        stockRoomLocationDescription = getConfigProperty("TestDataPrefix") + getRandomString(5);
        setValueInSpecificField(GageToolManagement.descriptionColumn, stockRoomLocationDescription, false);
        clickOnConfigurationButton(GageToolManagement.saveButton, GageToolManagement.divIdPageContent);
        clickOnConfigurationButton(GageToolManagement.deleteButton, GageToolManagement.divIdPageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(GageToolManagement.deleteConfirmationMessage, "Yes");
        testStepInfo("===[End]: Update & inactive Stock Room Location===");
        // [End]: Update & inactive Stock Room Location

        // [Start]: Verify inactive Stock Room Location
        testStepInfo("===[Start]: Verify inactive Stock Room Location===");
        clickOnTab(GageToolManagement.queryTab);
        clickOnButton(GageToolManagement.clearButton, false);
        setValueInSpecificField(GageToolManagement.descriptionLabel, stockRoomLocationDescription, false);
        masterData.selectDeselectCheckboxInMasterData("",GageToolManagement.activeCheckbox, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        assertEquals(getGridColumnValue(GageToolManagement.assetStatusGridContainerGridDivId, GageToolManagement.descriptionColumn), stockRoomLocationDescription , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Stock Room Location===");
        // [End]: Verify inactive Stock Room Location

        // [Start]: Activate & verify updated Stock Room Location
        testStepInfo("===[Start]: Activate & verify updated Stock Room Location===");
        clickOnGridRow(GageToolManagement.assetStatusGridContainerGridDivId, stockRoomLocationDescription, false);
        clickOnButton(GageToolManagement.reactivateButton, false);
        clickOnTab(GageToolManagement.queryTab);
        masterData.selectDeselectCheckboxInMasterData("",GageToolManagement.activeCheckbox, true);
        clickOnButton(GageToolManagement.clearButton, false);
        clickOnButton(GageToolManagement.okButton, false);
        clickOnTab(GageToolManagement.listTab);
        filterGridColumn(GageToolManagement.assetStatusGridContainerGridDivId, GageToolManagement.descriptionColumn, stockRoomLocationDescription);
        clickOnGridRow(GageToolManagement.assetStatusGridContainerGridDivId, stockRoomLocationDescription, false);
        clickOnTab(GageToolManagement.stockRoomLocationTab);
        assertEquals(getTextFromInputField(GageToolManagement.descriptionLabel), stockRoomLocationDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Stock Room Location===");
        // [End]: Activate & verify updated Stock Room Location

        if (masterData.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
