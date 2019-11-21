package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import iSAFE.GOR;

public class SanityTestSuite extends ApplicationKeywords {

    private BaseClass obj;

    public SanityTestSuite(BaseClass obj){
        super(obj);
        this.obj = obj;
    }

    public void sanityTest(){
        obj.driver = driver;
        Nonconformance nonConformance = new Nonconformance(obj);
        AccessControl accessControl = new AccessControl(obj);
        String[] securityGroupList;

        /* Start: Access Control Menu*/
        /* Start: Login Id Submenu*/
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Login Id");
        nonConformance.setValueInSpecificField("Login Id", getConfigProperty("UserName"));
        nonConformance.clickOnAccessControlButton("Ok","reporting");
        isSpecificColumnPresent("accessControlLoginIdListGridContainer","Login Id");
        clickOnTab("Logins");
        assertEquals(nonConformance.isSpecificInputFieldVisible("First Name", 1, true),true,"First Name input field is not visible");
        clickOnTab("Current Business Unit");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Business Unit Comments", 1),true,"Business Unit Comments input field is not visible");
        clickOnTab("Supplier Access");
        isSpecificColumnPresent("loginIdSupplierAccessGridContainer","Supplier");
        clickOnTab("Project Access");
        isSpecificColumnPresent("loginIdSupplierAccessGridContainer","Project");
        clickOnTab("Security Group List");
        isSpecificColumnPresent("loginIdSecurityGroupListGridContainer","Security Group");
        securityGroupList = getAllGridColumnValue("loginIdSecurityGroupListGridContainer", "Security Group");
        clickOnTab("Export License List");
        isSpecificColumnPresent("exportLicenseListGridContainer","Export License");
        /* End: Login Id Submenu*/

        /* Start: Menu Item Access Submenu*/
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "NC", false, true);
        for (String securityGroup : securityGroupList) {
            filterGridColumn("Security Group", securityGroup);
            accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
            clickOnTab("Menu Item Access");
            accessControl.selectOverallDropdownMenu("E");
            clickOnButton("Default All");
            clickOnAccessControlButton("Save","tab_identification");
            clickOnTab("Security Group List");
        }
        /* End: Menu Item Access Submenu*/

        /* Start: Work Day Submenu*/
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Work Day");
        isSpecificColumnPresent("acWorkDaysGridContainer","Work Day");
        clickOnTab("Form");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Date Calendar", 1),true,"Date Calendar input field is not visible");
        /* End: Work Day Submenu*/

