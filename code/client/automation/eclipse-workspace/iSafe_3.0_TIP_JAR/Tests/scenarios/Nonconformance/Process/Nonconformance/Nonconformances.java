/***
 * [TQ-281][SM_REQN_1706] The Application shall provide the ability to filter the NC Task Plan rows using a NC Letter Filter field
 * [TQ-282][SM_REQN_1707] The Application will not allow a NC to processed from WCL to CLS if any Task Plan rows are not complete with all required completion flags checked.
 * [TQ-285][SM_REQN_1710] The application shall set the Task and Inspection checkboxes based on the task plan code
 * [TQ-299][SM_REQN_1713] The Application shall only allow edit of a NC if the NC is assigned to the currently logged in portal user
 * [TQ-298][SM_REQN_998] The Application shall always prompt to enter comment on reassign
 * [TQ-356][SQM_35371_0426] The Application shall not support the drag and drop admin UI layout for the NC Approvals tab
 * [TQ-376][SQM_35371_0435] The Application shall provide the ability to process and change the NC status to WA when the WA Waiting Approval status has been activated via the NC Type and it is the next status in the workflow
 * [TQ-377][SQM_35371_0436] The Application shall not provide the ability to change the NC status to WA if the WA Waiting Approval status has not been activated via the NC Type
 * [TQ-378][SQM_35371_0437] The Application shall change the NC status to WA only when the 'Process' function is selected and WA is the next activated status in the Workflow
 * [TQ-379][SQM_35371_0438] The Application shall not change the NC status to WA when the 'Process' function is selected and WA is the next activated status in the Workflow if all validations have not been satisfied for the current NC Status
 * [TQ-429][SQM_35371_0515] The Application shall not change the NC status from 'WA' to 'WCA' if the WCA status is activated in the NC type and the NC type parameter 'Move Cause / Corrective Action Status Between Approvals and Closure' is disabled
 * [TQ-406][SQM_35371_0469] The Application shall insert a NC Action History record for each 'Reassign' transaction
 * [TQ-436][SQM_35371_0523] The Application shall change the NC status from 'WA' to 'WCL' if the WCL Waiting Closure status is activated in the NC type.
 * [TQ-432][SQM_35371_0519] The Application shall not Reassign the NC when processing to the next status of 'WCA' if no NC Type Auto_Assign value are set for status WCA
 * [TQ-430][SQM_35371_0517] The Application shall not Reassign the NC when processing to the next activated status of 'WCA' if no NC Type WCA Auto_Assign value are set.
 * [TQ-407][SQM_35371_0470] The Application shall set the 'Before Status', 'After Status', 'After Resp', 'After Dept', 'Date of Action', 'Date of Previous Action', 'Action Delay Time', 'Action By', 'Revision', 'Has Comments' when inserting an Action History Record
 * [TQ-412][SQM_35371_0487] The Application shall set the N/A column value to (T)rue for the currently selected approval row when the user selects 'Yes' on the prompt
 * [TQ-289][SM_REQN_1711] The Application shall filter Nonconformance based on Security Group NC Type Relation "Allow ability to view"
 * [TQ-306][SM_REQN_1717] The Application shall use the work days calendar when determining the Date Next Escalation Due
 * [TQ-409][SQM_35371_0480] The Application shall not change the current NC Assigned to value based on an added user or sort order change
 * [TQ-307][SM_REQN_1718] The Application shall ignore Saturday and Sunday if the work days calendar is not established
 * [TQ-398][SQM_35371_0462] The Application shall use the work days calendar when determining the Date Next Escalation Due
 * [TQ-399][SQM_35371_0463] The Application shall ignore Saturday and Sunday if the work days calendar is not established
 * [TQ-408][SQM_35371_0479] The Application shall not allow a user to select the 'Sort Requirements' and change the order if their Menu Item Access Module Setup parameter 'Allow Requirements to be Added' is disabled
 * [TQ-437][SQM_35371_0524] The Application shall reassign the NC to the NC Type WCL Auto Assign value of 'Assignee', 'Author', 'Buyer', 'Planner', or the first 'Assigned to' in the Task Plan if any value is enabled and the next activated status is 'WCL'
 * [TQ-431][SQM_35371_0518] The Application shall reassign the NC to the NC Type WCA Auto Assign value of 'Assignee', 'Author', 'Buyer', 'Planner' and the next status is 'WCA'
 * [TQ-417][SQM_35371_0495] The Application Change Approval window shall include a 'User ID' and 'Password' fields.
 * [TQ-419][SQM_35371_0497] The Application shall allow the user to cancel the Change Approval window
 * [TQ-422][SQM_35371_0500] The Application shall allow the user to cancel the Change Approval window
 * [TQ-418][SQM_35371_0496] The Application shall validate the the User ID and Password are valid and match the current selected Login ID based Approval row and warn the user if they are not valid
 * [TQ-421][SQM_35371_0499] The Application shall validate the the User ID and Password are valid and match the current selected Login ID based Approval row and warn the user if they are not valid
 * [TQ-423][SQM_35371_0506] The Application shall reassign the NC to the first Approval row that has not been marked with a Date/Time Approved
 * [TQ-425][SQM_35371_0511] The Application shall automatically 'Process' the NC to the next activated status of either 'WCL', 'WCA' or 'CLS' when the final approval row is satisifed and no other approval rows are waiting approval
 * [TQ-426][SQM_35371_0512] The Application shall not 'Process' the NC to the next activated status of either 'WCL', 'WCA' or 'CLS' if open approval rows exist
 */
package scenarios.Nonconformance.Process.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.*;
import pages.Setup;
import iSAFE.GOR;

public class Nonconformances extends ApplicationKeywords {

    BaseClass obj;
    Nonconformance nonConformance;
    NC_Type_Setup ncTypeSetup;
    AccessControl accessControl;
    CodeMaintenance codeMaintenance;
    Administration administration;
    Setup setup;

