package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.Login_Logout;
import pages.AccessControl_MenuItemAccess;

public class TC008_11_SN extends ApplicationKeywords{

    BaseClass obj;
    AccessControl accessControl;
    Login_Logout login_logout;
    AccessControl_MenuItemAccess acessmenu;

    public TC008_11_SN(BaseClass obj)
    {
        super(obj);
        this.obj=obj;
    }


    public void menuItemAccess_SN()
    {
        obj.driver = driver;

        accessControl = new AccessControl(obj);
        acessmenu = new AccessControl_MenuItemAccess(obj);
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
//WR-V-35484-0022.01
        testStepInfo("WR-V-35484-0022.01");
        accessControl.validateDropdownFields(fieldValue);
        accessControl.selectDropdownMenuItemAccessValue("SN");
        clickOnTab("Menu Item Access");

//WR-V-35484-0022.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
        testStepInfo("WR-V-35484-0022.02");
        accessControl.verifyDefaultDropdownOption("N");
//accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
        accessControl.validateColumnDetailsMenuItemAccess();

//WR-V-35484-0022.03
        testStepInfo("WR-V-35484-0022.03");
        clickOnButton("Module Setup");
        accessControl.verifyAccessControlSetupFormisDisplayed("SN Test and Inspection Setup");

//WR-V-35484-0022.04
        testStepInfo("WR-V-35484-0022.04");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup","Maintain Module Specific Message of the Day");



        testStepInfo("WR-V-35484-0022.05");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Allow Delete of an Upper Level Traceable Configuration");


        testStepInfo("WR-V-35484-0022.06");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Allow Delete of a Lower Level Traceable Configuration Relation");



        testStepInfo("WR-V-35484-0022.07");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Prompt to Use the Traceable BOM Standard When Creating a Traceable Configuration");


        testStepInfo("WR-V-35484-0022.08");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Allow Traceability Method to be Changed on Lower Level Traceable Configuration");


        testStepInfo("WR-V-35484-0022.09");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Allow Serial Numbers to be Unassigned");


        testStepInfo("WR-V-35484-0022.10");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Allow user to create a Traceable Configuration from an Inspection transaction");

        testStepInfo("WR-V-35484-0022.11");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Allow user to update a Traceable Configuration from an Inspection transaction");

        testStepInfo("WR-V-35484-0022.12");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Allow user to modify the Date Configuration Effective field when creating a Date Effective Configuration");

        testStepInfo("WR-V-35484-0022.13");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Allow user to edit Allow Revision Difference field in SN Traceable Configuration");


        testStepInfo("WR-V-35484-0022.14");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Allow user to edit Design Revision field in SN Traceable Configuration");

        testStepInfo("WR-V-35484-0022.15");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup", "Allow user to Complete a Traceable Configuration");

        testStepInfo("WR-V-35484-0022.16");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup", "Allow user to perform a Device Approval on a Traceable Configuration");

        testStepInfo("WR-V-35484-0022.17");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Force Password Revalidation when performing Device History Approval");


        testStepInfo("WR-V-35484-0022.18");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup", "Allow user to Modify Key Data on a Traceable Configuration");


        testStepInfo("WR-V-35484-0022.19");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup", "Allow Non-Traceability fields to be Changed on a Traceable Configuration");

        testStepInfo("WR-V-35484-0022.20");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup", "Allow user to create a new Traceable Configuration");

        testStepInfo("WR-V-35484-0022.21");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup", "Allow user to Refresh Part Revision on Lower Level Traceable Configuration");


        testStepInfo("WR-V-35484-0022.22");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup", "Allow user to Modify Key Data on a Traceable BOM");


        testStepInfo("WR-V-35484-0022.23");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup", "Allow user to Copy a Traceable BOM");

        testStepInfo("WR-V-35484-0022.24");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Allow user to perform Lower Level Configuration Confirmation");


        testStepInfo("WR-V-35484-0022.25");
        acessmenu.movetoOK("Ok");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup", "Allow user to insert lower level component records into a Traceable Configuration");

        testStepInfo("WR-V-35484-0022.26");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup", "Allow User to view Device History prior to Configuration Complete");


        testStepInfo("WR-V-35484-0022.27");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup", "Allow user to view/edit Security Controlled Data");

        testStepInfo("WR-V-35484-0022.28");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup", "Allow user to access Limited Operation Code Configurations");

        testStepInfo("WR-V-35484-0022.29");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup", "Allow user to Add Manual Serial Number(s) if Item Master Auto Generate Serial Numbers From Screen is selected");


        testStepInfo("WR-V-35484-0022.30");
        acessmenu.moduleSNOksaving("SN Test and Inspection Setup","Maintain Module Specific Message of the Day","Ok" );
        clickOnButton("Module Setup");
        acessmenu.verifySNCheckboxDefaultValueisFalse("SN Test and Inspection Setup","Maintain Module Specific Message of the Day");
        acessmenu.moduleSNreset("SN Test and Inspection Setup","Maintain Module Specific Message of the Day","Ok" );
        clickOnButton("Module Setup");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup","Maintain Module Specific Message of the Day");

        testStepInfo("WR-V-35484-0022.31");
        acessmenu.moduleSNOksaving("SN Test and Inspection Setup","Maintain Module Specific Message of the Day","Cancel" );
        clickOnButton("Module Setup");
        acessmenu.verifySNCheckboxDefaultValueisTrue("SN Test and Inspection Setup","Maintain Module Specific Message of the Day");
        acessmenu.moduleSNOksaving("SN Test and Inspection Setup","Maintain Module Specific Message of the Day","Cancel" );

        if(accessControl.testFailure || acessmenu.testFailure) {
            this.testFailure = true;
        }
    }
}
