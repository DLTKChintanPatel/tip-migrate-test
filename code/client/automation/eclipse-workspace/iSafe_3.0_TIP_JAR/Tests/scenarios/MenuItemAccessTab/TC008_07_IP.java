package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;
import iSAFE.GOR;

public class TC008_07_IP extends ApplicationKeywords {

    BaseClass obj;
    AccessControl accessControl;
    Login_Logout login_logout;
    AccessControl_MenuItemAccess accessControl_MenuItemAccess;

    public TC008_07_IP(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }


    public void menuItemAccess_IP() {
        obj.driver = driver;
        accessControl = new AccessControl(obj);
        accessControl_MenuItemAccess = new AccessControl_MenuItemAccess(obj);

        String fieldValue = retrieve("FieldValue");
        String formName = retrieve("formName");
        String groupName1 = retrieve("groupName1");
        String groupName2 = retrieve("groupName2");
        String groupName3 = retrieve("groupName3");
        String checkBox1 = retrieve("checkBox1");
        String checkBox2 = retrieve("checkBox2");
        String checkBox3 = retrieve("checkBox3");
        String checkBox4 = retrieve("checkBox4");
        String checkBox5 = retrieve("checkBox5");
        String checkBox6 = retrieve("checkBox6");
        String checkBox7 = retrieve("checkBox7");
        String checkBox8 = retrieve("checkBox8");
        String checkBox9 = retrieve("checkBox9");
        String checkBox10 = retrieve("checkBox10");
        String checkBox11 = retrieve("checkBox11");
        String checkBox12 = retrieve("checkBox12");
        String checkBox13 = retrieve("checkBox13");
        String checkBox14 = retrieve("checkBox14");
        String checkBox15 = retrieve("checkBox15");
        String checkBox16 = retrieve("checkBox16");
        String checkBox17 = retrieve("checkBox17");
        String checkBox18 = retrieve("checkBox18");
        String option1 = retrieve("option1");
        String option2 = retrieve("option2");

        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.loginIDSubMenu);
        accessControl.enterQueryDetails(AccessControl.loginIdFieldName, getConfigProperty("UserName"));
        clickOnButton(AccessControl.loginIdOkButton);
        clickOnTab(AccessControl.securityGroupListTab);
        String securityGroupList[] = getAllGridColumnValue(AccessControl.loginIdSecurityGroupListGridContainer, AccessControl.loginIdSecurityGroupColumn);

        for (String securityGroup : securityGroupList) {
            clickOnSideTab("Access Control");
            clickOnAccessControlTab(GOR.menuItemAccessSubMenu);
            filterGridColumn(AccessControl_MenuItemAccess.securityGroupColumn, securityGroup);
            clickOnGridRow(AccessControl.divIDSecurityGroupListGrid, securityGroup, false);
            accessControl.validateDropdownFields(fieldValue);
            accessControl.selectDropdownMenuItemAccessValue(fieldValue);
            clickOnTab("Menu Item Access");
            //WR-V-35484-0017.01
            testStepInfo("WR-V-35484-0017.01");
            clickOnButton("Module Setup");

            //WR-V-35484-0017.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
            testStepInfo("WR-V-35484-0017.02");
            accessControl.verifyDefaultDropdownOption("N");
            accessControl.validateColumnDetailsMenuItemAccess();

            //WR-V-35484-0017.03 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
            testStepInfo("WR-V-35484-0017.03");
            clickOnButton("Module Setup");
            accessControl.verifyAccessControlSetupFormisDisplayedInIP(formName);


            testStepInfo("WR-V-35484-0017.04");
            accessControl.verifyPageSubTitle(groupName1);


            testStepInfo("WR-V-35484-0017.05");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue(formName, checkBox1);


            testStepInfo("WR-V-35484-0017.06");
            accessControl.verifyPageSubTitle(groupName2);


            testStepInfo("WR-V-35484-0017.07");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue(formName, checkBox2);


            testStepInfo("WR-V-35484-0017.08");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue(formName, checkBox3);


            testStepInfo("WR-V-35484-0017.09");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue(formName, checkBox4);


            testStepInfo("WR-V-35484-0017.10");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue(formName, checkBox5);


            testStepInfo("WR-V-35484-0017.11");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse(formName, checkBox6);


            testStepInfo("WR-V-35484-0017.12");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse(formName, checkBox7);


            testStepInfo("WR-V-35484-0017.13");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse(formName, checkBox8);


            testStepInfo("WR-V-35484-0017.14");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse(formName, checkBox9);

            testStepInfo("WR-V-35484-0017.15");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse(formName, checkBox10);


            testStepInfo("WR-V-35484-0017.16");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse(formName, checkBox11);


            testStepInfo("WR-V-35484-0017.17");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse(formName, checkBox12);


            testStepInfo("WR-V-35484-0017.18");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue(formName, checkBox13);


            testStepInfo("WR-V-35484-0017.19");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse(formName, checkBox14);


            testStepInfo("WR-V-35484-0017.20");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue(formName, checkBox15);


            testStepInfo("WR-V-35484-0017.21");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse(formName, checkBox16);


            testStepInfo("WR-V-35484-0017.22");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse(formName, checkBox17);

            testStepInfo("WR-V-35484-0017.23");
            accessControl.verifyPageSubTitle(groupName3);

            testStepInfo("WR-V-35484-0017.24");
            accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse(formName, checkBox18);

            testStepInfo("WR-V-35484-0017.25");
            accessControl.verifyCheckboxDefaultValueisTrue(formName, checkBox15);
            accessControl.clickOnCheckbox(formName, checkBox15, option2);
            accessControl.clickOnButton1("Ok", "inProcessInspectionModule");
            clickOnButton("Module Setup");
            accessControl.verifyAccessControlSetupFormisDisplayed(formName);
            accessControl.verifyCheckboxDefaultValueisFalse(formName, checkBox15);


            testStepInfo("WR-V-35484-0017.26");
            accessControl.verifyCheckboxDefaultValueisFalse(formName, checkBox15);
            accessControl.clickOnCheckbox(formName, checkBox15, option1);
            accessControl.clickOnButton1("Cancel", "inProcessInspectionModule");
            clickOnButton("Module Setup");
            accessControl.verifyAccessControlSetupFormisDisplayed(formName);
            accessControl.verifyCheckboxDefaultValueisFalse(formName, checkBox15);
            accessControl.clickOnCheckbox(formName, checkBox15, option1);
            accessControl.clickOnButton1("Ok", "inProcessInspectionModule");
            clickOnButton("Module Setup");
            accessControl.verifyAccessControlSetupFormisDisplayed(formName);
            accessControl.verifyCheckboxDefaultValueisTrue(formName, checkBox15);
            accessControl.clickOnButton1("Ok", "inProcessInspectionModule");
        }

        if (accessControl.testFailure || accessControl_MenuItemAccess.testFailure) {
            this.testFailure = true;
        }
    }
}
