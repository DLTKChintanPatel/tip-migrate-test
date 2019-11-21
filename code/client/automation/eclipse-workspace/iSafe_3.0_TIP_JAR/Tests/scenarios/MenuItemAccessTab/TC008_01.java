package scenarios.MenuItemAccessTab;

import java.util.ArrayList;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Administration;
import pages.Login_Logout;

public class TC008_01 extends ApplicationKeywords{

    BaseClass obj;
    AccessControl accessControl;
    Login_Logout login_logout;
    Administration administration;

    public TC008_01(BaseClass obj)
    {
        super(obj);
        this.obj=obj;
    }


    public void menuItemAccess_SecurityGroup()
    {
        obj.driver = driver;
        accessControl = new AccessControl(obj);
        administration = new Administration(obj);
        String loginIdFieldName = retrieve("LoginIdFieldName");
        String loginId = retrieve("LoginId");
        String columnField1 = retrieve("ColumnField1");
        String columnField2 = retrieve("ColumnField2");
        String columnField3 = retrieve("ColumnField3");
        String dropdownValue = retrieve("DropdownValue");
        String securityGroup = retrieve("SecurityGroup");
        String securityGroupDescription = retrieve("SecurityGroupDescription");
        String[] securityGroupList;


//        clickOnSideTab("Access Control");
//        clickOnAccessControlTab("Login Id");
//        accessControl.enterQueryDetails(loginIdFieldName, loginId);
//        clickOnButton("Ok");

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");

//WR-V-35484-0010.04
        testStepInfo("WR-V-35484-0010.04");
        accessControl.verifyTabPresent("Security Group List");

//WR-V-35484-0010.05
        testStepInfo("WR-V-35484-0010.05");
        accessControl.verifyTabPresent("Menu Item Access");

//WR-V-35484-0010.08
        testStepInfo("WR-V-35484-0010.08");
        accessControl.dropdownvalidateinMenuItemAccess("Module");

//WR-V-35484-0010.06
        testStepInfo("WR-V-35484-0010.06");
        accessControl.verifyDefaultToSecurityGroup("Security Group");

//WR-V-35484-0010.09
        testStepInfo("WR-V-35484-0010.09");
        accessControl.verifyGridConfigurationFieldLabelsMenuItemAccess("Security Group");

//WR-V-35484-0010.10
        testStepInfo("WR-V-35484-0010.10");
        accessControl.verifyGridConfigurationFieldLabelsMenuItemAccess("Description");

//WR-V-35484-0010.13
        testStepInfo("WR-V-35484-0010.13");
        clickOnTab("Menu Item Access");
        accessControl.verifyMenuItemAccessTabPopup("Please select a Module before continuing.");
        accessControl.clickOnOkButton("Ok");

//WR-V-35484-0010.12
        testStepInfo("WR-V-35484-0010.12");
        filterGridColumn(accessControl.divIDSecurityGroupListGrid, "Security Group", securityGroup);
        accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
        selectDropDownValue("Module", "AC", false, true);
        clickOnTab("Menu Item Access", false);

//WR-V-35484-0010.07
        testStepInfo("WR-V-35484-0010.07");
        administration.verifyScreenHeader("vm.domain.currentSelectedSecurityGroupRecord.securityGroup",securityGroup,"Security Group");
        administration.verifyScreenHeader("vm.domain.currentSelectedSecurityGroupRecord.securityDesc",securityGroupDescription,"Description");

//WR-V-35484-0010.14
        testStepInfo("WR-V-35484-0010.14");
        accessControl.verifyConfigurationButtonisPresent("Module Setup");

//WR-V-35484-0010.15
        testStepInfo("WR-V-35484-0010.15");
        accessControl.verifyConfigurationButtonisPresent("Default All");

//WR-V-35484-0010.16
        testStepInfo("WR-V-35484-0010.16");
        accessControl.validateDropDownOption("Default All",dropdownValue);

//WR-V-35484-0010.17
        testStepInfo("WR-V-35484-0010.17");
        accessControl.buttonIsDisabled("Save");

//WR-V-35484-0010.18
        testStepInfo("WR-V-35484-0010.18");
        accessControl.buttonIsDisabled("Cancel");

//WR-V-35484-0010.19
        testStepInfo("WR-V-35484-0010.19");
        accessControl.verifyGridConfigurationFieldLabelsinMenuItemAccess("Menu Item");

//WR-V-35484-0010.20
        testStepInfo("WR-V-35484-0010.20");
        accessControl.verifyGridConfigurationFieldLabelsinMenuItemAccess("Item Type");

//WR-V-35484-0010.21
        testStepInfo("WR-V-35484-0010.21");
        accessControl.verifyGridConfigurationFieldLabelsinMenuItemAccess("Access Type");

//WR-V-35484-0010.22
        testStepInfo("WR-V-35484-0010.22");
        accessControl.validateGridRowHeader(columnField1);
        accessControl.validateGridRowHeader(columnField2);
        accessControl.validateGridRowHeader(columnField3);

//WR-V-35484-0010.23
        testStepInfo("WR-V-35484-0010.23");
        accessControl.verifyGridMayNotAllowtoSorting("Menu Item");

//WR-V-35484-0010.24
        testStepInfo("WR-V-35484-0010.24");
        accessControl.verifyDefaultDropdownOption("N");


//WR-V-35484-0010.27
        testStepInfo("WR-V-35484-0010.27");
//        administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Supplier Access","tab_identification","Tabsheet");
//        accessControl.validateGridDropDownOption("Access Type","Login ID Supplier Access",dropdownValue,"tab_identification","Tabsheet");
        administration.selectMenuItemProcessAccessType("Access Type", "Login ID Supplier Access","Tabsheet", "V");

//WR-V-35484-0010.28
        testStepInfo("WR-V-35484-0010.28");
//        administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
//        administration.scrollUpMenuItemAccess();
//        administration.clickOnTabs("Menu Item Access");
        accessControl.verifyButtonisNotDisabled("Save","tab_identification");
        accessControl.verifyButtonisNotDisabled("Cancel","tab_identification");

//WR-V-35484-0010.29
        testStepInfo("WR-V-35484-0010.29");
        clickOnConfigurationButtonI1("Cancel","tab_identification");
        administration.clickonPopupButton("Cancel current changes?", "Yes");
        accessControl.verifyCancelButtontoDiscardChanges("Access Type","Login ID Supplier Access","tab_identification","Tabsheet", "E");
        administration.clickOnTabs("Security Group List");
        administration.clickOnTabs("Menu Item Access");

//WR-V-35484-0010.30
        testStepInfo("WR-V-35484-0010.30");
//        administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Supplier Access","tab_identification","Tabsheet");
        administration.selectMenuItemProcessAccessType("Access Type", "Login ID Supplier Access","Tabsheet", "V");
        clickOnConfigurationButtonI1("Save","tab_identification");
        accessControl.verifySaveButtontoSaveChanges("Access Type","Login ID Supplier Access","tab_identification","Tabsheet", "V");
        administration.scrollUpMenuItemAccess();

//This methods is for application stabilization
        administration.selectMenuItemProcessAccessType("Access Type", "Login ID Supplier Access","Tabsheet", "E");
        clickOnConfigurationButtonI1("Save","tab_identification");

	/*//WR-V-35484-0010.01
testStepInfo("WR-V-35484-0010.01");
clickOnAccessControlTab("Menu Item Access");
accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
accessControl.selectDropdownMenuItemAccessValue("AC");
clickOnAccessControlTab("Menu Item Access");
administration.clickonMenuItemAccessDropdownIcon("Access Type","Menu Item Access","tab_identification","Form");
administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
administration.scrollUpMenuItemAccess();
administration.clickOnTabs("Menu Item Access");
clickOnAccessControlButton("Save","tab_identification");
logout();
login();
clickOnSideTab("Access Control");
administration.verifyACTabMayNotPresent("Menu Item Access");
*/

//WR-V-35484-0010.02
        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.loginIDSubMenu);
        loginId = getConfigProperty("UserName");
        accessControl.enterQueryDetails(AccessControl.loginIdFieldName, loginId);
        clickOnButton(AccessControl.loginIdOkButton);
        clickOnTab(AccessControl.securityGroupListTab);
        securityGroupList = getAllGridColumnValue(AccessControl.loginIdSecurityGroupListGridContainer, AccessControl.loginIdSecurityGroupColumn);

