/***
 * [TQ-141][SM_REQ_932] The Application shall allow portal user to insert text using standard disposition.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQ_932 extends ApplicationKeywords {
    BaseClass obj;
    Login_Logout login_logout;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;
    CodeMaintenance codeMaintenance;
    String predispositionValue;
    String ncStatus;

    public SM_REQ_932(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * Verify select created Disposition Code in NC creation
     */
    public void sM_REQ_932() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance = new Nonconformance(obj);
        codeMaintenance = new CodeMaintenance(obj);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Disposition Code Relation");
        predispositionValue = getGridColumnValue("ncTypeDispCodeRelationListGridContainer", "Disposition Code")
        +" - "+getGridColumnValue("ncTypeDispCodeRelationListGridContainer", "Description");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
        ncSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", predispositionValue, false);
        clickOnConfigurationButton("Save", "ncPageContainer");
        assertEquals(nonConformance.getNcStatus(), Nonconformance.newStatus, "NC Status should be NEW");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), Nonconformance.sprStatus, "NC Status should be SPR");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), Nonconformance.wcaStatus, "NC Status should be WCA");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), Nonconformance.wpdStatus, "NC Status should be WPD");

        if (nonConformance.testFailure || ncSetup.testFailure) {
            this.testFailure = true;
        }
    }
}
