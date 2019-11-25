/***
 * [TQ-213][SM_REQN_1661] The Application shall not allow a portal user to view the Disposition tab based on the Menu Item Access module code = 'NC' "Allow user to view Disposition tab prior to the status of WCL" = (F)alse
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQN_1661 extends ApplicationKeywords {
    BaseClass obj;
    AccessControl accessControl;
    Login_Logout login_logout;
    Setup setup;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;

    public SM_REQN_1661(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * Verify that the Portal user would not be able to view the Disposition Tab when the AC Security parameter "Allow user to view Disposition Tab prior to the status of WCL" Checkbox is False.
     */
    public void sM_REQN_1661() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        accessControl = new AccessControl(obj);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type", "NC", "ncTypeListGridContainer");
        clickOnTab("Activation");
        ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
        accessControl.selectDropdownMenuItemAccessValue("NC");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.deselectNCSetupModalCheckbox("Allow user to view Dispositon Tab prior to the status of WCL");
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.findAndClickOnExistingGridColumn("ENGINEER");
        accessControl.selectDropdownMenuItemAccessValue("NC");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.deselectNCSetupModalCheckbox("Allow user to view Dispositon Tab prior to the status of WCL");

        logout();
        waitForLoadingSpinner();
        login();

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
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
        nonConformance.verifySpecificTabIsUnavailable("Disposition");

        /* Revert back Access Control Settings */
        reLogin();
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
        accessControl.selectDropdownMenuItemAccessValue("NC");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow user to view Dispositon Tab prior to the status of WCL");
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.findAndClickOnExistingGridColumn("ENGINEER");
        accessControl.selectDropdownMenuItemAccessValue("NC");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow user to view Dispositon Tab prior to the status of WCL");

        if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
