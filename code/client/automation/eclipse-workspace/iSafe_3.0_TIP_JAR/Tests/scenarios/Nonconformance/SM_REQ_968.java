/*
 * [TQ-288][SM_REQ_968] The Application shall allow record to be viewed without an assigned Cause Code based on NC Type parameter
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.*;

public class SM_REQ_968 extends ApplicationKeywords{

    BaseClass obj;
    AccessControl accessControl;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;
    MasterData masterData;

    public SM_REQ_968(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * Verify that the user would be able to view the NCSN without an assigned Cause Code based on the NC Type parameter.
     * Verify that the NC List grid would no longer display the NCSN without an assigned Cause Code.
     */
    public void sM_REQ_968() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        accessControl = new AccessControl(obj);
        ncSetup = new NC_Type_Setup(obj);
        masterData = new MasterData(obj);
        String causeCode;

        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Cause Code");
        clickOnButton("Ok");
        causeCode = getGridColumnValue("gridListContainer", "Cause Code") +" - "+ getGridColumnValue("gridListContainer", "Description");
        clickOnTab("Cause Code");
        masterData.selectCheckbox("Allow CA, NC, or CH record to be viewable from the portal with this assigned Cause Code");
        masterData.selectCheckbox("NC Create, Pre and Disposition Screens");
        masterData.selectCheckbox("NC Cause / Corrective Action Screen");
        nonConformance.clickOnSaveButton();

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("SPR");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WCA");

        if (nonConformance.testFailure || accessControl.testFailure || ncSetup.testFailure || masterData.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
