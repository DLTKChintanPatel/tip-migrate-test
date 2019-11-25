/***
 * [TQ-180][SM_REQN_1631] The Application shall hide the Defect Location field if disabled in the NC Type Parameter
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQN_1631 extends ApplicationKeywords {
    BaseClass obj;
    AccessControl accessControl;
    Login_Logout login_logout;
    Setup setup;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;

    public SM_REQN_1631(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * Defect Location is hidden from the NC Screens  at Statuses: NEW, SPR and WPD when disabled on the NC Type Validations parameter
     */
    public void sM_REQN_1631() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        boolean[] enableDisableFlagList = new boolean[] {false, true};
        boolean isVisible;

        for (boolean enableDisableFlag : enableDisableFlagList) {
            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab(GOR.ncTypeSubMenu);
            nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
            clickOnTab("UI Configuration");
            clickOnTab("Discrepancy");
            ncSetup.enableDisableFieldByDragAndDrop("Defect Location",enableDisableFlag);
            clickOnConfigurationButton("Save","pageContent");

            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab("Nonconformance");
            nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
            ncSetup.typeInputLabel("Lot", "QuantityView", "2");
            nonConformance.setValueInSpecificField("Nonconforming", "2");
            clickOnConfigurationButton("Save", "ncPageContainer");
            nonConformance.clickOnPopupSave();
//            assertEquals(nonConformance.getNcStatus(), "NEW", "NC Status should be New");
            nonConformance.verifyNcStatus("NEW");
            nonConformance.setValueInSpecificField("Quantity", "1");
            selectDropDownValue("Predisposition", "", true);
            isVisible = nonConformance.isSpecificInputFieldVisible("Defect Location", 5);
            assertEquals(isVisible, enableDisableFlag, "Defect Location input field should be visible/invisible");
            nonConformance.clickOnAddLetterButton();
            nonConformance.setValueInSpecificField("Quantity", "1");
            selectDropDownValue("Predisposition", "", true);
            isVisible = nonConformance.isSpecificInputFieldVisible("Defect Location", 5);
            assertEquals(isVisible, enableDisableFlag, "Defect Location input field should be visible/invisible");
            clickOnConfigurationButton("Save", "ncPageContainer");
            clickOnButton("Process");
//            assertEquals(nonConformance.getNcStatus(), "SPR", "NC Status should be SPR");
            nonConformance.verifyNcStatus("SPR");
            isVisible = nonConformance.isSpecificInputFieldVisible("Defect Location", 5);
            assertEquals(isVisible, enableDisableFlag, "Defect Location input field should be visible/invisible");
            clickOnButton("Process");
            clickOnButton("Process");
            assertEquals(nonConformance.getNcStatus(), "WPD", "NC Status should be WPD");
            isVisible = nonConformance.isSpecificInputFieldVisible("Defect Location", 5);
            assertEquals(isVisible, enableDisableFlag, "Defect Location input field should be visible/invisible");
            reLogin();
        }

        if (nonConformance.testFailure || ncSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