        /* Start: Approval Group Submenu*/
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Approval Group");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Description", 1),true,"Description input field is not visible");
        clickOnTab("List");
        isSpecificColumnPresent("approvalGroupListGridContainer","Approval Group");
        clickOnTab("Approval Group");
        isSpecificCheckboxPresent("Force Login ID to be used when reassigning to this Approval Group");
        clickOnTab("AM Login ID Relation");
        isSpecificColumnPresent("gridListContainer","Primary AM Email Recipient");
        clickOnTab("CA Login ID Relation");
        isSpecificColumnPresent("gridListContainer","Primary CA Email Recipient");
        clickOnTab("CH Login ID Relation");
        isSpecificColumnPresent("gridListContainer","Primary CH Email Recipient");
        clickOnTab("DM Login ID Relation");
        isSpecificColumnPresent("gridListContainer","Primary DM Email Recipient");
        clickOnTab("Approval Group Relation Overview");
        isSpecificColumnPresent("gridListContainer","Approval Group Relation");
        /* End: Approval Group Submenu*/

        /* Start: Security Group Submenu*/
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Security Group");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Security Group", 1),true,"Security Group input field is not visible");
        clickOnTab("List");
        isSpecificColumnPresent("acSecurityGroupGridContainer","Security Group");
        clickOnTab("Security View");
        isSpecificCheckboxPresent("Allow Security Group to Use the Find Part Number Function");
        clickOnTab("Approval Group Relation");
        isSpecificColumnPresent("gridListContainer","Approval Group");
        clickOnTab("Login Id List");
        isSpecificColumnPresent("gridListContainer","Login Id");
        clickOnTab("NC Type Relation");
        isSpecificColumnPresent("gridListContainer","NC Type");
        clickOnTab("CA Type Relation");
        isSpecificColumnPresent("gridListContainer","CA Type");
        clickOnTab("AM Type Relation");
        isSpecificColumnPresent("gridListContainer","AM Type");
        clickOnTab("CH Type Relation");
        isSpecificColumnPresent("gridListContainer","CH Type");
        clickOnTab("Stock Room / Tool Type Relation");
        isSpecificColumnPresent("gridListContainer","Tool Type");
        clickOnTab("NC Disposition Relation");
            isSpecificColumnPresent("gridListContainer","Disposition Code");
        /* End: Security Group Submenu*/
        /* End: Access Control Menu*/

        /* Start: Nonconformance Menu */
        /* Start: Nonconformance Submenu */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.checkButtonIsVisibleorNot("queryFind", "Find");
        nonConformance.clickOnTab("Identification");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Lot", 1),true,"Lot input field is not visible");
        nonConformance.clickOnTab("Discrepancy");
        nonConformance.checkButtonIsVisibleorNot("NCDiscrepancyParentId", "Task Planning");
        nonConformance.clickOnTab("Cause/Corrective Action");
        isTabContentPresent("NCCauseParentId");
        nonConformance.clickOnTab("Disposition");
        isSpecificColumnPresent("serialAssignGridContainer", "Quantity");
        nonConformance.clickOnTab("Approvals");
        nonConformance.checkButtonIsVisibleorNot("ncApprovalsView", "Mark As Approved");
        nonConformance.clickOnTab("Closure");
        nonConformance.checkButtonIsVisibleorNot("NCClosureId", "Standard Closure");
        nonConformance.clickOnTab("Action History");
        isSpecificColumnPresent("ncActionHistoryGridContainer", "Status Before");
        /* End: Nonconformance Submenu */

        /* Start: Disposition Code Submenu */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Disposition Code");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Disposition Code", 1),true,"Disposition Code input field is not visible");
        nonConformance.clickOnTab("List");
        isSpecificColumnPresent("gridListContainer", "Disposition Code");
        nonConformance.clickOnTab("Disposition Code");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Disposition Code", 1),true,"Disposition Code input field is not visible");
        /* End: Disposition Code Submenu */

        /* Start: Task Code Submenu */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Task Code");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Task Code", 1, true),true,"Task Code input field is not visible");
        nonConformance.clickOnTab("List");
        isSpecificColumnPresent("gridListContainer", "Task Code");
        nonConformance.clickOnTab("Task Code");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Task Code", 1),true,"Task Code input field is not visible");
        /* End: Task Code Submenu */

        /* Start: Standard Disposition Submenu */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Standard Disposition");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Description", 1),true,"Description input field is not visible");
        nonConformance.clickOnTab("List");
        isSpecificColumnPresent("gridListContainer", "Description");
        nonConformance.clickOnTab("Standard Disposition");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Description", 1),true,"Description input field is not visible");
        /* End: Standard Standard Disposition Submenu */

        /* Start: Escalation Submenu */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        assertEquals(nonConformance.isSpecificInputFieldVisible("NC Type", 1, true),true,"NC Type input field is not visible");
        nonConformance.clickOnTab("List");
        isSpecificColumnPresent("gridListContainer", "NC Number");
        nonConformance.clickOnTab("Result");
        assertEquals(nonConformance.isSpecificInputFieldVisible("NC Number", 1),true,"NC Number input field is not visible");
        /* End: Standard Escalation Submenu */

        /* Start: NC Type Setup Submenu */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        isSpecificColumnPresent("ncTypeListGridContainer", "NC Type");
        clickOnTab("Activation");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Description", 1, true),true,"Description input field is not visible");
        clickOnTab("Integration");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Child Nonconformance Type Created for Failure Chain", 1),true,"Child Nonconformance Type Created for Failure Chain input field is not visible");
        clickOnTab("Type Integration");
        isSpecificCheckboxPresent("Generate From CH");
        clickOnTab("Code Usage");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Force the Cause Code Field on NC Discrepancy tab to", 1, true),true,"Force the Cause Code Field on NC Discrepancy tab to input field is not visible");
        nonConformance.clickOnSubTab("codeUsageGeneral");
        isSpecificCheckboxPresent("Use Contract to Location Code Relation");
        clickOnTab("Pop Up");
        isSpecificCheckboxPresent("Predisposition");
        clickOnTab("Validation");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Require Discrepancy Description", 1, true),true,"Require Discrepancy Description input field is not visible");
        clickOnTab("UI Configuration");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Lot", 1),true,"Lot input field is not visible");
        clickOnTab("Discrepancy");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Letter", 1),true,"Letter input field is not visible");
        clickOnTab("Cause/Corrective Action");
        isTabContentPresent("NCCauseParentId");
        clickOnTab("Disposition");
        isTabContentPresent("NCDispositionId");
        clickOnTab("Closure");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Physical Quantity", 1),true,"Physical Quantity input field is not visible");
        clickOnTab("Void / Revision / Reassignment");
        isSpecificCheckboxPresent("Restrict Closure Editing to \"Assigned To\" Group/User");
        clickOnTab("Approval Group");
        isSpecificColumnPresent("approvalGroupNcTypeListGridContainer","Approval Group");
        clickOnTab("Task Plan Template");
        isSpecificColumnPresent("taskPlanTemplateNcTypeListGridContainer","Task Plan Template Name");
        clickOnTab("CA Type Relation");
        isSpecificColumnPresent("ncTypeSetupCaTypeRelationGridContainer","CA Type");
        clickOnTab("Process Report Type Relation");
        isSpecificColumnPresent("approvalGroupNcTypeListGridContainer","Report Setup Type");
        clickOnTab("Cause Code Relation");
        isSpecificColumnPresent("ncTypeCauseCodeRelationListGridContainer","Cause Code");
        clickOnTab("Defect Code Relation");
        isSpecificColumnPresent("ncTypeDefectCodeRelationListGridContainer","Defect Code");
        clickOnTab("Disposition Code Relation");
        isSpecificColumnPresent("ncTypeDispCodeRelationListGridContainer","Disposition Code");
        clickOnTab("Disposition Code Relation");
        isSpecificColumnPresent("ncTypeDispCodeRelationListGridContainer","Disposition Code");
        clickOnTab("Notifications");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Notification Template", 1, true),true,"Notification Template input field is not visible");
        clickOnTab("Escalation");
        assertEquals(nonConformance.isSpecificInputFieldVisible("NEW", 1, true),true,"NEW input field is not visible");
        clickOnTab("Comments");
        isTabContentPresent("commentsTextContainer");
        clickOnTab("History");
        isSpecificColumnPresent("ncTypeHistoryListGridContainer","NC Type");
        /* End: NC Type Setup Submenu */
        /* End: Nonconformance Menu */

        /* Start: Master Data Menu */
        /* Start: Cause Code Submenu */
        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Cause Code");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Cause Code", 1),true,"Cause Code input field is not visible");
        clickOnTab("List");
        isSpecificColumnPresent("gridListContainer","Cause Code");
        clickOnTab("Cause Code");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Cause Code", 1),true,"Cause Code input field is not visible");
        /* End: Cause Code Submenu */

        /* Start: Defect Location to Defect Relation Submenu */
        clickOnSideTab("Master Data");
        clickOnAccessControlTab(GOR.defectLocationToDefectSubMenu);
        assertEquals(nonConformance.isSpecificInputFieldVisible("Defect Location", 1),true,"Defect Location input field is not visible");
        clickOnTab("List");
        isSpecificColumnPresent("gridListContainer","Defect Location");
        clickOnTab("Defect Code Relation");
        isSpecificColumnPresent("mdDefectCodeToDefectRelationGridListContainer","Defect Code");
        /* End: Defect Location to Defect Relation Submenu */

        /* Start: Defect Code Submenu */
        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Defect Code");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Defect Code", 1),true,"Defect Code input field is not visible");
        clickOnTab("List");
        isSpecificColumnPresent("gridListContainer","Defect Code");
        clickOnTab("Defect Code");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Defect Code", 1),true,"Defect Code input field is not visible");
        /* End: Defect Code Submenu */

        /* Start: Defect Location Submenu */
        clickOnSideTab("Master Data");
        clickOnAccessControlTab("Defect Location");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Defect Location", 1),true,"Defect Location input field is not visible");
        clickOnTab("List");
        isSpecificColumnPresent("gridListContainer","Defect Location");
        clickOnTab("Defect Location");
        assertEquals(nonConformance.isSpecificInputFieldVisible("Defect Location", 1),true,"Defect Location input field is not visible");
        /* End: Defect Location Submenu */
        /* End: Master Data Menu */

        if (nonConformance.testFailure || obj.testFailure || accessControl.testFailure) {
            this.testFailure = true;
        }
    }
}