    public Nonconformances(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * [TQ-281][SM_REQN_1706] Validate the ability to filter the NC Task Plan rows using a NC Letter Filter field
     */
    public void sM_REQN_1706() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        //TEST1: Filter the NC Task Plan rows using a NC Letter Filter field
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnAddLetterButton();
        selectDropDownValue("Predisposition", "", true);
        nonConformance.setValueInSpecificField("Quantity", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnAddLetterButton();
        selectDropDownValue("Predisposition", "", true);
        nonConformance.setValueInSpecificField("Quantity", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.clickOnNextLetterButton();
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.clickOnLastLetterButton();
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        nonConformance.selectLetterFromSelectDropdown("A", false);
        clickOnConfigurationButton("Ok","letterSelect");
        nonConformance.clickOnAddLetterButton();
        nonConformance.selectLetterFromSelectDropdown("B", false);
        clickOnConfigurationButton("Ok","letterSelect");
        nonConformance.clickOnAddLetterButton();
        nonConformance.selectLetterFromSelectDropdown("C", false);
        clickOnConfigurationButton("Ok","letterSelect");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WA");

        //Revert back "Detail Task Planning Required" checkbox
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-282][SM_REQN_1707] The Application will not allow a NC to processed from WCL to CLS if any Task Plan rows are not complete with all required completion flags checked.
     * [TQ-285][SM_REQN_1710] The application shall set the Task and Inspection checkboxes based on the task plan code
     */
    public void sM_REQN_1707() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        accessControl = new AccessControl(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        codeMaintenance = new CodeMaintenance(obj);
        String currentDate;
        String userName;
        String taskCodeName;

        //TEST1: Application will not allow a NC to processed from WCL to CLS when all task is not complete
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "NC", false, true);
        filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow to Mark Inspection Complete");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow to Mark Task Complete");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow to Unmark Task / Inspection Complete");

        clickOnTab("Security Group List");
        filterGridColumn("Security Group", "ENGINEER");
        accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow to Mark Inspection Complete");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow to Mark Task Complete");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow to Unmark Task / Inspection Complete");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type", "RI", "ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        //TEST1: "Task Complete", "Inspection Complete" or "Both" are enabled based on which of the Task Code's checkboxes were checked
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Task Code");
        clickOnTab("List");
        taskCodeName = codeMaintenance.getDispositionCodeListGridColumnValue("Task Code");
        codeMaintenance.clickOnTheTaskCodeGridItem(taskCodeName, false);
        clickOnTab("Task Code");
        codeMaintenance.selectRadioButtonInTaskCodeTab("Task Plan Type", "Both");
        logout();
        login();

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", true);
        clickOnTab("Discrepancy");
        clickOnButton("Task Planning");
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
        nonConformance.clickOnAccessControlButton("Ok", "NCTaskPlanParentId");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        nonConformance.ChangeStatus();
        nonConformance.iSSpecificPopUpMessageVisible("Can not Close NC. Please complete available task plans first.");
        nonConformance.clickInWarningMessageButton("Ok", "warningMessNcClose");

