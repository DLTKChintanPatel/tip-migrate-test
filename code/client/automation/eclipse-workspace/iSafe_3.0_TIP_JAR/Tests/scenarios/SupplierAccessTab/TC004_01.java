package scenarios.SupplierAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;

public class TC004_01 extends ApplicationKeywords{

    BaseClass obj;
    AccessControl accessControl;
    Administration administration;

    public TC004_01(BaseClass obj)
    {
        super(obj);
        this.obj=obj;
    }

    public void supplierAccessTab()
    {
        obj.driver = driver;
        accessControl = new AccessControl(obj);
        administration = new Administration(obj);
        String loginIdFieldName = retrieve("LoginIdFieldName");
        String loginId = getConfigProperty("secondUsername");
        String suppilerFieldValue1 = retrieve("SuppilerFieldValue1");
        String suppilerFieldValue2 = retrieve("SuppilerFieldValue2");
        String sitecode1 = retrieve("Sitecode1");
        String sitecode2 = retrieve("Sitecode2");
        String suppilerFieldName = retrieve("SuppilerFieldName");
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Login ID");
        accessControl.enterQueryDetails(loginIdFieldName, loginId);
        clickOnButton("Ok");
        clickOnTab("Supplier Access");



//WR-V-35484-0006.01
        testStepInfo("WR-V-35484-0006.01");
        accessControl.verifyGridConfigurationFieldLabels("Default");

//WR-V-35484-0006.02
        testStepInfo("WR-V-35484-0006.02");
        accessControl.verifyGridConfigurationFieldLabels("Supplier");

//WR-V-35484-0006.03
        testStepInfo("WR-V-35484-0006.03");
        accessControl.verifyGridConfigurationFieldLabels("Supplier Name");

//WR-V-35484-0006.04
        testStepInfo("WR-V-35484-0006.04");
        accessControl.verifyGridConfigurationFieldLabels("Site Code");

//WR-V-35484-0006.05
        testStepInfo("WR-V-35484-0006.05");
        accessControl.verifyGridConfigurationFieldLabels("Revised By");

//WR-V-35484-0006.06
        testStepInfo("WR-V-35484-0006.06");
        accessControl.verifyGridConfigurationFieldLabels("Date Revised");

//WR-V-35484-0006.09 & WR-V-35484-0006.07
        testStepInfo("WR-V-35484-0006.09 & WR-V-35484-0006.07");
        clickOnConfigurationButton("New","reporting");
        accessControl.enterQueryDetailsofProjectAccess("Supplier",suppilerFieldValue1);
        accessControl.enterQueryDetailsofProjectAccess("Site Code",sitecode1);
        clickOnButton("Query");
        administration.clickOnExistingRow("Number",suppilerFieldValue1, "findSupplierQueryResult");
        accessControl.clickOnOkButtonForFindProject("findSupplierQueryResult","Ok");
        clickOnConfigurationButton("Save","pageContent");
        administration.verifyTableContains("Supplier", suppilerFieldValue1, "reporting");
//WR-V-35484-0006.10
        testStepInfo("WR-V-35484-0006.10");
        accessControl.verifyGridFieldValues("loginIdSupplierAccessGridContainer",sitecode1,suppilerFieldValue1,suppilerFieldName);

//WR-V-35484-0006.12
        testStepInfo("WR-V-35484-0006.12");
//        accessControl.verifyLoginDetailsforRevisebByField(loginId, "Revised By", getConfigProperty("UserName"));
        assertEquals(getGridColumnValue("loginIdSupplierAccessGridContainer","Revised By"),getConfigProperty("UserName"), "Revised By column value should be "+getConfigProperty("UserName"));

//WR-V-35484-0006.13
        testStepInfo("WR-V-35484-0006.13");
        accessControl.validateDateRevised("Date Revised", suppilerFieldValue1);

//WR-V-35484-0006.14
        testStepInfo("WR-V-35484-0006.14");
        accessControl.verifyGridConfigurationFieldLabels("Default");
        accessControl.validateGridCheckboxisTrue("loginIdSupplierAccessGridContainer","Default","Supplier Name",suppilerFieldName);

//loginIdSecurityGroupListGridContainer
//WR-V-35484-0006.15
        testStepInfo("WR-V-35484-0006.15");
        clickOnConfigurationButton("New","reporting");
        accessControl.enterQueryDetailsofProjectAccess("Supplier",suppilerFieldValue2);
        accessControl.enterQueryDetailsofProjectAccess("Site Code",sitecode2);
        clickOnButton("Query");
        accessControl.clickOnProcessExistingGridColumn("Site Code",sitecode2 , "supplierListGridContainer");
        accessControl.clickOnOkButtonForFindProject("findSupplierQueryResult","Ok");
        accessControl.verifyGridContainingCheckboxisDefaultValue(sitecode2,"Default", "false");

//WR-V-35484-0006.18
        testStepInfo("WR-V-35484-0006.18");
        accessControl.verifyConfigurationButtonisPresent("Audit Trail");

//WR-V-35484-0006.20
        testStepInfo("WR-V-35484-0006.20");
        accessControl.verifyConfigurationButtonisPresent("All Business Units");

/*testStepInfo("WR-V-35484-0006.21");
clickOnButton("All Business Units");
administration.verifyTableContains("Supplier",suppilerFieldValue1 , AllBussinessUnitGridId);
administration.verifyTableContains("Site Code",sitecode1 , AllBussinessUnitGridId);
administration.verifyTableContains("Site Code",sitecode1 , AllBussinessUnitGridId);
administration.verifyTableContains("Bussiness Unit",bussinessUnit , AllBussinessUnitGridId);*/

        testStepInfo("WR-V-35484-0006.08");
/*accessControl.deleteSuppilerExistingGridRow("reporting", "Delete");
accessControl.clickPopupOK();
accessControl.deleteSuppilerExistingGridRow("reporting", "Delete");
clickOnConfigurationButton("Save","pageContent");*/
        accessControl.deleteTablerecord(sitecode2);
        accessControl.deleteTablerecord(sitecode1);

        if(accessControl.testFailure || administration.testFailure) {
            this.testFailure = true;
        }
    }
}