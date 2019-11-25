/***
 * [TQ-284][SM_REQN_1709] The application shall prevent task plan editing if prior tasks are incomplete based on task code parameters
 *
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQN_1709 extends ApplicationKeywords {
    BaseClass obj;
    AccessControl accessControl;
    Login_Logout login_logout;
    CodeMaintenance codeMaintenance;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;

    public SM_REQN_1709(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * Verify that the application shall prevent task plan editing if prior tasks are incomplete based on task code parameters
     *
     */
    public void sM_REQN_1709() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        accessControl = new AccessControl(obj);
        codeMaintenance = new CodeMaintenance(obj);
        String currentDate;
        String ncType, userName;
        String Task1, Task2;

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Task Code");
        clickOnButton("Ok");
        clickOnTab("Task Code");
        codeMaintenance.selectRadioButtonInTaskCodeTab("Prevent Task Editing if Prior Tasks are incomplete at NC Status", "No Restriction");
        Task1 = nonConformance.getTextFromInputField("Task Code");
        clickOnTab("List");
        clickOnGridRow(nonConformance.divIDgridListContainer, "2");
        clickOnTab("Task Code");
        codeMaintenance.selectRadioButtonInTaskCodeTab("Prevent Task Editing if Prior Tasks are incomplete at NC Status", "Both");
        Task2 = nonConformance.getTextFromInputField("Task Code");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type",ncType,"ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required for this line item", false);
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required for this line item", false);
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required for this line item", true);
        clickOnButton("Task Planning");
        clickOnButton("Insert Tasks");
        filterGridColumn(nonConformance.divIDncTaskCodesGridContainer, "Task Code", Task2);
        clickOnGridRow(nonConformance.divIDncTaskCodesGridContainer, "",true);
        clickOnButton("Insert");
        clickOnButton("Insert Tasks");
        filterGridColumn(nonConformance.divIDncTaskCodesGridContainer, "Task Code", Task1);
        clickOnGridRow(nonConformance.divIDncTaskCodesGridContainer, "",true);
        clickOnButton("Insert");
        nonConformance.clickOnTaskPlanningOkButton();
        clickOnButton("Task Planning");
        filterGridColumn(nonConformance.divIDNCTaskPlanGrid, "Task Code", Task2);
        nonConformance.clickOnTaskPlanningGridFirstRowIcon("Assigned To");
        userName = getConfigProperty("UserName");
        currentDate = nonConformance.getCurrentDate("M/dd/yyyy");
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query", "findLoginIdQuery");
        clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Action Due", currentDate);
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Extended", currentDate);
        nonConformance.setValueIntoResultsField("Testing Result Comment");
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Task Complete", true);
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Inspection Complete", true);
        nonConformance.clickOnTaskPlanningOkButton();
        // Start: This steps are failing, as user can complete the Task2 even without completing the Task1
        nonConformance.iSSpecificPopUpMessageVisible("Some message should appear to restrict user from completing the Task2");
        nonConformance.clickInWarningMessageButton("Ok", "");
        // End: This steps are failing, as user can complete the Task2 even without completing the Task1
        clickOnButton("Task Planning");
        filterGridColumn(nonConformance.divIDNCTaskPlanGrid,"Task Code", Task1);
        nonConformance.clickOnTaskPlanningGridFirstRowIcon("Assigned To");
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query", "findLoginIdQuery");
        clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Action Due", currentDate);
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Extended", currentDate);
        nonConformance.setValueIntoResultsField("Testing Result Comment");
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Task Complete", true);
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Inspection Complete", true);
        nonConformance.clickOnTaskPlanningOkButton();
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");

        // Revert back Activation settings in NC Type Setup
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Task Code");
        clickOnButton("Ok");
        clickOnTab("List");
        filterGridColumn(nonConformance.divIDgridListContainer, "Task Code", Task2);
        clickOnGridRow(nonConformance.divIDgridListContainer, "", true);
        clickOnTab("Task Code");
        codeMaintenance.selectRadioButtonInTaskCodeTab("Prevent Task Editing if Prior Tasks are incomplete at NC Status", "No Restriction");

        if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
            this.testFailure = true;
        }

    }
}