        testStepInfo("WR-V-35484-0010.02");
        for (String securityGroups : securityGroupList) {
            clickOnSideTab(GOR.accessControlMenu);
            clickOnAccessControlTab(GOR.menuItemAccessSubMenu);
//        accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
            filterGridColumn(AccessControl_MenuItemAccess.securityGroupColumn, securityGroups);
            clickOnGridRow(AccessControl.divIDSecurityGroupListGrid, securityGroups, false);
            accessControl.selectDropdownMenuItemAccessValue("AC");
            clickOnTab("Menu Item Access");
//        administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Form View","tab_identification","Form");
            administration.selectMenuItemProcessAccessType("Access Type", "Login ID Form View", "Tabsheet", "V");
//        administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
//        administration.scrollUpMenuItemAccess();
//        administration.clickOnTabs("Menu Item Access");
            clickOnAccessControlButton("Save", "tab_identification");
        }
        reLogin();
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Login Id");
        accessControl.enterQueryDetails(loginIdFieldName, loginId);
        clickOnButton("Ok");
        accessControl.verifyTabPresent("Logins");
        clickOnTab("Logins");
        accessControl.verifyButtonisDisabled("New", "pageContent");

//WR-V-35484-0010.03
        testStepInfo("WR-V-35484-0010.03");
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
        accessControl.selectDropdownMenuItemAccessValue("AC");
        clickOnTab("Menu Item Access");
//        administration.clickonMenuItemAccessDropdownIcon("Access Type","Menu Item Access","tab_identification","Form");
//        administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
        administration.selectMenuItemProcessAccessType("Access Type", "Menu Item Access","Form", "E");
//        administration.scrollUpMenuItemAccess();
//        administration.clickOnTabs("Menu Item Access");
        clickOnAccessControlButton("Save","tab_identification");
        reLogin();