        //Revert back "Detail Task Planning Required" checkbox
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type", "RI", "ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure || accessControl.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-299][SM_REQN_1713] The Application shall only allow edit of a NC if the NC is assigned to the currently logged in portal user
     * [TQ-298][SM_REQN_998] The Application shall always prompt to enter comment on reassign
     */
    public void sM_REQN_1713() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String secondUsername;
        String secondUserpassword;
        String ncNumber;

        //TEST1: Verify edit of a NC if the NC is assigned to the currently logged in portal user
        //TEST1: Verify enter comment on reassign
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", retrieve("NC_Type"));
        nonConformance.clickOnNCListGridRowItem(retrieve("NC_Type"), false);
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("When Reassigning NC, Prompt User for Comment Input", true);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        ncNumber = nonConformance.GetStatus("NC Number");
        clickOnButton("Reassign");
        secondUsername = getConfigProperty("secondUsername");
        secondUserpassword = getConfigProperty("secondUserPassword");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", secondUsername, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        nonConformance.clickOnConfigurationButton("Ok", "reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        logout();
        login(secondUsername, secondUserpassword);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.selectQueryOption("NC Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(ncNumber);
        clickOnButton("Find");
        clickOnTab("Identification");
        nonConformance.enterLOT_QTY("2");
        clickOnConfigurationButton("Save", "ncPageContainer");

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }
    
    /***
     * [TQ-356][SQM_35371_0426] The Application shall not support the drag and drop admin UI layout for the NC Approvals tab
     * 
     */
    public void sM_REQ_35371_0426() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        // Verify that the Application shall not support the drag and drop admin UI layout for the NC Approvals tab
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        waitTime(5);
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", "admin", true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        waitForLoadingSpinner();
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        assertEquals(nonConformance.getNcStatus(), "WA", "Status has not been processed to WA.");
        clickOnButton("Add Requirement");
        nonConformance.setValueInSpecificField("Login ID", "sumit", true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        waitForLoadingSpinner();
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.dragAndDropApprovalsGridRow("1", "2");      
        

        if (nonConformance.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
    
    /***
     * [TQ-376][SQM_35371_0435] The Application shall provide the ability to process and change the NC status to WA when the WA Waiting Approval status has been activated via the NC Type and it is the next status in the workflow
     * [TQ-377][SQM_35371_0436] The Application shall not provide the ability to change the NC status to WA if the WA Waiting Approval status has not been activated via the NC Type
     * [TQ-378][SQM_35371_0437] The Application shall change the NC status to WA only when the 'Process' function is selected and WA is the next activated status in the Workflow
     * [TQ-379][SQM_35371_0438] The Application shall not change the NC status to WA when the 'Process' function is selected and WA is the next activated status in the Workflow if all validations have not been satisfied for the current NC Status
     * 
     */
    public void sM_REQ_35371_0435() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        nonConformance.ChangeStatus();
        nonConformance.clickInWarningMessageButton("Ok", "warningMessNcDiscrep");

        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", "admin", true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        waitForLoadingSpinner();
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        assertEquals(nonConformance.getNcStatus(), "WA", "Status has not been processed to WA.");
        
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", false);
        
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();		
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        assertEquals(nonConformance.getNcStatus(), "CLS", "Status has not been processed to CLS.");
        
        /* Revert back Activation settings in NC Type Setup */
        reLogin();
        clickOnSideTab("Nonconformance"); 
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        
        if (nonConformance.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-380][SQM_35371_0439] The Application shall bypass the NC status of WA when the 'Process' function is selected and WA is the next activated status in the Workflow when no NC Approval relation exists for the 'Disposition Code' and the NC Type Parameter
     * [TQ-381][SQM_35371_0440] The Application shall not bypass the NC status of WA when the 'Process' function is selected and WA is the next activated status in the Workflow when no NC Approval relation exists for the 'Disposition Code' and the NC Type Parameter
     * 
     */
    public void sM_REQ_35371_0439() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("ncTypeListGridContainer", "NC Type", "RI");
        clickOnGridRow("ncTypeListGridContainer", "RI", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();		
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        assertEquals(nonConformance.getNcStatus(), "WCL", "Status has not been processed to WCL.");
        
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("ncTypeListGridContainer", "NC Type", "RI");
        clickOnGridRow("ncTypeListGridContainer", "RI", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();		
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", "admin", true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        waitForLoadingSpinner();
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        assertEquals(nonConformance.getNcStatus(), "WA", "Status has not been processed to WA.");
        
        if (nonConformance.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-429][SQM_35371_0515] The Application shall not change the NC status from 'WA' to 'WCA' if the WCA status is activated in the NC type and the NC type parameter 'Move Cause / Corrective Action Status Between Approvals and Closure' is disabled
     */
    public void sM_SQM_35371_0515() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncType;

        // Verify NC status from 'WA' to 'WCA' is not changing if the WCA status is activated in the NC type and the NC type parameter 'Move Cause / Corrective Action Status Between Approvals and Closure' is disabled
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Move Cause / Corrective Action Status Between Approvals and Closure", false);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        nonConformance.isButtonDisabled("Reverse");

        if (nonConformance.testFailure || ncTypeSetup.testFailure ||obj.testFailure) {
            this.testFailure = true;
        }
    }
    
    /***
     * [TQ-384][SQM_35371_0446] The Application shall use the 'Location Code' value on the NC Identification tab to load any Location Code specific approval rows if the NC Type 'Enable 'Additional' NC Type to Approval Relations Location Code' is enabled
     * [TQ-385][SQM_35371_0447] The Application shall not use the 'Location Code' value on the NC Identification tab to load any Location Code specific approval rows if the NC Type 'Enable Additional NC Type to Approval Relations Location Code' is disabled
     */
    public void sM_SQM_35371_0446() {
    	obj.driver = driver;
    	ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("ncTypeListGridContainer", "NC Type", "RI");
        clickOnGridRow("ncTypeListGridContainer", "RI", false);
        clickOnTab("Approval Group");
        ncTypeSetup.verifySelectDeselectCheckboxWithHandlingPopUpMessage("Activate Additional NC Type to Approval Relation by Location Code", true, "No", "activateApprovalRelationCheckedModal");
        ncTypeSetup.verifySelectDeselectCheckboxWithHandlingPopUpMessage("Activate Additional NC Type to Approval Relation by Location Code", true, "Yes", "activateApprovalRelationCheckedModal");
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        ncTypeSetup.typeInputLabel("Location Code", "StandardView", "INDIUM");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        clickOnButton("Process");
        clickOnConfigurationButton("Ok", "loginIdModal");
        assertEquals(nonConformance.getGridColumnValue("ncApprovalsGridContainer", "Responsible for Approval"), "INDIUM", "Responsible for Approval column value should be Visible");

	    clickOnSideTab("Nonconformance");
	    clickOnAccessControlTab(GOR.ncTypeSubMenu);
	    filterGridColumn("ncTypeListGridContainer", "NC Type", "RI");
	    clickOnGridRow("ncTypeListGridContainer", "RI", false);
	    clickOnTab("Approval Group");
        ncTypeSetup.verifySelectDeselectCheckboxWithHandlingPopUpMessage("Activate Additional NC Type to Approval Relation by Location Code", false, "No", "activateApprovalRelationUncheckedModal");
        ncTypeSetup.verifySelectDeselectCheckboxWithHandlingPopUpMessage("Activate Additional NC Type to Approval Relation by Location Code", false, "Yes", "activateApprovalRelationUncheckedModal");
	    clickOnConfigurationButton("Save","pageContent");
	    
	    clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        ncTypeSetup.typeInputLabel("Location Code", "StandardView", "INDIUM");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "RR - Remove and Replace", false);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", "admin", true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        waitForLoadingSpinner();
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
    }

    /***
     * [TQ-406][SQM_35371_0469] The Application shall insert a NC Action History record for each 'Reassign' transaction
     * [TQ-407][SQM_35371_0470] The Application shall set the 'Before Status', 'After Status', 'After Resp', 'After Dept', 'Date of Action', 'Date of Previous Action', 'Action Delay Time', 'Action By', 'Revision', 'Has Comments' when inserting an Action History Record
     */
    public void sQM_35371_0469() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncType = retrieve("NC_Type");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type",ncType,"ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Reassign");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", getConfigProperty("UserName"), true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        nonConformance.clickOnConfigurationButton("Ok", "reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        clickOnTab("Action History");
        /*Start: [TQ-406][SQM_35371_0469]*/
        assertEquals(getGridColumnValue("ncActionHistoryGridContainer", "Status After"),"WA","Action History grid Status After column value should be WA");
        assertEquals(getGridColumnValue("ncActionHistoryGridContainer", "After Resp"),getConfigProperty("UserName"),"Action History grid After Resp column value should be "+getConfigProperty("UserName"));
        /*End: [TQ-406][SQM_35371_0469]*/
        /*Start: [TQ-407][SQM_35371_0470]*/
        assertEquals(getGridColumnValue("ncActionHistoryGridContainer", "Status Before"),"WD","Action History grid Status Before column value should be WD");
        assertEquals(getGridColumnValue("ncActionHistoryGridContainer", "After Dept"),"","Action History grid After Dept column value should be empty");
        assertNotEquals(getGridColumnValue("ncActionHistoryGridContainer", "Date of Action"),"","Action History grid Date of Action column value should not be empty");
        assertNotEquals(getGridColumnValue("ncActionHistoryGridContainer", "Prev Action Date"),"","Action History grid Prev Action Date column value should not be empty");
        assertNotEquals(getGridColumnValue("ncActionHistoryGridContainer", "Action Delay Time"),"","Action History grid Action Delay Time column value should not be empty");
        assertNotEquals(getGridColumnValue("ncActionHistoryGridContainer", "Action By"),"","Action History grid Action By column value should not be empty");
        assertNotEquals(getGridColumnValue("ncActionHistoryGridContainer", "Revision"),"","Action History grid Revision column value should not be empty");
        assertEquals(getGridColumnValue("ncActionHistoryGridContainer", "Has Comments"),"","Action History grid Has Comments column value should be empty");
        /*End: [TQ-407][SQM_35371_0470]*/

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-436][SQM_35371_0523] The Application shall change the NC status from 'WA' to 'WCL' if the WCL Waiting Closure status is activated in the NC type.
     * [TQ-432][SQM_35371_0519] The Application shall not Reassign the NC when processing to the next status of 'WCA' if no NC Type Auto_Assign value are set for status WCA
     * [TQ-430][SQM_35371_0517] The Application shall not Reassign the NC when processing to the next activated status of 'WCA' if no NC Type WCA Auto_Assign value are set.
     */
    public void sM_REQN_35371_0523() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String userName;
        String ncType;
        String WCLassignee;
        String assignedTo;

        // Start: [TQ-436][SQM_35371_0523]
        // Start: [TQ-432][SQM_35371_0519]
        // Start: [TQ-430][SQM_35371_0517]
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);

        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnTab("Auto Assign");
        WCLassignee = nonConformance.getTextFromInputField("WCL", true);
        nonConformance.clearSpecificInputField("WCL", true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        // End: [TQ-436][SQM_35371_0523]
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "Actual value and expected value are not equal");
        // End: [TQ-432][SQM_35371_0519]
        // End: [TQ-430][SQM_35371_0517]

        //Revert back WCL Assginee
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        clickOnTab("Auto Assign");
        nonConformance.setValueInSpecificField("WCL", WCLassignee, true);
        clickOnConfigurationButton("Save","pageContent");
        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-412][SQM_35371_0487] The Application shall set the N/A column value to (T)rue for the currently selected approval row when the user selects 'Yes' on the prompt
     * [TQ-415][SQM_35371_0490] The Application shall reassign the NC to the first Approval row that has not been marked with a Date/Time Approved
     * [TQ-416][SQM_35371_0494] The Application shall prompt the user with a 'Change Approval' window with the message 'You have not been authorized to mark approvals fo this Login ID / Group. Mark as another user?'
     * [TQ-417][SQM_35371_0495] The Application Change Approval window shall include a 'User ID' and 'Password' fields.
     * [TQ-419][SQM_35371_0497] The Application shall allow the user to cancel the Change Approval window
     * [TQ-422][SQM_35371_0500] The Application shall allow the user to cancel the Change Approval window
     * [TQ-418][SQM_35371_0496] The Application shall validate the the User ID and Password are valid and match the current selected Login ID based Approval row and warn the user if they are not valid
     * [TQ-418][SQM_35371_0496] The Application shall validate the the User ID and Password are valid and match the current selected Login ID based Approval row and warn the user if they are not valid
     * [TQ-421][SQM_35371_0499] The Application shall validate the the User ID and Password are valid and match the current selected Login ID based Approval row and warn the user if they are not valid
     */
    public void sQM_35371_0487() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        accessControl = new AccessControl(obj);
        setup = new Setup(obj);
        String ncType = retrieve("NC_Type");

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "NC", false, true);
        filterGridColumn("Security Group", "SUPERUSER");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow Approval Override to Mark as Not Applicable");

        clickOnTab("Security Group List");
        filterGridColumn("Security Group", "ENGINEER");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow Approval Override to Mark as Not Applicable");

        logout();
        login();

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("secondUsername"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        nonConformance.verifymarkApprovalModelDisplayed();
        setup.verifyLabelExists("You have not been authorized to mark approvals for this Login ID / Group. Mark as another user?");
        nonConformance.isUsernameFieldVisibleInChangeApprovalPopup();
        nonConformance.isPasswordFieldVisibleInChangeApprovalPopup();
        nonConformance.clickInWarningMessageButton("Ok", "changeApprovalModel");
        nonConformance.iSSpecificPopUpMessageVisible("Please enter a valid login and Password combination before continuing.");
        nonConformance.clickInWarningMessageButton("Ok",null);
        nonConformance.clickInWarningMessageButton("Cancel", "changeApprovalModel");
        clickOnButton("Mark Not Applicable");
        nonConformance.clickInWarningMessageButton("Yes", "infoMess");
        clickOnTab("Approvals");
        assertEquals(getGridColumnValue("ncApprovalsGridContainer", "Approval Status"), "N/A", "Requirements grid Approval Status column should be change to N/A");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
    
    /***
     * [TQ-383][SQM_35371_0443] The Application shall set the 'Revision' to match the current NC Revision on each insert
     * [TQ-387][SQM_35371_0449] The Application shall prompt the user to select a LoginID/Approval Group when the 'Process' function is selected and WA is the next activated status in the Workflow when no NC Approval relation exists for the 'Disposition Code'
     * 
     */
    public void sM_SQM_35371_0443() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("ncTypeListGridContainer", "NC Type", "RI");
        clickOnGridRow("ncTypeListGridContainer", "RI", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("CLS");
        clickOnTab("Discrepancy");
        clickOnButton("Reverse");
        nonConformance.reversedCommentMsg("Testing to reverse to status NEW");
        nonConformance.verifyNcStatus("NEW");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");

        if (nonConformance.testFailure || ncTypeSetup.testFailure ||obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-289][SM_REQN_1711] The Application shall filter Nonconformance based on Security Group NC Type Relation "Allow ability to view"
     */
    public void sM_REQN_1711() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        accessControl = new AccessControl(obj);
        administration = new Administration(obj);
        String ncType = retrieve("NC_Type");

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Security Group");
        nonConformance.setValueInSpecificField("Security Group","SUPERUSER");
        clickOnButton("Ok");
        clickOnTab("NC Type Relation");
        selectDropDownValue("Type Access", "D", false);
        clickOnConfigurationButton("New","tab_secGrpToNcType");
        selectDropdownValueIntoGridColumnFirstRow("gridListContainer","NC Type", ncType);
        selectDeselectGridColumnFirstRowCheckbox("gridListContainer","Allow Ability To View", true);
        clickOnConfigurationButton("Save","tab_secGrpToNcType");
        clickOnConfigurationButton("Save","pageContent");

        clickOnTab("Query");
        nonConformance.setValueInSpecificField("Security Group","ENGINEER");
        clickOnButton("Ok");
        clickOnTab("NC Type Relation");
        selectDropDownValue("Type Access", "D", false);
        clickOnConfigurationButton("New","tab_secGrpToNcType");
        selectDropdownValueIntoGridColumnFirstRow("gridListContainer","NC Type", ncType);
        selectDeselectGridColumnFirstRowCheckbox("gridListContainer","Allow Ability To View", true);
        clickOnConfigurationButton("Save","tab_secGrpToNcType");
        clickOnConfigurationButton("Save","pageContent");

        logout();
        login();

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        clickOnConfigurationButton("New", "ncPageContainer");
        filterGridColumn("ncTypeListGridContainer", "NC Type", ncType);
        assertEquals(nonConformance.verifyGridIsEmpty(nonConformance.divIDNCTypeListGrid), true, "Expected NC Type List Grid is not empty");

        /* Revert back*/
        reLogin();
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Security Group");
        nonConformance.setValueInSpecificField("Security Group","SUPERUSER");
        clickOnButton("Ok");
        clickOnTab("NC Type Relation");
        selectDropDownValue("Type Access", "A", false);
        filterGridColumn("tab_secGrpToNcType", "Description", "Receiving Inspection Nonconformance");
        nonConformance.clickOnGridFirstRow("tab_secGrpToNcType");
        clickOnConfigurationButton("Delete","tab_secGrpToNcType");
        administration.clickonDeletePopupButton("Delete Record","Yes");

        clickOnTab("Query");
        nonConformance.setValueInSpecificField("Security Group","ENGINEER");
        clickOnButton("Ok");
        clickOnTab("NC Type Relation");
        selectDropDownValue("Type Access", "D", false);
        filterGridColumn("tab_secGrpToNcType", "Description", "Receiving Inspection Nonconformance");
        nonConformance.clickOnGridFirstRow("tab_secGrpToNcType");
        clickOnConfigurationButton("Delete","tab_secGrpToNcType");
        administration.clickonDeletePopupButton("Delete Record","Yes");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-306][SM_REQN_1717] The Application shall use the work days calendar when determining the Date Next Escalation Due
     */
    public void sM_REQN_1717() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        accessControl = new AccessControl(obj);
        String ncType = retrieve("NC_Type");
        String ncNumber;
        String expectedDate;
        String[] nonWorkingDays = {"Friday", "Saturday"};

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Work Day");
        clickOnConfigurationButton("New","pageContent");
        accessControl.setValueIntoAddCalendarFromTextfield(getCurrentDate("MM/dd/yyyy"));
        accessControl.setValueIntoAddCalendarToTextfield(getFutureDate(30, "MM/dd/yyyy"));
        nonConformance.verifySelectDeselectCheckbox("Sunday", true);
        nonConformance.verifySelectDeselectCheckbox("Monday", true);
        nonConformance.verifySelectDeselectCheckbox("Tuesday", true);
        nonConformance.verifySelectDeselectCheckbox("Wednesday", true);
        nonConformance.verifySelectDeselectCheckbox("Thursday", true);
        nonConformance.verifySelectDeselectCheckbox("Friday", false);
        nonConformance.verifySelectDeselectCheckbox("Saturday", false);

        clickOnAccessControlButton("Ok","addRange");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Escalation", "SPR", "7");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "SPR", "7");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        clickOnTab("Result", false);
        expectedDate = getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 7, "yyyy-MM-dd", nonWorkingDays);
        assertEquals(nonConformance.getTextFromInputField("Date Next Escalation Due"), expectedDate, "Date Next Escalation Due field value is not selected as expected");

        /* Revert back NC Type Setup settings */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "SPR");
        nonConformance.setZeroInEscalationTabSpecificInputField("Escalation", "SPR");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Work Day");
        accessControl.setValueIntoSearchCalendarFromTextfield(getCurrentDate("MM/dd/yyyy"));
        clickOnAccessControlButton("Query","tab_identification");
        accessControl.deleteExistingCalendars();

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-307][SM_REQN_1718] The Application shall ignore Saturday and Sunday if the work days calendar is not established
     */
    public void sM_REQN_1718() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        accessControl = new AccessControl(obj);
        String ncType = retrieve("NC_Type");
        String ncNumber;
        String expectedDate;
        String[] nonWorkingDays = {"Saturday", "Sunday"};

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Work Day");
        accessControl.setValueIntoSearchCalendarFromTextfield(getCurrentDate("MM/dd/yyyy"));
        clickOnAccessControlButton("Query","tab_identification");
        accessControl.deleteExistingCalendars();

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Escalation", "SPR", "7");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "SPR", "7");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        clickOnTab("Result", false);
        expectedDate = getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 7, "yyyy-MM-dd", nonWorkingDays);
        assertEquals(nonConformance.getTextFromInputField("Date Next Escalation Due"), expectedDate, "Date Next Escalation Due field value is not selected as expected");

        /* Revert back NC Type Setup settings */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "SPR");
        nonConformance.setZeroInEscalationTabSpecificInputField("Escalation", "SPR");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-409][SQM_35371_0480] The Application shall not change the current NC Assigned to value based on an added user or sort order change
     */
    public void sQM_35371_0480() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        accessControl = new AccessControl(obj);
        String ncType = retrieve("NC_Type");
        String assignedTo;
        String userName;

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.selectDropdownMenuItemAccessValue("NC");
        filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.verifyAccessControlSetupFormisDisplayed("Nonconformance Setup");
        accessControl.verifyCheckboxStatusTrueInMenuItemAccess("Allow Requirements to be Added");

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.selectDropdownMenuItemAccessValue("NC");
        filterGridColumn("Security Group", "ENGINEER");
        accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.verifyAccessControlSetupFormisDisplayed("Nonconformance Setup");
        accessControl.verifyCheckboxStatusTrueInMenuItemAccess("Allow Requirements to be Added");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        assignedTo = nonConformance.GetStatus("Assigned To");
        userName = getGridColumnValue("ncApprovalsGridContainer", "Responsible for Approval");
        assertEquals(userName, assignedTo, "'Assigned To:' "+ assignedTo + "value is same as expected one: '"+userName+"'");

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-444][SQM_35371_0531] The Application shall change the NC status from 'WA' to 'CLS' if no status is activated in the NC type after WA
     * [TQ-445][SQM_35371_0532] The Application shall change the NC status from 'WA' to 'CLS' if the WCA status is activated in the NC type and the NC type parameter 'Move Cause / Corrective Action Status Between Approvals and Closure' is disabled
     * 
     */
    public void sM_SQM_35371_0531() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("ncTypeListGridContainer", "NC Type", "RI");
        clickOnGridRow("ncTypeListGridContainer", "RI", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", false);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        assertEquals(nonConformance.getNcStatus(), "WA", "Status has not been processed to WA.");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        assertEquals(nonConformance.getNcStatus(), "CLS", "Status has not been processed to CLS.");
        
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("ncTypeListGridContainer", "NC Type", "RI");
        clickOnGridRow("ncTypeListGridContainer", "RI", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Move Cause / Corrective Action Status Between Approvals and Closure", false);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        assertEquals(nonConformance.getNcStatus(), "WA", "Status has not been processed to WA.");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        nonConformance.ChangeStatus();
        assertEquals(nonConformance.getNcStatus(), "CLS", "Status has not been processed to CLS.");
        
        //Revert back
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("ncTypeListGridContainer", "NC Type", "RI");
        clickOnGridRow("ncTypeListGridContainer", "RI", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        if (nonConformance.testFailure || ncTypeSetup.testFailure ||obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-398][SQM_35371_0462] The Application shall use the work days calendar when determining the Date Next Escalation Due
     */
    public void sQM_35371_0462() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        accessControl = new AccessControl(obj);
        String ncType = retrieve("NC_Type");
        String ncNumber;
        String expectedDate;
        String[] nonWorkingDays = {"Saturday", "Sunday"};

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Work Day");
        clickOnConfigurationButton("New","pageContent");
        accessControl.setValueIntoAddCalendarFromTextfield(getCurrentDate("MM/dd/yyyy"));
        accessControl.setValueIntoAddCalendarToTextfield(getFutureDate(30, "MM/dd/yyyy"));
        nonConformance.verifySelectDeselectCheckbox("Sunday", false);
        nonConformance.verifySelectDeselectCheckbox("Monday", true);
        nonConformance.verifySelectDeselectCheckbox("Tuesday", true);
        nonConformance.verifySelectDeselectCheckbox("Wednesday", true);
        nonConformance.verifySelectDeselectCheckbox("Thursday", true);
        nonConformance.verifySelectDeselectCheckbox("Friday", true);
        nonConformance.verifySelectDeselectCheckbox("Saturday", false);

        clickOnAccessControlButton("Ok","addRange");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WA", "1");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        clickOnTab("Result", false);
        expectedDate = getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "yyyy-MM-dd", nonWorkingDays);
        assertEquals(nonConformance.getTextFromInputField("Date Next Escalation Due"), expectedDate, "Date Next Escalation Due field value is not selected as expected");

        /* Revert back NC Type Setup settings */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WA");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Work Day");
        accessControl.setValueIntoSearchCalendarFromTextfield(getCurrentDate("MM/dd/yyyy"));
        clickOnAccessControlButton("Query","tab_identification");
        accessControl.deleteExistingCalendars();

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-399][SQM_35371_0463] The Application shall ignore Saturday and Sunday if the work days calendar is not established
     */
    public void sQM_35371_0463() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        accessControl = new AccessControl(obj);
        String ncType = retrieve("NC_Type");
        String ncNumber;
        String expectedDate;
        String[] nonWorkingDays = {"Saturday", "Sunday"};

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Work Day");
        accessControl.setValueIntoSearchCalendarFromTextfield(getCurrentDate("MM/dd/yyyy"));
        clickOnAccessControlButton("Query","tab_identification");
        accessControl.deleteExistingCalendars();

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WA", "1");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        clickOnTab("Result", false);
        expectedDate = getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "yyyy-MM-dd", nonWorkingDays);
        assertEquals(nonConformance.getTextFromInputField("Date Next Escalation Due"), expectedDate, "Date Next Escalation Due field value is not selected as expected");

        /* Revert back NC Type Setup settings */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type", ncType,"ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WA");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-408][SQM_35371_0479] The Application shall not allow a user to select the 'Sort Requirements' and change the order if their Menu Item Access Module Setup parameter 'Allow Requirements to be Added' is disabled
     */
    public void sQM_35371_0479() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        accessControl = new AccessControl(obj);
        setup = new Setup(obj);
        administration = new Administration(obj);
        String ncType = retrieve("NC_Type");
        String previousColumnValue;

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "NC", false, true);
        filterGridColumn("Security Group", "SUPERUSER");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.deselectNCSetupModalCheckbox("Allow Requirements to be Added");

        clickOnTab("Security Group List");
        filterGridColumn("Security Group", "ENGINEER");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.deselectNCSetupModalCheckbox("Allow Requirements to be Added");

        reLogin();

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "NC", false, true);
        filterGridColumn("Security Group", "SUPERUSER");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow Requirements to be Added");

        clickOnTab("Security Group List");
        filterGridColumn("Security Group", "ENGINEER");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow Requirements to be Added");

        reLogin();

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Add Requirement");
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("secondUsername"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        previousColumnValue = getGridColumnValue("ncApprovalsGridContainer", "Responsible for Approval");
        clickOnGridColumnHeader("ncApprovalsGridContainer","Responsible for Approval");
        assertNotEquals(getGridColumnValue("ncApprovalsGridContainer", "Responsible for Approval"), previousColumnValue, "Requirements grid should be sorted");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
    
    /***
     * [TQ-442][SQM_35371_0529] The Application shall auto_allocate all Serial Numbers when processing to WCL if the NC Type parameter 'Auto_Allocate all Serial Numbers when Procesing to WCL is enabled
     * [TQ-443][SQM_35371_0530] The Application shall not allocate Serial Numbers when processing to WCL if the NC Type parameter 'Auto_Allocate all Serial Numbers when Procesing to WCL is disabled
     * [TQ-446][SQM_35371_0533] The Application shall not Reassign the NC when auto processing from 'WA' to 'CLS'
     * 
     */
    public void sM_SQM_35371_0529() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("ncTypeListGridContainer", "NC Type", "RI");
        clickOnGridRow("ncTypeListGridContainer", "RI", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", false);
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
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        assertEquals(nonConformance.getNcStatus(), "WA", "Status has not been processed to WA.");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        assertEquals(nonConformance.getNcStatus(), "WCL", "Status has not been processed to WCL.");
        assertEquals(nonConformance.getTextFromInputField("Physical Quantity"), "7","Serial Numbers are not auto allocated on WCL Status");
        
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("ncTypeListGridContainer", "NC Type", "RI");
        clickOnGridRow("ncTypeListGridContainer", "RI", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Auto-Allocate all Serial Numbers when Processing to WCL", false);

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
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        assertEquals(nonConformance.getNcStatus(), "WA", "Status has not been processed to WA.");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        assertEquals(nonConformance.getNcStatus(), "WCL", "Status has not been processed to WCL.");
        assertNotEquals(nonConformance.getTextFromInputField("Physical Quantity"), "7","Serial Numbers are auto allocated on WCL Status");
        
        nonConformance.allocateAllUnassignedSerialNumber();
        nonConformance.ChangeStatus();
        assertEquals(nonConformance.getNcStatus(), "CLS", "Status has not been processed to CLS.");
        nonConformance.verifyButtonisDisabled("Reassign", "ncPageContainer");
        
        //Revert back
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("ncTypeListGridContainer", "NC Type", "RI");
        clickOnGridRow("ncTypeListGridContainer", "RI", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        if (nonConformance.testFailure || ncTypeSetup.testFailure ||obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-437][SQM_35371_0524] The Application shall reassign the NC to the NC Type WCL Auto Assign value of 'Assignee', 'Author', 'Buyer', 'Planner', or the first 'Assigned to' in the Task Plan if any value is enabled and the next activated status is 'WCL'
     * [TQ-431][SQM_35371_0518] The Application shall reassign the NC to the NC Type WCA Auto Assign value of 'Assignee', 'Author', 'Buyer', 'Planner' and the next status is 'WCA'
     * [TQ-388][SQM_35371_0450] The Application shall 'Reassign' the NC to the NC Type Auto_Assign enabled value of 'Author', 'Buyer', or 'Planner'
     * 
     */
    public void sQM_35371_0524() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String userName;
        String ncType;
        String WCLassignee;
        String WCAassignee;
        String assignedTo;

        // Start: [TQ-437][SQM_35371_0524]
        // Start: [TQ-431][SQM_35371_0518]
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);

        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnTab("Auto Assign");
        userName = getConfigProperty("UserName");
        WCLassignee = nonConformance.getTextFromInputField("WCL", true);
        WCAassignee = nonConformance.getTextFromInputField("WCA", true);
        nonConformance.setValueInSpecificField("WCL", userName, true);
        nonConformance.setValueInSpecificField("WCA", userName, true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "Actual value and expected value are not equal");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "Actual value and expected value are not equal");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);

        clickOnTab("Activation");
        clickOnTab("Auto Assign");
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WCA", true);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WA", true);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WCL", true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "Actual value and expected value are not equal");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "Actual value and expected value are not equal");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "Actual value and expected value are not equal");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);

        clickOnTab("Activation");
        clickOnTab("Auto Assign");
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WCA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WCL", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Buyer", "WCA", true);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Buyer", "WA", true);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Buyer", "WCL", true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        nonConformance.setValueInSpecificField("Buyer", userName);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "Actual value and expected value are not equal");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "Actual value and expected value are not equal");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "Actual value and expected value are not equal");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);

        clickOnTab("Activation");
        clickOnTab("Auto Assign");
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Buyer", "WCA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Buyer", "WA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Buyer", "WCL", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Planner", "WCA", true);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Planner", "WA", true);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Planner", "WCL", true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        nonConformance.setValueInSpecificField("Planner", userName);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "Actual value and expected value are not equal");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "Actual value and expected value are not equal");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "Actual value and expected value are not equal");
        // End: [TQ-437][SQM_35371_0524]
        // End: [TQ-431][SQM_35371_0518]

        //Revert back part
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnTab("Auto Assign");
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WCA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WCL", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Buyer", "WCA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Buyer", "WA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Buyer", "WCL", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Planner", "WCA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Planner", "WA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Planner", "WCL", false);

        nonConformance.setValueInSpecificField("WCL", WCLassignee, true);
        nonConformance.setValueInSpecificField("WCA", WCAassignee, true);
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-423][SQM_35371_0506] The Application shall reassign the NC to the first Approval row that has not been marked with a Date/Time Approved
     * [TQ-425][SQM_35371_0511] The Application shall automatically 'Process' the NC to the next activated status of either 'WCL', 'WCA' or 'CLS' when the final approval row is satisifed and no other approval rows are waiting approval
     * [TQ-426][SQM_35371_0512] The Application shall not 'Process' the NC to the next activated status of either 'WCL', 'WCA' or 'CLS' if open approval rows exist
     */
    public void sMQ_35371_0506() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncType;

        //TEST1: 'Next Escalation Date' when the required Task and Inspection check boxes are satisficed on the currently selected Task Plan Row
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type",ncType,"ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        String UserName = getConfigProperty("UserName");
        if (!nonConformance.iSSpecficPopUpDisplayed("Select Login Id to assign")){
            nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
            clickOnConfigurationButton("Query","findAssigneeQuery");
            clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        }else{
            nonConformance.clickOnConfigurationButton("Ok", "loginIdModal");
        }
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Add Requirement");
        String secondUsername = getConfigProperty("secondUsername");
        String secondUserPassword = getConfigProperty("secondUserPassword");
        nonConformance.setValueInSpecificField("Login ID", secondUsername, true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        clickOnButton("Mark As Approved");
        nonConformance.setChangeApproval(secondUsername, secondUserPassword);
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WA");
        // Note: This test case is failing due to next requirement which is not yet approved is not highlighting.
        nonConformance.iSExpectedRowSelectedInApprovalsGrid("2");
        nonConformance.clickOnNCApprovalsGridRowItem(UserName, false);
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-427][SQM_35371_0513] The Application shall evaluate to see all approval rows are satisifed with a 'Date/Time Approved value to move the NC status to the next activated status
     */
    public void sMQ_35371_0513() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncType;

        //TEST1: Verify all approval rows are satisifed with a 'Date/Time Approved value to move the NC status to the next activated status
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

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
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        nonConformance.clickInWarningMessageButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        String UserName = getConfigProperty("UserName");
        if (nonConformance.iSSpecficPopUpDisplayed("View Person/Approval Group", nonConformance.divIDfindAssigneeModel, true) == true){
            nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
            nonConformance.clickInWarningMessageButton("Query","findAssigneeQuery");
            nonConformance.clickInWarningMessageButton("Ok", "findAssigneeQueryResult");
        }
        if(nonConformance.iSSpecficPopUpDisplayed("Select Login Id to assign", nonConformance.divIDloginIdModal, true)== true){
            nonConformance.clickInWarningMessageButton("Ok", nonConformance.divIDloginIdModal);
        }
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Add Requirement");
        String secondUsername = getConfigProperty("secondUsername");
        String secondUserPassword = getConfigProperty("secondUserPassword");
        nonConformance.setValueInSpecificField("Login ID", secondUsername, true);
        nonConformance.clickInWarningMessageButton("Query","findAssigneeQuery");
        nonConformance.clickInWarningMessageButton("Ok", "findAssigneeQueryResult");
        clickOnButton("Mark As Approved");
        nonConformance.setChangeApproval(secondUsername, secondUserPassword);
        clickOnConfigurationButton("Yes", "markAsApproval");
        if(nonConformance.iSSpecficPopUpDisplayed("Select Login Id to assign", nonConformance.divIDforceLoginIdModal, true)== true){
            nonConformance.clickOnLoginIDToAssignGridRowItem("", true);
            nonConformance.clickInWarningMessageButton("Ok", nonConformance.divIDforceLoginIdModal);
        }
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WA");
        nonConformance.clickOnNCApprovalsGridRowItem("2");
        clickOnButton("Mark As Approved");
        nonConformance.clickInWarningMessageButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        clickOnTab("Approvals", false);
        assertNotEquals(nonConformance.getColumnValueFromApprovalsGrid("Transation Completed"), "", "Transation Completed date value is empty For '"+nonConformance.getColumnValueFromApprovalsGrid("Transation Completed")+"' Responsible for Approval");
        nonConformance.sortApprovalsGridColumn("Responsible for Approval", "ascending");
        assertNotEquals(nonConformance.getColumnValueFromApprovalsGrid("Transation Completed"), "", "Transation Completed date value is empty For '"+nonConformance.getColumnValueFromApprovalsGrid("Transation Completed")+"' Responsible for Approval");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
