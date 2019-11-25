/***
 * [TQ-244][SM_REQN_1688] The Application shall not allow Add/Delete/Resequencing of a Task Plan if module setup "Allow Add, Delete, and Sequencing of Task Plan is not selected
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQN_1688 extends ApplicationKeywords {
    BaseClass obj;
    Login_Logout login_logout;
    Setup setup;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;
    AccessControl accessControl;

    public SM_REQN_1688(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * Verify Insert Tasks, Task Plan Templates, Delete Tasks and Resequence Plan at the bottom of the screen are disabled
     */
    public void sM_REQN_1688() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        accessControl = new AccessControl(obj);

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
        accessControl.selectDropdownMenuItemAccessValue("NC");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.deselectNCSetupModalCheckbox("Allow Add, Delete and Sequencing of Task Plan");
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.findAndClickOnExistingGridColumn("ENGINEER");
        accessControl.selectDropdownMenuItemAccessValue("NC");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.deselectNCSetupModalCheckbox("Allow Add, Delete and Sequencing of Task Plan");

        logout();
        login();

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","NC","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncSetup.checkNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");
        clickOnConfigurationButton("Save", "pageContent");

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
        nonConformance.clickOnTaskPlanningButton();
        nonConformance.isButtonDisabled("Insert Tasks");
        nonConformance.isButtonDisabled("Task Plan Templates");
        nonConformance.isButtonDisabled("Delete Tasks");
        nonConformance.isButtonDisabled("Resequence Plan");

        /* Revert back Activation settings in NC Type Setup */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","NC","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncSetup.uncheckNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");
        ncSetup.uncheckNCTypeActivationTabCheckbox("Select Only One", "Apply Line A Task Plan to the entire Nonconformance");
        clickOnConfigurationButton("Save", "pageContent");

        /* Revert back Access Control settings in NC Type Setup */
        reLogin();
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
        accessControl.selectDropdownMenuItemAccessValue("NC");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow Add, Delete and Sequencing of Task Plan");
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.findAndClickOnExistingGridColumn("ENGINEER");
        accessControl.selectDropdownMenuItemAccessValue("NC");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow Add, Delete and Sequencing of Task Plan");

        if (nonConformance.testFailure || ncSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
