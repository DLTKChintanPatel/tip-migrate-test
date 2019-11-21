/***
 * [TQ-357][SQM_35371_0434] The Application shall refresh the NC Approval tab if the user navigates to a different NC record
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SQM_35371_0434 extends ApplicationKeywords {
    BaseClass obj;
    Login_Logout login_logout;
    Setup setup;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;

    public SQM_35371_0434(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * Verify Approvals Tab should refresh data
     */
    public void sQM_35371_0434() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String dispositionCodeAppGroup = "INDIUM";

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        clickOnTab("Approval Group");
        if (verifyGridIsEmpty(ncSetup.divIDApprovalGroupGrid)){
            ncSetup.insertDispositionCodeAppGroup("ENO", "indium");
        }else{
            testStepPassed("Alteast 1 approval group availabe in the grid");
        }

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
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WPD");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WA");
        assertEquals(nonConformance.getGridColumnValue("ncApprovalsGridContainer", "Responsible for Approval"),dispositionCodeAppGroup, "Responsible for Approval column value should be "+dispositionCodeAppGroup);

        /* Revert back Activation settings in NC Type Setup */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Approval Group");
        ncSetup.deleteAllExistingDataFromApprovalGroupTable();

        if (nonConformance.testFailure || ncSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
