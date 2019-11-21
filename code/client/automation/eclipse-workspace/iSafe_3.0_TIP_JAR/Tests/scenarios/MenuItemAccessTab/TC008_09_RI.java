package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;

public class TC008_09_RI extends ApplicationKeywords{

    BaseClass obj;
    AccessControl accessControl;
    Login_Logout login_logout;
    AccessControl_MenuItemAccess accessControl_MenuItemAccess;

    public TC008_09_RI(BaseClass obj)
    {
        super(obj);
        this.obj=obj;
    }


    public void menuItemAccess_RI()
    {
        obj.driver = driver;
        accessControl = new AccessControl(obj);
        accessControl_MenuItemAccess = new AccessControl_MenuItemAccess(obj);

        String fieldValue = retrieve("FieldValue");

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

        //WR-V-35484-0020.01
        testStepInfo("WR-V-35484-0020.01");
        accessControl.validateDropdownFields(fieldValue);
        accessControl.selectDropdownMenuItemAccessValue("RI");
        clickOnTab("Menu Item Access");


        testStepInfo("WR-V-35484-0020.02");
        accessControl.verifyDefaultDropdownOption("N");
        accessControl.validateColumnDetailsMenuItemAccess();

        testStepInfo("WR-V-35484-0020.03");
        clickOnButton("Module Setup");
        accessControl.verifyAccessControlSetupFormisDisplayed("Receiving Inspection Setup");

        testStepInfo("WR-V-35484-0020.04");
        accessControl_MenuItemAccess.verifyMenuItemAccessTabPopupGroupName("General RI Setup");


        testStepInfo("WR-V-35484-0020.05");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Receiving Inspection Setup","Maintain Module Specific Message of the Day");


        testStepInfo("WR-V-35484-0020.06");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Receiving Inspection Setup","Allow to Record Source Inspection");


        testStepInfo("WR-V-35484-0020.07");
        accessControl_MenuItemAccess.verifyMenuItemAccessTabPopupGroupName("Receiving Inspection Setup");


        testStepInfo("WR-V-35484-0020.08");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Receiving Inspection Setup","Allow Edit of Closed Inspections With the Exception of Quantities on the Lot Results Tab");


        testStepInfo("WR-V-35484-0020.09");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow Edit of Quantities for Closed Inspections on the Lot Results Tab");

        testStepInfo("WR-V-35484-0020.10");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Receiving Inspection Setup","Allow Edit of Closed Inspections With the Exception of Quantities on the Lot Results Tab");
        accessControl.clickOnCheckbox("Receiving Inspection Setup","Allow Edit of Quantities for Closed Inspections on the Lot Results Tab","false");
        accessControl.clickOnCheckbox("Receiving Inspection Setup","Allow Edit of Closed Inspections With the Exception of Quantities on the Lot Results Tab","false");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow Edit of Quantities for Closed Inspections on the Lot Results Tab");

        testStepInfo("WR-V-35484-0020.11");

        accessControl_MenuItemAccess.verifyCheckboxisDisabled("Receiving Inspection Setup","Allow Edit of Quantities for Closed Inspections on the Lot Results Tab");
        testStepInfo("WR-V-35484-0020.12");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow Edit of Serial Numbers for Closed Inspections on the Lot Results Tab");

        testStepInfo("WR-V-35484-0020.13");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow Edit of Serial Numbers for Closed Inspections on the Lot Results Tab");


        testStepInfo("WR-V-35484-0020.14");
        accessControl_MenuItemAccess.verifyCheckboxisDisabled("Receiving Inspection Setup","Allow Edit of Quantities for Closed Inspections on the Lot Results Tab");
        accessControl.clickOnCheckbox("Receiving Inspection Setup","Allow Edit of Closed Inspections With the Exception of Quantities on the Lot Results Tab","true");


        testStepInfo("WR-V-35484-0020.15");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow Reverse of Inspections from the Receiving Inspection Screen");


        testStepInfo("WR-V-35484-0020.16");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Receiving Inspection Setup","Allow Edit of RTV");


        testStepInfo("WR-V-35484-0020.17");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Receiving Inspection Setup","Allow Edit of Scrap");


        testStepInfo("WR-V-35484-0020.18");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Receiving Inspection Setup","Allow Edit of Destroyed in Test");


        testStepInfo("WR-V-35484-0020.19");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow Edit of NCR");


        testStepInfo("WR-V-35484-0020.20");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow Update of Quantities from the Receiving Inspection Maintenance Screen");


        testStepInfo("WR-V-35484-0020.21");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow Editing of Key Data");


        testStepInfo("WR-V-35484-0020.22");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow Insert/Edit/Delete of Criteria Steps from Existing Started or Completed Inspections");


        testStepInfo("WR-V-35484-0020.23");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow Mass Update of Master Relation Record");


        testStepInfo("WR-V-35484-0020.24");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Receiving Inspection Setup","Allow ability to Add/Remove a Quality Clause from a PO/Line Item");


        testStepInfo("WR-V-35484-0020.25");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow Use of Templates on the Set Inspection Parameters Screen");


        testStepInfo("WR-V-35484-0020.26");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow \"Re-Process for Automation\" for selected Receivers");


