/***
 * [TQ-122][SM_REQN_1604] The Application shall allow portal user to enter supplier part number if not disabled based on NC Type Validation Parameter..
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQN_1604 extends ApplicationKeywords {
    BaseClass obj;
    Login_Logout login_logout;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;
    boolean isVisible;

    public SM_REQN_1604(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * TEST1: Verify Invisibility of Supplier Part Number input field
     * TEST2: Verify Visibility of Supplier Part Number input field
     */
    public void sM_REQN_1604() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance = new Nonconformance(obj);

        /* Disable Supplier Part Number input field */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnExistingGridColumn("NC Type", "NC", "ncTypeListGridContainer");
        clickOnTab("UI Configuration");
        ncSetup.enableDisableFieldByDragAndDrop("Supplier Part Number", false);
        clickOnConfigurationButton("Save","pageContent");

        /* Verify Invisibility of Supplier Part Number input field */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
        ncSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        clickOnTab("Identification");
        isVisible = nonConformance.isSpecificInputFieldVisible("Supplier Part Number", 5);
        assertEquals(isVisible, false, "Supplier Part Number input field should not visible");

        /* Enable Supplier Part Number input field */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnExistingGridColumn("NC Type", "NC", "ncTypeListGridContainer");
        clickOnTab("UI Configuration");
        ncSetup.enableDisableFieldByDragAndDrop("Supplier Part Number", true);
        clickOnConfigurationButton("Save","pageContent");

        /* Verify Visibility of Supplier Part Number input field */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
        ncSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        clickOnTab("Identification");
        isVisible = nonConformance.isSpecificInputFieldVisible("Supplier Part Number", 5);
        assertEquals(isVisible, true, "Supplier Part Number input field should visible");

        if (nonConformance.testFailure || ncSetup.testFailure) {
            this.testFailure = true;
        }
    }
}
