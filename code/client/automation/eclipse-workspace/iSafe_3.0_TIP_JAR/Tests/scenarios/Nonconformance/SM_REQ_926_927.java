/***
 * [TQ-131][SM_REQ_926] The Application shall allow a portal user to enter (Subassembly/Component) part number for each letter.
 * [TQ-133][SM_REQ_927] The Application shall allow a portal user to enter (Subassembly/Component) serial number for each letter
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQ_926_927 extends ApplicationKeywords {
    BaseClass obj;
    AccessControl accessControl;
    Login_Logout login_logout;
    Setup setup;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;
    String ncSprStatus;

    public SM_REQ_926_927(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * 1. Verify the Portal user would be able to enter the (Subassembly/Component) part number for each NC Letter at status of SPR and WPD.
     * 2. Verify the Portal user would be able to enter the (Subassembly/Component) serial number for each NC Letter at status of SPR and WPD.
     */
    public void sM_REQ_926_927() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String[] appliesList = new String[] {"C", "D", "B"};
        String ncType;

        for (String appliesValue : appliesList) {
            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab(GOR.ncTypeSubMenu);
            ncType = retrieve("NC_Type");
            filterGridColumn("NC Type", ncType);
            nonConformance.clickOnNCListGridRowItem(ncType, false);
            clickOnTab("Validation");
            selectDropDownValue("Applies to", appliesValue, false);
            clickOnConfigurationButton("Save", "pageContent");
            

            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab("Nonconformance");
            nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
            ncSetup.typeInputLabel("Lot", "QuantityView", "2");
            nonConformance.setValueInSpecificField("Nonconforming", "2");
            clickOnConfigurationButton("Save", "ncPageContainer");
            nonConformance.clickOnPopupSave();
            nonConformance.setValueInSpecificField("Quantity", "1");
            selectDropDownValue("Predisposition", "", true);
            nonConformance.clickOnAddLetterButton();
            nonConformance.setValueInSpecificField("Quantity", "1");
            selectDropDownValue("Predisposition", "", true);
            clickOnConfigurationButton("Save", "ncPageContainer");
            nonConformance.ChangeStatus();
            nonConformance.verifyNcStatus("SPR");
            selectDropDownValue("Process Code", "", true);
            clickOnConfigurationButton("Save", "ncPageContainer");
            nonConformance.ChangeStatus();
            nonConformance.ChangeStatus();
            nonConformance.verifyNcStatus("WPD");
            nonConformance.clickOnLastLetterButton();
            selectDropDownValue("Process Code", "", true);
            clickOnConfigurationButton("Save", "ncPageContainer");
            reLogin();
        }

        /* Revert back Applies to Value to C */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Validation");
        selectDropDownValue("Applies to", "C", false);
        clickOnConfigurationButton("Save", "pageContent");

        if (nonConformance.testFailure) {
            this.testFailure = true;
        }
    }
}
