/***
 * [TQ-183][SM_REQN_1635] The application shall allow the portal user to process from the status of NEW, SPR, or WPD
 * [TQ-184][SM_REQN_1637] The Application shall allow the portal user to deallocate traceable elements to the item
 * [TQ-185][SM_REQN_1638] The Application shall allow the portal user to allocate traceable elements to the item
 * [TQ-186][SM_REQN_1639] The Application will warn the portal user and not allow a process from a NC status of NEW, SPR, or WPD if the total NC Letter quantity does not equal the nonconforming quantity
 * [TQ-187][SM_REQN_1640] The Application will warn the portal user and not allow a process from a NC status of 'NEW, SPR, or WPD" if the total NC Letter traceable elements have not been accounted for on at least one NC letter.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQ_1636 extends ApplicationKeywords {

    BaseClass obj;
    Login_Logout login_logout;
    Nonconformance nonConformance;
    NC_Type_Setup ncTypeSetup;

    public SM_REQ_1636(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * Validate status to NEW, SPR, or WPD
     * Validate deallocate traceable elements to the item
     * Validate allocate traceable elements to the item
     * Validate do not allow a process from a NC status of NEW, SPR, or WPD if the total NC Letter quantity does not equal the nonconforming quantity
     * Validate do not allow a process from a NC status of 'NEW, SPR, or WPD" if the total NC Letter traceable elements have not been accounted for on at least one NC letter.
     */
    public void sM_REQ_1636() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        //TEST1: NC Status to NEW, SPR, or WPD
        //TEST1: Deallocate traceable elements to the item
        //TEST1: Allocate traceable elements to the item
        //TEST1: Total NC Letter quantity does not equal the nonconforming quantity
        //TEST1: Total NC Letter traceable elements have not been accounted for on at least one NC letter
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type", "RI", "ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("7");
        nonConformance.setValueInSpecificField("Nonconforming", "7");
        nonConformance.setValueInSpecificField("Inspected", "7");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.assignTracebility("Serial Number Traceable");
        nonConformance.clickOnPopupSave();
        nonConformance.addSerialNumber("startSerialNum", "1", "endSerialNum", "7");
        nonConformance.allocateAllUnassignedSerialNumber();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnAddLetterButton();
        nonConformance.allocateAllUnassignedSerialNumber();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnAddLetterButton();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        clickOnButton("Process");
        nonConformance.iSSpecificPopUpMessageVisible("Quantity required and found empty for letter: C");
        nonConformance.clickInWarningMessageButton("Ok", "");
        nonConformance.allocateFirstUnassignedSerialNumber();
        assertEquals(nonConformance.getTextFromInputField("Quantity"), "1", "Discrepancy quantity is not matching after allocating for letter: C");
        clickOnButton("Process");
        //Below error message is not showing after clicking on the Process button, some error message shows when the status is moved to WD.
        nonConformance.iSSpecificPopUpMessageVisible("Sum of line quantities for all lines does not match");
        nonConformance.clickInWarningMessageButton("Ok", "");
        clickOnTab("Discrepancy");
        nonConformance.clickOnLastLetterButton();
        nonConformance.allocateAllUnassignedSerialNumber();
        clickOnButton("Process");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to WPD.");
        
        if (nonConformance.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
    }
}
