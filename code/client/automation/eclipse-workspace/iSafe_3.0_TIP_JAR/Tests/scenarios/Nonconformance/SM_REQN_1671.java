/***
 * [TQ-221][SM_REQN_1671] The Application shall provide the ability for a portal user to manage Physical Quantity Allocation
 * [TQ-222][SM_REQN_2110] The Application shall not allow a Portal User to edit the Disposition screen at a status of 'WD' if the NC Type ""Activate Disposition Manager"" parameter is enabled"
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQN_1671 extends ApplicationKeywords {

    BaseClass obj;
    Login_Logout login_logout;
    Nonconformance nonConformance;
    NC_Type_Setup ncTypeSetup;

    public SM_REQN_1671(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }
    /***
     * Validate manage Physical Quantity Allocation.
     * Validate edit NC in the Disposition screen at a status of 'WD' if the NC Type ""Activate Disposition Manager"" parameter is enabled
     */
    public void sM_REQ_1671() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        //TEST1: Verify the Allocate / Deallocate Traceable Item button is enabled
        //TEST1: Verify the Portal user would not be able to update any data on the Disposition Screen for a NC at the Status: WD
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Activate Disposition Manager", true);
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.assignTracebility("Serial Number Traceable");
        nonConformance.clickOnPopupSave();
        nonConformance.addSerialNumber("startSerialNum", "1", "endSerialNum", "1");
        nonConformance.DeallocateAllAssignedSerialNumberToUnssigned();
        nonConformance.allocateAllUnassignedSerialNumber();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        clickOnButton("Process");
        clickOnButton("Process");
        clickOnButton("Process");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddDispositionButton();
        clickOnConfigurationButton("OK", "addDisposition");
        selectDeselectGridColumnFirstRowCheckbox("dispositionManagerGridContainer","Action Complete", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        clickOnTab("Disposition");
        clickOnButton("Process");
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");

        // Revert back Activation status
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Activate Disposition Manager", false);

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
