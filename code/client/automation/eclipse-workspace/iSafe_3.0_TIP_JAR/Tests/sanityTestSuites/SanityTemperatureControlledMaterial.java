/***
 * [TQ-1494] Sanity test case for 'Code Maintenance' sub menu items of Temperature Controlled Material module
 */
package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.MasterData;
import pages.TemperatureControlledMaterial;


public class SanityTemperatureControlledMaterial extends ApplicationKeywords {

    BaseClass obj;

    public SanityTemperatureControlledMaterial(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-1494] Sanity test case for 'Code Maintenance' sub menu items of Temperature Controlled Material module[Allocation Status]
     */
    public void allocationStatus() {
        obj.driver = driver;
        TemperatureControlledMaterial temperatureControlledMaterial = new TemperatureControlledMaterial(obj);
        String allocationStatusName, allocationStatusDescription;

        clickOnSideTab(GOR.temperatureControlledMaterialMenu);
        clickOnAccessControlTab(GOR.allocationStatusSubMenu);

        // [Start]: Create Allocation Status
        testStepInfo("===[Start]: Create Allocation Status===");
        clickOnTab(temperatureControlledMaterial.listTabName);
        clickOnConfigurationButton(temperatureControlledMaterial.NewButtonTitle, temperatureControlledMaterial.pageContentDivId);
        allocationStatusName = getConfigProperty("TestDataPrefix")+getRandomString(4);
        allocationStatusDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);
        setValueInSpecificField(temperatureControlledMaterial.allocationStatusInputLabel, allocationStatusName, false);
        setValueInSpecificField(temperatureControlledMaterial.descriptionInputLabel, allocationStatusDescription, false);
        clickOnConfigurationButton(temperatureControlledMaterial.saveButtonTitle, temperatureControlledMaterial.pageContentDivId);
        testStepInfo("===[End]: Create Allocation Status===");
        // [End]: Create Allocation Status

