/*
[TQ-1487] Sanity test case for 'Code Maintenance' sub menu items of Supplier Management module
*/
package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.Administration;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SM_CodeMaintenance;


public class SanitySupplierManagement extends ApplicationKeywords {

    private BaseClass obj;

    public SanitySupplierManagement(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1486] Sanity test case for Capability Code sub-menu in Supplier Management
     */
    public void capabilityCode() {

        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String capabilityCode, description, updatedDescription;

        //Start: Add new 'Capability Code' operation
        testStepInfo("===[Start]: Add new 'Capability Code' operation===");
        clickOnSideTab(GOR.supplierManagementMenu);
        clickOnAccessControlTab(GOR.capabilityCodeSubMenu);
        clickOnConfigurationButton(SM_CodeMaintenance.addNewButton, SM_CodeMaintenance.divIdpageContent);
        capabilityCode = getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.capabilityCodelabel, capabilityCode);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, description);
        clickOnConfigurationButton(SM_CodeMaintenance.saveButton, SM_CodeMaintenance.divIdpageContent);
        testStepInfo("===[End]: Add new 'Capability Code' operation===");
        //End: Add new 'Capability Code' operation

        //Start: Query and verify information of the newly added 'Capability Code'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Capability Code'===");
        clickOnTab(SM_CodeMaintenance.queryTab);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.capabilityCodelabel, capabilityCode);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, capabilityCode, false);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.capabilityCodeColumn), capabilityCode, "Newly Added 'Capability Code' not found in the grid");
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.descriptionColumn), description, "Description of the Newly Added 'Capability Code' not found in the grid");
        clickOnTab(SM_CodeMaintenance.capabilityCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.capabilityCodelabel), capabilityCode, "Code of the Newly Added 'Capability Code' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.descriptionlabel), description, "Description of the Newly Added 'Capability Code' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Capability Code'===");
        //End: Query and verify information of the newly added 'Capability Code'

        //Start: Update description of the newly added 'Capability Code'
        testStepInfo("===[Start]: Update description of the newly added 'Capability Code'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, updatedDescription);
        clickOnConfigurationButton(SM_CodeMaintenance.saveButton, SM_CodeMaintenance.divIdpageContent);
        testStepInfo("===[End]: Update description of the newly added 'Capability Code'===");
        //End: Update description of the newly added 'Capability Code'

        //Start: Make inactive and verify inactive 'Capability Code'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Capability Code'===");
        clickOnConfigurationButton(SM_CodeMaintenance.deleteButton, SM_CodeMaintenance.divIdpageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(SM_CodeMaintenance.deleteConfirmationMessage, SM_CodeMaintenance.yesButton);
        clickOnTab(SM_CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(SM_CodeMaintenance.clearButton);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.capabilityCodelabel, capabilityCode);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, false);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.capabilityCodeColumn), capabilityCode, "Inactive 'Capability Code' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Capability Code'===");
        //End: Make inactive and verify inactive 'Capability Code'

        //Start: Reactivate inactive 'Capability Code'
        testStepInfo("===[Start]: Reactivate inactive 'Capability Code'===");
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, capabilityCode, false);
        masterData.clickOnQueryButton(SM_CodeMaintenance.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Capability Code'===");
        //End: Reactivate inactive 'Capability Code'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Capability Code'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Capability Code'===");
        clickOnTab(SM_CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(SM_CodeMaintenance.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        filterGridColumn(SM_CodeMaintenance.capabilityCodeColumn, capabilityCode);
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, capabilityCode, false);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.descriptionColumn), updatedDescription, "'Description' of the 'Capability Code' not updated");
        clickOnTab(SM_CodeMaintenance.capabilityCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.descriptionlabel), updatedDescription, "Description of the Newly Added 'Capability Code' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Capability Code'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Capability Code'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Qualitative Indicator sub-menu in Supplier Management
     */
    public void qualitativeIndicator() {

        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String qualitativeCode, description, updatedDescription;

        //Start: Add new 'Qualitative Indicator' operation
        testStepInfo("===[Start]: Add new 'Qualitative Indicator' operation===");
        clickOnSideTab(GOR.supplierManagementMenu);
        clickOnAccessControlTab(GOR.qualitativeIndicatorSubMenu);
        clickOnConfigurationButton(SM_CodeMaintenance.addNewButton, SM_CodeMaintenance.divIdpageContent);
        qualitativeCode = getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.qualitativeCodelabel, qualitativeCode);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, description);
        clickOnConfigurationButton(SM_CodeMaintenance.saveButton, SM_CodeMaintenance.divIdpageContent);
        testStepInfo("===[End]: Add new 'Qualitative Indicator' operation===");
        //End: Add new 'Qualitative Indicator' operation

        //Start: Query and verify information of the newly added 'Qualitative Indicator'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Qualitative Indicator'===");
        clickOnTab(SM_CodeMaintenance.queryTab);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.qualitativeCodelabel, qualitativeCode);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, qualitativeCode, false);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.qualitativeCodeColumn), qualitativeCode, "Newly Added 'Qualitative Indicator' not found in the grid");
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.descriptionColumn), description, "Description of the Newly Added 'Qualitative Indicator' not found in the grid");
        clickOnTab(SM_CodeMaintenance.qualitativeCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.qualitativeCodelabel), qualitativeCode, "Code of the Newly Added 'Qualitative Indicator' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.descriptionlabel), description, "Description of the Newly Added 'Qualitative Indicator' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Qualitative Indicator'===");
        //End: Query and verify information of the newly added 'Qualitative Indicator'

        //Start: Update description of the newly added 'Qualitative Indicator'
        testStepInfo("===[Start]: Update description of the newly added 'Qualitative Indicator'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, updatedDescription);
        clickOnConfigurationButton(SM_CodeMaintenance.saveButton, SM_CodeMaintenance.divIdpageContent);
        testStepInfo("===[End]: Update description of the newly added 'Qualitative Indicator'===");
        //End: Update description of the newly added 'Qualitative Indicator'

        //Start: Make inactive and verify inactive 'Qualitative Indicator'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Qualitative Indicator'===");
        clickOnConfigurationButton(SM_CodeMaintenance.deleteButton, SM_CodeMaintenance.divIdpageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(SM_CodeMaintenance.deleteConfirmationMessage, SM_CodeMaintenance.yesButton);
        clickOnTab(SM_CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(SM_CodeMaintenance.clearButton);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.qualitativeCodelabel, qualitativeCode);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, false);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.qualitativeCodeColumn), qualitativeCode, "Inactive 'Qualitative Indicator' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Qualitative Indicator'===");
        //End: Make inactive and verify inactive 'Qualitative Indicator'

        //Start: Reactivate inactive 'Qualitative Indicator'
        testStepInfo("===[Start]: Reactivate inactive 'Qualitative Indicator'===");
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, qualitativeCode, false);
        masterData.clickOnQueryButton(SM_CodeMaintenance.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Qualitative Indicator'===");
        //End: Reactivate inactive 'Qualitative Indicator'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Qualitative Indicator'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Qualitative Indicator'===");
        clickOnTab(SM_CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(SM_CodeMaintenance.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        filterGridColumn(SM_CodeMaintenance.qualitativeCodeColumn, qualitativeCode);
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, qualitativeCode, false);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.descriptionColumn), updatedDescription, "'Description' of the 'Qualitative Indicator' not updated");
        clickOnTab(SM_CodeMaintenance.qualitativeCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.descriptionlabel), updatedDescription, "Description of the Newly Added 'Qualitative Indicator' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Qualitative Indicator'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Qualitative Indicator'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Supplier Type sub-menu in Supplier Management
     */
    public void supplierType() {

        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String supplierType, description, updatedDescription;

        //Start: Add new 'Supplier Type' operation
        testStepInfo("===[Start]: Add new 'Supplier Type' operation===");
        clickOnSideTab(GOR.supplierManagementMenu);
        clickOnAccessControlTab(GOR.supplierTypeSubMenu);
        clickOnConfigurationButton(SM_CodeMaintenance.addNewButton, SM_CodeMaintenance.divIdpageContent);
        supplierType = getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.supplierTypelabel, supplierType);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, description);
        clickOnConfigurationButton(SM_CodeMaintenance.saveButton, SM_CodeMaintenance.divIdpageContent);
        testStepInfo("===[End]: Add new 'Supplier Type' operation===");
        //End: Add new 'Supplier Type' operation

        //Start: Query and verify information of the newly added 'Supplier Type'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Supplier Type'===");
        clickOnTab(SM_CodeMaintenance.queryTab);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.supplierTypelabel, supplierType);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, supplierType, false);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.supplierTypeColumn), supplierType, "Newly Added 'Supplier Type' not found in the grid");
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.descriptionColumn), description, "Description of the Newly Added 'Supplier Type' not found in the grid");
        clickOnTab(SM_CodeMaintenance.supplierTypeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.supplierTypelabel), supplierType, "Code of the Newly Added 'Supplier Type' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.descriptionlabel), description, "Description of the Newly Added 'Supplier Type' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Supplier Type'===");
        //End: Query and verify information of the newly added 'Supplier Type'

        //Start: Update description of the newly added 'Supplier Type'
        testStepInfo("===[Start]: Update description of the newly added 'Supplier Type'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, updatedDescription);
        clickOnConfigurationButton(SM_CodeMaintenance.saveButton, SM_CodeMaintenance.divIdpageContent);
        testStepInfo("===[End]: Update description of the newly added 'Supplier Type'===");
        //End: Update description of the newly added 'Supplier Type'

        //Start: Make inactive and verify inactive 'Supplier Type'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Supplier Type'===");
        clickOnConfigurationButton(SM_CodeMaintenance.deleteButton, SM_CodeMaintenance.divIdpageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(SM_CodeMaintenance.deleteConfirmationMessage, SM_CodeMaintenance.yesButton);
        clickOnTab(SM_CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(SM_CodeMaintenance.clearButton);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.supplierTypelabel, supplierType);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, false);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.supplierTypeColumn), supplierType, "Inactive 'Supplier Type' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Supplier Type'===");
        //End: Make inactive and verify inactive 'Supplier Type'

        //Start: Reactivate inactive 'Supplier Type'
        testStepInfo("===[Start]: Reactivate inactive 'Supplier Type'===");
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, supplierType, false);
        masterData.clickOnQueryButton(SM_CodeMaintenance.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Supplier Type'===");
        //End: Reactivate inactive 'Supplier Type'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Supplier Type'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Supplier Type'===");
        clickOnTab(SM_CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(SM_CodeMaintenance.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        filterGridColumn(SM_CodeMaintenance.supplierTypeColumn, supplierType);
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, supplierType, false);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.descriptionColumn), updatedDescription, "'Description' of the 'Supplier Type' not updated");
        clickOnTab(SM_CodeMaintenance.supplierTypeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.descriptionlabel), updatedDescription, "Description of the Newly Added 'Supplier Type' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Supplier Type'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Supplier Type'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Supplier Status sub-menu in Supplier Management
     */
    public void supplierStatus() {

        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String supplierStatus, description, updatedDescription;
        String mrpStatusDropdownValue = SM_CodeMaintenance.smdropDownItemA;

        //Start: Add new 'Supplier Status' operation
        testStepInfo("===[Start]: Add new 'Supplier Status' operation===");
        clickOnSideTab(GOR.supplierManagementMenu);
        clickOnAccessControlTab(GOR.supplierStatusSubMenu);
        clickOnConfigurationButton(SM_CodeMaintenance.addNewButton, SM_CodeMaintenance.divIdpageContent);
        supplierStatus = getConfigProperty("TestDataPrefix") + getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        selectDropDownValue(SM_CodeMaintenance.mrpStatusDropdown, mrpStatusDropdownValue, false);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.supplierStatuslabel, supplierStatus);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, description);
        clickOnConfigurationButton(SM_CodeMaintenance.saveButton, SM_CodeMaintenance.divIdpageContent);
        testStepInfo("===[End]: Add new 'Supplier Status' operation===");
        //End: Add new 'Supplier Status' operation

        //Start: Query and verify information of the newly added 'Supplier Status'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Supplier Status'===");
        clickOnTab(SM_CodeMaintenance.queryTab);
        selectDropDownValue(SM_CodeMaintenance.mrpStatusDropdown, mrpStatusDropdownValue, false);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.supplierStatuslabel, supplierStatus);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, supplierStatus, false);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.supplierStatusColumn), supplierStatus, "Newly Added 'Supplier Status' not found in the grid");
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.descriptionColumn), description, "Description of the Newly Added 'Supplier Status' not found in the grid");
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.mrpStatusColumn), mrpStatusDropdownValue, "MRP Status of the Newly Added 'Supplier Status' not found in the grid");
        clickOnTab(SM_CodeMaintenance.supplierStatusTab);
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.supplierStatuslabel), supplierStatus, "Status of the Newly Added 'Supplier Status' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.descriptionlabel), description, "Description of the Newly Added 'Supplier Status' is not correct");
        assertEquals(getSelectedTextFromDropDown(SM_CodeMaintenance.mrpStatusDropdown), mrpStatusDropdownValue, "'MRP Status' of the newly added 'Supplier Status' not found  or information is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Supplier Status'===");
        //End: Query and verify information of the newly added 'Supplier Status'

        //Start: Update description of the newly added 'Supplier Status'
        testStepInfo("===[Start]: Update description of the newly added 'Supplier Status'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, updatedDescription);
        clickOnConfigurationButton(SM_CodeMaintenance.saveButton, SM_CodeMaintenance.divIdpageContent);
        testStepInfo("===[End]: Update description of the newly added 'Supplier Status'===");
        //End: Update description of the newly added 'Supplier Status'

        //Start: Make inactive and verify inactive 'Supplier Status'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Supplier Status'===");
        clickOnConfigurationButton(SM_CodeMaintenance.deleteButton, SM_CodeMaintenance.divIdpageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(SM_CodeMaintenance.deleteConfirmationMessage, SM_CodeMaintenance.yesButton);
        clickOnTab(SM_CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(SM_CodeMaintenance.clearButton);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.supplierStatuslabel, supplierStatus);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, false);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.supplierStatusColumn), supplierStatus, "Inactive 'Supplier Status' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Supplier Status'===");
        //End: Make inactive and verify inactive 'Supplier Status'

        //Start: Reactivate inactive 'Supplier Status'
        testStepInfo("===[Start]: Reactivate inactive 'Supplier Status'===");
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, supplierStatus, false);
        masterData.clickOnQueryButton(SM_CodeMaintenance.reactivateButton);
        testStepInfo("===[End]: Reactivate inactive 'Supplier Status'===");
        //End: Reactivate inactive 'Supplier Status'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Supplier Status'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Supplier Status'===");
        clickOnTab(SM_CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(SM_CodeMaintenance.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        filterGridColumn(SM_CodeMaintenance.supplierStatusColumn, supplierStatus);
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, supplierStatus, false);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.descriptionColumn), updatedDescription, "'Description' of the 'Supplier Status' not updated");
        clickOnTab(SM_CodeMaintenance.supplierStatusTab);
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.descriptionlabel), updatedDescription, "Description of the Newly Added 'Supplier Status' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Supplier Status'===");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Supplier Status'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1486] Sanity test case for Survey Approval Class sub-menu in Supplier Management
     */
    public void surveyApprovalClass() {

        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        MasterData masterData = new MasterData(obj);
        Administration administration = new Administration(obj);
        String surveyApprovalClass, description, updatedDescription;

        //Start: Add new 'Survey Approval Class' operation
        testStepInfo("===[Start]: Add new 'Survey Approval Class' operation===");
        clickOnSideTab(GOR.supplierManagementMenu);
        clickOnAccessControlTab(GOR.surveyApprovalClassSubMenu);
        clickOnConfigurationButton(SM_CodeMaintenance.addNewButton, SM_CodeMaintenance.divIdpageContent);
        surveyApprovalClass = getRandomString(6);
        description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.surveyApprovalClasslabel, surveyApprovalClass);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, description);
        clickOnConfigurationButton(SM_CodeMaintenance.saveButton, SM_CodeMaintenance.divIdpageContent);
        testStepInfo("===[End]: Add new 'Survey Approval Class' operation===");
        //End: Add new 'Survey Approval Class' operation

        //Start: Query and verify information of the newly added 'Survey Approval Class'
        testStepInfo("===[Start]: Query and verify information of the newly added 'Survey Approval Class'===");
        clickOnTab(SM_CodeMaintenance.queryTab);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.surveyApprovalClasslabel, surveyApprovalClass);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, description);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, surveyApprovalClass, false);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.surveyApprovalClassColumn), surveyApprovalClass, "Newly Added 'Survey Approval Class' not found in the grid");
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.descriptionColumn), description, "Description of the Newly Added 'Survey Approval Class' not found in the grid");
        clickOnTab(SM_CodeMaintenance.surveyApprovalClassTab);
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.surveyApprovalClasslabel), surveyApprovalClass, "Information of the Newly Added 'Survey Approval Class' is not correct");
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.descriptionlabel), description, "Description of the Newly Added 'Survey Approval Class' is not correct");
        testStepInfo("===[End]: Query and verify information of the newly added 'Survey Approval Class'===");
        //End: Query and verify information of the newly added 'Survey Approval Class'

        //Start: Update description of the newly added 'Survey Approval Class'
        testStepInfo("===[Start]: Update description of the newly added 'Survey Approval Class'===");
        updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.descriptionlabel, updatedDescription);
        clickOnConfigurationButton(SM_CodeMaintenance.saveButton, SM_CodeMaintenance.divIdpageContent);
        testStepInfo("===[End]: Update description of the newly added 'Survey Approval Class'===");
        //End: Update description of the newly added 'Survey Approval Class'

        //Start: Make inactive and verify inactive 'Survey Approval Class'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Survey Approval Class'==");
        clickOnConfigurationButton(SM_CodeMaintenance.deleteButton, SM_CodeMaintenance.divIdpageContent);
        administration.clickonDeletePopupButtoninApprovalGroup(SM_CodeMaintenance.deleteConfirmationMessage, SM_CodeMaintenance.yesButton);
        clickOnTab(SM_CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(SM_CodeMaintenance.clearButton);
        nonConformance.setValueInSpecificField(SM_CodeMaintenance.surveyApprovalClasslabel, surveyApprovalClass);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, false);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.surveyApprovalClassColumn), surveyApprovalClass, "Inactive 'Survey Approval Class' not found in the grid");
        testStepInfo("===[End]: Make inactive and verify inactive 'Survey Approval Class'==");
        //End: Make inactive and verify inactive 'Survey Approval Class'

        //Start: Reactivate inactive 'Survey Approval Class'
        testStepInfo("===[Start]: Make inactive and verify inactive 'Survey Approval Class'==");
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, surveyApprovalClass, false);
        masterData.clickOnQueryButton(SM_CodeMaintenance.reactivateButton);
        testStepInfo("===[End]: Make inactive and verify inactive 'Survey Approval Class'==");
        //End: Reactivate inactive 'Survey Approval Class'

        //Start: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Survey Approval Class'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Survey Approval Class'==");
        clickOnTab(SM_CodeMaintenance.queryTab);
        masterData.clickOnQueryButton(SM_CodeMaintenance.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, SM_CodeMaintenance.activeCheckbox, true);
        masterData.clickOnQueryButton(SM_CodeMaintenance.okButton);
        clickOnTab(SM_CodeMaintenance.listTab);
        filterGridColumn(SM_CodeMaintenance.surveyApprovalClassColumn, surveyApprovalClass);
        clickOnGridRow(SM_CodeMaintenance.divIdPrintViewContainer, surveyApprovalClass, false);
        assertEquals(getGridColumnValue(SM_CodeMaintenance.divIdPrintViewContainer, SM_CodeMaintenance.descriptionColumn), updatedDescription, "'Description' of the 'Survey Approval Class' not updated");
        clickOnTab(SM_CodeMaintenance.surveyApprovalClassTab);
        assertEquals(masterData.getValueFromItemMasterInputField(SM_CodeMaintenance.descriptionlabel), updatedDescription, "Description of the Newly Added 'Survey Approval Class' is not correct");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Survey Approval Class'==");
        //End: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Survey Approval Class'

        if (nonConformance.testFailure || obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }
}