package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.Administration;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.ReceivingInspectionModule.ReceivingInspection;

public class SanityMasterData extends ApplicationKeywords{

    private BaseClass obj;
    private Nonconformance nonconformance;
    private MasterData masterData;
    private Administration administration;
    private ReceivingInspection receivingInspection;

    public SanityMasterData(BaseClass obj){
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1479] Sanity test case for Action sub-menu in Master Data
     */
    public void actionSubmenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String actionCode = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new Action===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.actionSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.actionCodeField,actionCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new Action===");

        testStepInfo("===[Start]: Verify newly created Action in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.actionCodeField,actionCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.actionGridContainerDivId,MasterData.actionCodeColumn),actionCode,"Created Action Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.actionGridContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.actionGridContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created Action in grid===");

        testStepInfo("===[Start]: Verify newly created Action in details tab, update and inactive it===");
        clickOnTab(MasterData.actionTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.actionCodeField),actionCode,"Created Action Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.deleteRecordPopup, MasterData.yesButton);
        testStepInfo("===[End]: Verify newly created Action in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated Action and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.actionCodeField,actionCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.actionGridContainerDivId,MasterData.actionCodeColumn),actionCode,"Created Action Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.actionGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.actionGridContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated Action and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated Action===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.actionGridContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.actionGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.actionTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated Action===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Bin Location sub-menu in Master Data
     */
    public void binLocationSubmenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String binLocationCode = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new Bin Location===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.binLocationSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.binLocationCodeField,binLocationCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new Bin Location===");

        testStepInfo("===[Start]: Verify newly created Bin Location in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.binLocationCodeField, binLocationCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.binLocationColumn), binLocationCode,"Created Bin Location Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created Bin Location in grid===");

        testStepInfo("===[Start]: Verify newly created Bin Location in details tab, update and inactive it===");
        clickOnTab(MasterData.binLocationTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.binLocationCodeField), binLocationCode,"Created Bin Location Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.yesButton,MasterData.cmWarningDeleteDivId);
        testStepInfo("===[End]: Verify newly created Bin Location in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated Bin Location and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.binLocationCodeField, binLocationCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.binLocationColumn), binLocationCode,"Created Bin Location Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated Bin Location and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated Bin Location===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        testStepInfo("===[End]: Verify blank search and updated Bin Location===");

        clickOnTab(MasterData.binLocationTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Cause Code sub-menu in Master Data
     */
    public void causeCodeSubmenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String causeCode = getRandomString(3);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.causeCodeSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.causeCodeField,causeCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.causeCodeField, causeCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.causeCodeColumn), causeCode,"Created Cause Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.causeCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.causeCodeField), causeCode,"Created Cause Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.yesButton,MasterData.cmWarningDeleteDivId);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.causeCodeField, causeCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.causeCodeColumn), causeCode,"Created Cause Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.causeCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Commodity Code sub-menu in Master Data
     */
    public void commodityCodeSubmenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String commodityCode = getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.commodityCodeSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.printviewcontainerDivId,MasterData.commodityCodeField, commodityCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.printviewcontainerDivId,MasterData.commodityCodeField, commodityCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.commodityCodeListGridContainerDivId,MasterData.commodityCodeColumn), commodityCode,"Created Commodity Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.commodityCodeListGridContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.commodityCodeListGridContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.formViewTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.commodityCodeField), commodityCode,"Created Commodity Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.yesButton,MasterData.cmWarningDeleteDivId);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.printviewcontainerDivId,MasterData.commodityCodeField, commodityCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.commodityCodeListGridContainerDivId,MasterData.commodityCodeColumn), commodityCode,"Created Commodity Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.commodityCodeListGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.commodityCodeListGridContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.commodityCodeListGridContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.commodityCodeListGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.formViewTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Complaint Code sub-menu in Master Data
     */
    public void complaintCodeSubmenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String complaintCode = getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.complaintCodeSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.complaintCodeField, complaintCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.complaintCodeField, complaintCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.complaintCodeColumn), complaintCode,"Created Complaint Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.complaintCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.complaintCodeField), complaintCode,"Created Complaint Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.yesButton,MasterData.cmWarningDeleteDivId);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.complaintCodeField, complaintCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.complaintCodeColumn), complaintCode,"Created Complaint Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.complaintCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Corrective Action sub-menu in Master Data
     */
    public void correctiveActionCodeSubmenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String correctiveAction = getRandomString(3);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.correctiveActionSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.correctiveActionCodeField, correctiveAction,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.correctiveActionCodeField, correctiveAction,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.correctiveActionCodeColumn), correctiveAction,"Created Corrective Action Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.correctiveActionCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.correctiveActionCodeField), correctiveAction,"Created Corrective Action Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.yesButton,MasterData.cmWarningDeleteDivId);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.correctiveActionCodeField, correctiveAction,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.correctiveActionCodeColumn), correctiveAction,"Created Corrective Action Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.correctiveActionCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Criteria Classification sub-menu in Master Data
     */
    public void criteriaClassificationSubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String classificationCode = getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.criteriaClassificationSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.classificationCodeField, classificationCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.classificationCodeField, classificationCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.criteriaClassificationGridContainerDivId,MasterData.classificationCodeColumn), classificationCode,"Created Classification Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.criteriaClassificationGridContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.criteriaClassificationGridContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.formViewTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.classificationCodeField), classificationCode,"Created Classification Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.deleteRecordPopup, MasterData.yesButton);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.classificationCodeField, classificationCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.criteriaClassificationGridContainerDivId,MasterData.classificationCodeColumn), classificationCode,"Created Classification Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.criteriaClassificationGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.criteriaClassificationGridContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.criteriaClassificationGridContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.criteriaClassificationGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.formViewTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Criteria Status sub-menu in Master Data
     */
    public void criteriaStatusSubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String criteriaStatus = getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.criteriaStatusSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.criteriaStatusField, criteriaStatus,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.criteriaStatusField, criteriaStatus,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.riCriteriaStatusGridContainerDivId,MasterData.criteriaStatusColumn), criteriaStatus,"Created Criteria Status is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.riCriteriaStatusGridContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.riCriteriaStatusGridContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.criteriaStatusTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.criteriaStatusField), criteriaStatus,"Created Criteria Status is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.deleteRecordPopup, MasterData.yesButton);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.criteriaStatusField, criteriaStatus,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.riCriteriaStatusGridContainerDivId,MasterData.criteriaStatusColumn), criteriaStatus,"Created Criteria Status is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.riCriteriaStatusGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.riCriteriaStatusGridContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.riCriteriaStatusGridContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.riCriteriaStatusGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.criteriaStatusTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Defect Code sub-menu in Master Data
     */
    public void defectCodeSubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String defectCode = getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.defectCodeSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.defectCodeField, defectCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.defectCodeField, defectCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.defectCodeColumn), defectCode,"Created Defect Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.defectCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.defectCodeField), defectCode,"Created Defect Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.yesButton,MasterData.cmWarningDeleteDivId);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.defectCodeField, defectCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.defectCodeColumn), defectCode,"Created Defect Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.defectCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Defect Location sub-menu in Master Data
     */
    public void defectLocationSubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String defectLocation = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.defectLocationSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.defectLocationField, defectLocation,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[ENd]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.defectLocationField, defectLocation,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.defectLocationColumn), defectLocation,"Created Defect Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.defectLocationTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.defectLocationField), defectLocation,"Created Defect Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.yesButton,MasterData.cmWarningDeleteDivId);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.defectLocationField, defectLocation,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.defectLocationColumn), defectLocation,"Created Defect Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.defectLocationTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Design Authority sub-menu in Master Data
     */
    public void designAuthoritySubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String designAuthority = getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.designAuthoritySubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.designAuthorityField, designAuthority,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.designAuthorityField, designAuthority,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.designAuthorityColumn), designAuthority,"Created Design Authority is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.designAuthorityTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.designAuthorityField), designAuthority,"Created Design Authority is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.yesButton,MasterData.cmWarningDeleteDivId);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.designAuthorityField, designAuthority,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.designAuthorityColumn), designAuthority,"Created Design Authority is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.designAuthorityTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Factory Code sub-menu in Master Data
     */
    public void factoryCodeSubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String factoryCode = getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.factoryCodeSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.factoryCodeField, factoryCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.factoryCodeField, factoryCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.factoryCodeListGridContainerDivId,MasterData.factoryCodeColumn), factoryCode,"Created Design Authority is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.factoryCodeListGridContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.factoryCodeListGridContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.formViewTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.factoryCodeField), factoryCode,"Created Design Authority is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.yesButton,MasterData.cmWarningDeleteDivId);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.factoryCodeField, factoryCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.factoryCodeListGridContainerDivId,MasterData.factoryCodeColumn), factoryCode,"Created Design Authority is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.factoryCodeListGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.factoryCodeListGridContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.factoryCodeListGridContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.factoryCodeListGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.formViewTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Finding Code sub-menu in Master Data
     */
    public void findingCodeSubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String findingCode = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.findingCodeSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.findingCodeField, findingCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.findingCodeField, findingCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.findingCodeGridContainerDivId,MasterData.findingCodeColumn), findingCode,"Created Finding Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.findingCodeGridContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.findingCodeGridContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.findingCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.findingCodeField), findingCode,"Created Finding Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.deleteRecordPopup, MasterData.yesButton);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.findingCodeField, findingCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.findingCodeGridContainerDivId,MasterData.findingCodeColumn), findingCode,"Created Finding Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.findingCodeGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.findingCodeGridContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.findingCodeGridContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.findingCodeGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.findingCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for FRACAS Identifier sub-menu in Master Data
     */
    public void fracasIdentifierSubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String fracasIdentifier = getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.fracasIdentifierSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.fracasIdentifierField, fracasIdentifier,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.fracasIdentifierField, fracasIdentifier,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.fracasIdentifierColumn), fracasIdentifier,"Created FRACAS Identifier is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.fracasIdentifierTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.fracasIdentifierField), fracasIdentifier,"Created FRACAS Identifier is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.yesButton,MasterData.cmWarningDeleteDivId);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.fracasIdentifierField, fracasIdentifier,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.fracasIdentifierColumn), fracasIdentifier,"Created FRACAS Identifier is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.fracasIdentifierTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Location Code sub-menu in Master Data
     */
    public void locationCodeSubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String locationCode = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.locationCodeSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.locationCodeField, locationCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.locationCodeField, locationCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.locationCodeColumn), locationCode,"Created Location Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.locationCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.locationCodeField), locationCode,"Created Location Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.yesButton,MasterData.cmWarningDeleteDivId);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.locationCodeField, locationCode,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.locationCodeColumn), locationCode,"Created Location Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.gridListContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.gridListContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.locationCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Machine Code sub-menu in Master Data
     */
    public void machineCodeSubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String machineCode = getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.machineCodeSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.machineField, machineCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.machineField, machineCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.machineCodeGridContainerDivId,MasterData.machineColumn), machineCode,"Created Machine Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.machineCodeGridContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.machineCodeGridContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.formViewTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.machineField), machineCode,"Created Machine Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.deleteRecordPopup, MasterData.yesButton);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.machineField, machineCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.machineCodeGridContainerDivId,MasterData.machineColumn), machineCode,"Created Machine Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.machineCodeGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.machineCodeGridContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.machineCodeGridContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.machineCodeGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.formViewTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for 'Planning Approval Type' Code sub-menu in 'Master Data'
     */
    public void planningApprovalType(){

        ReceivingInspection receivingInspection = new ReceivingInspection(obj);
        Administration administration = new Administration(obj);
        String planningApprovalTypeName, planningApprovalTypeDescription;

        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.planningApprovalTypeSubMenu);

        // [Start]: Create Planning Approval Type
        testStepInfo("===[Start]: Create Planning Approval Type===");
        clickOnTab(MasterData.queryTab);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        planningApprovalTypeName = getConfigProperty("TestDataPrefix") + getRandomString(5);
        planningApprovalTypeDescription = getConfigProperty("TestDataPrefix") + getRandomString(5);
        setValueInSpecificField(MasterData.approvalTypeField, planningApprovalTypeName, false);
        setValueInSpecificField(MasterData.descriptionField, planningApprovalTypeDescription, false);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create Planning Approval Type===");
        // [End]: Create Planning Approval Type

        // [Start]: Verify after creating Planning Approval Type
        testStepInfo("===[Start]: Verify after creating Planning Approval Type===");
        clickOnTab(MasterData.queryTab);
        setValueInSpecificField(MasterData.approvalTypeField, planningApprovalTypeName, false);
        setValueInSpecificField(MasterData.descriptionField, planningApprovalTypeDescription, false);
        clickOnButton(MasterData.okButton, false);
        clickOnTab(MasterData.listTab);
        assertEquals(getGridColumnValue(MasterData.planningApprovalTypeGridContainerGridDivId, MasterData.approvalTypeColumn), planningApprovalTypeName , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(MasterData.planningApprovalTypeGridContainerGridDivId, MasterData.descriptionColumn), planningApprovalTypeDescription , "Both value should be same but they are not same");
        clickOnGridRow(MasterData.planningApprovalTypeGridContainerGridDivId, planningApprovalTypeName, false);
        clickOnTab(MasterData.approvalTypeTab);
        assertEquals(getTextFromInputField(MasterData.approvalTypeField), planningApprovalTypeName, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(MasterData.descriptionField), planningApprovalTypeDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after creating Planning Approval Type===");
        // [End]: Verify after creating Planning Approval Type

        // [Start]: Update & inactive Planning Approval Type
        testStepInfo("===[Start]: Update & inactive Planning Approval Type===");
        planningApprovalTypeDescription = getConfigProperty("TestDataPrefix") + getRandomString(5);
        setValueInSpecificField(MasterData.descriptionColumn, planningApprovalTypeDescription, false);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.deleteRecordPopup, "Yes");
        testStepInfo("===[End]: Update & inactive Planning Approval Type===");
        // [End]: Update & inactive Planning Approval Type

        // [Start]: Verify inactive Planning Approval Type
        testStepInfo("===[Start]: Verify inactive Planning Approval Type===");
        clickOnTab(MasterData.queryTab);
        clickOnButton(MasterData.clearButton, false);
        setValueInSpecificField(MasterData.descriptionField, planningApprovalTypeDescription, false);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox, false);
        clickOnButton(MasterData.okButton, false);
        clickOnTab(MasterData.listTab);
        assertEquals(getGridColumnValue(MasterData.planningApprovalTypeGridContainerGridDivId, MasterData.descriptionColumn), planningApprovalTypeDescription , "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify inactive Planning Approval Type===");
        // [End]: Verify inactive Planning Approval Type

        // [Start]: Activate & verify updated Planning Approval Type
        testStepInfo("===[Start]: Activate & verify updated Planning Approval Type===");
        clickOnGridRow(MasterData.planningApprovalTypeGridContainerGridDivId, planningApprovalTypeDescription, false);
        clickOnButton(MasterData.reactivateButton, false);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.reactivatePopup, "Yes");
        clickOnTab(MasterData.queryTab);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox, true);
        clickOnButton(MasterData.clearButton, false);
        clickOnButton(MasterData.okButton, false);
        clickOnTab(MasterData.listTab);
        filterGridColumn(MasterData.planningApprovalTypeGridContainerGridDivId, MasterData.descriptionColumn, planningApprovalTypeDescription);
        clickOnGridRow(MasterData.planningApprovalTypeGridContainerGridDivId, planningApprovalTypeDescription, false);
        clickOnTab(MasterData.approvalTypeTab);
        assertEquals(getTextFromInputField(MasterData.descriptionField), planningApprovalTypeDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Activate & verify updated Planning Approval Type===");
        // [End]: Activate & verify updated Planning Approval Type

        if (receivingInspection.testFailure || administration.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Part Criticality Code sub-menu in Master Data
     */
    public void partCriticalityCodeSubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String partCriticalityCode = getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.partCriticalityCodeSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.partCriticalityCodeField, partCriticalityCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.partCriticalityCodeField, partCriticalityCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.partCriticalityCodeGridContainerDivId,MasterData.partCriticalityColumn), partCriticalityCode,"Created Part Criticality Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.partCriticalityCodeGridContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.partCriticalityCodeGridContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.partCriticalityCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.partCriticalityCodeField), partCriticalityCode,"Created Part Criticality Code is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.deleteRecordPopup, MasterData.yesButton);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.partCriticalityCodeField, partCriticalityCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.partCriticalityCodeGridContainerDivId,MasterData.partCriticalityColumn), partCriticalityCode,"Created Part Criticality Code is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.partCriticalityCodeGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.partCriticalityCodeGridContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.partCriticalityCodeGridContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.partCriticalityCodeGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.partCriticalityCodeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Part Group sub-menu in Master Data
     */
    public void partGroupSubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String partGroup = getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new item===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.partGroupSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.printviewcontainerDivId,MasterData.partGroupField, partGroup,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new item===");

        testStepInfo("===[Start]: Verify newly created item in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.printviewcontainerDivId,MasterData.partGroupField, partGroup,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.partGroupListGridContainerDivId,MasterData.partGroupColumn), partGroup,"Created Part Group is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.partGroupListGridContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.partGroupListGridContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created item in grid===");

        testStepInfo("===[Start]: Verify newly created item in details tab, update and inactive it===");
        clickOnTab(MasterData.partGroupTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.partGroupField), partGroup,"Created Part Group is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.yesButton,MasterData.cmWarningDeleteDivId);
        testStepInfo("===[End]: Verify newly created item in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated item and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.printviewcontainerDivId,MasterData.partGroupField, partGroup,false);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.partGroupListGridContainerDivId,MasterData.partGroupColumn), partGroup,"Created Part Group is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.partGroupListGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.partGroupListGridContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated item and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated item===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.partGroupListGridContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.partGroupListGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.partGroupTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated item===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Process Code sub-menu in Master Data
     */
    public void processCode() {
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        String processCode = getConfigProperty("TestDataPrefix") + getRandomString(6);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        String updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);

        // Verify create operation of a new 'Process Code'
        testStepInfo("===[Start]: Verify create operation of a new 'Process Code'===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.processCodeSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        setValueInSpecificField(MasterData.processCodeField, processCode);
        setValueInSpecificField(MasterData.descriptionField, description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Verify create operation of a new 'Process Code'===");

        //Query and verify newly created 'Process Code' in grid and details page
        testStepInfo("===[Start]: Query and verify newly created 'Process Code' in grid and details page===");
        clickOnTab(MasterData.queryTab);
        setValueInSpecificField(MasterData.processCodeField, processCode);
        setValueInSpecificField(MasterData.descriptionField, description);
        masterData.selectDeselectCheckboxInMasterData(null, MasterData.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.processCodeColumn), processCode, "Created 'Process Code' is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.descriptionColumn), description, "'Description' of the newly  created 'Process Code' not available in the grid");
        clickOnGridRow(MasterData.divIDgridListContainer, processCode, false);
        clickOnTab(MasterData.processCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(MasterData.processCodeField), processCode, "Created 'Process Code' is not available in the 'Process Code' tab");
        assertEquals(masterData.getValueFromItemMasterInputField(MasterData.descriptionField), description, "'Description' of the newly  created 'Process Code' not available in the 'Process Code' tab");
        testStepInfo("===[End]: Query and verify newly created 'Process Code' in grid and details page===");

        //Verify 'Description' update operation of a 'Process Code'
        testStepInfo("===[Start]: Verify 'Description' update operation of a 'Process Code'===");
        setValueInSpecificField(MasterData.descriptionField, updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Verify 'Description' update operation of a 'Process Code'===");

        //Verify delete operation of a 'Process Code'
        testStepInfo("===[Start]: Verify delete operation of a 'Process Code'===");
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.areYouSureDeletePopup, MasterData.yesButton);
        testStepInfo("===[End]: Verify delete operation of a 'Process Code'===");

        //Verify inactive 'Process Code' in grid
        testStepInfo("===[Start]: Verify inactive 'Process Code' in grid===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        setValueInSpecificField(MasterData.processCodeField, processCode);
        masterData.selectDeselectCheckboxInMasterData(null, MasterData.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(MasterData.okButton);
        clickOnTab(MasterData.listTab);
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.processCodeColumn), processCode, "Inactive 'Process Code' not found in the grid");
        testStepInfo("===[End]: Verify inactive 'Process Code' in grid===");

        //Verify reactivate operation of an inactive 'Process Code'
        testStepInfo("===[Start]: Verify reactivate operation of an inactive 'Process Code'===");
        clickOnGridRow(MasterData.divIDgridListContainer, processCode, false);
        masterData.clickOnQueryButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify reactivate operation of an inactive 'Process Code'===");

        //Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Process Code'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Process Code'===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, MasterData.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(MasterData.okButton);
        clickOnTab(MasterData.listTab);
        filterGridColumn(MasterData.processCodeColumn, processCode);
        clickOnGridRow(MasterData.divIDgridListContainer, processCode, false);
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.descriptionColumn), updatedDescription, "Updated 'Description' of the newly  created 'Process Code' not available in the grid");
        clickOnTab(MasterData.processCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(MasterData.descriptionField), updatedDescription, "Updated 'Description' of the newly  created 'Process Code' not available in the 'Process Code' tab");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Process Code'===");

        if (obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Product Group sub-menu in Master Data
     */
    public void productGroup() {
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        String productGroup = getConfigProperty("TestDataPrefix") + getRandomString(6);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        String updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);

        // Verify create operation of a new 'Product Group'
        testStepInfo("===[Start]: Verify create operation of a new 'Product Group'===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.productGroupSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        setValueInSpecificField(MasterData.productGroupField, productGroup);
        setValueInSpecificField(MasterData.descriptionField, description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Verify create operation of a new 'Product Group'===");

        //Query and verify newly created 'Product Group' in grid and details page
        testStepInfo("===[Start]: Query and verify newly created 'Product Group' in grid and details page===");
        clickOnTab(MasterData.queryTab);
        setValueInSpecificField(MasterData.productGroupField, productGroup);
        setValueInSpecificField(MasterData.descriptionField, description);
        masterData.selectDeselectCheckboxInMasterData(null, MasterData.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.productGroupColumn), productGroup, "Created 'Product Group' is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.descriptionColumn), description, "'Description' of the newly  created 'Product Group' not available in the grid");
        clickOnGridRow(MasterData.divIDgridListContainer, productGroup, false);
        clickOnTab(MasterData.productGroupTab);
        assertEquals(masterData.getValueFromItemMasterInputField(MasterData.productGroupField), productGroup, "Created 'Product Group' is not available in the 'Product Group' tab");
        assertEquals(masterData.getValueFromItemMasterInputField(MasterData.descriptionField), description, "'Description' of the newly  created 'Product Group' not available in the 'Product Group' tab");
        testStepInfo("===[End]: Query and verify newly created 'Product Group' in grid and details page===");

        //Verify 'Description' update operation of a 'Product Group'
        testStepInfo("===[Start]: Verify 'Description' update operation of a 'Process Group'===");
        setValueInSpecificField(MasterData.descriptionField, updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Verify 'Description' update operation of a 'Product Group'===");

        //Verify delete operation of a 'Product Group'
        testStepInfo("===[Start]: Verify delete operation of a 'Product Group'===");
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.areYouSureDeletePopup, MasterData.yesButton);
        testStepInfo("===[End]: Verify delete operation of a 'Product Group'===");

        //Verify inactive 'Product Group' in grid
        testStepInfo("===[Start]: Verify inactive 'Product Group' in grid===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        setValueInSpecificField(MasterData.productGroupField, productGroup);
        masterData.selectDeselectCheckboxInMasterData(null, MasterData.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(MasterData.okButton);
        clickOnTab(MasterData.listTab);
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.productGroupColumn), productGroup, "Inactive 'Process Group not found in the grid");
        testStepInfo("===[End]: Verify inactive 'Product Group' in grid===");

        //Verify reactivate operation of an inactive 'Product Group'
        testStepInfo("===[Start]: Verify reactivate operation of an inactive 'Product Group'===");
        clickOnGridRow(MasterData.divIDgridListContainer, productGroup, false);
        masterData.clickOnQueryButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify reactivate operation of an inactive 'Product Group'===");

        //Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Product Group'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Product Group'===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, MasterData.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(MasterData.okButton);
        clickOnTab(MasterData.listTab);
        filterGridColumn(MasterData.productGroupColumn, productGroup);
        clickOnGridRow(MasterData.divIDgridListContainer, productGroup, false);
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.descriptionColumn), updatedDescription, "Updated 'Description' of the newly  created 'Product Group' not available in the grid");
        clickOnTab(MasterData.productGroupTab);
        assertEquals(masterData.getValueFromItemMasterInputField(MasterData.descriptionField), updatedDescription, "Updated 'Description' of the newly  created 'Product Group' not available in the 'Product Group' tab");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Product Group'===");

        if (obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Product Subgroup sub-menu in Master Data
     */
    public void productSubgroup() {
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        String productSubgroup = getRandomString(6); //Error message displayed while adding a new subgroup if number of characters for 'Product Subgroup' extends 10 characters
        String description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        String updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);

        // Verify create operation of a new 'Product Subgroup'
        testStepInfo("===[Start]: Verify create operation of a new 'Product Subgroup'===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.productSubgroupSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        setValueInSpecificField(MasterData.productSubgroupField, productSubgroup);
        setValueInSpecificField(MasterData.descriptionField, description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Verify create operation of a new 'Product Subgroup'===");

        //Query and verify newly created 'Product Subgroup' in grid and details page
        testStepInfo("===[Start]: Query and verify newly created 'Product Subgroup' in grid and details page===");
        clickOnTab(MasterData.queryTab);
        setValueInSpecificField(MasterData.productSubgroupField, productSubgroup);
        setValueInSpecificField(MasterData.descriptionField, description);
        masterData.selectDeselectCheckboxInMasterData(null, MasterData.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.productSubgroupColumn), productSubgroup, "Created 'Product Subgroup' is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.descriptionColumn), description, "'Description' of the newly  created 'Product Subgroup' not available in the grid");
        clickOnGridRow(MasterData.divIDgridListContainer, productSubgroup, false);
        clickOnTab(MasterData.productSubgroupTab);
        assertEquals(masterData.getValueFromItemMasterInputField(MasterData.productSubgroupField), productSubgroup, "Created 'Product Subgroup' is not available in the 'Product Subgroup' tab");
        assertEquals(masterData.getValueFromItemMasterInputField(MasterData.descriptionField), description, "'Description' of the newly  created 'Product Subgroup' not available in the 'Product Subgroup' tab");
        testStepInfo("===[End]: Query and verify newly created 'Product Subgroup' in grid and details page===");

        //Verify 'Description' update operation of a 'Product Subgroup'
        testStepInfo("===[Start]: Verify 'Description' update operation of a 'Product Subgroup'===");
        setValueInSpecificField(MasterData.descriptionField, updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Verify 'Description' update operation of a 'Product Subgroup'===");

        //Verify delete operation of a 'Product Subgroup'
        testStepInfo("===[Start]: Verify delete operation of a 'Product Subgroup'===");
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.areYouSureDeletePopup, MasterData.yesButton);
        testStepInfo("===[End]: Verify delete operation of a 'Product Subgroup'===");

        //Verify inactive 'Product Subgroup' in grid
        testStepInfo("===[Start]: Verify inactive 'Product Subgroup' in grid===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        setValueInSpecificField(MasterData.productSubgroupField, productSubgroup);
        masterData.selectDeselectCheckboxInMasterData(null, MasterData.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(MasterData.okButton);
        clickOnTab(MasterData.listTab);
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.productSubgroupColumn), productSubgroup, "Inactive 'Product Subgroup' not found in the grid");
        testStepInfo("===[End]: Verify inactive 'Product Subgroup' in grid===");

        //Verify reactivate operation of an inactive 'Product Subgroup'
        testStepInfo("===[Start]: Verify reactivate operation of an inactive 'Product Subgroup'===");
        clickOnGridRow(MasterData.divIDgridListContainer, productSubgroup, false);
        masterData.clickOnQueryButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify reactivate operation of an inactive 'Product Subgroup'===");

        //Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Product Subgroup'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Product Subgroup'===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, MasterData.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(MasterData.okButton);
        clickOnTab(MasterData.listTab);
        filterGridColumn(MasterData.productSubgroupColumn, productSubgroup);
        clickOnGridRow(MasterData.divIDgridListContainer, productSubgroup, false);
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.descriptionColumn), updatedDescription, "Updated 'Description' of the newly  created 'Product Subgroup' not available in the grid");
        clickOnTab(MasterData.productSubgroupTab);
        assertEquals(masterData.getValueFromItemMasterInputField(MasterData.descriptionField), updatedDescription, "Updated 'Description' of the newly  created 'Product Subgroup' not available in the 'Product Subgroup' tab");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Product Subgroup'===");

        if (obj.testFailure || masterData.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Program Code sub-menu in Master Data
     */
    public void programCode() {
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        String programCode = getConfigProperty("TestDataPrefix") + getRandomString(6);
        String description = getConfigProperty("TestDataPrefix") + getRandomString(6);
        String updatedDescription = getConfigProperty("TestDataPrefix") + getRandomString(6);

        // Verify create operation of a new 'Program Code'
        testStepInfo("===[Start]: Verify create operation of a new 'Program Code'===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.programCodeSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        setValueInSpecificField(MasterData.programCodeField, programCode);
        setValueInSpecificField(MasterData.descriptionField, description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Verify create operation of a new 'Program Code'===");

        //Query and verify newly created 'Program Code' in grid and details page
        testStepInfo("===[Start]: Query and verify newly created 'Program Code' in grid and details page===");
        clickOnTab(MasterData.queryTab);
        setValueInSpecificField(MasterData.programCodeField, programCode);
        setValueInSpecificField(MasterData.descriptionField, description);
        masterData.selectDeselectCheckboxInMasterData(null, MasterData.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.programCodeColumn), programCode, "Created 'Program Code' is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.descriptionColumn), description, "'Description' of the newly  created 'Program Code' not available in the grid");
        clickOnGridRow(MasterData.divIDgridListContainer, programCode, false);
        clickOnTab(MasterData.programCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(MasterData.programCodeField), programCode, "Created 'Program Code' is not available in the 'Program Code' tab");
        assertEquals(masterData.getValueFromItemMasterInputField(MasterData.descriptionField), description, "'Description' of the newly  created 'Program Code' not available in the 'Program Code' tab");
        testStepInfo("===[End]: Query and verify newly created 'Program Code' in grid and details page===");

        //Verify 'Description' update operation of a 'Program Code'
        testStepInfo("===[Start]: Verify 'Description' update operation of a 'Program Code'===");
        setValueInSpecificField(MasterData.descriptionField, updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Verify 'Description' update operation of a 'Program Code'===");

        //Verify delete operation of a 'Program Code'
        testStepInfo("===[Start]: Verify delete operation of a 'Program Code'===");
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.areYouSureDeletePopup, MasterData.yesButton);
        testStepInfo("===[End]: Verify delete operation of a 'Program Code'===");

        //Verify inactive 'Program Code' in grid
        testStepInfo("===[Start]: Verify inactive 'Program Code' in grid===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        setValueInSpecificField(MasterData.programCodeField, programCode);
        masterData.selectDeselectCheckboxInMasterData(null, MasterData.activeCheckbox, false); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(MasterData.okButton);
        clickOnTab(MasterData.listTab);
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.programCodeColumn), programCode, "Inactive 'Program Code' not found in the grid");
        testStepInfo("===[End]: Verify inactive 'Program Code' in grid===");

        //Verify reactivate operation of an inactive 'Program Code'
        testStepInfo("===[Start]: Verify reactivate operation of an inactive 'Program Code'===");
        clickOnGridRow(MasterData.divIDgridListContainer, programCode, false);
        masterData.clickOnQueryButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify reactivate operation of an inactive 'Program Code'===");

        //Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Program Code'
        testStepInfo("===[Start]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Program Code'===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        masterData.selectDeselectCheckboxInMasterData(null, MasterData.activeCheckbox, true); //divID is not required here. We can locate the 'Active' checkbox without providing divID
        masterData.clickOnQueryButton(MasterData.okButton);
        clickOnTab(MasterData.listTab);
        filterGridColumn(MasterData.programCodeColumn, programCode);
        clickOnGridRow(MasterData.divIDgridListContainer, programCode, false);
        assertEquals(getGridColumnValue(MasterData.divIDgridListContainer, MasterData.descriptionColumn), updatedDescription, "Updated 'Description' of the newly  created 'Program Code' not available in the grid");
        clickOnTab(MasterData.programCodeTab);
        assertEquals(masterData.getValueFromItemMasterInputField(MasterData.descriptionField), updatedDescription, "Updated 'Description' of the newly  created 'Program Code' not available in the 'Program Code' tab");
        testStepInfo("===[End]: Query with blank parameters (Check the 'Active' checkbox) and Verify updated 'Program Code'===");

        if (obj.testFailure || masterData.testFailure || administration.testFailure){
            this.testFailure = true;
        }
    }

    /***
     * [TQ-1479] Sanity test case for Planning Type sub-menu in Master Data
     */
    public void planningTypeSubMenu(){
        nonconformance = new Nonconformance(obj);
        masterData = new MasterData(obj);
        administration = new Administration(obj);
        receivingInspection = new ReceivingInspection(obj);
        String actionCode = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String description = getConfigProperty("TestDataPrefix")+getRandomString(4);
        String updatedDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);

        testStepInfo("===[Start]: Create new Planning Type===");
        clickOnSideTab(GOR.masterDataMenu);
        clickOnAccessControlTab(GOR.planningTypeSubMenu);
        clickOnConfigurationButton(MasterData.newButton, MasterData.pageContentDivId);
        nonconformance.setValueInSpecificField(MasterData.planningTypeField,actionCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        testStepInfo("===[End]: Create new Planning Type===");

        testStepInfo("===[Start]: Verify newly created Planning Type in grid===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.planningTypeField,actionCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,description);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.planningTypeGridContainerDivId,MasterData.planningTypeColumn),actionCode,"Created Planning Type is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.planningTypeGridContainerDivId,MasterData.descriptionColumn),description,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.planningTypeGridContainerDivId,description,false);
        testStepInfo("===[End]: Verify newly created Planning Type in grid===");

        testStepInfo("===[Start]: Verify newly created Planning Type in details tab, update and inactive it===");
        clickOnTab(MasterData.planningTypeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.planningTypeField),actionCode,"Created Planning Type is not available in details tab");
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),description,"Created Description is not available in details tab");
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        clickOnConfigurationButton(MasterData.saveButton, MasterData.pageContentDivId);
        clickOnConfigurationButton(MasterData.deleteButton, MasterData.pageContentDivId);
        administration.clickonDeletePopupButtoninApprovalGroup(MasterData.deleteRecordPopup, MasterData.yesButton);
        testStepInfo("===[End]: Verify newly created Planning Type in details tab, update and inactive it===");

        testStepInfo("===[Start]: Verify updated and inactivated Planning Type and reactivate it===");
        clickOnTab(MasterData.queryTab);
        nonconformance.setValueInSpecificField(MasterData.planningTypeField,actionCode);
        nonconformance.setValueInSpecificField(MasterData.descriptionField,updatedDescription);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,false);
        masterData.clickOnQueryButton(MasterData.okButton);
        assertEquals(getGridColumnValue(MasterData.planningTypeGridContainerDivId,MasterData.planningTypeColumn),actionCode,"Created Planning Type is not available in the grid");
        assertEquals(getGridColumnValue(MasterData.planningTypeGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");
        clickOnGridRow(MasterData.planningTypeGridContainerDivId,updatedDescription,false);
        clickOnButton(MasterData.reactivateButton);
        testStepInfo("===[End]: Verify updated and inactivated Planning Type and reactivate it===");

        testStepInfo("===[Start]: Verify blank search and updated Planning Type===");
        clickOnTab(MasterData.queryTab);
        masterData.clickOnQueryButton(MasterData.clearButton);
        receivingInspection.selectDeselectCheckboxInReceivingInspection(MasterData.activeCheckbox,true);
        masterData.clickOnQueryButton(MasterData.okButton);
        filterGridColumn(MasterData.descriptionColumn,updatedDescription);
        clickOnGridRow(MasterData.planningTypeGridContainerDivId,updatedDescription,false);
        assertEquals(getGridColumnValue(MasterData.planningTypeGridContainerDivId,MasterData.descriptionColumn),updatedDescription,"Created Description is not available in the grid");

        clickOnTab(MasterData.planningTypeTab);
        assertEquals(nonconformance.getTextFromInputField(MasterData.descriptionField),updatedDescription,"Created Description is not available in details tab");
        testStepInfo("===[End]: Verify blank search and updated Planning Type===");

        if(nonconformance.testFailure || masterData.testFailure || administration.testFailure || receivingInspection.testFailure){
            this.testFailure = true;
        }
    }
}
