/***
 * [TQ-195][SM_REQN_1655] The Application shall allow a portal user to select a Cause Code for each letter from a list.
 * [TQ-196][SM_REQN_1656] The Application shall require a Cause Code based on NC Type parameter to require a Cause Code at Status = 'WCA'
 * [TQ-197][SM_REQN_1657] The Application shall allow a portal user to select a Corrective Action Code for each letter from a list.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQN_1655To1657 extends ApplicationKeywords {
    BaseClass obj;
    Login_Logout login_logout;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;

    public SM_REQN_1655To1657(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * Cause Code and Corrective Action are required/not required at the status of WCA
     */
    public void sM_REQN_1655To1657() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance = new Nonconformance(obj);

        /* Enable required field and verify */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnExistingGridColumn("NC Type", "NC", "ncTypeListGridContainer");
        clickOnTab("Code Usage");
        nonConformance.verifySelectDeselectCheckbox("Status WCA", "Cause Code", true);
        nonConformance.verifySelectDeselectCheckbox("Status WCA", "Corrective Action", true);
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
        ncSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        clickOnButton("Process");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), "WCA", "NC Status should be WCA");
        nonConformance.checkFieldMandatory("Cause Code");
        nonConformance.checkFieldMandatory("Corrective Action");
        selectDropDownValue("Cause Code", "", true);
        selectDropDownValue("Corrective Action", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), "WPD", "NC Status should be WPD");

        /* Disable required field and verify */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnExistingGridColumn("NC Type", "NC", "ncTypeListGridContainer");
        clickOnTab("Code Usage");
        nonConformance.verifySelectDeselectCheckbox("Status WCA", "Cause Code", false);
        nonConformance.verifySelectDeselectCheckbox("Status WCA", "Corrective Action", false);
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
        ncSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        clickOnButton("Process");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), "WCA", "NC Status should be WCA");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), "WPD", "NC Status should be WPD");

        if (nonConformance.testFailure || ncSetup.testFailure) {
            this.testFailure = true;
        }
    }
}
