/***
 * [TQ-214][SM_REQN_1662] The Application shall allow portal user to edit the WD Disposition screen when the Menu Item Access Module = 'PS' Tab Level security = 'E' for the Disposition tab
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQN_1662 extends ApplicationKeywords {
    BaseClass obj;
    AccessControl accessControl;
    Login_Logout login_logout;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;
    Administration administration;

    public SM_REQN_1662(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * Verify that the Portal user would be able to edit and update the fields on the Disposition Tab while the NC is at Status: WD
     */
    public void sM_REQN_1662() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        accessControl = new AccessControl(obj);
        administration = new Administration(obj);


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
        administration.clickonMenuItemAccessDropdownIcon("Access Type","Disposition","tab_identification","Tabsheet");
        administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
        administration.scrollUpMenuItemAccess();
        administration.clickOnTabs("Menu Item Access");
        clickOnAccessControlButton("Save","tab_identification");

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.findAndClickOnExistingGridColumn("ENGINEER");
        accessControl.selectDropdownMenuItemAccessValue("NC");
        clickOnTab("Menu Item Access");
        administration.clickonMenuItemAccessDropdownIcon("Access Type","Disposition","tab_identification","Tabsheet");
        administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
        administration.scrollUpMenuItemAccess();
        administration.clickOnTabs("Menu Item Access");
        clickOnAccessControlButton("Save","tab_identification");

        logout();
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
        nonConformance.clickOnAddLetterButton();
        nonConformance.setValueInSpecificField("Cost Of Quality", "1");
        selectDropDownValue("Cause Code", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");

        if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
            this.testFailure = true;
        }

    }
}
