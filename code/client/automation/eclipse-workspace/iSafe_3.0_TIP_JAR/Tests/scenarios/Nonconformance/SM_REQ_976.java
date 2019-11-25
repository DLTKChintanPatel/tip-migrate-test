/***
 * [TQ-146][SM_REQ_976] The Application shall force to enter defect code, defect location, predisposition, cause code and process code, if setup to do so.
 * [TQ-181][SM_REQN_1632] The Application shall require a defect location based on NC Type parameter Require Defect Location at Status = NEW, SPR or WPD
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQ_976 extends ApplicationKeywords {
    BaseClass obj;
    Login_Logout login_logout;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;
    String ncStatus;

    public SM_REQ_976(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * Defect Code, Defect Location, Cause Code, Predisposition Code and Process Code are required at the status of NEW, SPR and WPD
     */
    public void sM_REQ_976() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance = new Nonconformance(obj);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnExistingGridColumn("NC Type", "NC", "ncTypeListGridContainer");
        clickOnTab("Code Usage");
        nonConformance.verifySelectDeselectCheckbox("Status NEW", "Defect Code", true);
        nonConformance.verifySelectDeselectCheckbox("Status NEW", "Defect Location", true);
        nonConformance.verifySelectDeselectCheckbox("Status NEW", "Predisposition", true);
        nonConformance.verifySelectDeselectCheckbox("Status NEW", "Cause Code", true);
        nonConformance.verifySelectDeselectCheckbox("Status NEW", "Process Code", true);
        nonConformance.verifySelectDeselectCheckbox("Status WPD", "Defect Code", true);
        nonConformance.verifySelectDeselectCheckbox("Status WPD", "Defect Location", true);
        nonConformance.verifySelectDeselectCheckbox("Status WPD", "Predisposition", true);
        nonConformance.verifySelectDeselectCheckbox("Status WPD", "Cause Code", true);
        nonConformance.verifySelectDeselectCheckbox("Status WPD", "Process Code", true);
        nonConformance.verifySelectDeselectCheckbox("Status SPR", "Defect Code", true);
        nonConformance.verifySelectDeselectCheckbox("Status SPR", "Defect Location", true);
        nonConformance.verifySelectDeselectCheckbox("Status SPR", "Predisposition", true);
        nonConformance.verifySelectDeselectCheckbox("Status SPR", "Cause Code", true);
        nonConformance.verifySelectDeselectCheckbox("Status SPR", "Process Code", true);
        clickOnConfigurationButton("Save", "pageContent");
        ncSetup.subTabCodeUsage("Code Usage");
        ncSetup.verifySelectDeselectCheckboxInNCSetup( "Use Factory to Defect Code Relation", false);
        ncSetup.verifySelectDeselectCheckboxInNCSetup( "Use NC Type to Defect Code Relation", false);
        ncSetup.verifySelectDeselectCheckboxInNCSetup( "Use Defect Location to Defect Code Relation", false);
        ncSetup.verifySelectDeselectCheckboxInNCSetup( "Use Process Code to Defect Code Relation", false);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
        ncSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Cause Code", "", true);
        selectDropDownValue("Defect Location", "", true);
        selectDropDownValue("Defect Code", "", true);
        selectDropDownValue("Predisposition", "", true);
        selectDropDownValue("Process Code", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.verifyNcStatus("NEW");
        nonConformance.checkFieldMandatory("Cause Code");
        nonConformance.checkFieldMandatory("Defect Code");
        nonConformance.checkFieldMandatory("Predisposition");
        nonConformance.checkFieldMandatory("Defect Location");
        nonConformance.checkFieldMandatory("Process Code");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.checkFieldMandatory("Cause Code");
        nonConformance.checkFieldMandatory("Defect Code");
        nonConformance.checkFieldMandatory("Predisposition");
        nonConformance.checkFieldMandatory("Defect Location");
        nonConformance.checkFieldMandatory("Process Code");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.checkFieldMandatory("Cause Code");
        nonConformance.checkFieldMandatory("Defect Code");
        nonConformance.checkFieldMandatory("Predisposition");
        nonConformance.checkFieldMandatory("Defect Location");
        nonConformance.checkFieldMandatory("Process Code");

        /* Revert back code usage settings */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnExistingGridColumn("NC Type", "NC", "ncTypeListGridContainer");
        clickOnTab("Code Usage");
        nonConformance.verifySelectDeselectCheckbox("Status NEW", "Defect Code", false);
        nonConformance.verifySelectDeselectCheckbox("Status NEW", "Defect Location", false);
        nonConformance.verifySelectDeselectCheckbox("Status NEW", "Cause Code", false);
        nonConformance.verifySelectDeselectCheckbox("Status NEW", "Process Code", false);
        nonConformance.verifySelectDeselectCheckbox("Status WPD", "Defect Code", false);
        nonConformance.verifySelectDeselectCheckbox("Status WPD", "Defect Location", false);
        nonConformance.verifySelectDeselectCheckbox("Status WPD", "Predisposition", false);
        nonConformance.verifySelectDeselectCheckbox("Status WPD", "Cause Code", false);
        nonConformance.verifySelectDeselectCheckbox("Status WPD", "Process Code", false);
        nonConformance.verifySelectDeselectCheckbox("Status SPR", "Defect Code", false);
        nonConformance.verifySelectDeselectCheckbox("Status SPR", "Defect Location", false);
        nonConformance.verifySelectDeselectCheckbox("Status SPR", "Predisposition", false);
        nonConformance.verifySelectDeselectCheckbox("Status SPR", "Cause Code", false);
        nonConformance.verifySelectDeselectCheckbox("Status SPR", "Process Code", false);
        clickOnConfigurationButton("Save", "pageContent");

        if (nonConformance.testFailure || ncSetup.testFailure) {
            this.testFailure = true;
        }
    }
}
