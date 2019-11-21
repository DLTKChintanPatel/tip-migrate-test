package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;

public class TC008_03_AM extends ApplicationKeywords {

    BaseClass obj;
    AccessControl accessControl;
    AccessControl_MenuItemAccess accesscontrol_menuitemaccess;

    public TC008_03_AM(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    public void menuItemAccess_AM() {
        obj.driver = driver;
        accessControl = new AccessControl(obj);
        accesscontrol_menuitemaccess = new AccessControl_MenuItemAccess(obj);

        String[] securityGroupList;
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.loginIDSubMenu);
        accessControl.enterQueryDetails(AccessControl.loginIdFieldName, getConfigProperty("UserName"));
        clickOnButton(AccessControl.loginIdOkButton);
        clickOnTab(AccessControl.securityGroupListTab);
        securityGroupList = getAllGridColumnValue(AccessControl.loginIdSecurityGroupListGridContainer, AccessControl.loginIdSecurityGroupColumn);

        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.menuItemAccessSubMenu);
        filterGridColumn(AccessControl_MenuItemAccess.securityGroupColumn, securityGroupList[0]);
        clickOnGridRow(AccessControl.divIDSecurityGroupListGrid, securityGroupList[0], false);

        //WR-V-35484-0012.01
        testStepInfo("WR-V-35484-0012.01");
        accessControl.validateDropdownFields("AC");
        accessControl.selectDropdownMenuItemAccessValue("AC");
        clickOnTab("Menu Item Access");

        //WR-V-35484-0012.02
        testStepInfo("WR-V-35484-0025.02");
        accessControl.verifyDefaultDropdownOption("N");
        accessControl.validateColumnDetailsMenuItemAccess();

//WR-V-35484-0012.04
        testStepInfo("WR-V-35484-0012.04");
        clickOnButton("Module Setup");
        accessControl.verifyMenuItemAccessTabModulefieldHeader("General AM Setup");
        accessControl.selectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Maintain Module Specific Message of the Day", false);
        accessControl.selectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow Audit to be Completed", false);
        accessControl.selectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow Reverse / Revise for statuses other than closed", false);
        accessControl.selectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow Process Report to be Printed/Previewed", false);
        accessControl.selectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow Process Data Grid to be Exported / Printed", false);
        accessControl.deselectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow Reverse / Revise for status Closed", false);
        accessControl.deselectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow Delete Only for Status of New", false);
        accessControl.deselectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow Delete Only for Any Status", false);
        accessControl.deselectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow Edit Only if the Audit is Assigned To the Current User", false);
        accessControl.deselectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow Insert/ Edit / Delete of Criteria Steps from Existing Started or Completed Audits", false);
        accessControl.deselectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow User to Approve an Audit", false);
        accessControl.deselectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow User to Unapprove an Audit", false);
        accessControl.deselectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow user to View the Supplier Status from the Audit Result Screen", false);
        accessControl.deselectNCSetupModalCheckbox(accessControl.divIDauditManagementModule, "Allow user to Edit the Supplier Status from the Audit Result Screen", false);
        accessControl.clickOnButton1("Ok","auditManagementModule");
        clickOnButton("Module Setup");

//WR-V-35484-0012.05
        testStepInfo("WR-V-35484-0012.05");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Maintain Module Specific Message of the Day");

        //WR-V-35484-0012.06
        testStepInfo("WR-V-35484-0012.06");
        accessControl.verifyMenuItemAccessTabModulefieldHeader("Audit Management After Data is Processed");


//WR-V-35484-0012.07
        testStepInfo("WR-V-35484-0012.07");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Audit to be Completed");

//WR-V-35484-0012.08
        testStepInfo("WR-V-35484-0012.08");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Reverse / Revise for statuses other than closed");

//WR-V-35484-0012.09
        testStepInfo("WR-V-35484-0012.09");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Reverse / Revise for status Closed");

//WR-V-35484-0012.10
        testStepInfo("WR-V-35484-0012.10");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Delete Only for Status of New");

//WR-V-35484-0012.11
        testStepInfo("WR-V-35484-0012.11");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Delete Only for Any Status");

//WR-V-35484-0012.12
        testStepInfo("WR-V-35484-0012.12");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Edit Only if the Audit is Assigned To the Current User");

//WR-V-35484-0012.13
        testStepInfo("WR-V-35484-0012.13");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Insert/ Edit / Delete of Criteria Steps from Existing Started or Completed Audits");

//WR-V-35484-0012.14
        testStepInfo("WR-V-35484-0012.14");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Process Report to be Printed/Previewed");


        testStepInfo("WR-V-35484-0012.15");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Process Data Grid to be Exported / Printed");

        testStepInfo("WR-V-35484-0012.16");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow User to Approve an Audit");


        testStepInfo("WR-V-35484-0012.17");

        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow User to Unapprove an Audit");


        testStepInfo("WR-V-35484-0012.18");
        accessControl.verifyMenuItemAccessTabModulefieldHeader("Supplier Status View/ Edit Capability");


        testStepInfo("WR-V-35484-0012.19");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow user to View the Supplier Status from the Audit Result Screen");

        testStepInfo("WR-V-35484-0012.20");
        accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow user to Edit the Supplier Status from the Audit Result Screen");

// WR-V-35484-0012.03
        testStepInfo("WR-V-35484-0012.03");
        accesscontrol_menuitemaccess.Validatetext();

// WR-V-35484-0012.21
        testStepInfo("WR-V-35484-0012.21");
        accessControl.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Edit of Completed Audits");
        accessControl.clickOnCheckbox("Audit Management Setup","Allow Edit of Completed Audits","false");
        accessControl.clickOnButton1("Ok","auditManagementModule");
        clickOnButton("Module Setup");
        accessControl.verifyAccessControlSetupFormisDisplayed("Audit Management Setup");
        accessControl.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Edit of Completed Audits");

//WR-V-35484-0012.22
        testStepInfo("WR-V-35484-0012.22");
        accessControl.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Edit of Completed Audits");
        accessControl.clickOnCheckbox("Audit Management Setup","Allow Edit of Completed Audits","true");
        accessControl.clickOnButton1("Cancel","auditManagementModule");
        clickOnButton("Module Setup");
        accessControl.verifyAccessControlSetupFormisDisplayed("Audit Management Setup");
        accessControl.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Edit of Completed Audits");

        testStepInfo("To stablize the application");
        accessControl.clickOnCheckbox("Audit Management Setup","Allow Edit of Completed Audits","true");
        accessControl.clickOnButton1("Ok","auditManagementModule");
        clickOnButton("Module Setup");
        accessControl.verifyAccessControlSetupFormisDisplayed("Audit Management Setup");
        accessControl.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Edit of Completed Audits");
        accessControl.clickOnButton1("Ok","auditManagementModule");


        if (accessControl.testFailure || accesscontrol_menuitemaccess.testFailure) {
            this.testFailure = true;
        }

    }


}