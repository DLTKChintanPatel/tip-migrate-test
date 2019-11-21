/***
 * [TQ-179][SM_REQN_1629] The Application shall require the user add a valid (Subassembly/Component) part number if required by the NC Type Parameter set to 'V'
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQN_1629 extends ApplicationKeywords {
    BaseClass obj;
    Login_Logout login_logout;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;

    public SM_REQN_1629(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * Verify Part Number field for different type code setup
     */
    public void sM_REQN_1629() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance = new Nonconformance(obj);
        String[] appliesList = new String[] {"C", "D", "B"};
        String[] typeCodeSetupList = new String[] {"shield", "eye", "check-circle-o"};

        for (String appliesValue : appliesList) {
            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab(GOR.ncTypeSubMenu);
            nonConformance.clickOnExistingGridColumn("NC Type", "NC", "ncTypeListGridContainer");
            clickOnTab("Validation");
            selectDropDownValue("Applies to", appliesValue, false);
            clickOnConfigurationButton("Save", "pageContent");

            for (String typeCode : typeCodeSetupList) {
                clickOnSideTab("Nonconformance");
                clickOnAccessControlTab(GOR.ncTypeSubMenu);
                nonConformance.clickOnExistingGridColumn("NC Type", "NC", "ncTypeListGridContainer");
                clickOnTab("UI Configuration");
                ncSetup.SelectLabelUIConfigurationMIcons("Part Number", typeCode);
                clickOnConfigurationButton("Save", "pageContent");

                clickOnSideTab("Nonconformance");
                clickOnAccessControlTab("Nonconformance");
                nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
                ncSetup.typeInputLabel("Lot", "QuantityView", "1");
                clickOnConfigurationButton("Save", "ncPageContainer");
                if (typeCode.equals("shield")) {
                    nonConformance.iSSpecificPopUpMessageVisible("Please enter a valid Part Number before continuing");
                    nonConformance.clickInWarningMessageButton("Ok","");
                    clickOnConfigurationButton("Cancel", "ncPageContainer");
                    nonConformance.clickInWarningMessageButton("Yes","warnOnUnSavedData");
                }
                else if (typeCode.equals("eye")){
                    nonConformance.clickOnPopupSave();
                    nonConformance.iSSpecificPopUpMessageVisible("The Part Number entered is not valid. Do you wish to continue?", "warningMessYesNoNcIdent");
                    nonConformance.clickInWarningMessageButton("No","");
                    clickOnConfigurationButton("Cancel", "ncPageContainer");
                    nonConformance.clickInWarningMessageButton("Yes","warnOnUnSavedData");
                }
                else if (typeCode.equals("check-circle-o")) {
                    nonConformance.clickOnPopupSave();
                    selectDropDownValue("Predisposition", "", true);
                    clickOnConfigurationButton("Save","ncPageContainer");
                    clickOnButton("Process");
                    clickOnButton("Process");
                    assertEquals(nonConformance.getNcStatus(), "WCA", "Status has not been processed to WCA.");
                    clickOnButton("Process");
                    assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to WPD.");
                }
            }
        	reLogin();
        }

        /*Revert back NC Type Settings*/
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnExistingGridColumn("NC Type", "NC", "ncTypeListGridContainer");
        clickOnTab("Validation");
        selectDropDownValue("Applies to", "C", false);
        clickOnConfigurationButton("Save", "pageContent");
        clickOnTab("UI Configuration");
        ncSetup.deSelectLabelUIConfigurationMIcons("Part Number", "check-circle-o");
        clickOnConfigurationButton("Save", "pageContent");

        if (nonConformance.testFailure || ncSetup.testFailure) {
            this.testFailure = true;
        }

    }
}
