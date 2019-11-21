/***
 * [TQ-139][SM_REQ_930] The Application shall allow a portal user to add/edit nonconformance description and attachments for each letter.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.GeneralTabPage;
import iSAFE.GOR;


public class SM_REQ_930 extends ApplicationKeywords {
    BaseClass obj;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;
    Administration administration;
    GeneralTabPage generalTab;

    public SM_REQ_930(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * TEST1: Create a NC with the revised NC Type and process to status of NEW, then WCA and WPD.
     * TEST2: When at the status of WCA and/or WPD, Add an Attachment to the Attachment bar.
     */
    public void sM_REQ_930() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance = new Nonconformance(obj);
        administration = new Administration(obj);
        generalTab = new GeneralTabPage(obj);
        String ncType;

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Validation");
        selectDropDownValue("Require Discrepancy Description", "N", false, true);
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
        nonConformance.enterLOT_QTY("1");
        nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
        nonConformance.verifyNcStatus("NEW");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        generalTab.uploadAttachment("Insert File", "Ok", "Yes","Automation_Test.txt");
        administration.verifyFileMayInsert("Automation_Test.txt");
        clickOnConfigurationButton("Save", "ncPageContainer");

        if (nonConformance.testFailure || administration.testFailure || generalTab.testFailure) {
            this.testFailure = true;
        }
    }
}
