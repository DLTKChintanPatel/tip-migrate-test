package sanityTestSuites;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SanityTestPrerequisite extends ApplicationKeywords {

    private BaseClass obj;

    public SanityTestPrerequisite(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    public void sanityTestPrerequisite(){
        obj.driver = driver;
        Nonconformance nonconformance = new Nonconformance(obj);

        String loginId = getConfigProperty("UserName");
        String[] securityGroupList;
        String[] moduleNameList = retrieve("ModuleNameList").split(",");

        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.loginIDSubMenu);

        //Start: Getting login id Security Group list
        testStepInfo("Start: Getting login id Security Group list");
        setValueInSpecificField(AccessControl.loginIdFieldName, loginId, false);
        clickOnConfigurationButton(AccessControl.okButtonName, AccessControl.reportingDivId);
        clickOnGridRow(AccessControl.divIDaccessControlLoginIdListGridContainer, loginId, false);
        clickOnTab(AccessControl.securityGroupListTab);
        securityGroupList = getAllGridColumnValue(AccessControl.loginIdSecurityGroupListGridContainer, AccessControl.loginIdSecurityGroupColumn);
        testStepInfo("End: Getting login id Security Group list");
        //End: Getting login id Security Group list

        //Start: Giving access of all menu items to all module
        testStepInfo("Start: Giving access of all menu items to all module");
        for (String securityGroup : securityGroupList){
            clickOnSideTab(GOR.accessControlMenu);
            clickOnAccessControlTab(GOR.menuItemAccessSubMenu);
            filterGridColumn(AccessControl.divIDSecurityGroupListGrid, AccessControl.loginIdSecurityGroupColumn, securityGroup.trim());
            clickOnGridRow(AccessControl.divIDSecurityGroupListGrid, securityGroup.trim(), false);
            selectDropDownValue(AccessControl.moduleDropdown, moduleNameList[0].trim(), false, true);
            clickOnTab(AccessControl.menuItemAccessTabName);
            for(String module : moduleNameList){
                selectDropDownValue(AccessControl.moduleDropdown, module.trim(), false, true);
                nonconformance.clickonAccessDropdownOption("E");
                clickOnButton("Default All");
                clickOnButton("Save");
            }
        }
        testStepInfo("End: Giving access of all menu items to all module");
        //End: Giving access of all menu items to all module

        if (nonconformance.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
