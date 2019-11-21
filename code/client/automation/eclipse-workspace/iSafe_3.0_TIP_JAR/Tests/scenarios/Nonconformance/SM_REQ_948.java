/***
 * [TQ-199][SM_REQ_948] The Application shall allow supplier to closure comments and attachments to each letter.
 * [TQ-200][SM_REQ_949] The Application shall allow supplier to insert comments using standard closure comments.
 * [TQ-201][SM_REQ_955] The Application shall auto populate the Serial Number(s) (SNs) to the Letter Line, when NC is processed to WCL.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.Administration;
import pages.SupplierManagementModule.GeneralTabPage;
import iSAFE.GOR;

public class SM_REQ_948 extends ApplicationKeywords {

    BaseClass obj;
    Login_Logout login_logout;
    Nonconformance nonConformance;
    Administration administration;
    GeneralTabPage generalTab;
    NC_Type_Setup ncTypeSetup;

    public SM_REQ_948(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * Validate supplier closure comments and attachments to each letter.
     * Validate supplier comments using standard closure comments.
     * Validate Application auto populate the Serial Number(s) (SNs) to the Letter Line, when NC is processed to WCL
     */
    public void sM_REQ_948() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        administration = new Administration(obj);
        generalTab = new GeneralTabPage(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        //TEST1: Closure comments and attachments to each letter
        //TEST1: Comments using standard closure comments
        //TEST1: Auto populate the Serial Number(s) (SNs) to the Letter Line
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Auto-Allocate all Serial Numbers when Processing to WCL", true);
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("7");
        nonConformance.setValueInSpecificField("Inspected", "7");
        nonConformance.setValueInSpecificField("Nonconforming", "7");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.assignTracebility("Serial Number Traceable");
        nonConformance.clickOnPopupSave();
        nonConformance.addSerialNumber("startSerialNum", "1", "endSerialNum", "7");
        nonConformance.allocateAllUnassignedSerialNumber();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        clickOnButton("Process");
        clickOnButton("Process");
        clickOnButton("Process");
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        assertEquals(nonConformance.getNcStatus(), "WCL", "Status has not been processed to WCL.");
        generalTab.uploadAttachment("Insert File", "Ok", "Yes", "Automation_Test.txt");
        administration.verifyFileMayInsert("Automation_Test.txt");
        clickOnButton("Standard Closure");
        nonConformance.selectCommentFromStandardClosure("", true);
        nonConformance.enterDataincommentField("clsCommentsText","Test Comment");
        assertEquals(nonConformance.getValueFromTextAreaField("Closure Comments"), "Test Comment", "Status has not been processed to WCL.");
        clickOnConfigurationButton("Save","ncPageContainer");
        clickOnButton("Process");

        // Revert back Activation status
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);

        if (nonConformance.testFailure || administration.testFailure || generalTab.testFailure || ncTypeSetup.testFailure ||obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Validate login in application.
     */
    public void login() {
        try {
            login_logout = new Login_Logout(obj);
            login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
            if (login_logout.testFailure) {
                this.testFailure = true;
            }
        } catch (Exception e) {
            testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
            e.printStackTrace();
        }
    }

    /***
     * Validate logout from application.
     */
    public void logout() {
        try {
            login_logout = new Login_Logout(obj);
            login_logout.logout();
            if (login_logout.testFailure) {
                this.testFailure = true;
            }
        } catch (Exception e) {
            testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
            e.printStackTrace();
        }
    }
}
