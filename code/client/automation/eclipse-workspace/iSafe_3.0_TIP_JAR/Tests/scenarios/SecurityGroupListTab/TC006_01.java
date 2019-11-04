package scenarios.SecurityGroupListTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC006_01 extends ApplicationKeywords{

    BaseClass obj;
    AccessControl accessControl;
    Login_Logout login_logout;
    Administration administration;

    public TC006_01(BaseClass obj)
    {
        super(obj);
        this.obj=obj;
    }


    public void securityGroupList()
    {
        obj.driver = driver;
        accessControl = new AccessControl(obj);
        administration = new Administration(obj);
        String loginIdFieldName = retrieve("LoginIdFieldName");
        String loginId = retrieve("LoginId");
        String securityGroup = retrieve("SecurityGroupValue");
        String securityGroupDescription = retrieve("SecurityGroupDescription");
        String securityGroupGridValue = retrieve("SecurityGroupGridValue");
        String AllBussinessUnitGridId="customElementAllBusinessUnits";
        String bussinessUnit=retrieve("BussinessUnit");

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Login ID");
        accessControl.enterQueryDetails(loginIdFieldName, loginId);
        clickOnButton("Ok");
        clickOnTab("Security Group List");
        accessControl.deleteExistingGridRow("reporting", "Delete");
        clickOnConfigurationButton("Save","pageContent");

//WR-V-35484-0008.06 & WR-V-35484-0008.09
        testStepInfo("WR-V-35484-0008.06 & WR-V-35484-0008.09 Both the requirements are been executed in this below steps");
        clickOnConfigurationButton("New","reporting");
        accessControl.enterQueryDetailsofProjectAccess("Security Group", securityGroup);
        accessControl.enterQueryDetailsofProjectAccess("Description", securityGroupDescription);
        clickOnButton("Query");
        accessControl.clickOnOkButtonForFindProject("findSecurityGroupQueryResult","Ok");
        clickOnConfigurationButton("Save","pageContent");


//WR-V-35484-0008.01
        testStepInfo("WR-V-35484-0008.01");
        accessControl.verifyGridConfigurationFieldLabels("Security Group");

//WR-V-35484-0008.02
        testStepInfo("WR-V-35484-0008.02");
        accessControl.verifyGridConfigurationFieldLabels("Description");

//WR-V-35484-0008.03
        testStepInfo("WR-V-35484-0008.03");
        accessControl.verifyGridConfigurationFieldLabels("Manage Public Grid Settings");
        accessControl.validateGridCheckboxisFalse("loginIdSecurityGroupListGridContainer","Manage Public Grid Settings","Security Group",securityGroup);

//WR-V-35484-0008.04
        testStepInfo("WR-V-35484-0008.04");
        accessControl.verifyGridConfigurationFieldLabels("Revised By");

//WR-V-35484-0008.05
        testStepInfo("WR-V-35484-0008.05");
        accessControl.verifyGridConfigurationFieldLabels("Date Revised");

//WR-V-35484-0008.10
        testStepInfo("WR-V-35484-0008.10");
        accessControl.verifySecurityGroupColumnValues("Security Group",securityGroupGridValue );

//WR-V-35484-0008.11
        testStepInfo("WR-V-35484-0008.11");
        accessControl.verifySecurityGroupColumnValues("Description", securityGroupDescription);

//WR-V-35484-0008.12
        testStepInfo("WR-V-35484-0008.12");
        assertEquals(getGridColumnValue("loginIdSecurityGroupListGridContainer","Revised By"),getConfigProperty("UserName"),"Revised By column should contain "+getConfigProperty("UserName"));

//WR-V-35484-0008.13
        testStepInfo("WR-V-35484-0008.13");
        accessControl.validateSecurityDateRevised("Date Revised",securityGroup);

//WR-V-35484-0008.14
        testStepInfo("WR-V-35484-0008.14");
        accessControl.verifyConfigurationButtonisPresent("Audit Trail");

//WR-V-35484-0008.16
        testStepInfo("WR-V-35484-0008.16");
        accessControl.verifyConfigurationButtonisPresent("All Business Units");

//WR-V-35484-0008.15
        testStepInfo("WR-V-35484-0008.15");
        accessControl.validateDateRevisedinProcess("Date Revised", securityGroup,"loginIdSecurityGroupListGridContainer");

//WR-V-35484-0008.07
        testStepInfo("WR-V-35484-0008.07");
        clickOnConfigurationButton("Delete","reporting");
        clickOnConfigurationButton("Save","pageContent");

//To make Application stabilization. 
        testStepInfo("To make Application stabilization");
        clickOnConfigurationButton("New","reporting");
        accessControl.enterQueryDetailsofProjectAccess("Security Group",securityGroup);
        accessControl.enterQueryDetailsofProjectAccess("Description", securityGroupDescription);
        clickOnButton("Query");
        administration.clickOnExistingRow("Security Group",securityGroup, "findSecurityGroupQueryResult");
        accessControl.clickOnOkButtonForFindProject("findSecurityGroupQueryResult","Ok");
        clickOnConfigurationButton("Save","pageContent");


//WR-V-35484-0008.17
        testStepInfo("WR-V-35484-0008.17");
        clickOnButton("All Business Units");
        administration.verifyTableContains("Security Group",securityGroup ,AllBussinessUnitGridId );
        administration.verifyTableContains("Description",securityGroupDescription , AllBussinessUnitGridId);
//        administration.verifyTableContains("Business Unit",bussinessUnit , AllBussinessUnitGridId);
        administration.verifyAllBusinessUnitShallContainsUserAssignData("Business Unit",bussinessUnit, "Security Group",securityGroup,AllBussinessUnitGridId);
        accessControl.clickOnOK_btn("customElementAllBusinessUnits");

        if(accessControl.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }
}