        clickOnSideTab("Access Control");
        administration.verifyACTabMayPresent("Menu Item Access");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
        accessControl.selectDropdownMenuItemAccessValue("AC");
        clickOnTab("Menu Item Access");
//        administration.clickonMenuItemAccessDropdownIcon("Access Type","Menu Item Access","tab_identification","Form");
//        administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
        administration.selectMenuItemProcessAccessType("Access Type", "Menu Item Access","Form", "V");
//        administration.scrollUpMenuItemAccess();
//        administration.clickOnTabs("Menu Item Access");
        clickOnConfigurationButtonI1("Cancel","tab_identification");
        administration.clickonPopupButton("Cancel current changes?", "Yes");


//WR-V-35484-0010.11
        testStepInfo("WR-V-35484-0010.11");
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Security Group");
        accessControl.clickOnOK_Btn();
        accessControl.GetSecuritygroupcolumnValues("acSecurityGroupGridContainer","Security Group");
        int list1=	accessControl.GetSecuritygroupcolumnValuesI1("acSecurityGroupGridContainer");
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.GetSecuritygroupcolumnValues("tab_identification","Security Group");
        accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
        int list2=	accessControl.GetSecuritygroupcolumnValuesI1("securityGroupListGridContainer");

  /*
        int counter = 0;

        try {
            for(int i=0;i<list1.size();i++) {
                if(list2.contains(list1.get(i))) {
                    System.out.println(list1.get(i));
                    counter++;
                    System.out.println(counter);
                }else {

                }
            }
            if(list1.size()==counter) {
                testStepPassed("Both the list's contains same elements");
            }
            else {
                testStepFailed("Both the lists are NOT same");
            }
        }catch(Exception e) {
            testStepFailed("Failure"+e.getMessage());
        }
*/

        if(list1==list2) {
            testStepPassed("Both the list's contains same elements");
        }
        else {
            testStepFailed("Both the lists are NOT same");
        }

        /* Revert back */
        reLogin();
        for (String securityGroups : securityGroupList) {
            clickOnSideTab("Access Control");
            clickOnAccessControlTab("Menu Item Access");
            accessControl.selectDropdownMenuItemAccessValue("AC");
            accessControl.clickOnExistingGridColumn("Security Group", securityGroups, "tab_identification");
            clickOnTab("Menu Item Access");
            accessControl.selectOverallDropdownMenu("E");
            clickOnButton("Default All");
            clickOnButton("Save");
        }

        if(accessControl.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }
}