        testStepInfo("WR-V-35484-0020.27");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Receiving Inspection Setup","Allow View/Edit of Started/Completed Inspections performed by other than the currently logged in User");


        testStepInfo("WR-V-35484-0020.28");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow user to create a configuration from an inspection transaction");


        testStepInfo("WR-V-35484-0020.29");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow user to update a configuration from an inspection transaction");


        testStepInfo("WR-V-35484-0020.30");
        accessControl_MenuItemAccess.verifyMenuItemAccessTabPopupGroupName("FAI Detail Administration");


        testStepInfo("WR-V-35484-0020.31");
        accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Receiving Inspection Setup","Allow user to check First Article Inspection Complete");


        //WR-V-35484-0020.32
        testStepInfo("WR-V-35484-0020.32");
        accessControl.verifyCheckboxDefaultValueisTrue("Receiving Inspection Setup","Allow user to check First Article Inspection Complete");
        accessControl.clickOnCheckbox("Receiving Inspection Setup","Allow user to check First Article Inspection Complete","false");
        accessControl.clickOnButton1("Ok","receivingInspectionModule");
        clickOnButton("Module Setup");
        accessControl.verifyAccessControlSetupFormisDisplayed("Receiving Inspection Setup");
        accessControl.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow user to check First Article Inspection Complete");


        //WR-V-35484-0020.33
        testStepInfo("WR-V-35484-0020.33");
        accessControl.clickOnCheckbox("Receiving Inspection Setup","Allow user to check First Article Inspection Complete","true");
        accessControl.clickOnButton1("Cancel","receivingInspectionModule");
        clickOnButton("Module Setup");
        accessControl.verifyAccessControlSetupFormisDisplayed("Receiving Inspection Setup");
        accessControl.verifyCheckboxDefaultValueisFalse("Receiving Inspection Setup","Allow user to check First Article Inspection Complete");

        testStepInfo("To stablize the application");
        accessControl.clickOnCheckbox("Receiving Inspection Setup","Allow user to check First Article Inspection Complete","true");
        accessControl.clickOnButton1("Ok","receivingInspectionModule");
        clickOnButton("Module Setup");
        accessControl.verifyAccessControlSetupFormisDisplayed("Receiving Inspection Setup");
        accessControl.verifyCheckboxDefaultValueisTrue("Receiving Inspection Setup","Allow user to check First Article Inspection Complete");
        accessControl.clickOnButton1("Ok","receivingInspectionModule");

        if(accessControl.testFailure||accessControl_MenuItemAccess.testFailure) {
            this.testFailure = true;
        }
    }
}