        // [Start]: Verify after creating Allocation Status
        testStepInfo("===[Start]: Verify after creating Allocation Status===");
        clickOnTab(temperatureControlledMaterial.listTabName);
        filterGridColumn(temperatureControlledMaterial.allocationStatusGridContainerGridDivId, temperatureControlledMaterial.allocationStatusColumnName, allocationStatusName);
        assertEquals(getGridColumnValue(temperatureControlledMaterial.allocationStatusGridContainerGridDivId, temperatureControlledMaterial.allocationStatusColumnName), allocationStatusName , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(temperatureControlledMaterial.allocationStatusGridContainerGridDivId, temperatureControlledMaterial.allocationStatusdescriptionColumnName), allocationStatusDescription , "Both value should be same but they are not same");
        clickOnGridRow(temperatureControlledMaterial.allocationStatusGridContainerGridDivId, allocationStatusName, false);
        clickOnTab(temperatureControlledMaterial.allocationStatusTabName);
        assertEquals(getTextFromInputField(temperatureControlledMaterial.allocationStatusInputLabel), allocationStatusName, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(temperatureControlledMaterial.descriptionInputLabel), allocationStatusDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after creating Allocation Status===");
        // [End]: Verify after creating Allocation Status

        // [Start]: Update Allocation Status
        testStepInfo("===[Start]: Update Allocation Status===");
        allocationStatusDescription = getConfigProperty("TestDataPrefix")+getRandomString(4);
        setValueInSpecificField(temperatureControlledMaterial.descriptionInputLabel, allocationStatusDescription, false);
        clickOnConfigurationButton(temperatureControlledMaterial.saveButtonTitle, temperatureControlledMaterial.pageContentDivId);
        testStepInfo("===[End]: Update Allocation Status===");
        // [End]: Update Allocation Status

        // [Start]: Verify updated Allocation Status
        testStepInfo("===[Start]: Verify updated Allocation Status===");
        clickOnTab(temperatureControlledMaterial.listTabName);
        filterGridColumn(temperatureControlledMaterial.allocationStatusGridContainerGridDivId, temperatureControlledMaterial.allocationStatusdescriptionColumnName, allocationStatusDescription);
        assertEquals(getGridColumnValue(temperatureControlledMaterial.allocationStatusGridContainerGridDivId, temperatureControlledMaterial.allocationStatusdescriptionColumnName), allocationStatusDescription , "Both value should be same but they are not same");
        clickOnGridRow(temperatureControlledMaterial.allocationStatusGridContainerGridDivId, allocationStatusDescription, false);
        clickOnTab(temperatureControlledMaterial.allocationStatusTabName, false);
        assertEquals(getTextFromInputField(temperatureControlledMaterial.descriptionInputLabel), allocationStatusDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify updated Allocation Status===");
        // [End]: Verify updated Allocation Status

        if (temperatureControlledMaterial.testFailure ||  obj.testFailure) {
            this.testFailure = true;
        }        

    }

    /***
     * [TQ-1494] Sanity test case for 'Code Maintenance' sub menu items of Temperature Controlled Material module[Inventory Status]
     */
    public void inventoryStatus() {
        obj.driver = driver;
        TemperatureControlledMaterial temperatureControlledMaterial = new TemperatureControlledMaterial(obj);
        MasterData masterData = new MasterData(obj);
        String inventoryStatusName, inventoryStatusDescription;

        clickOnSideTab(GOR.temperatureControlledMaterialMenu);
        clickOnAccessControlTab(GOR.inventoryStatusSubMenu);

        // [Start]: Create Inventory Status
        testStepInfo("===[Start]: Create Inventory Status===");
        clickOnTab(temperatureControlledMaterial.listTabName);
        clickOnConfigurationButton(temperatureControlledMaterial.NewButtonTitle, temperatureControlledMaterial.pageContentDivId);
        inventoryStatusName = getConfigProperty("TestDataPrefix")+ getRandomString(4);
        inventoryStatusDescription = getConfigProperty("TestDataPrefix")+ getRandomString(4);
        setValueInSpecificField(temperatureControlledMaterial.inventoryStatusInputLabel, inventoryStatusName, false);
        setValueInSpecificField(temperatureControlledMaterial.descriptionInputLabel, inventoryStatusDescription, false);
        clickOnConfigurationButton(temperatureControlledMaterial.saveButtonTitle, temperatureControlledMaterial.pageContentDivId);
        testStepInfo("===[End]: Create Inventory Status===");
        // [End]: Create Inventory Status

        // [Start]: Verify after creating Inventory Status
        testStepInfo("===[Start]: Verify after create Inventory Status===");
        clickOnTab(temperatureControlledMaterial.listTabName);
        filterGridColumn(temperatureControlledMaterial.inventoryStatusGridContainerGridDivId, temperatureControlledMaterial.inventoryStatusColumnName, inventoryStatusName);
        assertEquals(getGridColumnValue(temperatureControlledMaterial.inventoryStatusGridContainerGridDivId, temperatureControlledMaterial.inventoryStatusColumnName), inventoryStatusName , "Both value should be same but they are not same");
        assertEquals(getGridColumnValue(temperatureControlledMaterial.inventoryStatusGridContainerGridDivId, temperatureControlledMaterial.descriptionColumnName), inventoryStatusDescription , "Both value should be same but they are not same");
        clickOnGridRow(temperatureControlledMaterial.inventoryStatusGridContainerGridDivId, inventoryStatusName, false);
        clickOnTab(temperatureControlledMaterial.inventoryStatusTabName);
        assertEquals(getTextFromInputField(temperatureControlledMaterial.inventoryStatusInputLabel), inventoryStatusName, "Both value should be same but they are not same");
        assertEquals(getTextFromInputField(temperatureControlledMaterial.descriptionInputLabel), inventoryStatusDescription, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify after create Inventory Status===");
        // [End]: Verify after creating Inventory Status

        // [Start]: Update Inventory Status
        testStepInfo("===[Start]: Update Inventory Status===");
        inventoryStatusDescription = getConfigProperty("TestDataPrefix")+ getRandomString(4);
        setValueInSpecificField(temperatureControlledMaterial.descriptionInputLabel, inventoryStatusDescription, false);
        temperatureControlledMaterial.selectDeselectCheckboxInTemperatureControlledMaterial("",temperatureControlledMaterial.in_ActiveAheckboxName, true);
        clickOnConfigurationButton(temperatureControlledMaterial.saveButtonTitle, temperatureControlledMaterial.pageContentDivId);
        testStepInfo("===[End]: Update Inventory Status===");
        // [End]: Update Inventory Status

        // [Start]: Verify updated Inventory Status
        testStepInfo("===[Start]: Verify updated Inventory Status===");
        clickOnTab(temperatureControlledMaterial.listTabName, false);
        filterGridColumn(temperatureControlledMaterial.inventoryStatusGridContainerGridDivId, temperatureControlledMaterial.descriptionColumnName, inventoryStatusDescription);
        assertEquals(getGridColumnValue(temperatureControlledMaterial.inventoryStatusGridContainerGridDivId, temperatureControlledMaterial.descriptionColumnName), inventoryStatusDescription , "Both value should be same but they are not same");
        clickOnGridRow(temperatureControlledMaterial.inventoryStatusGridContainerGridDivId, inventoryStatusDescription, false);
        clickOnTab(temperatureControlledMaterial.inventoryStatusTabName, false);
        assertEquals(getTextFromInputField(temperatureControlledMaterial.descriptionInputLabel), inventoryStatusDescription, "Both value should be same but they are not same");
        assertEquals(temperatureControlledMaterial.getCheckboxStatusFromTemperatureControlledMaterial("",temperatureControlledMaterial.in_ActiveAheckboxName), true, "Both value should be same but they are not same");
        temperatureControlledMaterial.selectDeselectCheckboxInTemperatureControlledMaterial("",temperatureControlledMaterial.in_ActiveAheckboxName, false);
        clickOnConfigurationButton(temperatureControlledMaterial.saveButtonTitle, temperatureControlledMaterial.pageContentDivId);
        clickOnTab(temperatureControlledMaterial.listTabName, false);
        filterGridColumn(temperatureControlledMaterial.inventoryStatusGridContainerGridDivId, temperatureControlledMaterial.descriptionColumnName, inventoryStatusDescription);
        assertEquals(getGridColumnValue(temperatureControlledMaterial.inventoryStatusGridContainerGridDivId, temperatureControlledMaterial.descriptionColumnName), inventoryStatusDescription , "Both value should be same but they are not same");
        clickOnGridRow(temperatureControlledMaterial.inventoryStatusGridContainerGridDivId, inventoryStatusDescription, false);
        clickOnTab(temperatureControlledMaterial.inventoryStatusTabName, false);
        assertEquals(temperatureControlledMaterial.getCheckboxStatusFromTemperatureControlledMaterial("",temperatureControlledMaterial.in_ActiveAheckboxName), false, "Both value should be same but they are not same");
        testStepInfo("===[End]: Verify updated Inventory Status===");
        // [End]: Verify updated Inventory Status

        if (temperatureControlledMaterial.testFailure || masterData.testFailure ||obj.testFailure) {
            this.testFailure = true;
        }
    }
}
