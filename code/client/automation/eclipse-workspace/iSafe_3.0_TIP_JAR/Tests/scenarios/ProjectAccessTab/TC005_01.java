package scenarios.ProjectAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC005_01 extends ApplicationKeywords{

    BaseClass obj;
    AccessControl accessControl;
    Login_Logout login_logout;
    Administration adminstration;

    public TC005_01(BaseClass obj)
    {
        super(obj);
        this.obj=obj;
    }


    public void projectAccess()
    {
        obj.driver = driver;
        accessControl = new AccessControl(obj);
        adminstration = new Administration(obj);
        String loginIdFieldName = retrieve("LoginIdFieldName");
        String loginId = retrieve("LoginId");
        String projectFieldName = retrieve("ProjectFieldName");
        String contractFieldName = retrieve("ContractFieldName");
        String projectFieldValue = retrieve("ProjectFieldValue");
        String contactFieldValue = retrieve("ContactFieldValue");
        String priorityFieldName = retrieve("PriorityFieldName");
        String priorityFieldValue = retrieve("PriorityFieldValue");
        String bussinessUnit=retrieve("BussinessUnit");
        String AllBussinessUnitGridId= "projectAccessAllBusinessUnits";


        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Login ID");

        accessControl.enterQueryDetails(loginIdFieldName, loginId);
        clickOnButton("Ok");


        clickOnTab("Project Access");
        if(!verifyGridIsEmpty("loginIdSupplierAccessGridContainer")){
            filterGridColumn("loginIdSupplierAccessGridContainer","Project",projectFieldValue);
            if(!verifyGridIsEmpty("loginIdSupplierAccessGridContainer")){
                clickOnGridRow("loginIdSupplierAccessGridContainer","1");
                clickOnConfigurationButton("Delete","reporting");
                clickOnConfigurationButton("Save","pageContent");
            }
        }

//WR-V-35484-0007.16
        testStepInfo("WR-V-35484-0007.16");
        accessControl.ProjectAccessdropdownvalueAbbrevation("A = Allow Access To Only These Projects");
        accessControl.ProjectAccessdropdownvalueAbbrevation("D = Deny Access To These Projects");

//To delete all rows in Grid
//        accessControl.deleteExistingGridRow("reporting", "Delete");

//WR-V-35484-0007.01
        testStepInfo("WR-V-35484-0007.01");
        accessControl.verifyGridConfigurationFieldLabels("Project");
//WR-V-35484-0007.02
        testStepInfo("WR-V-35484-0007.02");
        accessControl.verifyGridConfigurationFieldLabels("Contract");
//WR-V-35484-0007.03
        testStepInfo("WR-V-35484-0007.03");
        accessControl.verifyGridConfigurationFieldLabels("Priority");
//WR-V-35484-0007.04
        testStepInfo("WR-V-35484-0007.04");
        accessControl.verifyGridConfigurationFieldLabels("Revised By");
//WR-V-35484-0007.05
        testStepInfo("WR-V-35484-0007.05");
        accessControl.verifyGridConfigurationFieldLabels("Date Revised");

//WR-V-35484-0007.06//WR-V-35484-0007.09
        testStepInfo("combined of WR-V-35484-0007.06 & WR-V-35484-0007.09");
        clickOnConfigurationButton("New","reporting");
//accessControl.enterQueryDetailsofProjectAccess(contractFieldName,contactFieldValue);
        clickOnButton("Query");
        adminstration.clickOnExistingRow("Project", projectFieldValue, "projectQuery");
        accessControl.clickOnOkButtonForFindProject("findProjectQueryResult","Ok");
        clickOnConfigurationButton("Save","pageContent");

//WR-V-35484-0007.10
        testStepInfo("WR-V-35484-0007.10");
        accessControl.validateColumnDetails(projectFieldName, projectFieldValue);

//WR-V-35484-0007.11
        testStepInfo("WR-V-35484-0007.11");
        accessControl.validateColumnDetails(contractFieldName, contactFieldValue);

//WR-V-35484-0007.12
        testStepInfo("WR-V-35484-0007.12");
        accessControl.validateColumnDetails(priorityFieldName, priorityFieldValue);

//WR-V-35484-0007.13
        testStepInfo("WR-V-35484-0007.13");
        accessControl.verifyLoginDetailsforRevisebByField(getConfigProperty("UserName"), "Revised By", getConfigProperty("UserName"));

//WR-V-35484-0007.14
        testStepInfo("WR-V-35484-0007.14");
        accessControl.validateDateRevised("Date Revised", projectFieldValue);

//WR-V-35484-0007.20
//        testStepInfo("WR-V-35484-0007.20");
//        accessControl.validateAuditTrailUpdateChanges("Date Revised", projectFieldValue,"loginIdSupplierAccessGridContainer","loginIdSupplierHistoryGridContainer","Audit Trail","Ok");
// Ok button
//        accessControl.clickOnOK();

//WR-V-35484-0007.15
        testStepInfo("WR-V-35484-0007.15");
        accessControl.selectFromSettingsDropDownI1("A");
        accessControl.selectFromSettingsDropDownI1("D");

//WR-V-35484-0007.19
        testStepInfo("WR-V-35484-0007.19");
        accessControl.verifyConfigurationButtonisPresent("Audit Trail");

//WR-V-35484-0007.21
        testStepInfo("WR-V-35484-0007.21");
        accessControl.verifyConfigurationButtonisPresent("All Business Units");

//WR-V-35484-0007.22
        testStepInfo("WR-V-35484-0007.22");
        clickOnButton("All Business Units");
//        adminstration.verifyAllBusinessUnitShallContainsUserAssignData("Business Unit",bussinessUnit, projectFieldName,projectFieldValue,AllBussinessUnitGridId);
        accessControl.clickOnOK_btn("projectAccessAllBusinessUnits");

//WR-V-35484-0007.07
        testStepInfo("WR-V-35484-0007.07");
        clickOnConfigurationButton("Delete","reporting");
        clickOnConfigurationButton("Save","pageContent");
        if(waitForElementToBeVisible(accessControl.btn_options, 5)) {
            accessControl.clickOnModalButton("Ok");
        }

        if(accessControl.testFailure || adminstration.testFailure) {
            this.testFailure = true;
        }
    }
}