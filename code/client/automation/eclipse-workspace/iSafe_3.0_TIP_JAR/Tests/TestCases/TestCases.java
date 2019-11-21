package TestCases;

import java.io.IOException;
import java.lang.reflect.Method;

import org.testng.annotations.AfterClass;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeClass;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Listeners;
import org.testng.annotations.Parameters;
import org.testng.annotations.Test;
import automationFramework.GenericKeywords;
import baseClass.BaseClass;
import DataCreation.Scenarios.autoLogin_generation;
import de.sstoehr.harreader.HarReaderException;
import pages.ComplaintHandling;
import sanityTestSuites.SanityAccessControl;
import sanityTestSuites.SanityMasterData;
import sanityTestSuites.SanityAuditManagement;
import sanityTestSuites.SanityTestSuite;
import sanityTestSuites.SanityTrainingManagement;
import sanityTestSuites.SanityDocumentManagement;
import sanityTestSuites.*;
import scenarios.LoginID.TC001_01_LoginId;
import scenarios.LoginID.TC001_02_CBU;
import scenarios.LoginID.TC001_03_SuppilerAccess;
import scenarios.LoginID.TC001_04_ProjectAccess;
import scenarios.LoginID.TC001_05_SecurityGroup;
import scenarios.LoginID.TC001_06_ExportLicense;
import scenarios.LoginID.TC001_07_LoginIdList;
import scenarios.Nonconformance.General.Escalation.Escalation;
import scenarios.Nonconformance.Process.Nonconformance.Nonconformances;
import scenarios.QueryTab.TC002_01;
import scenarios.QueryTab.TC002_02;
import scenarios.QueryTab.TC002_03;
import scenarios.ListTab.TC003_01;
import scenarios.ListTab.TC003_02;
import scenarios.ListTab.TC003_03;
import scenarios.Logins.TC003_04_LoginID;
import scenarios.CurrenBusinessUnitTab.TC003_05;
import scenarios.ReceivingInspection.CreateReceivingInspectionWithPreloadedData;
import scenarios.ReceivingInspection.General;
import scenarios.ReceivingInspection.ReceivingInspectionTestDataLoad;
import scenarios.ReceivingInspection.Process;
import scenarios.SupplierAccessTab.TC004_01;
import scenarios.ProjectAccessTab.TC005_01;
import scenarios.SecurityGroupListTab.TC006_01;
import scenarios.ExportLicenseList.TC007_01;
import scenarios.MenuItemAccessTab.TC008_01;
import scenarios.MenuItemAccessTab.TC008_02_AC;
import scenarios.MenuItemAccessTab.TC008_03_AM;
import scenarios.MenuItemAccessTab.TC008_04_CA;
import scenarios.MenuItemAccessTab.TC008_05_CH;
import scenarios.MenuItemAccessTab.TC008_06_GT;
import scenarios.MenuItemAccessTab.TC008_07_IP;
import scenarios.MenuItemAccessTab.TC008_08_NC;
import scenarios.MenuItemAccessTab.TC008_09_RI;
import scenarios.MenuItemAccessTab.TC008_10_SFE;
import scenarios.MenuItemAccessTab.TC008_11_SN;
import scenarios.MenuItemAccessTab.TC008_12_SPC;
import scenarios.MenuItemAccessTab.TC008_13_SR;
import scenarios.MenuItemAccessTab.TC008_14_TM;
import scenarios.MenuItemAccessTab.TC008_15_MD;
import scenarios.MenuItemAccessTab.TC008_16_DM;
import scenarios.Administration.SecurityGroup.TC009_01_QueryTab;
import scenarios.Administration.SecurityGroup.TC009_02_ListTab;
import scenarios.Administration.SecurityGroup.TC009_03_SecurityView;
import scenarios.Administration.SecurityGroup.TC009_04_LoginIDListTab;
import scenarios.Administration.SecurityGroup.TC009_06_ApprovalGroupRelation;
import scenarios.Administration.SecurityGroup.TC009_08_CA_Type_RelationTab;
import scenarios.Administration.SecurityGroup.TC009_09_CH_Type_RelationTab;
import scenarios.Administration.SecurityGroup.TC009_10_NC_Type_RelationTab;
import scenarios.Administration.SecurityGroup.TC009_11_AM_Type_RelationTab;
import scenarios.Administration.SecurityGroup.TC009_12_DM_Type_RelationTab;
import scenarios.Administration.SecurityGroup.TC009_13_NC_Disposition_RelationTab;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_01_General;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_02_ApprovalGroup;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_03_ApprovalGroup_AM;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_04_ApprovalGroup_CA;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_05_ApprovalGroup_CH;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_06_ApprovalGroup_DM;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_07_ApprovalGroup_NC;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_08_ApprovalGroup_TM;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_09_ApprovalGroup_Approval;
import scenarios.CodeMaintenance.ExportLicense.TC011_01_Query;
import scenarios.CodeMaintenance.ExportLicense.TC011_02_List;
import scenarios.CodeMaintenance.ExportLicense.TC011_03_ExportLicense;
import scenarios.CodeMaintenance.ExportLicense.TC011_04_PartNumber_Relation;
import scenarios.CodeMaintenance.ExportLicense.TC011_05_LoginID_Relation;
import scenarios.CodeMaintenance.ExportLicense.TC011_06_CountryCode_Relation;
import scenarios.Setup.BussinessUnit.TC012_01_BusinessUnitList;
import scenarios.Setup.BussinessUnit.TC012_02_Activationtab;
import scenarios.Setup.BussinessUnit.TC012_03_Integration;
import scenarios.Setup.BussinessUnit.TC012_04_BusinessSetup;
import scenarios.Setup.BussinessUnit.TC012_05_History;
import scenarios.Setup.GlobalProductParameters.TC013_01_ActivationTab;
import scenarios.Setup.GlobalProductParameters.TC013_02_CompanySetupTab;
import scenarios.Setup.GlobalProductParameters.TC013_03_PasswordRequirementsTab;
import scenarios.Setup.GlobalProductParameters.TC013_04_History;
import scenarios.Setup.GlobalProductParameters.TC013_05_MenuItemAccess;
import scenarios.MasterData.Warehouse.TC014_01_QueryTab;
import scenarios.AccessControl.General.RecordLock.TC014_01_MenuItemAccess;
import scenarios.AccessControl.General.RecordLock.TC014_02_Query_ListTabs;
import scenarios.AccessControl.General.RecordLock.TC014_03_RecordLockTab;
import scenarios.AccessControl.ACPrerequisites;
import scenarios.CodeMaintenance.Department.TC015_01_General;
import scenarios.CodeMaintenance.SubscriptionIdentifier.TC016_01_General;
import scenarios.CodeMaintenance.Title_Occupation.TC017_01_General;
import scenarios.CodeMaintenance.WorkShift.TC018_01_General;
import scenarios.CodeMaintenance.CountryCode.TC_019_01_CountryCode;
import scenarios.General.ApplicatonWide.TC_020_01_ApplicationWide;
import scenarios.SupplierManagement.SM_REQ_496;
import scenarios.SupplierManagement.SM_REQ_500;
import scenarios.SupplierManagement.SM_REQ_501;
import scenarios.SupplierManagement.SM_REQ_502;
import scenarios.SupplierManagement.SM_REQN_1461;
import scenarios.SupplierManagement.SM_REQN_1537;
import scenarios.SupplierManagement.SM_REQN_1538;
import scenarios.SupplierManagement.SM_REQN_1539;
import scenarios.SupplierManagement.SM_REQN_1540;
import scenarios.SupplierManagement.SM_REQN_1541;
import scenarios.SupplierManagement.SM_REQN_1552;
import scenarios.SupplierManagement.SM_REQN_1566;
import scenarios.SupplierManagement.SM_REQN_1567;
import scenarios.SupplierManagement.SM_REQN_1569;
import scenarios.SupplierManagement.SM_REQ_435;
import scenarios.SupplierManagement.SM_REQ_436;
import scenarios.SupplierManagement.SM_REQ_449;
import scenarios.SupplierManagement.SM_REQ_450;
import scenarios.SupplierManagement.SM_REQ_453;
import scenarios.SupplierManagement.SM_REQ_454;
import scenarios.SupplierManagement.SM_REQ_455;
import scenarios.SupplierManagement.SM_REQ_456;
import scenarios.SupplierManagement.*;
import scenarios.Nonconformance.*;
import scenarios.Nonconformance.SM_REQ_969;
import scenarios.Nonconformance.SM_REQ_938;
import scenarios.Nonconformance.SM_REQN_1608;
import scenarios.Nonconformance.SM_REQ_860;
import scenarios.Nonconformance.SM_REQ_974;
import scenarios.Nonconformance.SM_REQ_883;
import scenarios.Nonconformance.SM_REQN_2105;
import scenarios.Nonconformance.SM_REQ_937;
import scenarios.Nonconformance.SM_REQN_1641;
import scenarios.Nonconformance.SM_REQN_1672;
import scenarios.Nonconformance.SM_REQN_1652;
import scenarios.SupplierManagement.SM_REQ_481;
import scenarios.SupplierManagement.SM_REQN_1587;
import scenarios.SupplierManagement.SM_REQ_515;
import scenarios.SupplierManagement.SM_REQN_1553;
import scenarios.SupplierManagement.SM_REQ_1489;
import utilities.ZapSecurityTest;
import static utilities.Common.getConfigProperty;


@Listeners({ utilities.HtmlReport.class })
public class TestCases {
	private BaseClass obj;


	////////////////////////////////////////////////////////////////////////////////
	// Function Name :
	// Purpose :
	// Parameters :
	// Return Value :
	// Created by :
	// Created on :
	// Remarks :
	/////////////////////////////////////////////////////////////////////////////////

	private void TestStart(String testCaseName) {

		obj.currentTestCaseName = testCaseName;
		obj.setEnvironmentTimeouts();
		obj.reportStart();
		obj.iterationCount.clear();
		obj.iterationCountInTextData();

	}

	@BeforeClass
	@Parameters({ "selenium.machinename", "selenium.host", "selenium.port", "selenium.browser", "selenium.os",
			"selenium.browserVersion", "selenium.osVersion", "TestData.SheetNumber"})
	public void precondition(String machineName, String host, String port, String browser, String os,
							 String browserVersion, String osVersion, String sheetNo) {
		obj = new BaseClass();
		if (os.contains("Android")) {
			obj.startServer(host, port);
			obj.waitTime(10);
		}
		if(getConfigProperty("RunSecurityTest").equalsIgnoreCase("Yes")) {
			ZapSecurityTest.cleanZapScanner();
		}
		obj.setup(machineName, host, port, browser, os, browserVersion, osVersion, sheetNo);
	}

	@AfterClass
	public void closeSessions() {
		obj.closeAllSessions();
		if(getConfigProperty("RunSecurityTest").equalsIgnoreCase("Yes")) {
			ZapSecurityTest.runZapSecurityTest();
		}
	}

	private void TestEnd()
	{
		obj.waitTime(1);
		if (obj.testFailure) {
			GenericKeywords.testFailed();
		}
	}

	//	@BeforeMethod
//	public void before() {
//		obj.testFailure = false;
//	}
//	
	@BeforeMethod
	public void before()
	{
		obj.testFailure = false;
		obj.deleteAllCookies();
	}

	@AfterMethod
	public void aftermethod()
	{
		obj.deleteAllCookies();
		obj.navigateTo(getConfigProperty("AppURL"));
	}

	@Test(alwaysRun = true)
	public void TC_AC_PreRequisites(Method method) {

		TestStart(method.getName());
		ACPrerequisites acprerequisites = new ACPrerequisites(obj);
		acprerequisites.login();
		for (int i = 0; i < acprerequisites.iterationCount.size(); i++) {

			acprerequisites.dataRowNo = Integer.parseInt(acprerequisites.iterationCount.get(i).toString());
			acprerequisites.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			acprerequisites.prerequisites();
		}
		obj.testFailure = acprerequisites.testFailure;
		acprerequisites.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC001_01_LoginId(Method method) {

		TestStart(method.getName());
		TC001_01_LoginId logins = new TC001_01_LoginId(obj);
		logins.login();
		for (int i = 0; i < logins.iterationCount.size(); i++) {
			logins.dataRowNo = Integer.parseInt(logins.iterationCount.get(i).toString());
			logins.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			logins.accessControl_LoginId();
		}
		obj.testFailure = logins.testFailure;
		logins.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC001_02_CBU(Method method) {

		TestStart(method.getName());
		TC001_02_CBU cbu = new TC001_02_CBU(obj);
		cbu.login();
		for (int i = 0; i < cbu.iterationCount.size(); i++) {
			cbu.dataRowNo = Integer.parseInt(cbu.iterationCount.get(i).toString());
			cbu.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			cbu.accessControl_CBU();
		}
		obj.testFailure = cbu.testFailure;
		cbu.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC001_03_SuppilerAccess(Method method) {

		TestStart(method.getName());
		TC001_03_SuppilerAccess supplierAccess = new TC001_03_SuppilerAccess(obj);
		supplierAccess.login();
		for (int i = 0; i < supplierAccess.iterationCount.size(); i++) {
			supplierAccess.dataRowNo = Integer.parseInt(supplierAccess.iterationCount.get(i).toString());
			supplierAccess.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			supplierAccess.accessControl_SupplierAccess();
		}
		obj.testFailure = supplierAccess.testFailure;
		supplierAccess.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1627(Method method) {

		TestStart(method.getName());
		SM_REQN_1627 sM_REQN_1627 = new SM_REQN_1627(obj);
		sM_REQN_1627.login();
		for (int i = 0; i < sM_REQN_1627.iterationCount.size(); i++) {

			sM_REQN_1627.dataRowNo = Integer.parseInt(sM_REQN_1627.iterationCount.get(i).toString());
			sM_REQN_1627.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1627.sM_REQN_1627();
		}
		obj.testFailure = sM_REQN_1627.testFailure;
		sM_REQN_1627.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_919_TC_1(Method method) {

		TestStart(method.getName());
		SM_REQ_919_TC_1 sM_REQ_919_TC_1 = new SM_REQ_919_TC_1(obj);
		//sM_REQ_919_TC_1.login();
		for (int i = 0; i < sM_REQ_919_TC_1.iterationCount.size(); i++) {

			sM_REQ_919_TC_1.dataRowNo = Integer.parseInt(sM_REQ_919_TC_1.iterationCount.get(i).toString());
			sM_REQ_919_TC_1.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_919_TC_1.sM_REQ_919_TC_1();
		}
		obj.testFailure = sM_REQ_919_TC_1.testFailure;
		//sM_REQ_919_TC_1.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_922(Method method) {

		TestStart(method.getName());
		SM_REQ_922 sM_REQ_922 = new SM_REQ_922(obj);
		//sM_REQ_919_TC_1.login();
		for (int i = 0; i < sM_REQ_922.iterationCount.size(); i++) {

			sM_REQ_922.dataRowNo = Integer.parseInt(sM_REQ_922.iterationCount.get(i).toString());
			sM_REQ_922.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_922.sM_REQ_922();
		}
		obj.testFailure = sM_REQ_922.testFailure;
		//sM_REQ_919_TC_1.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_923(Method method) {

		TestStart(method.getName());
		SM_REQ_923 sM_REQ_923 = new SM_REQ_923(obj);
		//sM_REQ_919_TC_1.login();
		for (int i = 0; i < sM_REQ_923.iterationCount.size(); i++) {

			sM_REQ_923.dataRowNo = Integer.parseInt(sM_REQ_923.iterationCount.get(i).toString());
			sM_REQ_923.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_923.sM_REQ_923();
		}
		obj.testFailure = sM_REQ_923.testFailure;
		//sM_REQ_919_TC_1.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_2101(Method method) {

		TestStart(method.getName());
		SM_REQN_2101 sM_REQN_2101 = new SM_REQN_2101(obj);
		sM_REQN_2101.login();
		for (int i = 0; i < sM_REQN_2101.iterationCount.size(); i++) {

			sM_REQN_2101.dataRowNo = Integer.parseInt(sM_REQN_2101.iterationCount.get(i).toString());
			sM_REQN_2101.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_2101.sM_REQN_2101();
		}
		obj.testFailure = sM_REQN_2101.testFailure;
		sM_REQN_2101.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_2102(Method method) {

		TestStart(method.getName());
		SM_REQN_2102 sM_REQN_2102 = new SM_REQN_2102(obj);
		sM_REQN_2102.login();
		for (int i = 0; i < sM_REQN_2102.iterationCount.size(); i++) {

			sM_REQN_2102.dataRowNo = Integer.parseInt(sM_REQN_2102.iterationCount.get(i).toString());
			sM_REQN_2102.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_2102.sM_REQN_2102();
		}
		obj.testFailure = sM_REQN_2102.testFailure;
		sM_REQN_2102.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1594(Method method) {

		TestStart(method.getName());
		SM_REQN_1594 sM_REQN_1594 = new SM_REQN_1594(obj);
		sM_REQN_1594.login();
		for (int i = 0; i < sM_REQN_1594.iterationCount.size(); i++) {

			sM_REQN_1594.dataRowNo = Integer.parseInt(sM_REQN_1594.iterationCount.get(i).toString());
			sM_REQN_1594.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1594.sM_REQN_1594();
		}
		obj.testFailure = sM_REQN_1594.testFailure;
		sM_REQN_1594.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_560(Method method) {

		TestStart(method.getName());
		SM_REQ_560 sM_REQ_560 = new SM_REQ_560(obj);
		sM_REQ_560.login();
		for (int i = 0; i < sM_REQ_560.iterationCount.size(); i++) {

			sM_REQ_560.dataRowNo = Integer.parseInt(sM_REQ_560.iterationCount.get(i).toString());
			sM_REQ_560.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_560.sM_REQ_560();
		}
		obj.testFailure = sM_REQ_560.testFailure;
		sM_REQ_560.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_562(Method method) {

		TestStart(method.getName());
		SM_REQ_562 sM_REQ_562 = new SM_REQ_562(obj);
		sM_REQ_562.login();
		for (int i = 0; i < sM_REQ_562.iterationCount.size(); i++) {

			sM_REQ_562.dataRowNo = Integer.parseInt(sM_REQ_562.iterationCount.get(i).toString());
			sM_REQ_562.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_562.sM_REQ_562();
		}
		obj.testFailure = sM_REQ_562.testFailure;
		sM_REQ_562.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_563(Method method) {

		TestStart(method.getName());
		SM_REQ_563 sM_REQ_563 = new SM_REQ_563(obj);
		//sM_REQN_1573.login();
		for (int i = 0; i < sM_REQ_563.iterationCount.size(); i++) {

			sM_REQ_563.dataRowNo = Integer.parseInt(sM_REQ_563.iterationCount.get(i).toString());
			sM_REQ_563.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_563.sM_REQ_563();
		}
		obj.testFailure = sM_REQ_563.testFailure;
		//sM_REQN_1573.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_564 (Method method) {

		TestStart(method.getName());
		SM_REQ_564 sM_REQ_564 = new SM_REQ_564(obj);
		sM_REQ_564.login();
		for (int i = 0; i < sM_REQ_564.iterationCount.size(); i++) {

			sM_REQ_564.dataRowNo = Integer.parseInt(sM_REQ_564.iterationCount.get(i).toString());
			sM_REQ_564.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_564.sM_REQ_564();
		}
		obj.testFailure = sM_REQ_564.testFailure;
		sM_REQ_564.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_565 (Method method) {

		TestStart(method.getName());
		SM_REQ_565 sM_REQ_565 = new SM_REQ_565(obj);
		sM_REQ_565.login();
		for (int i = 0; i < sM_REQ_565.iterationCount.size(); i++) {

			sM_REQ_565.dataRowNo = Integer.parseInt(sM_REQ_565.iterationCount.get(i).toString());
			sM_REQ_565.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_565.sM_REQ_565();
		}
		obj.testFailure = sM_REQ_565.testFailure;
		sM_REQ_565.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_566 (Method method) {

		TestStart(method.getName());
		SM_REQ_566 sM_REQ_566 = new SM_REQ_566(obj);
		sM_REQ_566.login();
		for (int i = 0; i < sM_REQ_566.iterationCount.size(); i++) {

			sM_REQ_566.dataRowNo = Integer.parseInt(sM_REQ_566.iterationCount.get(i).toString());
			sM_REQ_566.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_566.sM_REQ_566();
		}
		obj.testFailure = sM_REQ_566.testFailure;
		sM_REQ_566.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1573(Method method) {

		TestStart(method.getName());
		SM_REQN_1573 sM_REQN_1573 = new SM_REQN_1573(obj);
		sM_REQN_1573.login();
		for (int i = 0; i < sM_REQN_1573.iterationCount.size(); i++) {

			sM_REQN_1573.dataRowNo = Integer.parseInt(sM_REQN_1573.iterationCount.get(i).toString());
			sM_REQN_1573.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1573.sM_REQN_1573();
		}
		obj.testFailure = sM_REQN_1573.testFailure;
		sM_REQN_1573.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_567(Method method) {

		TestStart(method.getName());
		SM_REQ_567 sM_REQ_567 = new SM_REQ_567(obj);
		//sM_REQN_1573.login();
		for (int i = 0; i < sM_REQ_567.iterationCount.size(); i++) {

			sM_REQ_567.dataRowNo = Integer.parseInt(sM_REQ_567.iterationCount.get(i).toString());
			sM_REQ_567.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_567.sM_REQ_567();
		}
		obj.testFailure = sM_REQ_567.testFailure;
		//sM_REQN_1573.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_568(Method method) {

		TestStart(method.getName());
		SM_REQ_568 sM_REQ_568 = new SM_REQ_568(obj);
		//sM_REQN_1573.login();
		for (int i = 0; i < sM_REQ_568.iterationCount.size(); i++) {

			sM_REQ_568.dataRowNo = Integer.parseInt(sM_REQ_568.iterationCount.get(i).toString());
			sM_REQ_568.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_568.sM_REQ_568();
		}
		obj.testFailure = sM_REQ_568.testFailure;
		//sM_REQN_1573.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_2019(Method method) {

		TestStart(method.getName());
		SM_REQN_2019 sM_REQN_2019 = new SM_REQN_2019(obj);
		sM_REQN_2019.login();
		for (int i = 0; i < sM_REQN_2019.iterationCount.size(); i++) {

			sM_REQN_2019.dataRowNo = Integer.parseInt(sM_REQN_2019.iterationCount.get(i).toString());
			sM_REQN_2019.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_2019.sM_REQN_2019();
		}
		obj.testFailure = sM_REQN_2019.testFailure;
		sM_REQN_2019.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_2015(Method method) {

		TestStart(method.getName());
		SM_REQN_2015 sM_REQN_2015 = new SM_REQN_2015(obj);
		//sM_REQN_1573.login();
		for (int i = 0; i < sM_REQN_2015.iterationCount.size(); i++) {

			sM_REQN_2015.dataRowNo = Integer.parseInt(sM_REQN_2015.iterationCount.get(i).toString());
			sM_REQN_2015.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_2015.sM_REQN_2015();
		}
		obj.testFailure = sM_REQN_2015.testFailure;
		//sM_REQN_1573.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_2018(Method method) {

		TestStart(method.getName());
		SM_REQN_2018 sM_REQN_2018 = new SM_REQN_2018(obj);
		//sM_REQN_1573.login();
		for (int i = 0; i < sM_REQN_2018.iterationCount.size(); i++) {

			sM_REQN_2018.dataRowNo = Integer.parseInt(sM_REQN_2018.iterationCount.get(i).toString());
			sM_REQN_2018.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_2018.sM_REQN_2018();
		}
		obj.testFailure = sM_REQN_2018.testFailure;
		//sM_REQN_1573.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1575(Method method) {

		TestStart(method.getName());
		SM_REQN_1575 sM_REQN_1575 = new SM_REQN_1575(obj);
		sM_REQN_1575.login();
		for (int i = 0; i < sM_REQN_1575.iterationCount.size(); i++) {

			sM_REQN_1575.dataRowNo = Integer.parseInt(sM_REQN_1575.iterationCount.get(i).toString());
			sM_REQN_1575.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1575.sM_REQN_1575();
		}
		obj.testFailure = sM_REQN_1575.testFailure;
		sM_REQN_1575.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1574(Method method) {

		TestStart(method.getName());
		SM_REQN_1574 sM_REQN_1574 = new SM_REQN_1574(obj);
		sM_REQN_1574.login();
		for (int i = 0; i < sM_REQN_1574.iterationCount.size(); i++) {

			sM_REQN_1574.dataRowNo = Integer.parseInt(sM_REQN_1574.iterationCount.get(i).toString());
			sM_REQN_1574.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1574.sM_REQN_1574();
		}
		obj.testFailure = sM_REQN_1574.testFailure;
		sM_REQN_1574.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC001_04_ProjectAccess(Method method) {

		TestStart(method.getName());
		TC001_04_ProjectAccess projectAccess = new TC001_04_ProjectAccess(obj);
		projectAccess.login();
		for (int i = 0; i < projectAccess.iterationCount.size(); i++) {
			projectAccess.dataRowNo = Integer.parseInt(projectAccess.iterationCount.get(i).toString());
			projectAccess.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			projectAccess.accessControl_ProjectAccess();
		}
		obj.testFailure = projectAccess.testFailure;
		projectAccess.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC001_05_SecurityGroup(Method method) {

		TestStart(method.getName());
		TC001_05_SecurityGroup securityGroup = new TC001_05_SecurityGroup(obj);
		securityGroup.login();
		for (int i = 0; i < securityGroup.iterationCount.size(); i++) {
			securityGroup.dataRowNo = Integer.parseInt(securityGroup.iterationCount.get(i).toString());
			securityGroup.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			securityGroup.accessControl_SecurityGroup();
		}
		obj.testFailure = securityGroup.testFailure;
		securityGroup.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC001_06_ExportLicense(Method method) {

		TestStart(method.getName());
		TC001_06_ExportLicense exportLicense = new TC001_06_ExportLicense(obj);
		exportLicense.login();
		for (int i = 0; i < exportLicense.iterationCount.size(); i++) {
			exportLicense.dataRowNo = Integer.parseInt(exportLicense.iterationCount.get(i).toString());
			exportLicense.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			exportLicense.accessControl_ExportLicense();
		}
		obj.testFailure = exportLicense.testFailure;
		exportLicense.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC001_07_LoginIdList(Method method) {

		TestStart(method.getName());
		TC001_07_LoginIdList loginIdList = new TC001_07_LoginIdList(obj);
		loginIdList.login();
		for (int i = 0; i < loginIdList.iterationCount.size(); i++) {
			loginIdList.dataRowNo = Integer.parseInt(loginIdList.iterationCount.get(i).toString());
			loginIdList.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			loginIdList.accessControl_LoginIdList();
		}
		obj.testFailure = loginIdList.testFailure;
		loginIdList.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC002_01(Method method) {

		TestStart(method.getName());
		TC002_01 queryAccessControl = new TC002_01(obj);
		queryAccessControl.login();
		for (int i = 0; i < queryAccessControl.iterationCount.size(); i++) {

			queryAccessControl.dataRowNo = Integer.parseInt(queryAccessControl.iterationCount.get(i).toString());
			queryAccessControl.testStepInfo(
					"WR-V-35484-0002." + (i + 1) + "");
			queryAccessControl.queryAccessControl();
		}
		obj.testFailure = queryAccessControl.testFailure;
		queryAccessControl.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC002_02(Method method) {

		TestStart(method.getName());
		TC002_02 fillAndValidateQueryDetails = new TC002_02(obj);
		fillAndValidateQueryDetails.login();
		for (int i = 0; i < fillAndValidateQueryDetails.iterationCount.size(); i++) {

			fillAndValidateQueryDetails.dataRowNo = Integer.parseInt(fillAndValidateQueryDetails.iterationCount.get(i).toString());
			fillAndValidateQueryDetails.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			fillAndValidateQueryDetails.fillAndValidateQueryDetails();
		}
		obj.testFailure = fillAndValidateQueryDetails.testFailure;
		fillAndValidateQueryDetails.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC003_01(Method method) {

		TestStart(method.getName());
		TC003_01 queryAccessControl = new TC003_01(obj);
		queryAccessControl.login();
		for (int i = 0; i < queryAccessControl.iterationCount.size(); i++) {

			queryAccessControl.dataRowNo = Integer.parseInt(queryAccessControl.iterationCount.get(i).toString());
			queryAccessControl.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			queryAccessControl.queryFormAutoFill();
		}
		obj.testFailure = queryAccessControl.testFailure;
		queryAccessControl.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC003_02(Method method) {

		TestStart(method.getName());
		TC003_02 queryAccessControl = new TC003_02(obj);
		queryAccessControl.login();
		for (int i = 0; i < queryAccessControl.iterationCount.size(); i++) {

			queryAccessControl.dataRowNo = Integer.parseInt(queryAccessControl.iterationCount.get(i).toString());
			queryAccessControl.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			queryAccessControl.queryFormAutoFill();
		}
		obj.testFailure = queryAccessControl.testFailure;
		queryAccessControl.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC003_03(Method method) {

		TestStart(method.getName());
		TC003_03 queryAccessControl = new TC003_03(obj);
		queryAccessControl.login();
		for (int i = 0; i < queryAccessControl.iterationCount.size(); i++) {

			queryAccessControl.dataRowNo = Integer.parseInt(queryAccessControl.iterationCount.get(i).toString());
			queryAccessControl.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			queryAccessControl.queryFormAutoFill();
		}
		obj.testFailure = queryAccessControl.testFailure;
		queryAccessControl.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC003_04_LoginID(Method method) {

		TestStart(method.getName());
		TC003_04_LoginID loginID = new TC003_04_LoginID(obj);
		loginID.login();
		for (int i = 0; i < loginID.iterationCount.size(); i++) {

			loginID.dataRowNo = Integer.parseInt(loginID.iterationCount.get(i).toString());
			loginID.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			loginID.loginID();
		}
		obj.testFailure = loginID.testFailure;
		loginID.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC003_05(Method method) {

		TestStart(method.getName());
		TC003_05 currentBusinessUnit = new TC003_05(obj);
		currentBusinessUnit.login();
		for (int i = 0; i < currentBusinessUnit.iterationCount.size(); i++) {

			currentBusinessUnit.dataRowNo = Integer.parseInt(currentBusinessUnit.iterationCount.get(i).toString());
			currentBusinessUnit.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			currentBusinessUnit.currentBusinessUnit();
		}
		obj.testFailure = currentBusinessUnit.testFailure;
		currentBusinessUnit.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC004_01(Method method) {

		TestStart(method.getName());
		TC004_01 suppilerAccess = new TC004_01(obj);
		suppilerAccess.login();
		for (int i = 0; i < suppilerAccess.iterationCount.size(); i++) {

			suppilerAccess.dataRowNo = Integer.parseInt(suppilerAccess.iterationCount.get(i).toString());
			suppilerAccess.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			suppilerAccess.supplierAccessTab();
		}
		obj.testFailure = suppilerAccess.testFailure;
		suppilerAccess.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC005_01(Method method) {

		TestStart(method.getName());
		TC005_01 projectAccess = new TC005_01(obj);
		projectAccess.login();
		for (int i = 0; i < projectAccess.iterationCount.size(); i++) {

			projectAccess.dataRowNo = Integer.parseInt(projectAccess.iterationCount.get(i).toString());
			projectAccess.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			projectAccess.projectAccess();
		}
		obj.testFailure = projectAccess.testFailure;
		projectAccess.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC006_01(Method method) {

		TestStart(method.getName());
		TC006_01 securityGroupList = new TC006_01(obj);
		securityGroupList.login();
		for (int i = 0; i < securityGroupList.iterationCount.size(); i++) {

			securityGroupList.dataRowNo = Integer.parseInt(securityGroupList.iterationCount.get(i).toString());
			securityGroupList.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			securityGroupList.securityGroupList();
		}
		obj.testFailure = securityGroupList.testFailure;
		securityGroupList.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC007_01(Method method) {

		TestStart(method.getName());
		TC007_01 exportLicenseList = new TC007_01(obj);
		exportLicenseList.login();
		for (int i = 0; i < exportLicenseList.iterationCount.size(); i++) {

			exportLicenseList.dataRowNo = Integer.parseInt(exportLicenseList.iterationCount.get(i).toString());
			exportLicenseList.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			exportLicenseList.exportLicenseList();
		}
		obj.testFailure = exportLicenseList.testFailure;
		exportLicenseList.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_01(Method method) {

		TestStart(method.getName());
		TC008_01 menuItemAccess_SecurityGroup = new TC008_01(obj);
		menuItemAccess_SecurityGroup.login();
		for (int i = 0; i < menuItemAccess_SecurityGroup.iterationCount.size(); i++) {

			menuItemAccess_SecurityGroup.dataRowNo = Integer.parseInt(menuItemAccess_SecurityGroup.iterationCount.get(i).toString());
			menuItemAccess_SecurityGroup.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_SecurityGroup.menuItemAccess_SecurityGroup();
		}
		obj.testFailure = menuItemAccess_SecurityGroup.testFailure;
		menuItemAccess_SecurityGroup.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_02_AC(Method method) {

		TestStart(method.getName());
		TC008_02_AC menuItemAccess_AC = new TC008_02_AC(obj);
		menuItemAccess_AC.login();
		for (int i = 0; i < menuItemAccess_AC.iterationCount.size(); i++) {

			menuItemAccess_AC.dataRowNo = Integer.parseInt(menuItemAccess_AC.iterationCount.get(i).toString());
			menuItemAccess_AC.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_AC.menuItemAccess_AC();
		}
		obj.testFailure = menuItemAccess_AC.testFailure;
		menuItemAccess_AC.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_03_AM(Method method) {

		TestStart(method.getName());
		TC008_03_AM menuItemAccess_AM = new TC008_03_AM(obj);
		menuItemAccess_AM.login();
		for (int i = 0; i < menuItemAccess_AM.iterationCount.size(); i++) {

			menuItemAccess_AM.dataRowNo = Integer.parseInt(menuItemAccess_AM.iterationCount.get(i).toString());
			menuItemAccess_AM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_AM.menuItemAccess_AM();
		}
		obj.testFailure = menuItemAccess_AM.testFailure;
		menuItemAccess_AM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_04_CA(Method method) {

		TestStart(method.getName());
		TC008_04_CA menuItemAccess_CA = new TC008_04_CA(obj);
		menuItemAccess_CA.login();
		for (int i = 0; i < menuItemAccess_CA.iterationCount.size(); i++) {

			menuItemAccess_CA.dataRowNo = Integer.parseInt(menuItemAccess_CA.iterationCount.get(i).toString());
			menuItemAccess_CA.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_CA.menuItemAccess_CA();
		}
		obj.testFailure = menuItemAccess_CA.testFailure;
		menuItemAccess_CA.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_05_CH(Method method) {

		TestStart(method.getName());
		TC008_05_CH menuItemAccess_CH = new TC008_05_CH(obj);
		menuItemAccess_CH.login();
		for (int i = 0; i < menuItemAccess_CH.iterationCount.size(); i++) {

			menuItemAccess_CH.dataRowNo = Integer.parseInt(menuItemAccess_CH.iterationCount.get(i).toString());
			menuItemAccess_CH.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_CH.menuItemAccess_CH();
		}
		obj.testFailure = menuItemAccess_CH.testFailure;
		menuItemAccess_CH.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_06_GT(Method method) {

		TestStart(method.getName());
		TC008_06_GT menuItemAccess_GT = new TC008_06_GT(obj);
		menuItemAccess_GT.login();
		for (int i = 0; i < menuItemAccess_GT.iterationCount.size(); i++) {

			menuItemAccess_GT.dataRowNo = Integer.parseInt(menuItemAccess_GT.iterationCount.get(i).toString());
			menuItemAccess_GT.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_GT.menuItemAccess_GT();
		}
		obj.testFailure = menuItemAccess_GT.testFailure;
		menuItemAccess_GT.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_496(Method method) {

		TestStart(method.getName());
		SM_REQ_496 sM_REQ_496 = new SM_REQ_496(obj);
		sM_REQ_496.login();
		for (int i = 0; i < sM_REQ_496.iterationCount.size(); i++) {

			sM_REQ_496.dataRowNo = Integer.parseInt(sM_REQ_496.iterationCount.get(i).toString());
			sM_REQ_496.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_496.sM_REQ_496();
		}
		obj.testFailure = sM_REQ_496.testFailure;
		sM_REQ_496.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_928(Method method) {

		TestStart(method.getName());
		SM_REQ_928 sM_REQ_928 = new SM_REQ_928(obj);
		//sM_REQ_928.login();
		for (int i = 0; i < sM_REQ_928.iterationCount.size(); i++) {

			sM_REQ_928.dataRowNo = Integer.parseInt(sM_REQ_928.iterationCount.get(i).toString());
			sM_REQ_928.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_928.sM_REQ_928();
		}
		obj.testFailure = sM_REQ_928.testFailure;
		//sM_REQ_928.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0455(Method method) {

		TestStart(method.getName());
		SQM_35371_0455 sQM_35371_0455 = new SQM_35371_0455(obj);
		sQM_35371_0455.login();
		for (int i = 0; i < sQM_35371_0455.iterationCount.size(); i++) {

			sQM_35371_0455.dataRowNo = Integer.parseInt(sQM_35371_0455.iterationCount.get(i).toString());
			sQM_35371_0455.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sQM_35371_0455.sQM_35371_0455();
		}
		obj.testFailure = sQM_35371_0455.testFailure;
		sQM_35371_0455.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_550(Method method) {

		TestStart(method.getName());
		SM_REQ_550 SM_REQ_550 = new SM_REQ_550(obj);
		SM_REQ_550.login();
		for (int i = 0; i < SM_REQ_550.iterationCount.size(); i++) {

			SM_REQ_550.dataRowNo = Integer.parseInt(SM_REQ_550.iterationCount.get(i).toString());
			SM_REQ_550.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM_REQ_550.sM_REQ_550();
		}
		obj.testFailure = SM_REQ_550.testFailure;
		SM_REQ_550.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1565(Method method) {

		TestStart(method.getName());
		SM_REQN_1565 sM_REQN_1565 = new SM_REQN_1565(obj);
		sM_REQN_1565.login();
		for (int i = 0; i < sM_REQN_1565.iterationCount.size(); i++) {

			sM_REQN_1565.dataRowNo = Integer.parseInt(sM_REQN_1565.iterationCount.get(i).toString());
			sM_REQN_1565.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1565.sM_REQN_1565();
		}
		obj.testFailure = sM_REQN_1565.testFailure;
		sM_REQN_1565.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1571(Method method) {

		TestStart(method.getName());
		SM_REQN_1571 sM_REQN_1571 = new SM_REQN_1571(obj);
		sM_REQN_1571.login();
		for (int i = 0; i < sM_REQN_1571.iterationCount.size(); i++) {

			sM_REQN_1571.dataRowNo = Integer.parseInt(sM_REQN_1571.iterationCount.get(i).toString());
			sM_REQN_1571.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1571.sM_REQN_1571();
		}
		obj.testFailure = sM_REQN_1571.testFailure;
		sM_REQN_1571.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1560(Method method) {

		TestStart(method.getName());
		SM_REQN_1560 sM_REQN_1560 = new SM_REQN_1560(obj);
		sM_REQN_1560.login();
		for (int i = 0; i < sM_REQN_1560.iterationCount.size(); i++) {

			sM_REQN_1560.dataRowNo = Integer.parseInt(sM_REQN_1560.iterationCount.get(i).toString());
			sM_REQN_1560.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1560.sM_REQN_1560();
		}
		obj.testFailure = sM_REQN_1560.testFailure;
		sM_REQN_1560.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_07_IP(Method method) {

		TestStart(method.getName());
		TC008_07_IP menuItemAccess_IP = new TC008_07_IP(obj);
		menuItemAccess_IP.login();
		for (int i = 0; i < menuItemAccess_IP.iterationCount.size(); i++) {

			menuItemAccess_IP.dataRowNo = Integer.parseInt(menuItemAccess_IP.iterationCount.get(i).toString());
			menuItemAccess_IP.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_IP.menuItemAccess_IP();
		}
		obj.testFailure = menuItemAccess_IP.testFailure;
		menuItemAccess_IP.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_08_NC(Method method) {

		TestStart(method.getName());
		TC008_08_NC menuItemAccess_NC = new TC008_08_NC(obj);
		menuItemAccess_NC.login();
		for (int i = 0; i < menuItemAccess_NC.iterationCount.size(); i++) {

			menuItemAccess_NC.dataRowNo = Integer.parseInt(menuItemAccess_NC.iterationCount.get(i).toString());
			menuItemAccess_NC.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_NC.menuItemAccess_NC();
		}
		obj.testFailure = menuItemAccess_NC.testFailure;
		menuItemAccess_NC.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_09_RI(Method method) {

		TestStart(method.getName());
		TC008_09_RI menuItemAccess_RI = new TC008_09_RI(obj);
		menuItemAccess_RI.login();
		for (int i = 0; i < menuItemAccess_RI.iterationCount.size(); i++) {

			menuItemAccess_RI.dataRowNo = Integer.parseInt(menuItemAccess_RI.iterationCount.get(i).toString());
			menuItemAccess_RI.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_RI.menuItemAccess_RI();
		}
		obj.testFailure = menuItemAccess_RI.testFailure;
		menuItemAccess_RI.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_10_SFE(Method method) {

		TestStart(method.getName());
		TC008_10_SFE menuItemAccess_SFE = new TC008_10_SFE(obj);
		menuItemAccess_SFE.login();
		for (int i = 0; i < menuItemAccess_SFE.iterationCount.size(); i++) {

			menuItemAccess_SFE.dataRowNo = Integer.parseInt(menuItemAccess_SFE.iterationCount.get(i).toString());
			menuItemAccess_SFE.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_SFE.menuItemAccess_SFE();
		}
		obj.testFailure = menuItemAccess_SFE.testFailure;
		menuItemAccess_SFE.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_11_SN(Method method) {

		TestStart(method.getName());
		TC008_11_SN menuItemAccess_SN = new TC008_11_SN(obj);
		menuItemAccess_SN.login();
		for (int i = 0; i < menuItemAccess_SN.iterationCount.size(); i++) {

			menuItemAccess_SN.dataRowNo = Integer.parseInt(menuItemAccess_SN.iterationCount.get(i).toString());
			menuItemAccess_SN.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_SN.menuItemAccess_SN();
		}
		obj.testFailure = menuItemAccess_SN.testFailure;
		menuItemAccess_SN.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_12_SPC(Method method) {

		TestStart(method.getName());
		TC008_12_SPC menuItemAccess_SPC = new TC008_12_SPC(obj);
		menuItemAccess_SPC.login();
		for (int i = 0; i < menuItemAccess_SPC.iterationCount.size(); i++) {

			menuItemAccess_SPC.dataRowNo = Integer.parseInt(menuItemAccess_SPC.iterationCount.get(i).toString());
			menuItemAccess_SPC.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_SPC.menuItemAccess_SPC();
		}
		obj.testFailure = menuItemAccess_SPC.testFailure;
		menuItemAccess_SPC.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_13_SR(Method method) {

		TestStart(method.getName());
		TC008_13_SR menuItemAccess_SR = new TC008_13_SR(obj);
		menuItemAccess_SR.login();
		for (int i = 0; i < menuItemAccess_SR.iterationCount.size(); i++) {

			menuItemAccess_SR.dataRowNo = Integer.parseInt(menuItemAccess_SR.iterationCount.get(i).toString());
			menuItemAccess_SR.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_SR.menuItemAccess_SR();
		}
		obj.testFailure = menuItemAccess_SR.testFailure;
		menuItemAccess_SR.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_14_TM(Method method) {

		TestStart(method.getName());
		TC008_14_TM menuItemAccess_TM = new TC008_14_TM(obj);
		menuItemAccess_TM.login();
		for (int i = 0; i < menuItemAccess_TM.iterationCount.size(); i++) {

			menuItemAccess_TM.dataRowNo = Integer.parseInt(menuItemAccess_TM.iterationCount.get(i).toString());
			menuItemAccess_TM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_TM.menuItemAccess_TM();
		}
		obj.testFailure = menuItemAccess_TM.testFailure;
		menuItemAccess_TM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_15_MD(Method method) {

		TestStart(method.getName());
		TC008_15_MD menuItemAccess_MD = new TC008_15_MD(obj);
		menuItemAccess_MD.login();
		for (int i = 0; i < menuItemAccess_MD.iterationCount.size(); i++) {

			menuItemAccess_MD.dataRowNo = Integer.parseInt(menuItemAccess_MD.iterationCount.get(i).toString());
			menuItemAccess_MD.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_MD.menuItemAccess_MD();
		}
		obj.testFailure = menuItemAccess_MD.testFailure;
		menuItemAccess_MD.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC008_16_DM(Method method) {

		TestStart(method.getName());
		TC008_16_DM menuItemAccess_DM = new TC008_16_DM(obj);
		menuItemAccess_DM.login();
		for (int i = 0; i < menuItemAccess_DM.iterationCount.size(); i++) {

			menuItemAccess_DM.dataRowNo = Integer.parseInt(menuItemAccess_DM.iterationCount.get(i).toString());
			menuItemAccess_DM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess_DM.menuItemAccess_DM();
		}
		obj.testFailure = menuItemAccess_DM.testFailure;
		menuItemAccess_DM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC009_01_QueryTab(Method method) {

		TestStart(method.getName());
		TC009_01_QueryTab queryTab = new TC009_01_QueryTab(obj);
		queryTab.login();
		for (int i = 0; i < queryTab.iterationCount.size(); i++) {

			queryTab.dataRowNo = Integer.parseInt(queryTab.iterationCount.get(i).toString());
			queryTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			queryTab.queryTab();
		}
		obj.testFailure = queryTab.testFailure;
		queryTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC009_02_ListTab(Method method) {

		TestStart(method.getName());
		TC009_02_ListTab listTab = new TC009_02_ListTab(obj);
		listTab.login();
		for (int i = 0; i < listTab.iterationCount.size(); i++) {

			listTab.dataRowNo = Integer.parseInt(listTab.iterationCount.get(i).toString());
			listTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			listTab.listTab();
		}
		obj.testFailure = listTab.testFailure;
		listTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC009_03_SecurityView(Method method) {

		TestStart(method.getName());
		TC009_03_SecurityView securityViewTab = new TC009_03_SecurityView(obj);
		securityViewTab.login();
		for (int i = 0; i < securityViewTab.iterationCount.size(); i++) {

			securityViewTab.dataRowNo = Integer.parseInt(securityViewTab.iterationCount.get(i).toString());
			securityViewTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			securityViewTab.securityViewTab();
		}
		obj.testFailure = securityViewTab.testFailure;
		securityViewTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC009_04_LoginIDListTab(Method method) {

		TestStart(method.getName());
		TC009_04_LoginIDListTab loginIDListTab = new TC009_04_LoginIDListTab(obj);
		loginIDListTab.login();
		for (int i = 0; i < loginIDListTab.iterationCount.size(); i++) {

			loginIDListTab.dataRowNo = Integer.parseInt(loginIDListTab.iterationCount.get(i).toString());
			loginIDListTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			loginIDListTab.loginIDListTab();
		}
		obj.testFailure = loginIDListTab.testFailure;
		loginIDListTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC009_06_ApprovalGroupRelation(Method method) {

		TestStart(method.getName());
		TC009_06_ApprovalGroupRelation approvalGroupRelation = new TC009_06_ApprovalGroupRelation(obj);
		approvalGroupRelation.login();
		for (int i = 0; i < approvalGroupRelation.iterationCount.size(); i++) {

			approvalGroupRelation.dataRowNo = Integer.parseInt(approvalGroupRelation.iterationCount.get(i).toString());
			approvalGroupRelation.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			approvalGroupRelation.approvalGroupRelation();
		}
		obj.testFailure = approvalGroupRelation.testFailure;
		approvalGroupRelation.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC009_08_CA_Type_RelationTab(Method method) {

		TestStart(method.getName());
		TC009_08_CA_Type_RelationTab caTypeRelationTab = new TC009_08_CA_Type_RelationTab(obj);
		caTypeRelationTab.login();
		for (int i = 0; i < caTypeRelationTab.iterationCount.size(); i++) {

			caTypeRelationTab.dataRowNo = Integer.parseInt(caTypeRelationTab.iterationCount.get(i).toString());
			caTypeRelationTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			caTypeRelationTab.caTypeRelationTab();
		}
		obj.testFailure = caTypeRelationTab.testFailure;
		caTypeRelationTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC009_09_CH_Type_RelationTab(Method method) {

		TestStart(method.getName());
		TC009_09_CH_Type_RelationTab chTypeRelationTab = new TC009_09_CH_Type_RelationTab(obj);
		chTypeRelationTab.login();
		for (int i = 0; i < chTypeRelationTab.iterationCount.size(); i++) {

			chTypeRelationTab.dataRowNo = Integer.parseInt(chTypeRelationTab.iterationCount.get(i).toString());
			chTypeRelationTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			chTypeRelationTab.chTypeRelationTab();
		}
		obj.testFailure = chTypeRelationTab.testFailure;
		chTypeRelationTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC009_10_NC_Type_RelationTab(Method method) {

		TestStart(method.getName());
		TC009_10_NC_Type_RelationTab ncTypeRelationTab = new TC009_10_NC_Type_RelationTab(obj);
		ncTypeRelationTab.login();
		for (int i = 0; i < ncTypeRelationTab.iterationCount.size(); i++) {

			ncTypeRelationTab.dataRowNo = Integer.parseInt(ncTypeRelationTab.iterationCount.get(i).toString());
			ncTypeRelationTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ncTypeRelationTab.ncTypeRelationTab();
		}
		obj.testFailure = ncTypeRelationTab.testFailure;
		ncTypeRelationTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC009_11_AM_Type_RelationTab(Method method) {

		TestStart(method.getName());
		TC009_11_AM_Type_RelationTab amTypeRelationTab = new TC009_11_AM_Type_RelationTab(obj);
		amTypeRelationTab.login();
		for (int i = 0; i < amTypeRelationTab.iterationCount.size(); i++) {

			amTypeRelationTab.dataRowNo = Integer.parseInt(amTypeRelationTab.iterationCount.get(i).toString());
			amTypeRelationTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			amTypeRelationTab.amTypeRelationTab();
		}
		obj.testFailure = amTypeRelationTab.testFailure;
		amTypeRelationTab.logout();
		TestEnd();

	}

	@Test(alwaysRun = true)
	public void TC009_12_DM_Type_RelationTab(Method method) {

		TestStart(method.getName());
		TC009_12_DM_Type_RelationTab dmTypeRelationTab = new TC009_12_DM_Type_RelationTab(obj);
		dmTypeRelationTab.login();
		for (int i = 0; i < dmTypeRelationTab.iterationCount.size(); i++) {

			dmTypeRelationTab.dataRowNo = Integer.parseInt(dmTypeRelationTab.iterationCount.get(i).toString());
			dmTypeRelationTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			dmTypeRelationTab.dmTypeRelationTab();
		}
		obj.testFailure = dmTypeRelationTab.testFailure;
		dmTypeRelationTab.logout();
		TestEnd();

	}

	@Test(alwaysRun = true)
	public void TC009_13_NC_Disposition_RelationTab(Method method) {

		TestStart(method.getName());
		TC009_13_NC_Disposition_RelationTab ncDispositionRelationTab = new TC009_13_NC_Disposition_RelationTab(obj);
		ncDispositionRelationTab.login();
		for (int i = 0; i < ncDispositionRelationTab.iterationCount.size(); i++) {

			ncDispositionRelationTab.dataRowNo = Integer.parseInt(ncDispositionRelationTab.iterationCount.get(i).toString());
			ncDispositionRelationTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ncDispositionRelationTab.ncDispositionRelationTab();
		}
		obj.testFailure = ncDispositionRelationTab.testFailure;
		ncDispositionRelationTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC010_01_General(Method method) {

		TestStart(method.getName());
		TC010_01_General approvalGroupGeneral = new TC010_01_General(obj);
		approvalGroupGeneral.login();
		for (int i = 0; i < approvalGroupGeneral.iterationCount.size(); i++) {

			approvalGroupGeneral.dataRowNo = Integer.parseInt(approvalGroupGeneral.iterationCount.get(i).toString());
			approvalGroupGeneral.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			approvalGroupGeneral.approvalGroupGeneral();
		}
		obj.testFailure = approvalGroupGeneral.testFailure;
		approvalGroupGeneral.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC010_02_ApprovalGroup(Method method) {

		TestStart(method.getName());
		TC010_02_ApprovalGroup approvalGroup_ApprovalGroup = new TC010_02_ApprovalGroup(obj);
		approvalGroup_ApprovalGroup.login();
		for (int i = 0; i < approvalGroup_ApprovalGroup.iterationCount.size(); i++) {

			approvalGroup_ApprovalGroup.dataRowNo = Integer.parseInt(approvalGroup_ApprovalGroup.iterationCount.get(i).toString());
			approvalGroup_ApprovalGroup.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			approvalGroup_ApprovalGroup.approvalGroup_ApprovalGroup();
		}
		obj.testFailure = approvalGroup_ApprovalGroup.testFailure;
		approvalGroup_ApprovalGroup.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC010_03_ApprovalGroup_AM(Method method) {

		TestStart(method.getName());
		TC010_03_ApprovalGroup_AM approvalGroup_AM = new TC010_03_ApprovalGroup_AM(obj);
		approvalGroup_AM.login();
		for (int i = 0; i < approvalGroup_AM.iterationCount.size(); i++) {

			approvalGroup_AM.dataRowNo = Integer.parseInt(approvalGroup_AM.iterationCount.get(i).toString());
			approvalGroup_AM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			approvalGroup_AM.approvalGroup_AM();
		}
		obj.testFailure = approvalGroup_AM.testFailure;
		approvalGroup_AM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC010_04_ApprovalGroup_CA(Method method) {

		TestStart(method.getName());
		TC010_04_ApprovalGroup_CA approvalGroup_CA = new TC010_04_ApprovalGroup_CA(obj);
		approvalGroup_CA.login();
		for (int i = 0; i < approvalGroup_CA.iterationCount.size(); i++) {

			approvalGroup_CA.dataRowNo = Integer.parseInt(approvalGroup_CA.iterationCount.get(i).toString());
			approvalGroup_CA.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			approvalGroup_CA.approvalGroup_CA();
		}
		obj.testFailure = approvalGroup_CA.testFailure;
		approvalGroup_CA.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC010_05_ApprovalGroup_CH(Method method) {

		TestStart(method.getName());
		TC010_05_ApprovalGroup_CH approvalGroup_CH = new TC010_05_ApprovalGroup_CH(obj);
		approvalGroup_CH.login();
		for (int i = 0; i < approvalGroup_CH.iterationCount.size(); i++) {

			approvalGroup_CH.dataRowNo = Integer.parseInt(approvalGroup_CH.iterationCount.get(i).toString());
			approvalGroup_CH.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			approvalGroup_CH.approvalGroup_CH();
		}
		obj.testFailure = approvalGroup_CH.testFailure;
		approvalGroup_CH.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC010_06_ApprovalGroup_DM(Method method) {

		TestStart(method.getName());
		TC010_06_ApprovalGroup_DM approvalGroup_DM = new TC010_06_ApprovalGroup_DM(obj);
		approvalGroup_DM.login();
		for (int i = 0; i < approvalGroup_DM.iterationCount.size(); i++) {

			approvalGroup_DM.dataRowNo = Integer.parseInt(approvalGroup_DM.iterationCount.get(i).toString());
			approvalGroup_DM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			approvalGroup_DM.approvalGroup_DM();
		}
		obj.testFailure = approvalGroup_DM.testFailure;
		approvalGroup_DM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC010_07_ApprovalGroup_NC(Method method) {

		TestStart(method.getName());
		TC010_07_ApprovalGroup_NC approvalGroup_NC = new TC010_07_ApprovalGroup_NC(obj);
		approvalGroup_NC.login();
		for (int i = 0; i < approvalGroup_NC.iterationCount.size(); i++) {

			approvalGroup_NC.dataRowNo = Integer.parseInt(approvalGroup_NC.iterationCount.get(i).toString());
			approvalGroup_NC.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			approvalGroup_NC.approvalGroup_NC();
		}
		obj.testFailure = approvalGroup_NC.testFailure;
		approvalGroup_NC.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC010_08_ApprovalGroup_TM(Method method) {

		TestStart(method.getName());
		TC010_08_ApprovalGroup_TM approvalGroup_TM = new TC010_08_ApprovalGroup_TM(obj);
		approvalGroup_TM.login();
		for (int i = 0; i < approvalGroup_TM.iterationCount.size(); i++) {

			approvalGroup_TM.dataRowNo = Integer.parseInt(approvalGroup_TM.iterationCount.get(i).toString());
			approvalGroup_TM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			approvalGroup_TM.approvalGroup_TM();
		}
		obj.testFailure = approvalGroup_TM.testFailure;
		approvalGroup_TM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC010_09_ApprovalGroup_Approval(Method method) {

		TestStart(method.getName());
		TC010_09_ApprovalGroup_Approval approvalGroup_Approval = new TC010_09_ApprovalGroup_Approval(obj);
		approvalGroup_Approval.login();
		for (int i = 0; i < approvalGroup_Approval.iterationCount.size(); i++) {

			approvalGroup_Approval.dataRowNo = Integer.parseInt(approvalGroup_Approval.iterationCount.get(i).toString());
			approvalGroup_Approval.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			approvalGroup_Approval.approvalGroup_Approval();
		}
		obj.testFailure = approvalGroup_Approval.testFailure;
		approvalGroup_Approval.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC011_01_Query(Method method) {

		TestStart(method.getName());
		TC011_01_Query exportLicense_Query = new TC011_01_Query(obj);
		exportLicense_Query.login();
		for (int i = 0; i < exportLicense_Query.iterationCount.size(); i++) {

			exportLicense_Query.dataRowNo = Integer.parseInt(exportLicense_Query.iterationCount.get(i).toString());
			exportLicense_Query.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			exportLicense_Query.exportLicense_Query();
		}
		obj.testFailure = exportLicense_Query.testFailure;
		exportLicense_Query.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC011_02_List(Method method) {

		TestStart(method.getName());
		TC011_02_List exportLicense_List = new TC011_02_List(obj);
		exportLicense_List.login();
		for (int i = 0; i < exportLicense_List.iterationCount.size(); i++) {

			exportLicense_List.dataRowNo = Integer.parseInt(exportLicense_List.iterationCount.get(i).toString());
			exportLicense_List.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			exportLicense_List.exportLicense_List();
		}
		obj.testFailure = exportLicense_List.testFailure;
		exportLicense_List.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC011_03_ExportLicense(Method method) {

		TestStart(method.getName());
		TC011_03_ExportLicense exportLicense_ExportLicense = new TC011_03_ExportLicense(obj);
		exportLicense_ExportLicense.login();
		for (int i = 0; i < exportLicense_ExportLicense.iterationCount.size(); i++) {

			exportLicense_ExportLicense.dataRowNo = Integer.parseInt(exportLicense_ExportLicense.iterationCount.get(i).toString());
			exportLicense_ExportLicense.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			exportLicense_ExportLicense.exportLicense_ExportLicense();
		}
		obj.testFailure = exportLicense_ExportLicense.testFailure;
		exportLicense_ExportLicense.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC011_04_PartNumber_Relation(Method method) {

		TestStart(method.getName());
		TC011_04_PartNumber_Relation exportLicense_PartNumberRelation = new TC011_04_PartNumber_Relation(obj);
		exportLicense_PartNumberRelation.login();
		for (int i = 0; i < exportLicense_PartNumberRelation.iterationCount.size(); i++) {

			exportLicense_PartNumberRelation.dataRowNo = Integer.parseInt(exportLicense_PartNumberRelation.iterationCount.get(i).toString());
			exportLicense_PartNumberRelation.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			exportLicense_PartNumberRelation.exportLicense_PartNumberRelation();
		}
		obj.testFailure = exportLicense_PartNumberRelation.testFailure;
		exportLicense_PartNumberRelation.logout();
		TestEnd();
	}


	@Test(alwaysRun = true)
	public void TC011_05_LoginID_Relation(Method method) {

		TestStart(method.getName());
		TC011_05_LoginID_Relation exportLicense_LoginIDRelation = new TC011_05_LoginID_Relation(obj);
		exportLicense_LoginIDRelation.login();
		for (int i = 0; i < exportLicense_LoginIDRelation.iterationCount.size(); i++) {

			exportLicense_LoginIDRelation.dataRowNo = Integer.parseInt(exportLicense_LoginIDRelation.iterationCount.get(i).toString());
			exportLicense_LoginIDRelation.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			exportLicense_LoginIDRelation.exportLicense_LoginIDRelation();
		}
		obj.testFailure = exportLicense_LoginIDRelation.testFailure;
		exportLicense_LoginIDRelation.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC011_06_CountryCode_Relation(Method method) {

		TestStart(method.getName());
		TC011_06_CountryCode_Relation exportLicense_CountryCodeRelation = new TC011_06_CountryCode_Relation(obj);
		exportLicense_CountryCodeRelation.login();
		for (int i = 0; i < exportLicense_CountryCodeRelation.iterationCount.size(); i++) {

			exportLicense_CountryCodeRelation.dataRowNo = Integer.parseInt(exportLicense_CountryCodeRelation.iterationCount.get(i).toString());
			exportLicense_CountryCodeRelation.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			exportLicense_CountryCodeRelation.exportLicense_CountryCodeRelation();
		}
		obj.testFailure = exportLicense_CountryCodeRelation.testFailure;
		exportLicense_CountryCodeRelation.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC012_01_BusinessUnitList(Method method) {

		TestStart(method.getName());
		TC012_01_BusinessUnitList businessUnitListTab = new TC012_01_BusinessUnitList(obj);
		businessUnitListTab.login();
		for (int i = 0; i < businessUnitListTab.iterationCount.size(); i++) {

			businessUnitListTab.dataRowNo = Integer.parseInt(businessUnitListTab.iterationCount.get(i).toString());
			businessUnitListTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			businessUnitListTab.businessUnitListTab();
		}
		obj.testFailure = businessUnitListTab.testFailure;
		businessUnitListTab.logout();
		TestEnd();
	}
	@Test(alwaysRun = true)
	public void TC012_02_Activationtab(Method method) {

		TestStart(method.getName());
		TC012_02_Activationtab activationTab = new TC012_02_Activationtab(obj);
		activationTab.login();
		for (int i = 0; i < activationTab.iterationCount.size(); i++) {

			activationTab.dataRowNo = Integer.parseInt(activationTab.iterationCount.get(i).toString());
			activationTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			activationTab.activationTab();
		}
		obj.testFailure = activationTab.testFailure;
		activationTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC012_03_Integration(Method method) {

		TestStart(method.getName());
		TC012_03_Integration integration = new TC012_03_Integration(obj);
		integration.login();
		for (int i = 0; i < integration.iterationCount.size(); i++) {

			integration.dataRowNo = Integer.parseInt(integration.iterationCount.get(i).toString());
			integration.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			integration.integrationTab();
		}
		obj.testFailure = integration.testFailure;
		integration.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC012_04_BusinessSetup(Method method) {

		TestStart(method.getName());
		TC012_04_BusinessSetup businessSetup = new TC012_04_BusinessSetup(obj);
		businessSetup.login();
		for (int i = 0; i < businessSetup.iterationCount.size(); i++) {

			businessSetup.dataRowNo = Integer.parseInt(businessSetup.iterationCount.get(i).toString());
			businessSetup.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			businessSetup.businessSetupTab();
		}
		obj.testFailure = businessSetup.testFailure;
		businessSetup.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC012_05_History(Method method) {

		TestStart(method.getName());
		TC012_05_History history = new TC012_05_History(obj);
		history.login();
		for (int i = 0; i < history.iterationCount.size(); i++) {

			history.dataRowNo = Integer.parseInt(history.iterationCount.get(i).toString());
			history.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			history.historyTab();
		}
		obj.testFailure = history.testFailure;
		history.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC013_01_ActivationTab(Method method) {

		TestStart(method.getName());
		TC013_01_ActivationTab activationTab = new TC013_01_ActivationTab(obj);
		activationTab.login();
		for (int i = 0; i < activationTab.iterationCount.size(); i++) {

			activationTab.dataRowNo = Integer.parseInt(activationTab.iterationCount.get(i).toString());
			activationTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			activationTab.activationTab();
		}
		obj.testFailure = activationTab.testFailure;
		activationTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC013_02_CompanySetupTab(Method method) {

		TestStart(method.getName());
		TC013_02_CompanySetupTab companySetupTab = new TC013_02_CompanySetupTab(obj);
		companySetupTab.login();
		for (int i = 0; i < companySetupTab.iterationCount.size(); i++) {

			companySetupTab.dataRowNo = Integer.parseInt(companySetupTab.iterationCount.get(i).toString());
			companySetupTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			companySetupTab.companySetupTab();
		}
		obj.testFailure = companySetupTab.testFailure;
		companySetupTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC013_03_PasswordRequirementsTab(Method method) {

		TestStart(method.getName());
		TC013_03_PasswordRequirementsTab passwordRequirementsTab = new TC013_03_PasswordRequirementsTab(obj);
		passwordRequirementsTab.login();
		for (int i = 0; i < passwordRequirementsTab.iterationCount.size(); i++) {

			passwordRequirementsTab.dataRowNo = Integer.parseInt(passwordRequirementsTab.iterationCount.get(i).toString());
			passwordRequirementsTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			passwordRequirementsTab.passwordRequirementsTab();
		}
		obj.testFailure = passwordRequirementsTab.testFailure;
		passwordRequirementsTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC013_04_History(Method method) {

		TestStart(method.getName());
		TC013_04_History history = new TC013_04_History(obj);
		history.login();
		for (int i = 0; i < history.iterationCount.size(); i++) {

			history.dataRowNo = Integer.parseInt(history.iterationCount.get(i).toString());
			history.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			history.history();
		}
		obj.testFailure = history.testFailure;
		history.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_478(Method method) {

		TestStart(method.getName());
		SM_REQ_478 applicationWide = new SM_REQ_478(obj);
		applicationWide.login();
		for (int i = 0; i < applicationWide.iterationCount.size(); i++) {

			applicationWide.dataRowNo = Integer.parseInt(applicationWide.iterationCount.get(i).toString());
			applicationWide.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			applicationWide.sM_REQ_478();
		}
		obj.testFailure = applicationWide.testFailure;
		applicationWide.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_486(Method method) {

		TestStart(method.getName());
		SM_REQ_486 applicationWide = new SM_REQ_486(obj);
		applicationWide.login();
		for (int i = 0; i < applicationWide.iterationCount.size(); i++) {

			applicationWide.dataRowNo = Integer.parseInt(applicationWide.iterationCount.get(i).toString());
			applicationWide.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			applicationWide.sM_REQ_486();
		}
		obj.testFailure = applicationWide.testFailure;
		applicationWide.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_529(Method method) {

		TestStart(method.getName());
		SM_REQ_529 sM_REQ_529 = new SM_REQ_529(obj);
		sM_REQ_529.login();
		for (int i = 0; i < sM_REQ_529.iterationCount.size(); i++) {

			sM_REQ_529.dataRowNo = Integer.parseInt(sM_REQ_529.iterationCount.get(i).toString());
			sM_REQ_529.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_529.sM_REQ_529();
		}
		obj.testFailure = sM_REQ_529.testFailure;
		sM_REQ_529.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_530(Method method) {

		TestStart(method.getName());
		SM_REQ_530 sM_REQ_530 = new SM_REQ_530(obj);
		sM_REQ_530.login();
		for (int i = 0; i < sM_REQ_530.iterationCount.size(); i++) {

			sM_REQ_530.dataRowNo = Integer.parseInt(sM_REQ_530.iterationCount.get(i).toString());
			sM_REQ_530.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_530.sM_REQ_530();
		}
		obj.testFailure = sM_REQ_530.testFailure;
		sM_REQ_530.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_532(Method method) {

		TestStart(method.getName());
		SM_REQ_532 sM_REQ_532 = new SM_REQ_532(obj);
		sM_REQ_532.login();
		for (int i = 0; i < sM_REQ_532.iterationCount.size(); i++) {

			sM_REQ_532.dataRowNo = Integer.parseInt(sM_REQ_532.iterationCount.get(i).toString());
			sM_REQ_532.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_532.sM_REQ_532();
		}
		obj.testFailure = sM_REQ_532.testFailure;
		sM_REQ_532.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_534(Method method) {

		TestStart(method.getName());
		SM_REQ_534 sM_REQ_534 = new SM_REQ_534(obj);
		sM_REQ_534.login();
		for (int i = 0; i < sM_REQ_534.iterationCount.size(); i++) {

			sM_REQ_534.dataRowNo = Integer.parseInt(sM_REQ_534.iterationCount.get(i).toString());
			sM_REQ_534.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_534.sM_REQ_534();
		}
		obj.testFailure = sM_REQ_534.testFailure;
		sM_REQ_534.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_535(Method method) {

		TestStart(method.getName());
		SM_REQ_535 sM_REQ_535 = new SM_REQ_535(obj);
		sM_REQ_535.login();
		for (int i = 0; i < sM_REQ_535.iterationCount.size(); i++) {

			sM_REQ_535.dataRowNo = Integer.parseInt(sM_REQ_535.iterationCount.get(i).toString());
			sM_REQ_535.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_535.sM_REQ_535();
		}
		obj.testFailure = sM_REQ_535.testFailure;
		sM_REQ_535.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_536(Method method) {

		TestStart(method.getName());
		SM_REQ_536 sM_REQ_536 = new SM_REQ_536(obj);
		sM_REQ_536.login();
		for (int i = 0; i < sM_REQ_536.iterationCount.size(); i++) {

			sM_REQ_536.dataRowNo = Integer.parseInt(sM_REQ_536.iterationCount.get(i).toString());
			sM_REQ_536.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_536.sM_REQ_536();
		}
		obj.testFailure = sM_REQ_536.testFailure;
		sM_REQ_536.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_538(Method method) {

		TestStart(method.getName());
		SM_REQ_538 sM_REQ_538 = new SM_REQ_538(obj);
		sM_REQ_538.login();
		for (int i = 0; i < sM_REQ_538.iterationCount.size(); i++) {

			sM_REQ_538.dataRowNo = Integer.parseInt(sM_REQ_538.iterationCount.get(i).toString());
			sM_REQ_538.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_538.sM_REQ_538();
		}
		obj.testFailure = sM_REQ_538.testFailure;
		sM_REQ_538.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_539(Method method) {

		TestStart(method.getName());
		SM_REQ_539 sM_REQ_539 = new SM_REQ_539(obj);
		sM_REQ_539.login();
		for (int i = 0; i < sM_REQ_539.iterationCount.size(); i++) {

			sM_REQ_539.dataRowNo = Integer.parseInt(sM_REQ_539.iterationCount.get(i).toString());
			sM_REQ_539.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_539.sM_REQ_539();
		}
		obj.testFailure = sM_REQ_539.testFailure;
		sM_REQ_539.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1559(Method method) {

		TestStart(method.getName());
		SM_REQN_1559 sM_REQN_1559 = new SM_REQN_1559(obj);
		sM_REQN_1559.login();
		for (int i = 0; i < sM_REQN_1559.iterationCount.size(); i++) {

			sM_REQN_1559.dataRowNo = Integer.parseInt(sM_REQN_1559.iterationCount.get(i).toString());
			sM_REQN_1559.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1559.sM_REQN_1559();
		}
		obj.testFailure = sM_REQN_1559.testFailure;
		sM_REQN_1559.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_479(Method method) {

		TestStart(method.getName());
		SM_REQ_479 applicationWide = new SM_REQ_479(obj);
		applicationWide.login();
		for (int i = 0; i < applicationWide.iterationCount.size(); i++) {

			applicationWide.dataRowNo = Integer.parseInt(applicationWide.iterationCount.get(i).toString());
			applicationWide.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			applicationWide.sM_REQ_479();
		}
		obj.testFailure = applicationWide.testFailure;
		applicationWide.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC013_05_MenuItemAccess(Method method) {

		TestStart(method.getName());
		TC013_05_MenuItemAccess menuItemAccess = new TC013_05_MenuItemAccess(obj);
		menuItemAccess.login();
		for (int i = 0; i < menuItemAccess.iterationCount.size(); i++) {

			menuItemAccess.dataRowNo = Integer.parseInt(menuItemAccess.iterationCount.get(i).toString());
			menuItemAccess.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess.menuItemAccess();
		}
		obj.testFailure = menuItemAccess.testFailure;
		menuItemAccess.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC014_01_QueryTab(Method method) {

		TestStart(method.getName());
		TC014_01_QueryTab queryTab = new TC014_01_QueryTab(obj);
		queryTab.login();
		for (int i = 0; i < queryTab.iterationCount.size(); i++) {

			queryTab.dataRowNo = Integer.parseInt(queryTab.iterationCount.get(i).toString());
			queryTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			queryTab.queryTab();
		}
		obj.testFailure = queryTab.testFailure;
		queryTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC014_01_MenuItemAccess(Method method) {

		TestStart(method.getName());
		TC014_01_MenuItemAccess menuItemAccess = new TC014_01_MenuItemAccess(obj);
		menuItemAccess.login();
		for (int i = 0; i < menuItemAccess.iterationCount.size(); i++) {

			menuItemAccess.dataRowNo = Integer.parseInt(menuItemAccess.iterationCount.get(i).toString());
			menuItemAccess.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			menuItemAccess.menuItemAccess();
		}
		obj.testFailure = menuItemAccess.testFailure;
		menuItemAccess.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC014_02_Query_ListTabs(Method method) {

		TestStart(method.getName());
		TC014_02_Query_ListTabs queryListTabs = new TC014_02_Query_ListTabs(obj);
		queryListTabs.login();
		for (int i = 0; i < queryListTabs.iterationCount.size(); i++) {

			queryListTabs.dataRowNo = Integer.parseInt(queryListTabs.iterationCount.get(i).toString());
			queryListTabs.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			queryListTabs.queryListTabs();
		}
		obj.testFailure = queryListTabs.testFailure;
		queryListTabs.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC014_03_RecordLockTab(Method method) {

		TestStart(method.getName());
		TC014_03_RecordLockTab recordLockTab = new TC014_03_RecordLockTab(obj);
		recordLockTab.login();
		for (int i = 0; i < recordLockTab.iterationCount.size(); i++) {

			recordLockTab.dataRowNo = Integer.parseInt(recordLockTab.iterationCount.get(i).toString());
			recordLockTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			recordLockTab.recordLockTab();
		}
		obj.testFailure = recordLockTab.testFailure;
		recordLockTab.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC015_01_General(Method method) {

		TestStart(method.getName());
		TC015_01_General department_General = new TC015_01_General(obj);
		department_General.login();
		for (int i = 0; i < department_General.iterationCount.size(); i++) {

			department_General.dataRowNo = Integer.parseInt(department_General.iterationCount.get(i).toString());
			department_General.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			department_General.department_General();
		}
		obj.testFailure = department_General.testFailure;
		department_General.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC016_01_General(Method method) {

		TestStart(method.getName());
		TC016_01_General subscriptionIdentifier_General = new TC016_01_General(obj);
		subscriptionIdentifier_General.login();
		for (int i = 0; i < subscriptionIdentifier_General.iterationCount.size(); i++) {

			subscriptionIdentifier_General.dataRowNo = Integer.parseInt(subscriptionIdentifier_General.iterationCount.get(i).toString());
			subscriptionIdentifier_General.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			subscriptionIdentifier_General.subscriptionIdentifier_General();
		}
		obj.testFailure = subscriptionIdentifier_General.testFailure;
		subscriptionIdentifier_General.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC017_01_General(Method method) {

		TestStart(method.getName());
		TC017_01_General title_Occupation_General = new TC017_01_General(obj);
		title_Occupation_General.login();
		for (int i = 0; i < title_Occupation_General.iterationCount.size(); i++) {

			title_Occupation_General.dataRowNo = Integer.parseInt(title_Occupation_General.iterationCount.get(i).toString());
			title_Occupation_General.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			title_Occupation_General.title_Occupation_General();
		}
		obj.testFailure = title_Occupation_General.testFailure;
		title_Occupation_General.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC018_01_General(Method method) {

		TestStart(method.getName());
		TC018_01_General workShift_General = new TC018_01_General(obj);
		workShift_General.login();
		for (int i = 0; i < workShift_General.iterationCount.size(); i++) {

			workShift_General.dataRowNo = Integer.parseInt(workShift_General.iterationCount.get(i).toString());
			workShift_General.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			workShift_General.workShift_General();
		}
		obj.testFailure = workShift_General.testFailure;
		workShift_General.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_019_01_CountryCode(Method method) {

		TestStart(method.getName());
		TC_019_01_CountryCode countryCode_General = new TC_019_01_CountryCode(obj);
		countryCode_General.login();
		for (int i = 0; i < countryCode_General.iterationCount.size(); i++) {

			countryCode_General.dataRowNo = Integer.parseInt(countryCode_General.iterationCount.get(i).toString());
			countryCode_General.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			countryCode_General.countryCode_General();
		}
		obj.testFailure = countryCode_General.testFailure;
		countryCode_General.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_020_01_ApplicationWide(Method method) {

		TestStart(method.getName());
		TC_020_01_ApplicationWide applicationWide = new TC_020_01_ApplicationWide(obj);
		applicationWide.login();
		for (int i = 0; i < applicationWide.iterationCount.size(); i++) {

			applicationWide.dataRowNo = Integer.parseInt(applicationWide.iterationCount.get(i).toString());
			applicationWide.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			applicationWide.applicationWide();
		}
		obj.testFailure = applicationWide.testFailure;
		applicationWide.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void sM_REQ_496(Method method) {

		TestStart(method.getName());
		SM_REQ_496 sM_REQ_496 = new SM_REQ_496(obj);
		sM_REQ_496.login();
		for (int i = 0; i < sM_REQ_496.iterationCount.size(); i++) {

			sM_REQ_496.dataRowNo = Integer.parseInt(sM_REQ_496.iterationCount.get(i).toString());
			sM_REQ_496.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_496.sM_REQ_496();
		}
		obj.testFailure = sM_REQ_496.testFailure;
		sM_REQ_496.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1462(Method method) {

		TestStart(method.getName());
		SM_REQN_1462 sM_REQN_1462 = new SM_REQN_1462(obj);
		sM_REQN_1462.login();
		for (int i = 0; i < sM_REQN_1462.iterationCount.size(); i++) {

			sM_REQN_1462.dataRowNo = Integer.parseInt(sM_REQN_1462.iterationCount.get(i).toString());
			sM_REQN_1462.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1462.sM_REQN_1462();
		}
		obj.testFailure = sM_REQN_1462.testFailure;
		//sM_REQN_1573.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1464(Method method) {

		TestStart(method.getName());
		SM_REQN_1464 sM_REQN_1464 = new SM_REQN_1464(obj);
		sM_REQN_1464.login();
		for (int i = 0; i < sM_REQN_1464.iterationCount.size(); i++) {

			sM_REQN_1464.dataRowNo = Integer.parseInt(sM_REQN_1464.iterationCount.get(i).toString());
			sM_REQN_1464.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1464.sM_REQN_1464();
		}
		obj.testFailure = sM_REQN_1464.testFailure;

		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_453(Method method) {

		TestStart(method.getName());
		SM_REQ_453 sM_REQ_453 = new SM_REQ_453(obj);
		sM_REQ_453.login();
		for (int i = 0; i < sM_REQ_453.iterationCount.size(); i++) {

			sM_REQ_453.dataRowNo = Integer.parseInt(sM_REQ_453.iterationCount.get(i).toString());
			sM_REQ_453.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_453.sm_REQ_453();
		}
		obj.testFailure = sM_REQ_453.testFailure;
		sM_REQ_453.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_500(Method method) {

		TestStart(method.getName());
		SM_REQ_500 sM_REQ_500 = new SM_REQ_500(obj);
		sM_REQ_500.login();
		for (int i = 0; i < sM_REQ_500.iterationCount.size(); i++) {

			sM_REQ_500.dataRowNo = Integer.parseInt(sM_REQ_500.iterationCount.get(i).toString());
			sM_REQ_500.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_500.sM_REQ_500();
		}
		obj.testFailure = sM_REQ_500.testFailure;
		sM_REQ_500.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_501(Method method) {

		TestStart(method.getName());
		SM_REQ_501 sM_REQ_501 = new SM_REQ_501(obj);
		sM_REQ_501.login();
		for (int i = 0; i < sM_REQ_501.iterationCount.size(); i++) {

			sM_REQ_501.dataRowNo = Integer.parseInt(sM_REQ_501.iterationCount.get(i).toString());
			sM_REQ_501.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_501.sM_REQ_501();
		}
		obj.testFailure = sM_REQ_501.testFailure;
		sM_REQ_501.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_502(Method method) {

		TestStart(method.getName());
		SM_REQ_502 sM_REQ_502 = new SM_REQ_502(obj);
		sM_REQ_502.login();
		for (int i = 0; i < sM_REQ_502.iterationCount.size(); i++) {

			sM_REQ_502.dataRowNo = Integer.parseInt(sM_REQ_502.iterationCount.get(i).toString());
			sM_REQ_502.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_502.sM_REQ_502();
		}
		obj.testFailure = sM_REQ_502.testFailure;
		sM_REQ_502.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1537(Method method) {

		TestStart(method.getName());
		SM_REQN_1537 sM_REQN_1537 = new SM_REQN_1537(obj);
		sM_REQN_1537.login();
		for (int i = 0; i < sM_REQN_1537.iterationCount.size(); i++) {

			sM_REQN_1537.dataRowNo = Integer.parseInt(sM_REQN_1537.iterationCount.get(i).toString());
			sM_REQN_1537.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1537.sM_REQN_1537();
		}
		obj.testFailure = sM_REQN_1537.testFailure;
		sM_REQN_1537.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1538(Method method) {

		TestStart(method.getName());
		SM_REQN_1538 sM_REQN_1538 = new SM_REQN_1538(obj);
		sM_REQN_1538.login();
		for (int i = 0; i < sM_REQN_1538.iterationCount.size(); i++) {

			sM_REQN_1538.dataRowNo = Integer.parseInt(sM_REQN_1538.iterationCount.get(i).toString());
			sM_REQN_1538.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1538.sM_REQN_1538();
		}
		obj.testFailure = sM_REQN_1538.testFailure;
		sM_REQN_1538.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1539(Method method) {

		TestStart(method.getName());
		SM_REQN_1539 sM_REQN_1539 = new SM_REQN_1539(obj);
		sM_REQN_1539.login();
		for (int i = 0; i < sM_REQN_1539.iterationCount.size(); i++) {

			sM_REQN_1539.dataRowNo = Integer.parseInt(sM_REQN_1539.iterationCount.get(i).toString());
			sM_REQN_1539.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1539.sM_REQN_1539();
		}
		obj.testFailure = sM_REQN_1539.testFailure;
		sM_REQN_1539.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_454(Method method) {

		TestStart(method.getName());
		SM_REQ_454 sM_REQ_454 = new SM_REQ_454(obj);
		sM_REQ_454.login();
		for (int i = 0; i < sM_REQ_454.iterationCount.size(); i++) {

			sM_REQ_454.dataRowNo = Integer.parseInt(sM_REQ_454.iterationCount.get(i).toString());
			sM_REQ_454.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_454.sM_REQ_454();
		}
		obj.testFailure = sM_REQ_454.testFailure;
		sM_REQ_454.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_455(Method method) {

		TestStart(method.getName());
		SM_REQ_455 sM_REQ_455 = new SM_REQ_455(obj);
		sM_REQ_455.login();
		for (int i = 0; i < sM_REQ_455.iterationCount.size(); i++) {

			sM_REQ_455.dataRowNo = Integer.parseInt(sM_REQ_455.iterationCount.get(i).toString());
			sM_REQ_455.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_455.sM_REQ_455();
		}
		obj.testFailure = sM_REQ_455.testFailure;
		sM_REQ_455.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_456(Method method) {

		TestStart(method.getName());
		SM_REQ_456 sM_REQ_456 = new SM_REQ_456(obj);
		sM_REQ_456.login();
		for (int i = 0; i < sM_REQ_456.iterationCount.size(); i++) {

			sM_REQ_456.dataRowNo = Integer.parseInt(sM_REQ_456.iterationCount.get(i).toString());
			sM_REQ_456.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_456.sM_REQ_456();
		}
		obj.testFailure = sM_REQ_456.testFailure;
		sM_REQ_456.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_435(Method method) {

		TestStart(method.getName());
		SM_REQ_435 sM_REQ_435 = new SM_REQ_435(obj);
		sM_REQ_435.login();
		for (int i = 0; i < sM_REQ_435.iterationCount.size(); i++) {

			sM_REQ_435.dataRowNo = Integer.parseInt(sM_REQ_435.iterationCount.get(i).toString());
			sM_REQ_435.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_435.sM_REQ_435();
		}
		obj.testFailure = sM_REQ_435.testFailure;
		sM_REQ_435.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_436(Method method) {

		TestStart(method.getName());
		SM_REQ_436 sM_REQ_436 = new SM_REQ_436(obj);
		sM_REQ_436.login();
		for (int i = 0; i < sM_REQ_436.iterationCount.size(); i++) {

			sM_REQ_436.dataRowNo = Integer.parseInt(sM_REQ_436.iterationCount.get(i).toString());
			sM_REQ_436.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_436.sM_REQ_436();
		}
		obj.testFailure = sM_REQ_436.testFailure;
		sM_REQ_436.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1540(Method method) {

		TestStart(method.getName());
		SM_REQN_1540 sM_REQN_1540 = new SM_REQN_1540(obj);
		sM_REQN_1540.login();
		for (int i = 0; i < sM_REQN_1540.iterationCount.size(); i++) {

			sM_REQN_1540.dataRowNo = Integer.parseInt(sM_REQN_1540.iterationCount.get(i).toString());
			sM_REQN_1540.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1540.sM_REQN_1540();
		}
		obj.testFailure = sM_REQN_1540.testFailure;
		sM_REQN_1540.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1541(Method method) {

		TestStart(method.getName());
		SM_REQN_1541 sM_REQN_1541 = new SM_REQN_1541(obj);
		sM_REQN_1541.login();
		for (int i = 0; i < sM_REQN_1541.iterationCount.size(); i++) {

			sM_REQN_1541.dataRowNo = Integer.parseInt(sM_REQN_1541.iterationCount.get(i).toString());
			sM_REQN_1541.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1541.sM_REQN_1541();
		}
		obj.testFailure = sM_REQN_1541.testFailure;
		sM_REQN_1541.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1566(Method method) {

		TestStart(method.getName());
		SM_REQN_1566 sM_REQN_1566 = new SM_REQN_1566(obj);
		sM_REQN_1566.login();
		for (int i = 0; i < sM_REQN_1566.iterationCount.size(); i++) {

			sM_REQN_1566.dataRowNo = Integer.parseInt(sM_REQN_1566.iterationCount.get(i).toString());
			sM_REQN_1566.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1566.sM_REQN_1566();
		}
		obj.testFailure = sM_REQN_1566.testFailure;
		sM_REQN_1566.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1567(Method method) {

		TestStart(method.getName());
		SM_REQN_1567 sM_REQN_1567 = new SM_REQN_1567(obj);
		sM_REQN_1567.login();
		for (int i = 0; i < sM_REQN_1567.iterationCount.size(); i++) {

			sM_REQN_1567.dataRowNo = Integer.parseInt(sM_REQN_1567.iterationCount.get(i).toString());
			sM_REQN_1567.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1567.sM_REQN_1567();
		}
		obj.testFailure = sM_REQN_1567.testFailure;
		sM_REQN_1567.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1569(Method method) {

		TestStart(method.getName());
		SM_REQN_1569 sM_REQN_1569 = new SM_REQN_1569(obj);
		sM_REQN_1569.login();
		for (int i = 0; i < sM_REQN_1569.iterationCount.size(); i++) {

			sM_REQN_1569.dataRowNo = Integer.parseInt(sM_REQN_1569.iterationCount.get(i).toString());
			sM_REQN_1569.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1569.sM_REQN_1569();
		}
		obj.testFailure = sM_REQN_1569.testFailure;
		sM_REQN_1569.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1570(Method method) {

		TestStart(method.getName());
		SM_REQN_1570 sM_REQN_1570 = new SM_REQN_1570(obj);
		sM_REQN_1570.login();
		for (int i = 0; i < sM_REQN_1570.iterationCount.size(); i++) {

			sM_REQN_1570.dataRowNo = Integer.parseInt(sM_REQN_1570.iterationCount.get(i).toString());
			sM_REQN_1570.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1570.sM_REQN_1570();
		}
		obj.testFailure = sM_REQN_1570.testFailure;
		sM_REQN_1570.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1461(Method method) {

		TestStart(method.getName());
		SM_REQN_1461 sM_REQN_1461 = new SM_REQN_1461(obj);
		sM_REQN_1461.login();
		for (int i = 0; i < sM_REQN_1461.iterationCount.size(); i++) {

			sM_REQN_1461.dataRowNo = Integer.parseInt(sM_REQN_1461.iterationCount.get(i).toString());
			sM_REQN_1461.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1461.tC_SM_REQN_1461();
		}
		obj.testFailure = sM_REQN_1461.testFailure;
		sM_REQN_1461.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_458(Method method) {

		TestStart(method.getName());
		SM_REQ_458 tC_SM_REQ_458 = new SM_REQ_458(obj);
		tC_SM_REQ_458.login();
		for (int i = 0; i < tC_SM_REQ_458.iterationCount.size(); i++) {

			tC_SM_REQ_458.dataRowNo = Integer.parseInt(tC_SM_REQ_458.iterationCount.get(i).toString());
			tC_SM_REQ_458.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_458.tC_SM_REQ_458();
		}
		obj.testFailure = tC_SM_REQ_458.testFailure;
		tC_SM_REQ_458.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_459(Method method) {

		TestStart(method.getName());
		SM_REQ_459 tC_SM_REQ_459 = new SM_REQ_459(obj);
		tC_SM_REQ_459.login();
		for (int i = 0; i < tC_SM_REQ_459.iterationCount.size(); i++) {

			tC_SM_REQ_459.dataRowNo = Integer.parseInt(tC_SM_REQ_459.iterationCount.get(i).toString());
			tC_SM_REQ_459.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_459.tC_SM_REQ_459();
		}
		obj.testFailure = tC_SM_REQ_459.testFailure;
		tC_SM_REQ_459.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1576(Method method) {

		TestStart(method.getName());
		SM_REQN_1576 tC_SM_REQN_1576 = new SM_REQN_1576(obj);
		tC_SM_REQN_1576.login();
		for (int i = 0; i < tC_SM_REQN_1576.iterationCount.size(); i++) {

			tC_SM_REQN_1576.dataRowNo = Integer.parseInt(tC_SM_REQN_1576.iterationCount.get(i).toString());
			tC_SM_REQN_1576.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1576.tC_SM_REQN_1576();
		}
		obj.testFailure = tC_SM_REQN_1576.testFailure;
		tC_SM_REQN_1576.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1577(Method method) {

		TestStart(method.getName());
		SM_REQN_1577 tC_SM_REQN_1577 = new SM_REQN_1577(obj);
		tC_SM_REQN_1577.login();
		for (int i = 0; i < tC_SM_REQN_1577.iterationCount.size(); i++) {

			tC_SM_REQN_1577.dataRowNo = Integer.parseInt(tC_SM_REQN_1577.iterationCount.get(i).toString());
			tC_SM_REQN_1577.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1577.tC_SM_REQN_1577();
		}
		obj.testFailure = tC_SM_REQN_1577.testFailure;
		tC_SM_REQN_1577.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1578(Method method) {

		TestStart(method.getName());
		SM_REQN_1578 tC_SM_REQN_1578 = new SM_REQN_1578(obj);
		tC_SM_REQN_1578.login();
		for (int i = 0; i < tC_SM_REQN_1578.iterationCount.size(); i++) {

			tC_SM_REQN_1578.dataRowNo = Integer.parseInt(tC_SM_REQN_1578.iterationCount.get(i).toString());
			tC_SM_REQN_1578.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1578.tC_SM_REQN_1578();
		}
		obj.testFailure = tC_SM_REQN_1578.testFailure;
		tC_SM_REQN_1578.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1581(Method method) {

		TestStart(method.getName());
		SM_REQN_1581 tC_SM_REQN_1581 = new SM_REQN_1581(obj);
		tC_SM_REQN_1581.login();
		for (int i = 0; i < tC_SM_REQN_1581.iterationCount.size(); i++) {

			tC_SM_REQN_1581.dataRowNo = Integer.parseInt(tC_SM_REQN_1581.iterationCount.get(i).toString());
			tC_SM_REQN_1581.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1581.tC_SM_REQN_1581();
		}
		obj.testFailure = tC_SM_REQN_1581.testFailure;
		tC_SM_REQN_1581.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1582(Method method) {

		TestStart(method.getName());
		SM_REQN_1582 tC_SM_REQN_1582 = new SM_REQN_1582(obj);
		tC_SM_REQN_1582.login();
		for (int i = 0; i < tC_SM_REQN_1582.iterationCount.size(); i++) {

			tC_SM_REQN_1582.dataRowNo = Integer.parseInt(tC_SM_REQN_1582.iterationCount.get(i).toString());
			tC_SM_REQN_1582.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1582.tC_SM_REQN_1582();
		}
		obj.testFailure = tC_SM_REQN_1582.testFailure;
		tC_SM_REQN_1582.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1584(Method method) {

		TestStart(method.getName());
		SM_REQN_1584 tC_SM_REQN_1584 = new SM_REQN_1584(obj);
		tC_SM_REQN_1584.login();
		for (int i = 0; i < tC_SM_REQN_1584.iterationCount.size(); i++) {

			tC_SM_REQN_1584.dataRowNo = Integer.parseInt(tC_SM_REQN_1584.iterationCount.get(i).toString());
			tC_SM_REQN_1584.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1584.tC_SM_REQN_1584();
		}
		obj.testFailure = tC_SM_REQN_1584.testFailure;
		tC_SM_REQN_1584.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1583(Method method) {

		TestStart(method.getName());
		SM_REQN_1583 tC_SM_REQN_1583 = new SM_REQN_1583(obj);
		tC_SM_REQN_1583.login();
		for (int i = 0; i < tC_SM_REQN_1583.iterationCount.size(); i++) {

			tC_SM_REQN_1583.dataRowNo = Integer.parseInt(tC_SM_REQN_1583.iterationCount.get(i).toString());
			tC_SM_REQN_1583.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1583.tC_SM_REQN_1583();
		}
		obj.testFailure = tC_SM_REQN_1583.testFailure;
		tC_SM_REQN_1583.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1585(Method method) {

		TestStart(method.getName());
		SM_REQN_1585 tC_SM_REQN_1585 = new SM_REQN_1585(obj);
		tC_SM_REQN_1585.login();
		for (int i = 0; i < tC_SM_REQN_1585.iterationCount.size(); i++) {

			tC_SM_REQN_1585.dataRowNo = Integer.parseInt(tC_SM_REQN_1585.iterationCount.get(i).toString());
			tC_SM_REQN_1585.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1585.tC_SM_REQN_1585();
		}
		obj.testFailure = tC_SM_REQN_1585.testFailure;
		tC_SM_REQN_1585.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_503(Method method) {

		TestStart(method.getName());
		SM_REQ_503 sM_REQ_503 = new SM_REQ_503(obj);
		sM_REQ_503.login();
		for (int i = 0; i < sM_REQ_503.iterationCount.size(); i++) {

			sM_REQ_503.dataRowNo = Integer.parseInt(sM_REQ_503.iterationCount.get(i).toString());
			sM_REQ_503.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_503.sM_REQ_503();
		}
		obj.testFailure = sM_REQ_503.testFailure;
		sM_REQ_503.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_540(Method method) {

		TestStart(method.getName());
		SM_REQ_540 sM_REQ_540 = new SM_REQ_540(obj);
		sM_REQ_540.login();
		for (int i = 0; i < sM_REQ_540.iterationCount.size(); i++) {

			sM_REQ_540.dataRowNo = Integer.parseInt(sM_REQ_540.iterationCount.get(i).toString());
			sM_REQ_540.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_540.sM_REQ_540();
		}
		obj.testFailure = sM_REQ_540.testFailure;
		sM_REQ_540.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1586(Method method) {

		TestStart(method.getName());
		SM_REQN_1586 tC_SM_REQN_1586 = new SM_REQN_1586(obj);
		tC_SM_REQN_1586.login();
		for (int i = 0; i < tC_SM_REQN_1586.iterationCount.size(); i++) {

			tC_SM_REQN_1586.dataRowNo = Integer.parseInt(tC_SM_REQN_1586.iterationCount.get(i).toString());
			tC_SM_REQN_1586.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1586.tC_SM_REQN_1586();
		}
		obj.testFailure = tC_SM_REQN_1586.testFailure;
		tC_SM_REQN_1586.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1588(Method method) {
		TestStart(method.getName());
		SM_REQN_1588 tC_SM_REQN_1588 = new SM_REQN_1588(obj);
		tC_SM_REQN_1588.login();
		for (int i = 0; i < tC_SM_REQN_1588.iterationCount.size(); i++) {

			tC_SM_REQN_1588.dataRowNo = Integer.parseInt(tC_SM_REQN_1588.iterationCount.get(i).toString());
			tC_SM_REQN_1588.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1588.tC_SM_REQN_1588();
		}
		obj.testFailure = tC_SM_REQN_1588.testFailure;
		tC_SM_REQN_1588.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_543(Method method) {
		TestStart(method.getName());
		SM_REQ_543 tC_SM_REQ_543 = new SM_REQ_543(obj);
		tC_SM_REQ_543.login();
		for (int i = 0; i < tC_SM_REQ_543.iterationCount.size(); i++) {

			tC_SM_REQ_543.dataRowNo = Integer.parseInt(tC_SM_REQ_543.iterationCount.get(i).toString());
			tC_SM_REQ_543.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_543.tC_SM_REQ_543();
		}
		obj.testFailure = tC_SM_REQ_543.testFailure;
		tC_SM_REQ_543.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_544(Method method) {
		TestStart(method.getName());
		SM_REQ_544 tC_SM_REQ_544 = new SM_REQ_544(obj);
		tC_SM_REQ_544.login();
		for (int i = 0; i < tC_SM_REQ_544.iterationCount.size(); i++) {

			tC_SM_REQ_544.dataRowNo = Integer.parseInt(tC_SM_REQ_544.iterationCount.get(i).toString());
			tC_SM_REQ_544.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_544.tC_SM_REQ_544();
		}
		obj.testFailure = tC_SM_REQ_544.testFailure;
		tC_SM_REQ_544.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_545(Method method) {
		TestStart(method.getName());
		SM_REQ_545 tC_SM_REQ_545 = new SM_REQ_545(obj);
		tC_SM_REQ_545.login();
		for (int i = 0; i < tC_SM_REQ_545.iterationCount.size(); i++) {

			tC_SM_REQ_545.dataRowNo = Integer.parseInt(tC_SM_REQ_545.iterationCount.get(i).toString());
			tC_SM_REQ_545.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_545.tC_SM_REQ_545();
		}
		obj.testFailure = tC_SM_REQ_545.testFailure;
		tC_SM_REQ_545.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_546(Method method) {
		TestStart(method.getName());
		SM_REQ_546 tC_SM_REQ_546 = new SM_REQ_546(obj);
		tC_SM_REQ_546.login();
		for (int i = 0; i < tC_SM_REQ_546.iterationCount.size(); i++) {

			tC_SM_REQ_546.dataRowNo = Integer.parseInt(tC_SM_REQ_546.iterationCount.get(i).toString());
			tC_SM_REQ_546.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_546.tC_SM_REQ_546();
		}
		obj.testFailure = tC_SM_REQ_546.testFailure;
		tC_SM_REQ_546.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_547(Method method) {
		TestStart(method.getName());
		SM_REQ_547 tC_SM_REQ_547 = new SM_REQ_547(obj);
		tC_SM_REQ_547.login();
		for (int i = 0; i < tC_SM_REQ_547.iterationCount.size(); i++) {

			tC_SM_REQ_547.dataRowNo = Integer.parseInt(tC_SM_REQ_547.iterationCount.get(i).toString());
			tC_SM_REQ_547.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_547.tC_SM_REQ_547();
		}
		obj.testFailure = tC_SM_REQ_547.testFailure;
		tC_SM_REQ_547.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_548(Method method) {
		TestStart(method.getName());
		SM_REQ_548 tC_SM_REQ_548 = new SM_REQ_548(obj);
		tC_SM_REQ_548.login();
		for (int i = 0; i < tC_SM_REQ_548.iterationCount.size(); i++) {

			tC_SM_REQ_548.dataRowNo = Integer.parseInt(tC_SM_REQ_548.iterationCount.get(i).toString());
			tC_SM_REQ_548.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_548.tC_SM_REQ_548();
		}
		obj.testFailure = tC_SM_REQ_548.testFailure;
		tC_SM_REQ_548.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_549(Method method) {
		TestStart(method.getName());
		SM_REQ_549 tC_SM_REQ_549 = new SM_REQ_549(obj);
		tC_SM_REQ_549.login();
		for (int i = 0; i < tC_SM_REQ_549.iterationCount.size(); i++) {

			tC_SM_REQ_549.dataRowNo = Integer.parseInt(tC_SM_REQ_549.iterationCount.get(i).toString());
			tC_SM_REQ_549.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_549.tC_SM_REQ_549();
		}
		obj.testFailure = tC_SM_REQ_549.testFailure;
		tC_SM_REQ_549.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_509(Method method) {
		TestStart(method.getName());
		SM_REQ_509 tC_SM_REQ_509 = new SM_REQ_509(obj);
		tC_SM_REQ_509.login();
		for (int i = 0; i < tC_SM_REQ_509.iterationCount.size(); i++) {

			tC_SM_REQ_509.dataRowNo = Integer.parseInt(tC_SM_REQ_509.iterationCount.get(i).toString());
			tC_SM_REQ_509.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_509.tC_SM_REQ_509();
		}
		obj.testFailure = tC_SM_REQ_509.testFailure;
		tC_SM_REQ_509.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1463(Method method) {
		TestStart(method.getName());
		SM_REQN_1463 tC_SM_REQ_1463 = new SM_REQN_1463(obj);
		tC_SM_REQ_1463.login();
		for (int i = 0; i < tC_SM_REQ_1463.iterationCount.size(); i++) {

			tC_SM_REQ_1463.dataRowNo = Integer.parseInt(tC_SM_REQ_1463.iterationCount.get(i).toString());
			tC_SM_REQ_1463.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_1463.tC_SM_REQN_1463();
		}
		obj.testFailure = tC_SM_REQ_1463.testFailure;
		tC_SM_REQ_1463.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_461(Method method) {

		TestStart(method.getName());
		SM_REQ_461 sm_req_461 = new SM_REQ_461 (obj);
		sm_req_461.login();
		for (int i = 0; i < sm_req_461.iterationCount.size(); i++) {

			sm_req_461.dataRowNo = Integer.parseInt(sm_req_461.iterationCount.get(i).toString());
			sm_req_461.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_req_461.sm_REQ_461();
		}
		obj.testFailure = sm_req_461.testFailure;
		sm_req_461.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_462(Method method) {

		TestStart(method.getName());
		SM_REQ_462 sm_req_462 = new SM_REQ_462 (obj);
		sm_req_462.login();
		for (int i = 0; i < sm_req_462.iterationCount.size(); i++) {

			sm_req_462.dataRowNo = Integer.parseInt(sm_req_462.iterationCount.get(i).toString());
			sm_req_462.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_req_462.sm_REQ_462();
		}
		obj.testFailure = sm_req_462.testFailure;
		sm_req_462.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_463(Method method) {

		TestStart(method.getName());
		SM_REQ_463 sm_req_463 = new SM_REQ_463 (obj);
		sm_req_463.login();
		for (int i = 0; i < sm_req_463.iterationCount.size(); i++) {

			sm_req_463.dataRowNo = Integer.parseInt(sm_req_463.iterationCount.get(i).toString());
			sm_req_463.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_req_463.sm_REQ_463();
		}
		obj.testFailure = sm_req_463.testFailure;
		sm_req_463.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_464(Method method) {

		TestStart(method.getName());
		SM_REQ_464 sm_req_464 = new SM_REQ_464 (obj);
		sm_req_464.login();
		for (int i = 0; i < sm_req_464.iterationCount.size(); i++) {

			sm_req_464.dataRowNo = Integer.parseInt(sm_req_464.iterationCount.get(i).toString());
			sm_req_464.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_req_464.sm_REQ_464();
		}
		obj.testFailure = sm_req_464.testFailure;
		sm_req_464.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_465(Method method) {

		TestStart(method.getName());
		SM_REQ_465 sm_req_465 = new SM_REQ_465 (obj);
		sm_req_465.login();
		for (int i = 0; i < sm_req_465.iterationCount.size(); i++) {

			sm_req_465.dataRowNo = Integer.parseInt(sm_req_465.iterationCount.get(i).toString());
			sm_req_465.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_req_465.sm_REQ_465();
		}
		obj.testFailure = sm_req_465.testFailure;
		sm_req_465.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_466(Method method) {

		TestStart(method.getName());
		SM_REQ_466 sm_req_466 = new SM_REQ_466 (obj);
		sm_req_466.login();
		for (int i = 0; i < sm_req_466.iterationCount.size(); i++) {

			sm_req_466.dataRowNo = Integer.parseInt(sm_req_466.iterationCount.get(i).toString());
			sm_req_466.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_req_466.sm_REQ_466();
		}
		obj.testFailure = sm_req_466.testFailure;
		sm_req_466.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1774(Method method) {

		TestStart(method.getName());
		SM_REQN_1774 sm_reqn_1774 = new SM_REQN_1774 (obj);
		sm_reqn_1774.login();
		for (int i = 0; i < sm_reqn_1774.iterationCount.size(); i++) {

			sm_reqn_1774.dataRowNo = Integer.parseInt(sm_reqn_1774.iterationCount.get(i).toString());
			sm_reqn_1774.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_reqn_1774.sm_REQN_1774();
		}
		obj.testFailure = sm_reqn_1774.testFailure;
		sm_reqn_1774.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1777(Method method) {

		TestStart(method.getName());
		SM_REQN_1777 sm_reqn_1777 = new SM_REQN_1777 (obj);
		sm_reqn_1777.login();
		for (int i = 0; i < sm_reqn_1777.iterationCount.size(); i++) {

			sm_reqn_1777.dataRowNo = Integer.parseInt(sm_reqn_1777.iterationCount.get(i).toString());
			sm_reqn_1777.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_reqn_1777.sm_REQN_1777();
		}
		obj.testFailure = sm_reqn_1777.testFailure;
		sm_reqn_1777.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1778(Method method) {

		TestStart(method.getName());
		SM_REQN_1778 sm_reqn_1778 = new SM_REQN_1778 (obj);
		sm_reqn_1778.login();
		for (int i = 0; i < sm_reqn_1778.iterationCount.size(); i++) {

			sm_reqn_1778.dataRowNo = Integer.parseInt(sm_reqn_1778.iterationCount.get(i).toString());
			sm_reqn_1778.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_reqn_1778.sm_REQN_1778();
		}
		obj.testFailure = sm_reqn_1778.testFailure;
		sm_reqn_1778.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1779(Method method) {

		TestStart(method.getName());
		SM_REQN_1779 sm_reqn_1779 = new SM_REQN_1779 (obj);
		sm_reqn_1779.login();
		for (int i = 0; i < sm_reqn_1779.iterationCount.size(); i++) {

			sm_reqn_1779.dataRowNo = Integer.parseInt(sm_reqn_1779.iterationCount.get(i).toString());
			sm_reqn_1779.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_reqn_1779.sm_REQN_1779();
		}
		obj.testFailure = sm_reqn_1779.testFailure;
		sm_reqn_1779.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1782(Method method) {

		TestStart(method.getName());
		SM_REQN_1782 sm_reqn_1782 = new SM_REQN_1782 (obj);
		sm_reqn_1782.login();
		for (int i = 0; i < sm_reqn_1782.iterationCount.size(); i++) {

			sm_reqn_1782.dataRowNo = Integer.parseInt(sm_reqn_1782.iterationCount.get(i).toString());
			sm_reqn_1782.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_reqn_1782.sm_REQN_1782();
		}
		obj.testFailure = sm_reqn_1782.testFailure;
		sm_reqn_1782.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_469(Method method) {

		TestStart(method.getName());
		SM_REQ_469 sm_req_469 = new SM_REQ_469 (obj);
		sm_req_469.login();
		for (int i = 0; i < sm_req_469.iterationCount.size(); i++) {

			sm_req_469.dataRowNo = Integer.parseInt(sm_req_469.iterationCount.get(i).toString());
			sm_req_469.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_req_469.sm_REQ_469();
		}
		obj.testFailure = sm_req_469.testFailure;
		sm_req_469.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1564(Method method) {

		TestStart(method.getName());
		SM_REQN_1564 sm_reqn_1564 = new SM_REQN_1564 (obj);
		sm_reqn_1564.login();
		for (int i = 0; i < sm_reqn_1564.iterationCount.size(); i++) {

			sm_reqn_1564.dataRowNo = Integer.parseInt(sm_reqn_1564.iterationCount.get(i).toString());
			sm_reqn_1564.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sm_reqn_1564.sm_REQN_1564();
		}
		obj.testFailure = sm_reqn_1564.testFailure;
		sm_reqn_1564.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0442(Method method) {

		TestStart(method.getName());
		SQM_35371_0442 sqm_35371_0442 = new SQM_35371_0442 (obj);
		sqm_35371_0442.login();
		for (int i = 0; i < sqm_35371_0442.iterationCount.size(); i++) {

			sqm_35371_0442.dataRowNo = Integer.parseInt(sqm_35371_0442.iterationCount.get(i).toString());
			sqm_35371_0442.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sqm_35371_0442.sqm_35371_0442();
		}
		obj.testFailure = sqm_35371_0442.testFailure;
		sqm_35371_0442.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_519(Method method) {

		TestStart(method.getName());
		SM_REQ_519 tC_SM_REQN_519 = new SM_REQ_519(obj);
		tC_SM_REQN_519.login();
		System.out.println(tC_SM_REQN_519.iterationCount.size());
		for (int i = 0; i < tC_SM_REQN_519.iterationCount.size(); i++) {

			tC_SM_REQN_519.dataRowNo = Integer.parseInt(tC_SM_REQN_519.iterationCount.get(i).toString());
			tC_SM_REQN_519.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_519.sM_REQ_519();
		}
		obj.testFailure = tC_SM_REQN_519.testFailure;
		tC_SM_REQN_519.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_520(Method method) {

		TestStart(method.getName());
		SM_REQ_520 tC_SM_REQN_520 = new SM_REQ_520(obj);
		tC_SM_REQN_520.login();
		System.out.println(tC_SM_REQN_520.iterationCount.size());
		for (int i = 0; i < tC_SM_REQN_520.iterationCount.size(); i++) {

			tC_SM_REQN_520.dataRowNo = Integer.parseInt(tC_SM_REQN_520.iterationCount.get(i).toString());
			tC_SM_REQN_520.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_520.sM_REQ_520();
		}
		obj.testFailure = tC_SM_REQN_520.testFailure;
		tC_SM_REQN_520.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_522(Method method) {

		TestStart(method.getName());
		SM_REQ_522 tC_SM_REQN_522 = new SM_REQ_522(obj);
		tC_SM_REQN_522.login();
		System.out.println(tC_SM_REQN_522.iterationCount.size());
		for (int i = 0; i < tC_SM_REQN_522.iterationCount.size(); i++) {

			tC_SM_REQN_522.dataRowNo = Integer.parseInt(tC_SM_REQN_522.iterationCount.get(i).toString());
			tC_SM_REQN_522.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_522.sM_REQ_522();
		}
		obj.testFailure = tC_SM_REQN_522.testFailure;
		tC_SM_REQN_522.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_558(Method method) {

		TestStart(method.getName());
		SM_REQ_558 tC_SM_REQN_558 = new SM_REQ_558(obj);
		tC_SM_REQN_558.login();
		System.out.println(tC_SM_REQN_558.iterationCount.size());
		for (int i = 0; i < tC_SM_REQN_558.iterationCount.size(); i++) {

			tC_SM_REQN_558.dataRowNo = Integer.parseInt(tC_SM_REQN_558.iterationCount.get(i).toString());
			tC_SM_REQN_558.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_558.sM_REQ_558();
		}
		obj.testFailure = tC_SM_REQN_558.testFailure;
		tC_SM_REQN_558.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_551(Method method) {

		TestStart(method.getName());
		SM_REQ_551 sM_REQ_551 = new SM_REQ_551(obj);
		sM_REQ_551.login();
		System.out.println(sM_REQ_551.iterationCount.size());
		for (int i = 0; i < sM_REQ_551.iterationCount.size(); i++) {

			sM_REQ_551.dataRowNo = Integer.parseInt(sM_REQ_551.iterationCount.get(i).toString());
			sM_REQ_551.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_551.sM_REQ_551();
		}
		obj.testFailure = sM_REQ_551.testFailure;
		sM_REQ_551.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_559(Method method) {

		TestStart(method.getName());
		SM_REQ_559 tC_SM_REQN_559 = new SM_REQ_559(obj);
		tC_SM_REQN_559.login();
		System.out.println(tC_SM_REQN_559.iterationCount.size());
		for (int i = 0; i < tC_SM_REQN_559.iterationCount.size(); i++) {

			tC_SM_REQN_559.dataRowNo = Integer.parseInt(tC_SM_REQN_559.iterationCount.get(i).toString());
			tC_SM_REQN_559.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_559.sM_REQ_559();
		}
		obj.testFailure = tC_SM_REQN_559.testFailure;
		tC_SM_REQN_559.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_561(Method method) {

		TestStart(method.getName());
		SM_REQ_561 tC_SM_REQN_561 = new SM_REQ_561(obj);
		tC_SM_REQN_561.login();
		System.out.println(tC_SM_REQN_561.iterationCount.size());
		for (int i = 0; i < tC_SM_REQN_561.iterationCount.size(); i++) {

			tC_SM_REQN_561.dataRowNo = Integer.parseInt(tC_SM_REQN_561.iterationCount.get(i).toString());
			tC_SM_REQN_561.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_561.sM_REQ_561();
		}
		obj.testFailure = tC_SM_REQN_561.testFailure;
		tC_SM_REQN_561.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_514(Method method) {

		TestStart(method.getName());
		SM_REQ_514 tC_SM_REQN_514 = new SM_REQ_514(obj);
		tC_SM_REQN_514.login();
		System.out.println(tC_SM_REQN_514.iterationCount.size());
		for (int i = 0; i < tC_SM_REQN_514.iterationCount.size(); i++) {
			tC_SM_REQN_514.dataRowNo = Integer.parseInt(tC_SM_REQN_514.iterationCount.get(i).toString());
			tC_SM_REQN_514.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_514.sM_REQ_514();
		}
		obj.testFailure = tC_SM_REQN_514.testFailure;
		tC_SM_REQN_514.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_457(Method method) {

		TestStart(method.getName());
		SM_REQ_457 sM_REQ_457 = new SM_REQ_457(obj);
		sM_REQ_457.login();
		System.out.println(sM_REQ_457.iterationCount.size());
		for (int i = 0; i < sM_REQ_457.iterationCount.size(); i++) {

			sM_REQ_457.dataRowNo = Integer.parseInt(sM_REQ_457.iterationCount.get(i).toString());
			sM_REQ_457.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_457.sM_REQ_457();
		}
		obj.testFailure = sM_REQ_457.testFailure;
		sM_REQ_457.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_2020(Method method) {

		TestStart(method.getName());
		SM_REQN_2020 tC_SM_REQN_2020 = new SM_REQN_2020(obj);
		tC_SM_REQN_2020.login();
		System.out.println(tC_SM_REQN_2020.iterationCount.size());
		for (int i = 0; i < tC_SM_REQN_2020.iterationCount.size(); i++) {

			tC_SM_REQN_2020.dataRowNo = Integer.parseInt(tC_SM_REQN_2020.iterationCount.get(i).toString());
			tC_SM_REQN_2020.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_2020.sM_REQN_2020();
		}
		obj.testFailure = tC_SM_REQN_2020.testFailure;
		tC_SM_REQN_2020.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1552(Method method) {

		TestStart(method.getName());
		SM_REQN_1552 sM_REQN_1552 = new SM_REQN_1552(obj);
		sM_REQN_1552.login();
		for (int i = 0; i < sM_REQN_1552.iterationCount.size(); i++) {

			sM_REQN_1552.dataRowNo = Integer.parseInt(sM_REQN_1552.iterationCount.get(i).toString());
			sM_REQN_1552.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1552.sM_REQN_1552();
		}
		obj.testFailure = sM_REQN_1552.testFailure;
		sM_REQN_1552.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_505(Method method) {

		TestStart(method.getName());
		SM_REQ_505 sM_REQ_505 = new SM_REQ_505(obj);
		sM_REQ_505.login();
		for (int i = 0; i < sM_REQ_505.iterationCount.size(); i++) {

			sM_REQ_505.dataRowNo = Integer.parseInt(sM_REQ_505.iterationCount.get(i).toString());
			sM_REQ_505.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_505.sM_REQ_505();
		}
		obj.testFailure = sM_REQ_505.testFailure;
		sM_REQ_505.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_554(Method method) {

		TestStart(method.getName());
		SM_REQ_554 sM_REQ_554 = new SM_REQ_554(obj);
		sM_REQ_554.login();
		for (int i = 0; i < sM_REQ_554.iterationCount.size(); i++) {

			sM_REQ_554.dataRowNo = Integer.parseInt(sM_REQ_554.iterationCount.get(i).toString());
			sM_REQ_554.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_554.sM_REQ_554();
		}
		obj.testFailure = sM_REQ_554.testFailure;
		sM_REQ_554.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_504(Method method) {

		TestStart(method.getName());
		SM_REQ_504 sM_REQ_504 = new SM_REQ_504(obj);
		sM_REQ_504.login();
		for (int i = 0; i < sM_REQ_504.iterationCount.size(); i++) {

			sM_REQ_504.dataRowNo = Integer.parseInt(sM_REQ_504.iterationCount.get(i).toString());
			sM_REQ_504.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_504.sM_REQ_504();
		}
		obj.testFailure = sM_REQ_504.testFailure;
		sM_REQ_504.logout();
		TestEnd();
	}


	@Test(alwaysRun = true)
	public void SM_REQ_506(Method method) {

		TestStart(method.getName());
		SM_REQ_506 sM_REQ_506 = new SM_REQ_506(obj);
		sM_REQ_506.login();
		for (int i = 0; i < sM_REQ_506.iterationCount.size(); i++) {

			sM_REQ_506.dataRowNo = Integer.parseInt(sM_REQ_506.iterationCount.get(i).toString());
			sM_REQ_506.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_506.SM_REQ_506();
		}
		obj.testFailure = sM_REQ_506.testFailure;
		sM_REQ_506.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_507(Method method) {

		TestStart(method.getName());
		SM_REQ_507 sM_REQ_507 = new SM_REQ_507(obj);
		sM_REQ_507.login();
		for (int i = 0; i < sM_REQ_507.iterationCount.size(); i++) {

			sM_REQ_507.dataRowNo = Integer.parseInt(sM_REQ_507.iterationCount.get(i).toString());
			sM_REQ_507.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_507.sM_REQ_507();
		}
		obj.testFailure = sM_REQ_507.testFailure;
		sM_REQ_507.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_508(Method method) {

		TestStart(method.getName());
		SM_REQ_508 sM_REQ_508 = new SM_REQ_508(obj);
		sM_REQ_508.login();
		for (int i = 0; i < sM_REQ_508.iterationCount.size(); i++) {

			sM_REQ_508.dataRowNo = Integer.parseInt(sM_REQ_508.iterationCount.get(i).toString());
			sM_REQ_508.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_508.sM_REQ_508();
		}
		obj.testFailure = sM_REQ_508.testFailure;
		sM_REQ_508.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0431(Method method) {

		TestStart(method.getName());
		SQM_35371_0431 tC_SQM_35371_0431 = new SQM_35371_0431(obj);
		tC_SQM_35371_0431.login();
		System.out.println(tC_SQM_35371_0431.iterationCount.size());
		for (int i = 0; i < tC_SQM_35371_0431.iterationCount.size(); i++) {

			tC_SQM_35371_0431.dataRowNo = Integer.parseInt(tC_SQM_35371_0431.iterationCount.get(i).toString());
			tC_SQM_35371_0431.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SQM_35371_0431.sQM_35371_0431();
		}
		obj.testFailure = tC_SQM_35371_0431.testFailure;
		tC_SQM_35371_0431.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1563(Method method) {

		TestStart(method.getName());
		SM_REQN_1563 sM_REQN_1563 = new SM_REQN_1563(obj);
		sM_REQN_1563.login();
		System.out.println(sM_REQN_1563.iterationCount.size());
		for (int i = 0; i < sM_REQN_1563.iterationCount.size(); i++) {

			sM_REQN_1563.dataRowNo = Integer.parseInt(sM_REQN_1563.iterationCount.get(i).toString());
			sM_REQN_1563.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1563.sM_REQN_1563();
		}
		obj.testFailure = sM_REQN_1563.testFailure;
		sM_REQN_1563.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1562(Method method) {

		TestStart(method.getName());
		SM_REQN_1562 sM_REQN_1562 = new SM_REQN_1562(obj);
		sM_REQN_1562.login();
		System.out.println(sM_REQN_1562.iterationCount.size());
		for (int i = 0; i < sM_REQN_1562.iterationCount.size(); i++) {

			sM_REQN_1562.dataRowNo = Integer.parseInt(sM_REQN_1562.iterationCount.get(i).toString());
			sM_REQN_1562.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1562.sM_REQN_1562();
		}
		obj.testFailure = sM_REQN_1562.testFailure;
		sM_REQN_1562.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1579(Method method) {

		TestStart(method.getName());
		SM_REQN_1579 sM_REQN_1579 = new SM_REQN_1579(obj);
		sM_REQN_1579.login();
		System.out.println(sM_REQN_1579.iterationCount.size());
		for (int i = 0; i < sM_REQN_1579.iterationCount.size(); i++) {

			sM_REQN_1579.dataRowNo = Integer.parseInt(sM_REQN_1579.iterationCount.get(i).toString());
			sM_REQN_1579.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1579.sM_REQN_1579();
		}
		obj.testFailure = sM_REQN_1579.testFailure;
		sM_REQN_1579.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_468(Method method) {

		TestStart(method.getName());
		SM_REQ_468 sM_REQ_468 = new SM_REQ_468(obj);
		sM_REQ_468.login();
		System.out.println(sM_REQ_468.iterationCount.size());
		for (int i = 0; i < sM_REQ_468.iterationCount.size(); i++) {

			sM_REQ_468.dataRowNo = Integer.parseInt(sM_REQ_468.iterationCount.get(i).toString());
			sM_REQ_468.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_468.sM_REQ_468();
		}
		obj.testFailure = sM_REQ_468.testFailure;
		sM_REQ_468.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_485(Method method) {

		TestStart(method.getName());
		SM_REQ_485 sM_REQ_485 = new SM_REQ_485(obj);
		sM_REQ_485.login();
		System.out.println(sM_REQ_485.iterationCount.size());
		for (int i = 0; i < sM_REQ_485.iterationCount.size(); i++) {

			sM_REQ_485.dataRowNo = Integer.parseInt(sM_REQ_485.iterationCount.get(i).toString());
			sM_REQ_485.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_485.sM_REQ_485();
		}
		obj.testFailure = sM_REQ_485.testFailure;
		sM_REQ_485.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_553(Method method) {

		TestStart(method.getName());
		SM_REQ_553 sM_REQ_553 = new SM_REQ_553(obj);
		sM_REQ_553.login();
		System.out.println(sM_REQ_553.iterationCount.size());
		for (int i = 0; i < sM_REQ_553.iterationCount.size(); i++) {

			sM_REQ_553.dataRowNo = Integer.parseInt(sM_REQ_553.iterationCount.get(i).toString());
			sM_REQ_553.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_553.sM_REQ_553();
		}
		obj.testFailure = sM_REQ_553.testFailure;
		sM_REQ_553.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0444(Method method) {

		TestStart(method.getName());
		SQM_35371_0444 tC_SQM_35371_0444 = new SQM_35371_0444(obj);
		tC_SQM_35371_0444.login();
		System.out.println(tC_SQM_35371_0444.iterationCount.size());
		for (int i = 0; i < tC_SQM_35371_0444.iterationCount.size(); i++) {

			tC_SQM_35371_0444.dataRowNo = Integer.parseInt(tC_SQM_35371_0444.iterationCount.get(i).toString());
			tC_SQM_35371_0444.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SQM_35371_0444.sQM_35371_0444();
		}
		obj.testFailure = tC_SQM_35371_0444.testFailure;
		tC_SQM_35371_0444.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0485(Method method) {

		TestStart(method.getName());
		SQM_35371_0485 tC_SQM_35371_0485 = new SQM_35371_0485(obj);
		tC_SQM_35371_0485.login();
		System.out.println(tC_SQM_35371_0485.iterationCount.size());
		for (int i = 0; i < tC_SQM_35371_0485.iterationCount.size(); i++) {

			tC_SQM_35371_0485.dataRowNo = Integer.parseInt(tC_SQM_35371_0485.iterationCount.get(i).toString());
			tC_SQM_35371_0485.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SQM_35371_0485.sQM_35371_0485();
		}
		obj.testFailure = tC_SQM_35371_0485.testFailure;
		tC_SQM_35371_0485.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_448(Method method) {

		TestStart(method.getName());
		SM_REQ_448 tC_SM_REQ_448 = new SM_REQ_448(obj);
		tC_SM_REQ_448.login();
		for (int i = 0; i < tC_SM_REQ_448.iterationCount.size(); i++) {

			tC_SM_REQ_448.dataRowNo = Integer.parseInt(tC_SM_REQ_448.iterationCount.get(i).toString());
			tC_SM_REQ_448.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_448.tC_SM_REQ_448();
		}
		obj.testFailure = tC_SM_REQ_448.testFailure;
		tC_SM_REQ_448.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_449(Method method) {

		TestStart(method.getName());
		SM_REQ_449 sM_REQ_449 = new SM_REQ_449(obj);
		sM_REQ_449.login();
		for (int i = 0; i < sM_REQ_449.iterationCount.size(); i++) {

			sM_REQ_449.dataRowNo = Integer.parseInt(sM_REQ_449.iterationCount.get(i).toString());
			sM_REQ_449.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_449.sM_REQ_449();
		}
		obj.testFailure = sM_REQ_449.testFailure;
		sM_REQ_449.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_450(Method method) {

		TestStart(method.getName());
		SM_REQ_450 sM_REQ_450 = new SM_REQ_450(obj);
		sM_REQ_450.login();
		for (int i = 0; i < sM_REQ_450.iterationCount.size(); i++) {

			sM_REQ_450.dataRowNo = Integer.parseInt(sM_REQ_450.iterationCount.get(i).toString());
			sM_REQ_450.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_450.sM_REQ_450();
		}
		obj.testFailure = sM_REQ_450.testFailure;
		sM_REQ_450.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_451(Method method) {

		TestStart(method.getName());
		SM_REQ_451 sM_REQ_451 = new SM_REQ_451(obj);
		sM_REQ_451.login();
		for (int i = 0; i < sM_REQ_451.iterationCount.size(); i++) {

			sM_REQ_451.dataRowNo = Integer.parseInt(sM_REQ_451.iterationCount.get(i).toString());
			sM_REQ_451.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_451.sM_REQ_451();
		}
		obj.testFailure = sM_REQ_451.testFailure;
		sM_REQ_451.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_452(Method method) {

		TestStart(method.getName());
		SM_REQ_452 sM_REQ_452 = new SM_REQ_452(obj);
		sM_REQ_452.login();
		for (int i = 0; i < sM_REQ_452.iterationCount.size(); i++) {

			sM_REQ_452.dataRowNo = Integer.parseInt(sM_REQ_452.iterationCount.get(i).toString());
			sM_REQ_452.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_452.sM_REQ_452();
		}
		obj.testFailure = sM_REQ_452.testFailure;
		sM_REQ_452.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1548(Method method) {

		TestStart(method.getName());
		SM_REQN_1548 sM_REQN_1548 = new SM_REQN_1548(obj);
		sM_REQN_1548.login();
		for (int i = 0; i < sM_REQN_1548.iterationCount.size(); i++) {

			sM_REQN_1548.dataRowNo = Integer.parseInt(sM_REQN_1548.iterationCount.get(i).toString());
			sM_REQN_1548.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1548.sM_REQN_1548();
		}
		obj.testFailure = sM_REQN_1548.testFailure;
		sM_REQN_1548.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1551(Method method) {

		TestStart(method.getName());
		SM_REQN_1551 sM_REQN_1551 = new SM_REQN_1551(obj);
		sM_REQN_1551.login();
		for (int i = 0; i < sM_REQN_1551.iterationCount.size(); i++) {

			sM_REQN_1551.dataRowNo = Integer.parseInt(sM_REQN_1551.iterationCount.get(i).toString());
			sM_REQN_1551.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1551.sM_REQN_1551();
		}
		obj.testFailure = sM_REQN_1551.testFailure;
		sM_REQN_1551.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_487(Method method) {

		TestStart(method.getName());
		SM_REQ_487 sM_REQ_487 = new SM_REQ_487(obj);
		sM_REQ_487.login();
		for (int i = 0; i < sM_REQ_487.iterationCount.size(); i++) {

			sM_REQ_487.dataRowNo = Integer.parseInt(sM_REQ_487.iterationCount.get(i).toString());
			sM_REQ_487.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_487.sM_REQ_487();
		}
		obj.testFailure = sM_REQ_487.testFailure;
		sM_REQ_487.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_488(Method method) {

		TestStart(method.getName());
		SM_REQ_488 SM = new SM_REQ_488(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQ_488();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_489(Method method) {

		TestStart(method.getName());
		SM_REQ_489 SM = new SM_REQ_489(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQ_489();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1467(Method method) {

		TestStart(method.getName());
		SM_REQN_1467 SM = new SM_REQN_1467(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQN_1467();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1549(Method method) {

		TestStart(method.getName());
		SM_REQN_1549 sM_REQN_1549 = new SM_REQN_1549(obj);
		sM_REQN_1549.login();
		for (int i = 0; i < sM_REQN_1549.iterationCount.size(); i++) {

			sM_REQN_1549.dataRowNo = Integer.parseInt(sM_REQN_1549.iterationCount.get(i).toString());
			sM_REQN_1549.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1549.sM_REQN_1549();
		}
		obj.testFailure = sM_REQN_1549.testFailure;
		sM_REQN_1549.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1550(Method method) {

		TestStart(method.getName());
		SM_REQN_1550 sM_REQN_1550 = new SM_REQN_1550(obj);
		sM_REQN_1550.login();
		for (int i = 0; i < sM_REQN_1550.iterationCount.size(); i++) {

			sM_REQN_1550.dataRowNo = Integer.parseInt(sM_REQN_1550.iterationCount.get(i).toString());
			sM_REQN_1550.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1550.sM_REQN_1550();
		}
		obj.testFailure = sM_REQN_1550.testFailure;
		sM_REQN_1550.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_480(Method method) {

		TestStart(method.getName());
		SM_REQ_480 sM_REQ_480 = new SM_REQ_480(obj);
		sM_REQ_480.login();
		for (int i = 0; i < sM_REQ_480.iterationCount.size(); i++) {

			sM_REQ_480.dataRowNo = Integer.parseInt(sM_REQ_480.iterationCount.get(i).toString());
			sM_REQ_480.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_480.sM_REQ_480();
		}
		obj.testFailure = sM_REQ_480.testFailure;
		sM_REQ_480.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1580(Method method) {

		TestStart(method.getName());
		SM_REQN_1580 sM_REQN_1580 = new SM_REQN_1580(obj);
		sM_REQN_1580.login();
		for (int i = 0; i < sM_REQN_1580.iterationCount.size(); i++) {

			sM_REQN_1580.dataRowNo = Integer.parseInt(sM_REQN_1580.iterationCount.get(i).toString());
			sM_REQN_1580.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1580.sM_REQN_1580();
		}
		obj.testFailure = sM_REQN_1580.testFailure;
		sM_REQN_1580.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_495(Method method) {

		TestStart(method.getName());
		SM_REQ_495 sM_REQ_495 = new SM_REQ_495(obj);
		sM_REQ_495.login();
		for (int i = 0; i < sM_REQ_495.iterationCount.size(); i++) {

			sM_REQ_495.dataRowNo = Integer.parseInt(sM_REQ_495.iterationCount.get(i).toString());
			sM_REQ_495.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_495.sM_REQ_495();
		}
		obj.testFailure = sM_REQ_495.testFailure;
		sM_REQ_495.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_490(Method method) {

		TestStart(method.getName());
		SM_REQ_490 sM_REQ_490 = new SM_REQ_490(obj);
		sM_REQ_490.login();
		for (int i = 0; i < sM_REQ_490.iterationCount.size(); i++) {

			sM_REQ_490.dataRowNo = Integer.parseInt(sM_REQ_490.iterationCount.get(i).toString());
			sM_REQ_490.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_490.sM_REQ_490();
		}
		obj.testFailure = sM_REQ_490.testFailure;
		sM_REQ_490.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1776(Method method) {

		TestStart(method.getName());
		SM_REQN_1776 sM_REQN_1776 = new SM_REQN_1776(obj);
		sM_REQN_1776.login();
		for (int i = 0; i < sM_REQN_1776.iterationCount.size(); i++) {

			sM_REQN_1776.dataRowNo = Integer.parseInt(sM_REQN_1776.iterationCount.get(i).toString());
			sM_REQN_1776.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1776.sM_REQN_1776();
		}
		obj.testFailure = sM_REQN_1776.testFailure;
		sM_REQN_1776.logout();
		TestEnd();
	}


	@Test(alwaysRun = true)
	public void SM_REQN_1780(Method method) {

		TestStart(method.getName());
		SM_REQN_1780 sM_REQN_1780 = new SM_REQN_1780(obj);
		sM_REQN_1780.login();
		for (int i = 0; i < sM_REQN_1780.iterationCount.size(); i++) {

			sM_REQN_1780.dataRowNo = Integer.parseInt(sM_REQN_1780.iterationCount.get(i).toString());
			sM_REQN_1780.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1780.sM_REQN_1780();
		}
		obj.testFailure = sM_REQN_1780.testFailure;
		sM_REQN_1780.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1781(Method method) {

		TestStart(method.getName());
		SM_REQN_1781 sM_REQN_1781 = new SM_REQN_1781(obj);
		sM_REQN_1781.login();
		for (int i = 0; i < sM_REQN_1781.iterationCount.size(); i++) {

			sM_REQN_1781.dataRowNo = Integer.parseInt(sM_REQN_1781.iterationCount.get(i).toString());
			sM_REQN_1781.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1781.sM_REQN_1781();
		}
		obj.testFailure = sM_REQN_1781.testFailure;
		sM_REQN_1781.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1784(Method method) {

		TestStart(method.getName());
		SM_REQN_1784 sM_REQN_1784 = new SM_REQN_1784(obj);
		sM_REQN_1784.login();
		for (int i = 0; i < sM_REQN_1784.iterationCount.size(); i++) {

			sM_REQN_1784.dataRowNo = Integer.parseInt(sM_REQN_1784.iterationCount.get(i).toString());
			sM_REQN_1784.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1784.sM_REQN_1784();
		}
		obj.testFailure = sM_REQN_1784.testFailure;
		sM_REQN_1784.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1788(Method method) {

		TestStart(method.getName());
		SM_REQN_1788 sM_REQN_1788 = new SM_REQN_1788(obj);
		sM_REQN_1788.login();
		for (int i = 0; i < sM_REQN_1788.iterationCount.size(); i++) {

			sM_REQN_1788.dataRowNo = Integer.parseInt(sM_REQN_1788.iterationCount.get(i).toString());
			sM_REQN_1788.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1788.sM_REQN_1788();
		}
		obj.testFailure = sM_REQN_1788.testFailure;
		sM_REQN_1788.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1789(Method method) {

		TestStart(method.getName());
		SM_REQN_1789 sM_REQN_1789 = new SM_REQN_1789(obj);
		sM_REQN_1789.login();
		for (int i = 0; i < sM_REQN_1789.iterationCount.size(); i++) {

			sM_REQN_1789.dataRowNo = Integer.parseInt(sM_REQN_1789.iterationCount.get(i).toString());
			sM_REQN_1789.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1789.sM_REQN_1789();
		}
		obj.testFailure = sM_REQN_1789.testFailure;
		sM_REQN_1789.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_482(Method method) {

		TestStart(method.getName());

		SM_REQ_482 applicationWide = new SM_REQ_482(obj);
		applicationWide.login();
		for (int i = 0; i < applicationWide.iterationCount.size(); i++) {

			applicationWide.dataRowNo = Integer.parseInt(applicationWide.iterationCount.get(i).toString());
			applicationWide.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			applicationWide.sM_REQ_482();
		}
		obj.testFailure = applicationWide.testFailure;
		applicationWide.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_483(Method method) {

		TestStart(method.getName());

		SM_REQ_483 sM_REQ_483 = new SM_REQ_483(obj);
		sM_REQ_483.login();
		for (int i = 0; i < sM_REQ_483.iterationCount.size(); i++) {

			sM_REQ_483.dataRowNo = Integer.parseInt(sM_REQ_483.iterationCount.get(i).toString());
			sM_REQ_483.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_483.sM_REQ_483();
		}
		obj.testFailure = sM_REQ_483.testFailure;
		sM_REQ_483.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_491(Method method) {

		TestStart(method.getName());
		SM_REQ_491 sM_REQ_491 = new SM_REQ_491(obj);
		sM_REQ_491.login();
		for (int i = 0; i < sM_REQ_491.iterationCount.size(); i++) {

			sM_REQ_491.dataRowNo = Integer.parseInt(sM_REQ_491.iterationCount.get(i).toString());
			sM_REQ_491.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_491.sM_REQ_491();
		}
		obj.testFailure = sM_REQ_491.testFailure;
		sM_REQ_491.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_528(Method method) {

		TestStart(method.getName());
		SM_REQ_528 SM_REQ_528 = new SM_REQ_528(obj);
		SM_REQ_528.login();
		for (int i = 0; i < SM_REQ_528.iterationCount.size(); i++) {

			SM_REQ_528.dataRowNo = Integer.parseInt(SM_REQ_528.iterationCount.get(i).toString());
			SM_REQ_528.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM_REQ_528.sM_REQ_528();
		}
		obj.testFailure = SM_REQ_528.testFailure;
		SM_REQ_528.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_494(Method method) {

		TestStart(method.getName());
		SM_REQ_494 sM_REQ_494 = new SM_REQ_494(obj);
		sM_REQ_494.login();
		for (int i = 0; i < sM_REQ_494.iterationCount.size(); i++) {

			sM_REQ_494.dataRowNo = Integer.parseInt(sM_REQ_494.iterationCount.get(i).toString());
			sM_REQ_494.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_494.sM_REQ_494();
		}
		obj.testFailure = sM_REQ_494.testFailure;
		sM_REQ_494.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_437(Method method) {

		TestStart(method.getName());
		SM_REQ_437 sM_REQ_437 = new SM_REQ_437(obj);
		sM_REQ_437.login();
		for (int i = 0; i < sM_REQ_437.iterationCount.size(); i++) {

			sM_REQ_437.dataRowNo = Integer.parseInt(sM_REQ_437.iterationCount.get(i).toString());
			sM_REQ_437.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_437.sM_REQ_437();		}
		obj.testFailure = sM_REQ_437.testFailure;
		sM_REQ_437.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1561(Method method) {

		TestStart(method.getName());
		SM_REQN_1561 sM_REQN_1561 = new SM_REQN_1561(obj);
		sM_REQN_1561.login();
		for (int i = 0; i < sM_REQN_1561.iterationCount.size(); i++) {

			sM_REQN_1561.dataRowNo = Integer.parseInt(sM_REQN_1561.iterationCount.get(i).toString());
			sM_REQN_1561.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1561.sm_REQN_1561();
		}
		obj.testFailure = sM_REQN_1561.testFailure;
		sM_REQN_1561.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_2016(Method method) {

		TestStart(method.getName());
		SM_REQN_2016 SM_REQN_2016 = new SM_REQN_2016(obj);
		SM_REQN_2016.login();
		for (int i = 0; i < SM_REQN_2016.iterationCount.size(); i++) {

			SM_REQN_2016.dataRowNo = Integer.parseInt(SM_REQN_2016.iterationCount.get(i).toString());
			SM_REQN_2016.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM_REQN_2016.sm_REQN_2016();
		}
		obj.testFailure = SM_REQN_2016.testFailure;
		SM_REQN_2016.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_521(Method method) {

		TestStart(method.getName());
		SM_REQ_521 sM_REQ_521 = new SM_REQ_521(obj);
		sM_REQ_521.login();
		for (int i = 0; i < sM_REQ_521.iterationCount.size(); i++) {

			sM_REQ_521.dataRowNo = Integer.parseInt(sM_REQ_521.iterationCount.get(i).toString());
			sM_REQ_521.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_521.sM_REQ_521();
		}
		obj.testFailure = sM_REQ_521.testFailure;
		sM_REQ_521.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_523(Method method) {

		TestStart(method.getName());
		SM_REQ_523 sM_REQ_523 = new SM_REQ_523(obj);
		sM_REQ_523.login();
		for (int i = 0; i < sM_REQ_523.iterationCount.size(); i++) {

			sM_REQ_523.dataRowNo = Integer.parseInt(sM_REQ_523.iterationCount.get(i).toString());
			sM_REQ_523.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_523.sM_REQ_523();
		}
		obj.testFailure = sM_REQ_523.testFailure;
		sM_REQ_523.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_2120(Method method) {

		TestStart(method.getName());
		SM_REQN_2120 sM_REQN_2120 = new SM_REQN_2120(obj);
		sM_REQN_2120.login();
		for (int i = 0; i < sM_REQN_2120.iterationCount.size(); i++) {

			sM_REQN_2120.dataRowNo = Integer.parseInt(sM_REQN_2120.iterationCount.get(i).toString());
			sM_REQN_2120.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_2120.sM_REQN_2120();
		}
		obj.testFailure = sM_REQN_2120.testFailure;
		sM_REQN_2120.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_525(Method method) {
		TestStart(method.getName());
		SM_REQ_525 sM_REQ_525 = new SM_REQ_525(obj);
		sM_REQ_525.login();
		for (int i = 0; i < sM_REQ_525.iterationCount.size(); i++) {
			sM_REQ_525.dataRowNo = Integer.parseInt(sM_REQ_525.iterationCount.get(i).toString());
			sM_REQ_525.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_525.sM_REQ_525();
		}
		obj.testFailure = sM_REQ_525.testFailure;
		sM_REQ_525.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1555(Method method) {

		TestStart(method.getName());
		SM_REQN_1555 sM_REQN_1555 = new SM_REQN_1555(obj);
		sM_REQN_1555.login();
		for (int i = 0; i < sM_REQN_1555.iterationCount.size(); i++) {

			sM_REQN_1555.dataRowNo = Integer.parseInt(sM_REQN_1555.iterationCount.get(i).toString());
			sM_REQN_1555.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1555.sM_REQN_1555();
		}
		obj.testFailure = sM_REQN_1555.testFailure;
		sM_REQN_1555.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0427(Method method) {

		TestStart(method.getName());
		SQM_35371_0427 sQM_35371_0427 = new SQM_35371_0427(obj);
		sQM_35371_0427.login();
		for (int i = 0; i < sQM_35371_0427.iterationCount.size(); i++) {

			sQM_35371_0427.dataRowNo = Integer.parseInt(sQM_35371_0427.iterationCount.get(i).toString());
			sQM_35371_0427.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sQM_35371_0427.sQM_35371_0427();
		}
		obj.testFailure = sQM_35371_0427.testFailure;
		sQM_35371_0427.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0428(Method method) {

		TestStart(method.getName());
		SQM_35371_0428 sQM_35371_0428 = new SQM_35371_0428(obj);
		sQM_35371_0428.login();
		for (int i = 0; i < sQM_35371_0428.iterationCount.size(); i++) {

			sQM_35371_0428.dataRowNo = Integer.parseInt(sQM_35371_0428.iterationCount.get(i).toString());
			sQM_35371_0428.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sQM_35371_0428.sQM_35371_0428();
		}
		obj.testFailure = sQM_35371_0428.testFailure;
		sQM_35371_0428.logout();
		TestEnd();
	}


	@Test(alwaysRun = true)
	public void SQM_35371_0429(Method method) {

		TestStart(method.getName());
		SQM_35371_0429 sQM_35371_0429 = new SQM_35371_0429(obj);
		sQM_35371_0429.login();
		for (int i = 0; i < sQM_35371_0429.iterationCount.size(); i++) {

			sQM_35371_0429.dataRowNo = Integer.parseInt(sQM_35371_0429.iterationCount.get(i).toString());
			sQM_35371_0429.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sQM_35371_0429.sQM_35371_0429();
		}
		obj.testFailure = sQM_35371_0429.testFailure;
		sQM_35371_0429.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_474(Method method) {

		TestStart(method.getName());
		SM_REQ_474 tC_SM_REQ_474 = new SM_REQ_474(obj);
		tC_SM_REQ_474.login();
		System.out.println(tC_SM_REQ_474.iterationCount.size());
		for (int i = 0; i < tC_SM_REQ_474.iterationCount.size(); i++) {

			tC_SM_REQ_474.dataRowNo = Integer.parseInt(tC_SM_REQ_474.iterationCount.get(i).toString());
			tC_SM_REQ_474.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_474.sM_REQ_474();
		}
		obj.testFailure = tC_SM_REQ_474.testFailure;
		tC_SM_REQ_474.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_1592(Method method) {

		TestStart(method.getName());
		SM_REQN_1592 tC_SM_REQN_1592 = new SM_REQN_1592(obj);
		tC_SM_REQN_1592.login();
		System.out.println(tC_SM_REQN_1592.iterationCount.size());
		for (int i = 0; i < tC_SM_REQN_1592.iterationCount.size(); i++) {

			tC_SM_REQN_1592.dataRowNo = Integer.parseInt(tC_SM_REQN_1592.iterationCount.get(i).toString());
			tC_SM_REQN_1592.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1592.sM_REQN_1592();
		}
		obj.testFailure = tC_SM_REQN_1592.testFailure;
		tC_SM_REQN_1592.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_1593(Method method) {

		TestStart(method.getName());
		SM_REQN_1593 tC_SM_REQN_1593 = new SM_REQN_1593(obj);
		tC_SM_REQN_1593.login();
		System.out.println(tC_SM_REQN_1593.iterationCount.size());
		for (int i = 0; i < tC_SM_REQN_1593.iterationCount.size(); i++) {

			tC_SM_REQN_1593.dataRowNo = Integer.parseInt(tC_SM_REQN_1593.iterationCount.get(i).toString());
			tC_SM_REQN_1593.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1593.sM_REQN_1593();
		}
		obj.testFailure = tC_SM_REQN_1593.testFailure;
		tC_SM_REQN_1593.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_1762(Method method) {

		TestStart(method.getName());
		SM_REQN_1762_CompletedNC tC_SM_REQN_1762 = new SM_REQN_1762_CompletedNC(obj);
		tC_SM_REQN_1762.login();
		System.out.println(tC_SM_REQN_1762.iterationCount.size());
		for (int i = 0; i < tC_SM_REQN_1762.iterationCount.size(); i++) {

			tC_SM_REQN_1762.dataRowNo = Integer.parseInt(tC_SM_REQN_1762.iterationCount.get(i).toString());
			tC_SM_REQN_1762.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1762.sM_REQN_1762();
		}
		obj.testFailure = tC_SM_REQN_1762.testFailure;
		tC_SM_REQN_1762.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_35371_0501(Method method) {

		TestStart(method.getName());
		SQM_35371_0501 tC_SQM_35371_0501 = new SQM_35371_0501(obj);
		tC_SQM_35371_0501.login();
		System.out.println(tC_SQM_35371_0501.iterationCount.size());
		for (int i = 0; i < tC_SQM_35371_0501.iterationCount.size(); i++) {

			tC_SQM_35371_0501.dataRowNo = Integer.parseInt(tC_SQM_35371_0501.iterationCount.get(i).toString());
			tC_SQM_35371_0501.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SQM_35371_0501.sQM_35371_0501();
		}
		obj.testFailure = tC_SQM_35371_0501.testFailure;
		tC_SQM_35371_0501.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_1004(Method method) {

		TestStart(method.getName());
		SM_REQ_1004 sM_REQ_1004 = new SM_REQ_1004(obj);
		sM_REQ_1004.login();
		for (int i = 0; i < sM_REQ_1004.iterationCount.size(); i++) {

			sM_REQ_1004.dataRowNo = Integer.parseInt(sM_REQ_1004.iterationCount.get(i).toString());
			sM_REQ_1004.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_1004.sM_REQ_1004();
		}
		obj.testFailure = sM_REQ_1004.testFailure;
		sM_REQ_1004.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1590(Method method) {

		TestStart(method.getName());
		SM_REQN_1590 sM_REQN_1590 = new SM_REQN_1590(obj);
		sM_REQN_1590.login();
		for (int i = 0; i < sM_REQN_1590.iterationCount.size(); i++) {

			sM_REQN_1590.dataRowNo = Integer.parseInt(sM_REQN_1590.iterationCount.get(i).toString());
			sM_REQN_1590.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1590.sM_REQN_1590();
		}
		obj.testFailure = sM_REQN_1590.testFailure;
		sM_REQN_1590.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1595(Method method) {

		TestStart(method.getName());
		SM_REQN_1595 sM_REQN_1595 = new SM_REQN_1595(obj);
		sM_REQN_1595.login();
		for (int i = 0; i < sM_REQN_1595.iterationCount.size(); i++) {

			sM_REQN_1595.dataRowNo = Integer.parseInt(sM_REQN_1595.iterationCount.get(i).toString());
			sM_REQN_1595.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1595.sM_REQN_1595();
		}
		obj.testFailure = sM_REQN_1595.testFailure;
		sM_REQN_1595.logout();
		TestEnd();
	}


	@Test(alwaysRun = true)
	public void SM_REQ_855(Method method) {

		TestStart(method.getName());
		SM_REQ_855 sM_REQ_855 = new SM_REQ_855(obj);
		sM_REQ_855.login();
		for (int i = 0; i < sM_REQ_855.iterationCount.size(); i++) {

			sM_REQ_855.dataRowNo = Integer.parseInt(sM_REQ_855.iterationCount.get(i).toString());
			sM_REQ_855.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_855.sM_REQ_855();
		}
		obj.testFailure = sM_REQ_855.testFailure;
		sM_REQ_855.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_2105(Method method) {

		TestStart(method.getName());
		SM_REQN_2105 sM_REQN_2105 = new SM_REQN_2105(obj);
		sM_REQN_2105.login();
		for (int i = 0; i < sM_REQN_2105.iterationCount.size(); i++) {

			sM_REQN_2105.dataRowNo = Integer.parseInt(sM_REQN_2105.iterationCount.get(i).toString());
			sM_REQN_2105.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_2105.sM_REQN_2105();
		}
		obj.testFailure = sM_REQN_2105.testFailure;
		sM_REQN_2105.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_937(Method method) {

		TestStart(method.getName());
		SM_REQ_937 sM_REQ_937 = new SM_REQ_937(obj);
		sM_REQ_937.login();
		for (int i = 0; i < sM_REQ_937.iterationCount.size(); i++) {

			sM_REQ_937.dataRowNo = Integer.parseInt(sM_REQ_937.iterationCount.get(i).toString());
			sM_REQ_937.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_937.sM_REQ_937();
		}
		obj.testFailure = sM_REQ_937.testFailure;
		sM_REQ_937.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0430(Method method) {

		TestStart(method.getName());
		SQM_35371_0430 sQM_35371_0430 = new SQM_35371_0430(obj);
		sQM_35371_0430.login();
		for (int i = 0; i < sQM_35371_0430.iterationCount.size(); i++) {

			sQM_35371_0430.dataRowNo = Integer.parseInt(sQM_35371_0430.iterationCount.get(i).toString());
			sQM_35371_0430.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sQM_35371_0430.sQM_35371_0430();
		}
		obj.testFailure = sQM_35371_0430.testFailure;
		sQM_35371_0430.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1608(Method method) {

		TestStart(method.getName());
		SM_REQN_1608 sM_REQN_1608 = new SM_REQN_1608(obj);
		sM_REQN_1608.login();
		for (int i = 0; i < sM_REQN_1608.iterationCount.size(); i++) {

			sM_REQN_1608.dataRowNo = Integer.parseInt(sM_REQN_1608.iterationCount.get(i).toString());
			sM_REQN_1608.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1608.sM_REQN_1608();
		}
		obj.testFailure = sM_REQN_1608.testFailure;
		sM_REQN_1608.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)

	public void SM_REQ_858(Method method) {

		TestStart(method.getName());
		SM_REQ_858 tc_sM_REQ_858 = new SM_REQ_858(obj);
		tc_sM_REQ_858.login();
		for (int i = 0; i < tc_sM_REQ_858.iterationCount.size(); i++) {

			tc_sM_REQ_858.dataRowNo = Integer.parseInt(tc_sM_REQ_858.iterationCount.get(i).toString());
			tc_sM_REQ_858.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tc_sM_REQ_858.sM_REQ_858();
		}
		obj.testFailure = tc_sM_REQ_858.testFailure;
		tc_sM_REQ_858.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_1597(Method method) {

		TestStart(method.getName());
		SM_REQN_1597 tc_sM_REQ_1597 = new SM_REQN_1597(obj);
		tc_sM_REQ_1597.login();
		for (int i = 0; i < tc_sM_REQ_1597.iterationCount.size(); i++) {

			tc_sM_REQ_1597.dataRowNo = Integer.parseInt(tc_sM_REQ_1597.iterationCount.get(i).toString());
			tc_sM_REQ_1597.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tc_sM_REQ_1597.sM_REQ_1597();
		}
		obj.testFailure = tc_sM_REQ_1597.testFailure;
		tc_sM_REQ_1597.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1598(Method method) {

		TestStart(method.getName());
		SM_REQN_1598 tc_sM_REQ_1598 = new SM_REQN_1598(obj);
		tc_sM_REQ_1598.login();
		for (int i = 0; i < tc_sM_REQ_1598.iterationCount.size(); i++) {

			tc_sM_REQ_1598.dataRowNo = Integer.parseInt(tc_sM_REQ_1598.iterationCount.get(i).toString());
			tc_sM_REQ_1598.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tc_sM_REQ_1598.sM_REQ_1598();
		}
		obj.testFailure = tc_sM_REQ_1598.testFailure;
		tc_sM_REQ_1598.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_979(Method method) {

		TestStart(method.getName());
		SM_REQ_979 tc_sM_REQ_979 = new SM_REQ_979(obj);
		tc_sM_REQ_979.login();
		for (int i = 0; i < tc_sM_REQ_979.iterationCount.size(); i++) {

			tc_sM_REQ_979.dataRowNo = Integer.parseInt(tc_sM_REQ_979.iterationCount.get(i).toString());
			tc_sM_REQ_979.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tc_sM_REQ_979.sM_REQ_979();
		}
		obj.testFailure = tc_sM_REQ_979.testFailure;
		tc_sM_REQ_979.logout();
		TestEnd();
	}

	public void SQM_35371_0471(Method method) {

		TestStart(method.getName());
		SQM_35371_0471 tC_SQM_35371_0471 = new SQM_35371_0471(obj);
		tC_SQM_35371_0471.login();
		System.out.println(tC_SQM_35371_0471.iterationCount.size());
		for (int i = 0; i < tC_SQM_35371_0471.iterationCount.size(); i++) {

			tC_SQM_35371_0471.dataRowNo = Integer.parseInt(tC_SQM_35371_0471.iterationCount.get(i).toString());
			tC_SQM_35371_0471.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SQM_35371_0471.sQM_35371_0471();
		}
		obj.testFailure = tC_SQM_35371_0471.testFailure;
		tC_SQM_35371_0471.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0472(Method method) {

		TestStart(method.getName());
		SQM_35371_0472 tC_SQM_35371_0472 = new SQM_35371_0472(obj);
		tC_SQM_35371_0472.login();
		System.out.println(tC_SQM_35371_0472.iterationCount.size());
		for (int i = 0; i < tC_SQM_35371_0472.iterationCount.size(); i++) {

			tC_SQM_35371_0472.dataRowNo = Integer.parseInt(tC_SQM_35371_0472.iterationCount.get(i).toString());
			tC_SQM_35371_0472.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SQM_35371_0472.sQM_35371_0472();
		}
		obj.testFailure = tC_SQM_35371_0472.testFailure;
		tC_SQM_35371_0472.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0473(Method method) {

		TestStart(method.getName());
		SQM_35371_0473 tC_SQM_35371_0473 = new SQM_35371_0473(obj);
		tC_SQM_35371_0473.login();
		System.out.println(tC_SQM_35371_0473.iterationCount.size());
		for (int i = 0; i < tC_SQM_35371_0473.iterationCount.size(); i++) {

			tC_SQM_35371_0473.dataRowNo = Integer.parseInt(tC_SQM_35371_0473.iterationCount.get(i).toString());
			tC_SQM_35371_0473.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SQM_35371_0473.sQM_35371_0473();
		}
		obj.testFailure = tC_SQM_35371_0473.testFailure;
		tC_SQM_35371_0473.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0474(Method method) {

		TestStart(method.getName());
		SQM_35371_0474 tC_SQM_35371_0474 = new SQM_35371_0474(obj);
		tC_SQM_35371_0474.login();
		System.out.println(tC_SQM_35371_0474.iterationCount.size());
		for (int i = 0; i < tC_SQM_35371_0474.iterationCount.size(); i++) {

			tC_SQM_35371_0474.dataRowNo = Integer.parseInt(tC_SQM_35371_0474.iterationCount.get(i).toString());
			tC_SQM_35371_0474.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SQM_35371_0474.sQM_35371_0474();
		}
		obj.testFailure = tC_SQM_35371_0474.testFailure;
		tC_SQM_35371_0474.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0475(Method method) {

		TestStart(method.getName());
		SQM_35371_0475 tC_SQM_35371_0475 = new SQM_35371_0475(obj);
		tC_SQM_35371_0475.login();
		System.out.println(tC_SQM_35371_0475.iterationCount.size());
		for (int i = 0; i < tC_SQM_35371_0475.iterationCount.size(); i++) {

			tC_SQM_35371_0475.dataRowNo = Integer.parseInt(tC_SQM_35371_0475.iterationCount.get(i).toString());
			tC_SQM_35371_0475.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SQM_35371_0475.sQM_35371_0475();
		}
		obj.testFailure = tC_SQM_35371_0475.testFailure;
		tC_SQM_35371_0475.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0476(Method method) {

		TestStart(method.getName());
		SQM_35371_0476 tC_SQM_35371_0476 = new SQM_35371_0476(obj);
		tC_SQM_35371_0476.login();
		System.out.println(tC_SQM_35371_0476.iterationCount.size());
		for (int i = 0; i < tC_SQM_35371_0476.iterationCount.size(); i++) {

			tC_SQM_35371_0476.dataRowNo = Integer.parseInt(tC_SQM_35371_0476.iterationCount.get(i).toString());
			tC_SQM_35371_0476.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SQM_35371_0476.sQM_35371_0476();
		}
		obj.testFailure = tC_SQM_35371_0476.testFailure;
		tC_SQM_35371_0476.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0477(Method method) {

		TestStart(method.getName());
		SQM_35371_0477 tC_SQM_35371_0477 = new SQM_35371_0477(obj);
		tC_SQM_35371_0477.login();
		System.out.println(tC_SQM_35371_0477.iterationCount.size());
		for (int i = 0; i < tC_SQM_35371_0477.iterationCount.size(); i++) {

			tC_SQM_35371_0477.dataRowNo = Integer.parseInt(tC_SQM_35371_0477.iterationCount.get(i).toString());
			tC_SQM_35371_0477.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SQM_35371_0477.sQM_35371_0477();
		}
		obj.testFailure = tC_SQM_35371_0477.testFailure;
		tC_SQM_35371_0477.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_35371_0507(Method method) {

		TestStart(method.getName());
		SQM_35371_0507 tC_SQM_35371_0507 = new SQM_35371_0507(obj);
		tC_SQM_35371_0507.login();
		System.out.println(tC_SQM_35371_0507.iterationCount.size());
		for (int i = 0; i < tC_SQM_35371_0507.iterationCount.size(); i++) {

			tC_SQM_35371_0507.dataRowNo = Integer.parseInt(tC_SQM_35371_0507.iterationCount.get(i).toString());
			tC_SQM_35371_0507.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SQM_35371_0507.sQM_35371_0507();
		}
		obj.testFailure = tC_SQM_35371_0507.testFailure;
		tC_SQM_35371_0507.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_862(Method method) {

		TestStart(method.getName());
		SM_REQ_862 tc_sM_REQ_862 = new SM_REQ_862(obj);
		tc_sM_REQ_862.login();
		for (int i = 0; i < tc_sM_REQ_862.iterationCount.size(); i++) {

			tc_sM_REQ_862.dataRowNo = Integer.parseInt(tc_sM_REQ_862.iterationCount.get(i).toString());
			tc_sM_REQ_862.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tc_sM_REQ_862.sM_REQ_862();
		}
		obj.testFailure = tc_sM_REQ_862.testFailure;
		tc_sM_REQ_862.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1619(Method method) {

		TestStart(method.getName());
		SM_REQN_1619 tc_sM_REQN_1619 = new SM_REQN_1619(obj);
		tc_sM_REQN_1619.login();
		for (int i = 0; i < tc_sM_REQN_1619.iterationCount.size(); i++) {

			tc_sM_REQN_1619.dataRowNo = Integer.parseInt(tc_sM_REQN_1619.iterationCount.get(i).toString());
			tc_sM_REQN_1619.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tc_sM_REQN_1619.sM_REQN_1619();
		}
		obj.testFailure = tc_sM_REQN_1619.testFailure;
		tc_sM_REQN_1619.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_881(Method method) {

		TestStart(method.getName());
		SM_REQ_881 SM_REQ_881 = new SM_REQ_881(obj);
		SM_REQ_881.login();
		for (int i = 0; i < SM_REQ_881.iterationCount.size(); i++) {

			SM_REQ_881.dataRowNo = Integer.parseInt(SM_REQ_881.iterationCount.get(i).toString());
			SM_REQ_881.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM_REQ_881.sM_REQ_881();
		}
		obj.testFailure = SM_REQ_881.testFailure;
		SM_REQ_881.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1603(Method method) {
		TestStart(method.getName());
		SM_REQN_1603 SM_REQN_1603 = new SM_REQN_1603(obj);
		SM_REQN_1603.login();
		for (int i = 0; i < SM_REQN_1603.iterationCount.size(); i++) {

			SM_REQN_1603.dataRowNo = Integer.parseInt(SM_REQN_1603.iterationCount.get(i).toString());
			SM_REQN_1603.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM_REQN_1603.sM_REQN_1603();
		}
		obj.testFailure = SM_REQN_1603.testFailure;
		SM_REQN_1603.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_969(Method method) {
		TestStart(method.getName());
		SM_REQ_969 SM_REQ_969 = new SM_REQ_969(obj);
		SM_REQ_969.login();
		for (int i = 0; i < SM_REQ_969.iterationCount.size(); i++) {

			SM_REQ_969.dataRowNo = Integer.parseInt(SM_REQ_969.iterationCount.get(i).toString());
			SM_REQ_969.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM_REQ_969.sM_REQ_969();
		}
		obj.testFailure = SM_REQ_969.testFailure;
		SM_REQ_969.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_860(Method method) {
		TestStart(method.getName());
		SM_REQ_860 sM_REQ_860 = new SM_REQ_860(obj);
		sM_REQ_860.login();
		for (int i = 0; i < sM_REQ_860.iterationCount.size(); i++) {

			sM_REQ_860.dataRowNo = Integer.parseInt(sM_REQ_860.iterationCount.get(i).toString());
			sM_REQ_860.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_860.sM_REQ_860();
		}
		obj.testFailure = sM_REQ_860.testFailure;
		sM_REQ_860.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_861(Method method) {
		TestStart(method.getName());
		SM_REQ_861 SM_REQ_861 = new SM_REQ_861(obj);
		SM_REQ_861.login();
		for (int i = 0; i < SM_REQ_861.iterationCount.size(); i++) {

			SM_REQ_861.dataRowNo = Integer.parseInt(SM_REQ_861.iterationCount.get(i).toString());
			SM_REQ_861.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM_REQ_861.sM_REQ_861();
		}
		obj.testFailure = SM_REQ_861.testFailure;
		SM_REQ_861.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_863(Method method) {
		TestStart(method.getName());
		SM_REQ_863 SM_REQ_863 = new SM_REQ_863(obj);
		SM_REQ_863.login();
		for (int i = 0; i < SM_REQ_863.iterationCount.size(); i++) {

			SM_REQ_863.dataRowNo = Integer.parseInt(SM_REQ_863.iterationCount.get(i).toString());
			SM_REQ_863.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM_REQ_863.sM_REQ_863();
		}
		obj.testFailure = SM_REQ_863.testFailure;
		SM_REQ_863.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1599(Method method) {
		TestStart(method.getName());
		SM_REQN_1599 SM_REQN_1599 = new SM_REQN_1599(obj);
		SM_REQN_1599.login();
		for (int i = 0; i < SM_REQN_1599.iterationCount.size(); i++) {

			SM_REQN_1599.dataRowNo = Integer.parseInt(SM_REQN_1599.iterationCount.get(i).toString());
			SM_REQN_1599.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM_REQN_1599.sM_REQN_1599();
		}
		obj.testFailure = SM_REQN_1599.testFailure;
		SM_REQN_1599.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_974(Method method) {
		TestStart(method.getName());
		SM_REQ_974 sM_REQ_974 = new SM_REQ_974(obj);
		sM_REQ_974.login();
		for (int i = 0; i < sM_REQ_974.iterationCount.size(); i++) {

			sM_REQ_974.dataRowNo = Integer.parseInt(sM_REQ_974.iterationCount.get(i).toString());
			sM_REQ_974.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_974.sM_REQ_974();
		}
		obj.testFailure = sM_REQ_974.testFailure;
		sM_REQ_974.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_883(Method method) {
		TestStart(method.getName());
		SM_REQ_883 sM_REQ_883 = new SM_REQ_883(obj);
		sM_REQ_883.login();
		for (int i = 0; i < sM_REQ_883.iterationCount.size(); i++) {

			sM_REQ_883.dataRowNo = Integer.parseInt(sM_REQ_883.iterationCount.get(i).toString());
			sM_REQ_883.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_883.sM_REQ_883();
		}
		obj.testFailure = sM_REQ_883.testFailure;
		sM_REQ_883.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1641(Method method) {
		TestStart(method.getName());
		SM_REQN_1641 sM_REQN_1641 = new SM_REQN_1641(obj);
		sM_REQN_1641.login();
		for (int i = 0; i < sM_REQN_1641.iterationCount.size(); i++) {

			sM_REQN_1641.dataRowNo = Integer.parseInt(sM_REQN_1641.iterationCount.get(i).toString());
			sM_REQN_1641.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1641.sM_REQN_1641();
		}
		obj.testFailure = sM_REQN_1641.testFailure;
		sM_REQN_1641.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1651(Method method) {
		TestStart(method.getName());
		SM_REQN_1651 sM_REQN_1651 = new SM_REQN_1651(obj);
		sM_REQN_1651.login();
		for (int i = 0; i < sM_REQN_1651.iterationCount.size(); i++) {

			sM_REQN_1651.dataRowNo = Integer.parseInt(sM_REQN_1651.iterationCount.get(i).toString());
			sM_REQN_1651.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1651.sM_REQN_1651();
		}
		obj.testFailure = sM_REQN_1651.testFailure;
		sM_REQN_1651.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void P2SM_REQ_491(Method method) {

		TestStart(method.getName());
		P2SM_REQ_491 SM = new P2SM_REQ_491(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.p2SM_REQ_491();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void P2SM_REQ_493(Method method) {

		TestStart(method.getName());
		P2SM_REQ_493 SM = new P2SM_REQ_493(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.p2SM_REQ_493();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_1490(Method method) {

		TestStart(method.getName());
		SM_REQ_1490 SM = new SM_REQ_1490(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQ_1490();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1544(Method method) {

		TestStart(method.getName());
		SM_REQN_1544 SM = new SM_REQN_1544(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQN_1544();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1568(Method method) {

		TestStart(method.getName());
		SM_REQN_1568 sM_REQ_1568 = new SM_REQN_1568(obj);
		sM_REQ_1568.login();
		for (int i = 0; i < sM_REQ_1568.iterationCount.size(); i++) {

			sM_REQ_1568.dataRowNo = Integer.parseInt(sM_REQ_1568.iterationCount.get(i).toString());
			sM_REQ_1568.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_1568.sM_REQ_1568();
		}
		obj.testFailure = sM_REQ_1568.testFailure;
		sM_REQ_1568.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_856(Method method) {

		TestStart(method.getName());
		SM_REQ_856 SM = new SM_REQ_856(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQ_856();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1596(Method method) {

		TestStart(method.getName());
		SM_REQN_1596 SM = new SM_REQN_1596(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQN_1596();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0433(Method method) {

		TestStart(method.getName());
		SQM_35371_0433 SQM_35371_0433 = new SQM_35371_0433(obj);
		SQM_35371_0433.login();
		for (int i = 0; i < SQM_35371_0433.iterationCount.size(); i++) {

			SQM_35371_0433.dataRowNo = Integer.parseInt(SQM_35371_0433.iterationCount.get(i).toString());
			SQM_35371_0433.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			SQM_35371_0433.sQM_35371_0433();
		}
		obj.testFailure = SQM_35371_0433.testFailure;
		SQM_35371_0433.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1612(Method method) {
		TestStart(method.getName());
		SM_REQN_1612 sM_REQN_1612 = new SM_REQN_1612(obj);
		sM_REQN_1612.login();
		for (int i = 0; i < sM_REQN_1612.iterationCount.size(); i++) {

			sM_REQN_1612.dataRowNo = Integer.parseInt(sM_REQN_1612.iterationCount.get(i).toString());
			sM_REQN_1612.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1612.sM_REQN_1612();
		}
		obj.testFailure = sM_REQN_1612.testFailure;
		sM_REQN_1612.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1609(Method method) {
		TestStart(method.getName());
		SM_REQN_1609 sM_REQN_1609 = new SM_REQN_1609(obj);
		sM_REQN_1609.login();
		for (int i = 0; i < sM_REQN_1609.iterationCount.size(); i++) {

			sM_REQN_1609.dataRowNo = Integer.parseInt(sM_REQN_1609.iterationCount.get(i).toString());
			sM_REQN_1609.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1609.sM_REQN_1609();
		}
		obj.testFailure = sM_REQN_1609.testFailure;
		sM_REQN_1609.logout();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_935(Method method) {
		TestStart(method.getName());
		SM_REQ_935 sM_REQ_935 = new SM_REQ_935(obj);
		sM_REQ_935.login();
		for (int i = 0; i < sM_REQ_935.iterationCount.size(); i++) {

			sM_REQ_935.dataRowNo = Integer.parseInt(sM_REQ_935.iterationCount.get(i).toString());
			sM_REQ_935.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_935.sM_REQ_935();
		}
		obj.testFailure = sM_REQ_935.testFailure;
		sM_REQ_935.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_939(Method method) throws HarReaderException {
		TestStart(method.getName());
		SM_REQ_939 sM_REQ_939 = new SM_REQ_939(obj);
		//sM_REQ_939.login();
		for (int i = 0; i < sM_REQ_939.iterationCount.size(); i++) {

			sM_REQ_939.dataRowNo = Integer.parseInt(sM_REQ_939.iterationCount.get(i).toString());
			sM_REQ_939.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_939.sM_REQ_939();
		}
		obj.testFailure = sM_REQ_939.testFailure;
		sM_REQ_939.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_938(Method method) {

		TestStart(method.getName());
		SM_REQ_938 tC_SM_REQ_938 = new SM_REQ_938(obj);
		//tC_SM_REQ_938.login();
		for (int i = 0; i < tC_SM_REQ_938.iterationCount.size(); i++) {

			tC_SM_REQ_938.dataRowNo = Integer.parseInt(tC_SM_REQ_938.iterationCount.get(i).toString());
			tC_SM_REQ_938.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_938.sM_REQ_938();
		}
		obj.testFailure = tC_SM_REQ_938.testFailure;
		tC_SM_REQ_938.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_921(Method method) {

		TestStart(method.getName());
		SM_REQ_921 tC_SM_REQ_921 = new SM_REQ_921(obj);
		//tC_SM_REQ_921.login();
		for (int i = 0; i < tC_SM_REQ_921.iterationCount.size(); i++) {

			tC_SM_REQ_921.dataRowNo = Integer.parseInt(tC_SM_REQ_921.iterationCount.get(i).toString());
			tC_SM_REQ_921.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQ_921.sM_REQ_921();
		}
		obj.testFailure = tC_SM_REQ_921.testFailure;
		tC_SM_REQ_921.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1660(Method method) {

		TestStart(method.getName());
		SM_REQN_1660 tC_SM_REQN_1660 = new SM_REQN_1660(obj);
		//tC_SM_REQN_1660.login();
		for (int i = 0; i < tC_SM_REQN_1660.iterationCount.size(); i++) {

			tC_SM_REQN_1660.dataRowNo = Integer.parseInt(tC_SM_REQN_1660.iterationCount.get(i).toString());
			tC_SM_REQN_1660.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1660.sM_REQN_1660();
		}
		obj.testFailure = tC_SM_REQN_1660.testFailure;
		tC_SM_REQN_1660.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_882(Method method) {

		TestStart(method.getName());
		SM_REQ_882 SM_REQ_882 = new SM_REQ_882(obj);
		SM_REQ_882.login();
		for (int i = 0; i < SM_REQ_882.iterationCount.size(); i++) {

			SM_REQ_882.dataRowNo = Integer.parseInt(SM_REQ_882.iterationCount.get(i).toString());
			SM_REQ_882.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM_REQ_882.sM_REQ_882();
		}
		obj.testFailure = SM_REQ_882.testFailure;
		SM_REQ_882.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1680(Method method) {

		TestStart(method.getName());
		SM_REQN_1680 SM_REQN_1680 = new SM_REQN_1680(obj);
		SM_REQN_1680.login();
		for (int i = 0; i < SM_REQN_1680.iterationCount.size(); i++) {

			SM_REQN_1680.dataRowNo = Integer.parseInt(SM_REQN_1680.iterationCount.get(i).toString());
			SM_REQN_1680.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM_REQN_1680.SM_REQN_1680();
		}
		obj.testFailure = SM_REQN_1680.testFailure;
		SM_REQN_1680.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_857(Method method) {

		TestStart(method.getName());
		SM_REQ_857 SM = new SM_REQ_857(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQ_857();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1625(Method method) {

		TestStart(method.getName());
		SM_REQN_1625 SM = new SM_REQN_1625(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQN_1625();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_1635(Method method) {

		TestStart(method.getName());
		SM_REQ_1635 sM_REQ_1635 = new SM_REQ_1635(obj);

		for (int i = 0; i < sM_REQ_1635.iterationCount.size(); i++) {
			sM_REQ_1635.dataRowNo = Integer.parseInt(sM_REQ_1635.iterationCount.get(i).toString());
			sM_REQ_1635.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_1635.sM_REQ_1635();
		}
		obj.testFailure = sM_REQ_1635.testFailure;
		//SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1653(Method method) {

		TestStart(method.getName());
		SM_REQN_1653 sM_REQN_1653 = new SM_REQN_1653(obj);

		for (int i = 0; i < sM_REQN_1653.iterationCount.size(); i++) {
			sM_REQN_1653.dataRowNo = Integer.parseInt(sM_REQN_1653.iterationCount.get(i).toString());
			sM_REQN_1653.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1653.sM_REQN_1653();
		}
		obj.testFailure = sM_REQN_1653.testFailure;
		//SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_571(Method method) {

		TestStart(method.getName());
		SM_REQ_571 sM_REQ_571 = new SM_REQ_571(obj);

		for (int i = 0; i < sM_REQ_571.iterationCount.size(); i++) {
			sM_REQ_571.dataRowNo = Integer.parseInt(sM_REQ_571.iterationCount.get(i).toString());
			sM_REQ_571.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_571.sM_REQ_571();
		}
		obj.testFailure = sM_REQ_571.testFailure;
		//SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_471(Method method) {

		TestStart(method.getName());
		SM_REQ_471 sM_REQ_471 = new SM_REQ_471(obj);

		for (int i = 0; i < sM_REQ_471.iterationCount.size(); i++) {
			sM_REQ_471.dataRowNo = Integer.parseInt(sM_REQ_471.iterationCount.get(i).toString());
			sM_REQ_471.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_471.sM_REQ_471();
		}
		obj.testFailure = sM_REQ_471.testFailure;
		//SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1654(Method method) {

		TestStart(method.getName());
		SM_REQN_1654 sM_REQN_1654 = new SM_REQN_1654(obj);

		for (int i = 0; i < sM_REQN_1654.iterationCount.size(); i++) {
			sM_REQN_1654.dataRowNo = Integer.parseInt(sM_REQN_1654.iterationCount.get(i).toString());
			sM_REQN_1654.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1654.sM_REQN_1654();
		}
		obj.testFailure = sM_REQN_1654.testFailure;
		//SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1775(Method method) {

		TestStart(method.getName());
		SM_REQN_1775 sM_REQN_1775 = new SM_REQN_1775(obj);

		for (int i = 0; i < sM_REQN_1775.iterationCount.size(); i++) {
			sM_REQN_1775.dataRowNo = Integer.parseInt(sM_REQN_1775.iterationCount.get(i).toString());
			sM_REQN_1775.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1775.sM_REQN_1775();
		}
		obj.testFailure = sM_REQN_1775.testFailure;
		sM_REQN_1775.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_925(Method method) {

		TestStart(method.getName());
		SM_REQ_925 SM = new SM_REQ_925(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQ_925();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1642(Method method) {
		TestStart(method.getName());
		SM_REQN_1642 sM_REQN_1642 = new SM_REQN_1642(obj);
		//sM_REQN_1642.login();
		for (int i = 0; i < sM_REQN_1642.iterationCount.size(); i++) {

			sM_REQN_1642.dataRowNo = Integer.parseInt(sM_REQN_1642.iterationCount.get(i).toString());
			sM_REQN_1642.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1642.sM_REQN_1642();
		}
		obj.testFailure = sM_REQN_1642.testFailure;
		sM_REQN_1642.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1628(Method method) {

		TestStart(method.getName());
		SM_REQN_1628 SM_REQN_1628 = new SM_REQN_1628(obj);
		SM_REQN_1628.login();
		for (int i = 0; i < SM_REQN_1628.iterationCount.size(); i++) {
			SM_REQN_1628.dataRowNo = Integer.parseInt(SM_REQN_1628.iterationCount.get(i).toString());
			SM_REQN_1628.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM_REQN_1628.sM_REQN_1628();
		}
		obj.testFailure = SM_REQN_1628.testFailure;
		SM_REQN_1628.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1672(Method method) {

		TestStart(method.getName());
		SM_REQN_1672 sM_REQN_1672 = new SM_REQN_1672(obj);
		sM_REQN_1672.login();
		for (int i = 0; i < sM_REQN_1672.iterationCount.size(); i++) {

			sM_REQN_1672.dataRowNo = Integer.parseInt(sM_REQN_1672.iterationCount.get(i).toString());
			sM_REQN_1672.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1672.sM_REQN_1672();
		}
		obj.testFailure = sM_REQN_1672.testFailure;
		sM_REQN_1672.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_1602(Method method) {


		TestStart(method.getName());
		SM_REQN_1602 SM = new SM_REQN_1602(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());

			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQN_1602();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_2103(Method method) {

		TestStart(method.getName());
		SM_REQN_2103 SM = new SM_REQN_2103(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());
			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQN_2103();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_1658(Method method) {

		TestStart(method.getName());
		SM_REQN_1658 SM = new SM_REQN_1658(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());

			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQN_1658();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1670(Method method) {

		TestStart(method.getName());
		SM_REQN_1670 SM = new SM_REQN_1670(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());

			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQN_1670();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_947(Method method) {

		TestStart(method.getName());
		SM_REQ_947 SM = new SM_REQ_947(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());

			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQ_947();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_1675(Method method) {

		TestStart(method.getName());
		SM_REQN_1675 SM = new SM_REQN_1675(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());

			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQN_1675();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_1676(Method method) {

		TestStart(method.getName());
		SM_REQN_1676 SM = new SM_REQN_1676(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());

			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQN_1676();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_2014(Method method) {

		TestStart(method.getName());
		SM_REQN_2014 SM = new SM_REQN_2014(obj);
		SM.login();
		for (int i = 0; i < SM.iterationCount.size(); i++) {
			SM.dataRowNo = Integer.parseInt(SM.iterationCount.get(i).toString());

			SM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SM.sM_REQN_2014();
		}
		obj.testFailure = SM.testFailure;
		SM.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1652(Method method) {

		TestStart(method.getName());
		SM_REQN_1652 sM_REQN_1652 = new SM_REQN_1652(obj);
		sM_REQN_1652.login();
		for (int i = 0; i < sM_REQN_1652.iterationCount.size(); i++) {

			sM_REQN_1652.dataRowNo = Integer.parseInt(sM_REQN_1652.iterationCount.get(i).toString());
			sM_REQN_1652.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1652.sM_REQN_1652();
		}
		obj.testFailure = sM_REQN_1652.testFailure;
		sM_REQN_1652.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1607(Method method) {

		TestStart(method.getName());
		SM_REQN_1607 sM_REQN_1607 = new SM_REQN_1607(obj);
		for (int i = 0; i < sM_REQN_1607.iterationCount.size(); i++) {
			sM_REQN_1607.dataRowNo = Integer.parseInt(sM_REQN_1607.iterationCount.get(i).toString());
			sM_REQN_1607.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1607.sM_REQN_1607();
		}
		obj.testFailure = sM_REQN_1607.testFailure;
		sM_REQN_1607.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0451(Method method) {

		TestStart(method.getName());
		SQM_35371_0451 sQM_35371_0451 = new SQM_35371_0451(obj);
		sQM_35371_0451.login();
		for (int i = 0; i < sQM_35371_0451.iterationCount.size(); i++) {
			sQM_35371_0451.dataRowNo = Integer.parseInt(sQM_35371_0451.iterationCount.get(i).toString());
			sQM_35371_0451.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sQM_35371_0451.sQM_35371_0451();
		}
		obj.testFailure = sQM_35371_0451.testFailure;
		sQM_35371_0451.logout();
		TestEnd();
	}
	@Test(alwaysRun = true)
	public void SM_REQ_484(Method method) {

		TestStart(method.getName());
		SM_REQ_484 sM_REQ_484 = new SM_REQ_484(obj);
		sM_REQ_484.login();
		for (int i = 0; i < sM_REQ_484.iterationCount.size(); i++) {

			sM_REQ_484.dataRowNo = Integer.parseInt(sM_REQ_484.iterationCount.get(i).toString());
			sM_REQ_484.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_484.sM_REQ_484();
		}
		obj.testFailure = sM_REQ_484.testFailure;
		sM_REQ_484.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1636(Method method) {

		TestStart(method.getName());
		SM_REQN_1636 sM_REQN_1636 = new SM_REQN_1636(obj);
		sM_REQN_1636.login();
		for (int i = 0; i < sM_REQN_1636.iterationCount.size(); i++) {
			sM_REQN_1636.dataRowNo = Integer.parseInt(sM_REQN_1636.iterationCount.get(i).toString());
			sM_REQN_1636.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1636.sM_REQN_1636();
		}
		obj.testFailure = sM_REQN_1636.testFailure;
		sM_REQN_1636.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_481(Method method) {

		TestStart(method.getName());
		SM_REQ_481 sM_REQ_481 = new SM_REQ_481(obj);
		sM_REQ_481.login();
		for (int i = 0; i < sM_REQ_481.iterationCount.size(); i++) {

			sM_REQ_481.dataRowNo = Integer.parseInt(sM_REQ_481.iterationCount.get(i).toString());
			sM_REQ_481.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_481.sM_REQ_481();
		}
		obj.testFailure = sM_REQ_481.testFailure;
		sM_REQ_481.logout();
		TestEnd();
	}


	@Test(alwaysRun = true)
	public void NC_Type_Creation(Method method) {

		TestStart(method.getName());
		NC_Type_Creation nC_Type_Creation = new NC_Type_Creation(obj);
		nC_Type_Creation.login();
		for (int i = 0; i < nC_Type_Creation.iterationCount.size(); i++) {

			nC_Type_Creation.dataRowNo = Integer.parseInt(nC_Type_Creation.iterationCount.get(i).toString());
			nC_Type_Creation.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			nC_Type_Creation.nC_Type_Creation();
		}
		obj.testFailure = nC_Type_Creation.testFailure;
		nC_Type_Creation.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_945(Method method) {

		TestStart(method.getName());
		SM_REQ_945 sM_REQ_945 = new SM_REQ_945(obj);
		for (int i = 0; i < sM_REQ_945.iterationCount.size(); i++) {
			sM_REQ_945.dataRowNo = Integer.parseInt(sM_REQ_945.iterationCount.get(i).toString());
			sM_REQ_945.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_945.sM_REQ_945();
		}
		obj.testFailure = sM_REQ_945.testFailure;
		sM_REQ_945.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_533(Method method) {
		TestStart(method.getName());
		SM_REQ_533 sM_REQ_533 = new SM_REQ_533(obj);
		sM_REQ_533.login();
		for (int i = 0; i < sM_REQ_533.iterationCount.size(); i++) {
			sM_REQ_533.dataRowNo = Integer.parseInt(sM_REQ_533.iterationCount.get(i).toString());
			sM_REQ_533.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_533.sM_REQ_533();
		}
		obj.testFailure = sM_REQ_533.testFailure;
		sM_REQ_533.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_537(Method method) {
		TestStart(method.getName());
		SM_REQ_537 sM_REQ_537 = new SM_REQ_537(obj);
		sM_REQ_537.login();
		for (int i = 0; i < sM_REQ_537.iterationCount.size(); i++) {

			sM_REQ_537.dataRowNo = Integer.parseInt(sM_REQ_537.iterationCount.get(i).toString());
			sM_REQ_537.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_537.sM_REQ_537();
		}
		obj.testFailure = sM_REQ_537.testFailure;
		sM_REQ_537.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1587(Method method) {

		TestStart(method.getName());
		SM_REQN_1587 sM_REQN_1587 = new SM_REQN_1587(obj);
		sM_REQN_1587.login();
		for (int i = 0; i < sM_REQN_1587.iterationCount.size(); i++) {

			sM_REQN_1587.dataRowNo = Integer.parseInt(sM_REQN_1587.iterationCount.get(i).toString());
			sM_REQN_1587.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1587.sM_REQN_1587();
		}
		obj.testFailure = sM_REQN_1587.testFailure;
		sM_REQN_1587.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_515(Method method) {

		TestStart(method.getName());
		SM_REQ_515 sM_REQ_515 = new SM_REQ_515(obj);
		sM_REQ_515.login();
		for (int i = 0; i < sM_REQ_515.iterationCount.size(); i++) {

			sM_REQ_515.dataRowNo = Integer.parseInt(sM_REQ_515.iterationCount.get(i).toString());
			sM_REQ_515.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_515.sM_REQ_515();
		}
		obj.testFailure = sM_REQ_515.testFailure;
		sM_REQ_515.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1553(Method method) {

		TestStart(method.getName());
		SM_REQN_1553 sM_REQN_1553 = new SM_REQN_1553(obj);
		sM_REQN_1553.login();
		for (int i = 0; i < sM_REQN_1553.iterationCount.size(); i++) {

			sM_REQN_1553.dataRowNo = Integer.parseInt(sM_REQN_1553.iterationCount.get(i).toString());
			sM_REQN_1553.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1553.sM_REQN_1553();
		}
		obj.testFailure = sM_REQN_1553.testFailure;
		sM_REQN_1553.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_1489(Method method) {

		TestStart(method.getName());
		SM_REQ_1489 sM_REQ_1489 = new SM_REQ_1489(obj);
		sM_REQ_1489.login();
		for (int i = 0; i < sM_REQ_1489.iterationCount.size(); i++) {

			sM_REQ_1489.dataRowNo = Integer.parseInt(sM_REQ_1489.iterationCount.get(i).toString());
			sM_REQ_1489.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_1489.sM_REQ_1489();
		}
		obj.testFailure = sM_REQ_1489.testFailure;
		sM_REQ_1489.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SQM_35371_0432(Method method) {

		TestStart(method.getName());
		SQM_35371_0432 sQM_35371_0432 = new SQM_35371_0432(obj);
		sQM_35371_0432.login();
		for (int i = 0; i < sQM_35371_0432.iterationCount.size(); i++) {
			sQM_35371_0432.dataRowNo = Integer.parseInt(sQM_35371_0432.iterationCount.get(i).toString());
			sQM_35371_0432.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sQM_35371_0432.sQM_35371_0432();
		}
		obj.testFailure = sQM_35371_0432.testFailure;
		sQM_35371_0432.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQ_569(Method method) {

		TestStart(method.getName());
		SM_REQ_569 sM_REQ_569 = new SM_REQ_569(obj);
		sM_REQ_569.login();
		for (int i = 0; i < sM_REQ_569.iterationCount.size(); i++) {
			sM_REQ_569.dataRowNo = Integer.parseInt(sM_REQ_569.iterationCount.get(i).toString());
			sM_REQ_569.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_569.sM_REQ_569();
		}
		obj.testFailure = sM_REQ_569.testFailure;
		sM_REQ_569.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_2017(Method method) {

		TestStart(method.getName());
		SM_REQN_2017 sM_REQN_2017 = new SM_REQN_2017(obj);
		sM_REQN_2017.login();
		for (int i = 0; i < sM_REQN_2017.iterationCount.size(); i++) {
			sM_REQN_2017.dataRowNo = Integer.parseInt(sM_REQN_2017.iterationCount.get(i).toString());
			sM_REQN_2017.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_2017.sM_REQN_2017();
		}
		obj.testFailure = sM_REQN_2017.testFailure;
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void SM_REQN_1786(Method method) {

		TestStart(method.getName());
		SM_REQN_1786 sM_REQN_1786 = new SM_REQN_1786(obj);
		sM_REQN_1786.login();
		for (int i = 0; i < sM_REQN_1786.iterationCount.size(); i++) {
			sM_REQN_1786.dataRowNo = Integer.parseInt(sM_REQN_1786.iterationCount.get(i).toString());
			sM_REQN_1786.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1786.sM_REQN_1786();
		}
		obj.testFailure = sM_REQN_1786.testFailure;
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC002_03(Method method) {

		TestStart(method.getName());
		TC002_03 fillAndValidateQueryDetails = new TC002_03(obj);
		fillAndValidateQueryDetails.login();
		for (int i = 0; i < fillAndValidateQueryDetails.iterationCount.size(); i++) {

			fillAndValidateQueryDetails.dataRowNo = Integer.parseInt(fillAndValidateQueryDetails.iterationCount.get(i).toString());
			fillAndValidateQueryDetails.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			fillAndValidateQueryDetails.fillAndValidateQueryDetails();

		}
		obj.testFailure = fillAndValidateQueryDetails.testFailure;
		fillAndValidateQueryDetails.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void autoLogin_generation(Method method) throws IOException {
		TestStart(method.getName());
		autoLogin_generation ag = new autoLogin_generation(obj);
		ag.login();
		for (int i = 0; i < ag.iterationCount.size(); i++) {
			ag.dataRowNo = Integer.parseInt(ag.iterationCount.get(i).toString());
			ag.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ag.autoLogin_Generation();
		}
		obj.testFailure = ag.testFailure;
		ag.logout();
		TestEnd();
	}

	/***
	 * [TQ-112][SM_REQN_1591] The Application shall not allow any portal user NC access if the PS module Menu Item access is set to "N"
	 * ReqNumber SM_REQN_1591
	 * new implementation 20-06-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1591(Method method) {

		TestStart(method.getName());
		SM_REQN_1591 sM_REQN_1591 = new SM_REQN_1591(obj);
		sM_REQN_1591.login();
		for (int i = 0; i < sM_REQN_1591.iterationCount.size(); i++) {

			sM_REQN_1591.dataRowNo = Integer.parseInt(sM_REQN_1591.iterationCount.get(i).toString());
			sM_REQN_1591.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1591.sM_REQN_1591();
		}
		obj.testFailure = sM_REQN_1591.testFailure;
		sM_REQN_1591.logout();
		TestEnd();
	}

	/***
	 * [TQ-113][SM_REQN_1600] The Application shall require a PO Number/Release Number/Line number be entered, if the fields are not locked
	 * ReqNumber SM_REQN_1600
	 * new implementation 23-06-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1600(Method method) {

		TestStart(method.getName());
		SM_REQN_1600 sM_REQN_1600 = new SM_REQN_1600(obj);
		sM_REQN_1600.login();
		for (int i = 0; i < sM_REQN_1600.iterationCount.size(); i++) {

			sM_REQN_1600.dataRowNo = Integer.parseInt(sM_REQN_1600.iterationCount.get(i).toString());
			sM_REQN_1600.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1600.sM_REQN_1600();
		}
		obj.testFailure = sM_REQN_1600.testFailure;
		sM_REQN_1600.logout();
		TestEnd();
	}

	/***
	 * [TQ-114][SM_REQN_1606] The Application shall populate the read only Date Created field using current date when portal user is creating a NC
	 * ReqNumber SM_REQN_1606
	 * new implementation 23-06-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1606(Method method) {

		TestStart(method.getName());
		SM_REQN_1606 sM_REQN_1606 = new SM_REQN_1606(obj);
		sM_REQN_1606.login();
		for (int i = 0; i < sM_REQN_1606.iterationCount.size(); i++) {

			sM_REQN_1606.dataRowNo = Integer.parseInt(sM_REQN_1606.iterationCount.get(i).toString());
			sM_REQN_1606.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1606.sM_REQN_1606();
		}
		obj.testFailure = sM_REQN_1606.testFailure;
		sM_REQN_1606.logout();
		TestEnd();
	}

	/***
	 * [TQ-117][SM_REQN_1601] The Application shall populate the Part Number, Part Revision, Commodity Code, End Use Part/Model Number, Part Criticality,
	 * Moisture Sensitivity, manufacturer, buyer fields associated to the PO Number/Line Number/release number combination populated 
	 * as read only fields
	 * ReqNumber SM_REQN_1601
	 * new implementation 24-06-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1601(Method method) {

		TestStart(method.getName());
		SM_REQN_1601 sM_REQN_1601 = new SM_REQN_1601(obj);
		sM_REQN_1601.login();
		for (int i = 0; i < sM_REQN_1601.iterationCount.size(); i++) {

			sM_REQN_1601.dataRowNo = Integer.parseInt(sM_REQN_1601.iterationCount.get(i).toString());
			sM_REQN_1601.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1601.sM_REQN_1601();
		}
		obj.testFailure = sM_REQN_1601.testFailure;
		sM_REQN_1601.logout();
		TestEnd();
	}

	/***
	 * [TQ-119][SM_REQ_954] The Application shall display a list of Nonconformance with a matching Serial Number / Part Number Combination prior to navigating to the Create/Predisposition screen
	 * [TQ-132][SM_REQN_1611] The Application will only allow editing if the NC Status is NEW and Menu Item Access is 'E' for the Identification and Discrepancy Tabs of the NC.
	 * update implementation 01-07-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_954(Method method) {

		TestStart(method.getName());
		SM_REQ_954 sM_REQ_954_1611 = new SM_REQ_954(obj);
		sM_REQ_954_1611.login();
		for (int i = 0; i < sM_REQ_954_1611.iterationCount.size(); i++) {

			sM_REQ_954_1611.dataRowNo = Integer.parseInt(sM_REQ_954_1611.iterationCount.get(i).toString());
			sM_REQ_954_1611.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_954_1611.sM_REQ_954_1611();
		}
		obj.testFailure = sM_REQ_954_1611.testFailure;
		sM_REQ_954_1611.logout();
		TestEnd();
	}

	/***
	 * [TQ-120][SM_REQN_1613] The Application shall display the date revised.
	 * ReqNumber SM_REQN_1613
	 * new implementation 24-06-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1613(Method method) {

		TestStart(method.getName());
		SM_REQN_1613 sM_REQN_1613 = new SM_REQN_1613(obj);
		sM_REQN_1613.login();
		for (int i = 0; i < sM_REQN_1613.iterationCount.size(); i++) {

			sM_REQN_1613.dataRowNo = Integer.parseInt(sM_REQN_1613.iterationCount.get(i).toString());
			sM_REQN_1613.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1613.sM_REQN_1613();
		}
		obj.testFailure = sM_REQN_1613.testFailure;
		sM_REQN_1613.logout();
		TestEnd();
	}

	/***
	 * [TQ-126][SM_REQ_874] The Application shall allow portal user to enter lot quantity if not locked by NC Type parameter
	 * [TQ-140][SM_REQN_2104] The Application shall not allow a Release Number if the PO Number field is not populated
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_874(Method method) {

		TestStart(method.getName());
		SM_R_2104_874 sM_R_2104_874 = new SM_R_2104_874(obj);
		sM_R_2104_874.login();
		for (int i = 0; i < sM_R_2104_874.iterationCount.size(); i++) {

			sM_R_2104_874.dataRowNo = Integer.parseInt(sM_R_2104_874.iterationCount.get(i).toString());
			sM_R_2104_874.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_R_2104_874.sM_R_2104_874();
		}
		obj.testFailure = sM_R_2104_874.testFailure;
		sM_R_2104_874.logout();
		TestEnd();
	}

	/***
	 * [TQ-352][SM_REQN_1615] The Application shall require the portal user to enter serial numbers if the traceability method includes Serial Numbers prior to recording any other traceability method.
	 * [TQ-353][SM_REQN_1616] The Application shall require the portal user to enter Lot, Date, Heat Code data by serial number if the traceability method requires both serial numbers and codes.
	 * [TQ-354][SM_REQN_1617] The Application shall require the portal user to enter Lot, Date, Heat code data including the qty of each if more than one value exists for the NC and serial numbers are not required.
	 * [TQ-355][SM_REQN_1618] The Application shall not allow the portal user to create a NC letter if the required traceability has not been entered on the identification tab functions.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1615(Method method) {

		TestStart(method.getName());
		SM_R_1615To1618 sM_R_1615To1618 = new SM_R_1615To1618(obj);
		sM_R_1615To1618.login();
		for (int i = 0; i < sM_R_1615To1618.iterationCount.size(); i++) {

			sM_R_1615To1618.dataRowNo = Integer.parseInt(sM_R_1615To1618.iterationCount.get(i).toString());
			sM_R_1615To1618.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_R_1615To1618.sM_R_1615To1618();
		}
		obj.testFailure = sM_R_1615To1618.testFailure;
		sM_R_1615To1618.logout();
		TestEnd();
	}

	/***
	 * [TQ-124][SM_REQN_1610]The Application shall present all data elements based on the associated wireframes and NC Type Parameters fields that are not disabled
	 * new implementation 01-07-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1610(Method method) {

		TestStart(method.getName());
		SM_REQN_1610 sM_REQN_1610 = new SM_REQN_1610(obj);
		sM_REQN_1610.login();
		for (int i = 0; i < sM_REQN_1610.iterationCount.size(); i++) {

			sM_REQN_1610.dataRowNo = Integer.parseInt(sM_REQN_1610.iterationCount.get(i).toString());
			sM_REQN_1610.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1610.sM_REQN_1610();
		}
		obj.testFailure = sM_REQN_1610.testFailure;
		sM_REQN_1610.logout();
		TestEnd();
	}

	/***
	 * [TQ-145][SM_REQ_975] The Application shall force to use specific Cause code, Disposition Code and Process Code, if setup to do so.
	 * new implementation 01-07-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_975(Method method) {

		TestStart(method.getName());
		SM_REQ_975 sM_REQ_975 = new SM_REQ_975(obj);
		sM_REQ_975.login();
		for (int i = 0; i < sM_REQ_975.iterationCount.size(); i++) {

			sM_REQ_975.dataRowNo = Integer.parseInt(sM_REQ_975.iterationCount.get(i).toString());
			sM_REQ_975.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_975.sM_REQ_975();
		}
		obj.testFailure = sM_REQ_975.testFailure;
		sM_REQ_975.logout();
		TestEnd();
	}

	/***
	 * [TQ-142][SM_REQ_936] The Application shall allow the portal user to remove the highest letter from NC if no additional data exist such as Disposition and Closure records at a NC status = NEW only
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_936(Method method) {

		TestStart(method.getName());
		SM_REQ_936 sM_REQ_936 = new SM_REQ_936(obj);
		sM_REQ_936.login();
		for (int i = 0; i < sM_REQ_936.iterationCount.size(); i++) {

			sM_REQ_936.dataRowNo = Integer.parseInt(sM_REQ_936.iterationCount.get(i).toString());
			sM_REQ_936.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_936.sM_REQ_936();
		}
		obj.testFailure = sM_REQ_936.testFailure;
		sM_REQ_936.logout();
		TestEnd();
	}

	/***
	 * [TQ-143][SM_REQ_942] The Application shall allow portal user to mark task plan as required at a NC status of WPD based on the Menu Item Access module = NC, Module Setup parameter " Allow editing of Detail Task Planning Required Checkbox being checked
	 * [TQ-144][SM_REQ_961] The Application shall require detail task planning by default, if it is setup to do so.
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_942(Method method) {

		TestStart(method.getName());
		SM_REQ_942_961 sM_REQ_942_961 = new SM_REQ_942_961(obj);
		sM_REQ_942_961.login();
		for (int i = 0; i < sM_REQ_942_961.iterationCount.size(); i++) {

			sM_REQ_942_961.dataRowNo = Integer.parseInt(sM_REQ_942_961.iterationCount.get(i).toString());
			sM_REQ_942_961.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_942_961.sM_REQ_942_961();
		}
		obj.testFailure = sM_REQ_942_961.testFailure;
		sM_REQ_942_961.logout();
		TestEnd();
	}

	/***
	 * [TQ-147][SM_REQ_993] The Application shall have ability to use NC type to defect code location relation. (Confirmed with dd).
	 * [TQ-149][SM_REQ_994] The Application shall have ability to use defect location to defect code relation.
	 * [TQ-150][SM_REQ_995] The Application shall have ability to use the process code to defect code relation.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_993(Method method) {

		TestStart(method.getName());
		SM_REQ_993To995 sM_REQ_993To995 = new SM_REQ_993To995(obj);
		sM_REQ_993To995.login();
		for (int i = 0; i < sM_REQ_993To995.iterationCount.size(); i++) {

			sM_REQ_993To995.dataRowNo = Integer.parseInt(sM_REQ_993To995.iterationCount.get(i).toString());
			sM_REQ_993To995.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_993To995.sM_REQ_993To995();
		}
		obj.testFailure = sM_REQ_993To995.testFailure;
		sM_REQ_993To995.logout();
		TestEnd();
	}


	/***
	 * [TQ-127][SM_REQ_891] The Application shall allow supplier to enter reference document.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_891(Method method) {

		TestStart(method.getName());
		SM_REQ_891 sM_REQ_891 = new SM_REQ_891(obj);
		sM_REQ_891.login();
		for (int i = 0; i < sM_REQ_891.iterationCount.size(); i++) {

			sM_REQ_891.dataRowNo = Integer.parseInt(sM_REQ_891.iterationCount.get(i).toString());
			sM_REQ_891.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_891.sM_REQ_891();
		}
		obj.testFailure = sM_REQ_891.testFailure;
		sM_REQ_891.logout();
		TestEnd();
	}

	/***
	 * [TQ-128][SM_REQ_918] The Application shall allow portal user to save incomplete NC
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_918(Method method) {

		TestStart(method.getName());
		SM_REQ_918 sM_REQ_918 = new SM_REQ_918(obj);
		sM_REQ_918.login();
		for (int i = 0; i < sM_REQ_918.iterationCount.size(); i++) {

			sM_REQ_918.dataRowNo = Integer.parseInt(sM_REQ_918.iterationCount.get(i).toString());
			sM_REQ_918.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_918.sM_REQ_918();
		}
		obj.testFailure = sM_REQ_918.testFailure;
		sM_REQ_918.logout();
		TestEnd();
	}

	/***
	 * [TQ-131][SM_REQ_926] The Application shall allow a portal user to enter (Subassembly/Component) part number for each letter.
	 * [TQ-133][SM_REQ_927] The Application shall allow a portal user to enter (Subassembly/Component) serial number for each letter
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_926(Method method) {

		TestStart(method.getName());
		SM_REQ_926_927 sM_REQ_926_927 = new SM_REQ_926_927(obj);
		sM_REQ_926_927.login();
		for (int i = 0; i < sM_REQ_926_927.iterationCount.size(); i++) {

			sM_REQ_926_927.dataRowNo = Integer.parseInt(sM_REQ_926_927.iterationCount.get(i).toString());
			sM_REQ_926_927.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_926_927.sM_REQ_926_927();
		}
		obj.testFailure = sM_REQ_926_927.testFailure;
		sM_REQ_926_927.logout();
		TestEnd();
	}

	/***
	 * [TQ-139][SM_REQ_930] The Application shall allow a portal user to add/edit nonconformance description and attachments for each letter.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_930(Method method) {

		TestStart(method.getName());
		SM_REQ_930 sM_REQ_930 = new SM_REQ_930(obj);
		sM_REQ_930.login();
		for (int i = 0; i < sM_REQ_930.iterationCount.size(); i++) {

			sM_REQ_930.dataRowNo = Integer.parseInt(sM_REQ_930.iterationCount.get(i).toString());
			sM_REQ_930.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_930.sM_REQ_930();
		}
		obj.testFailure = sM_REQ_930.testFailure;
		sM_REQ_930.logout();
		TestEnd();
	}

	/***
	 * [TQ-151][SM_REQN_1621]The Application shall require a defect Code based on NC Type parameter to require a Defect Code at Status = NEW, SPR or WPD
	 * new implementation 07-07-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1621(Method method) {

		TestStart(method.getName());
		SM_REQ_1621 sM_REQ_1621 = new SM_REQ_1621(obj);
		sM_REQ_1621.login();
		for (int i = 0; i < sM_REQ_1621.iterationCount.size(); i++) {

			sM_REQ_1621.dataRowNo = Integer.parseInt(sM_REQ_1621.iterationCount.get(i).toString());
			sM_REQ_1621.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_1621.sM_REQ_1621();
		}
		obj.testFailure = sM_REQ_1621.testFailure;
		sM_REQ_1621.logout();
		TestEnd();
	}

	/***
	 * [TQ-137][SM_REQ_929] The Application shall allow a portal user to select a defect location for each letter from a list.
	 * [TQ-182][SM_REQN_1633] The Application shall require a Nonconformance description to be populated.
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_929(Method method) {

		TestStart(method.getName());
		SM_REQ_929 sM_REQ_929_ = new SM_REQ_929(obj);
		sM_REQ_929_.login();
		for (int i = 0; i < sM_REQ_929_.iterationCount.size(); i++) {

			sM_REQ_929_.dataRowNo = Integer.parseInt(sM_REQ_929_.iterationCount.get(i).toString());
			sM_REQ_929_.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_929_.sM_REQ_929_1633();
		}
		obj.testFailure = sM_REQ_929_.testFailure;
		sM_REQ_929_.logout();
		TestEnd();
	}

	/***
	 * [TQ-152][SM_REQN_1622] The Application shall filter the predisposition list based on the NC Type disposition relation
	 * [TQ-156][SM_REQN_1623] The Application shall filter the predisposition list based on the portal user's logged in security group NC Disposition Relation
	 * [TQ-178][SM_REQN_1624] The Application shall require a Predisposition Code based on NC Type parameter to require a Predisposition Code at Status = NEW, SPR, or WPD
	 * new implementation 08-07-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1622(Method method) {

		TestStart(method.getName());
		SM_REQN_1622To1624 sM_REQN_1622To1624 = new SM_REQN_1622To1624(obj);
		sM_REQN_1622To1624.login();
		for (int i = 0; i < sM_REQN_1622To1624.iterationCount.size(); i++) {

			sM_REQN_1622To1624.dataRowNo = Integer.parseInt(sM_REQN_1622To1624.iterationCount.get(i).toString());
			sM_REQN_1622To1624.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1622To1624.sM_REQN_1622To1624();
		}
		obj.testFailure = sM_REQN_1622To1624.testFailure;
		sM_REQN_1622To1624.logout();
		TestEnd();
	}

	/***
	 * [TQ-188][SM_REQN_1643] The Application shall allow portal user to edit the SPR Nonconformance Screen when the Menu Item Access Module = 'PS' Tab Level security = 'E' for the (Supervisor Review) tab
	 * [TQ-190][SM_REQN_1646] The Application shall allow portal user to edit the WPD Nonconformance Screen when the Menu Item Access Module = 'PS' Tab Level security = 'E' for the (Predisposition) tab
	 * new implementation 08-07-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1643(Method method) {

		TestStart(method.getName());
		SM_REQN_1643_1646 sM_REQN_1643_1646 = new SM_REQN_1643_1646(obj);
		sM_REQN_1643_1646.login();
		for (int i = 0; i < sM_REQN_1643_1646.iterationCount.size(); i++) {

			sM_REQN_1643_1646.dataRowNo = Integer.parseInt(sM_REQN_1643_1646.iterationCount.get(i).toString());
			sM_REQN_1643_1646.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1643_1646.sM_REQN_1643_1646();
		}
		obj.testFailure = sM_REQN_1643_1646.testFailure;
		sM_REQN_1643_1646.logout();
		TestEnd();
	}

	/***
	 * [TQ-122][SM_REQN_1604] The Application shall allow portal user to enter supplier part number if not disabled based on NC Type Validation Parameter.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1604(Method method) {

		TestStart(method.getName());
		SM_REQN_1604 sM_REQN_1604 = new SM_REQN_1604(obj);
		sM_REQN_1604.login();
		for (int i = 0; i < sM_REQN_1604.iterationCount.size(); i++) {

			sM_REQN_1604.dataRowNo = Integer.parseInt(sM_REQN_1604.iterationCount.get(i).toString());
			sM_REQN_1604.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1604.sM_REQN_1604();
		}
		obj.testFailure = sM_REQN_1604.testFailure;
		sM_REQN_1604.logout();
		TestEnd();
	}

	/***
	 * [TQ-141][SM_REQ_932] The Application shall allow portal user to insert text using standard disposition.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_932(Method method) {

		TestStart(method.getName());
		SM_REQ_932 sM_REQ_932 = new SM_REQ_932(obj);
		sM_REQ_932.login();
		for (int i = 0; i < sM_REQ_932.iterationCount.size(); i++) {

			sM_REQ_932.dataRowNo = Integer.parseInt(sM_REQ_932.iterationCount.get(i).toString());
			sM_REQ_932.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_932.sM_REQ_932();
		}
		obj.testFailure = sM_REQ_932.testFailure;
		sM_REQ_932.logout();
		TestEnd();
	}

	/***
	 * [TQ-146][SM_REQ_976] The Application shall force to enter defect code, defect location, predisposition, cause code and process code, if setup to do so.
	 * [TQ-181][SM_REQN_1632] The Application shall require a defect location based on NC Type parameter Require Defect Location at Status = NEW, SPR or WPD
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_976(Method method) {

		TestStart(method.getName());
		SM_REQ_976 sM_REQ_976 = new SM_REQ_976(obj);
		sM_REQ_976.login();
		for (int i = 0; i < sM_REQ_976.iterationCount.size(); i++) {

			sM_REQ_976.dataRowNo = Integer.parseInt(sM_REQ_976.iterationCount.get(i).toString());
			sM_REQ_976.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_976.sM_REQ_976();
		}
		obj.testFailure = sM_REQ_976.testFailure;
		sM_REQ_976.logout();
		TestEnd();
	}

	/***
	 * [TQ-179][SM_REQN_1629] The Application shall require the user add a valid (Subassembly/Component) part number if required by the NC Type Parameter set to 'V'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1629(Method method) {

		TestStart(method.getName());
		SM_REQN_1629 sM_REQN_1629 = new SM_REQN_1629(obj);
		sM_REQN_1629.login();
		for (int i = 0; i < sM_REQN_1629.iterationCount.size(); i++) {

			sM_REQN_1629.dataRowNo = Integer.parseInt(sM_REQN_1629.iterationCount.get(i).toString());
			sM_REQN_1629.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1629.sM_REQN_1629();
		}
		obj.testFailure = sM_REQN_1629.testFailure;
		sM_REQN_1629.logout();
		TestEnd();
	}

	/***
	 * [TQ-183][SM_REQN_1635] The application shall allow the portal user to process from the status of NEW, SPR, or WPD
	 * [TQ-184][SM_REQN_1637] The Application shall allow the portal user to deallocate traceable elements to the item
	 * [TQ-185][SM_REQN_1638] The Application shall allow the portal user to allocate traceable elements to the item
	 * [TQ-186][SM_REQN_1639] The Application will warn the portal user and not allow a process from a NC status of NEW, SPR, or WPD if the total NC Letter quantity does not equal the nonconforming quantity
	 * [TQ-187][SM_REQN_1640] The Application will warn the portal user and not allow a process from a NC status of 'NEW, SPR, or WPD" if the total NC Letter traceable elements have not been accounted for on at least one NC letter.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1636(Method method) {

		TestStart(method.getName());
		SM_REQ_1636 sM_REQ_1636 = new SM_REQ_1636(obj);
		sM_REQ_1636.login();
		for (int i = 0; i < sM_REQ_1636.iterationCount.size(); i++) {

			sM_REQ_1636.dataRowNo = Integer.parseInt(sM_REQ_1636.iterationCount.get(i).toString());
			sM_REQ_1636.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_1636.sM_REQ_1636();
		}
		obj.testFailure = sM_REQ_1636.testFailure;
		sM_REQ_1636.logout();
		TestEnd();
	}

	/***
	 * [TQ-192][SM_REQN_1650] The application shall allow the portal user to process from the status of WPD based on the Menu Item Access Module code = 'NC' Allow to process from PRE is (T)rue
	 * new implementation 09-07-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1650(Method method) {

		TestStart(method.getName());
		SM_REQN_1650 sM_REQN_1650 = new SM_REQN_1650(obj);
		sM_REQN_1650.login();
		for (int i = 0; i < sM_REQN_1650.iterationCount.size(); i++) {

			sM_REQN_1650.dataRowNo = Integer.parseInt(sM_REQN_1650.iterationCount.get(i).toString());
			sM_REQN_1650.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1650.sM_REQN_1650();
		}
		obj.testFailure = sM_REQN_1650.testFailure;
		sM_REQN_1650.logout();
		TestEnd();
	}

	/***
	 * [TQ-193][SM_REQN_1863] The Application shall have the ability to use the NC Type to Cause Code relation.
	 * [TQ-194][SM_REQ_946] The Application shall allow portal user to add comments and attachments for cause for each letter.
	 * [TQ-212][SM_REQ_989] The Application shall have ability to use NC type to cause code relation.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1863(Method method) {

		TestStart(method.getName());
		SM_REQN_1863_946 sM_REQN_1863_946 = new SM_REQN_1863_946(obj);
		sM_REQN_1863_946.login();
		for (int i = 0; i < sM_REQN_1863_946.iterationCount.size(); i++) {

			sM_REQN_1863_946.dataRowNo = Integer.parseInt(sM_REQN_1863_946.iterationCount.get(i).toString());
			sM_REQN_1863_946.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1863_946.sM_REQN_1863_946();
		}
		obj.testFailure = sM_REQN_1863_946.testFailure;
		sM_REQN_1863_946.logout();
		TestEnd();
	}

	/***
	 * [TQ-199][SM_REQ_948] The Application shall allow supplier to closure comments and attachments to each letter.
	 * [TQ-200][SM_REQ_949] The Application shall allow supplier to insert comments using standard closure comments.
	 * [TQ-201][SM_REQ_955] The Application shall auto populate the Serial Number(s) (SNs) to the Letter Line, when NC is processed to WCL.
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_948(Method method) {
		TestStart(method.getName());
		SM_REQ_948 sM_REQN_948 = new SM_REQ_948(obj);
		sM_REQN_948.login();
		for (int i = 0; i < sM_REQN_948.iterationCount.size(); i++) {

			sM_REQN_948.dataRowNo = Integer.parseInt(sM_REQN_948.iterationCount.get(i).toString());
			sM_REQN_948.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_948.sM_REQ_948();
		}
		obj.testFailure = sM_REQN_948.testFailure;
		sM_REQN_948.logout();
		TestEnd();
	}

	/***
	 * [TQ-198][SM_REQN_1659] The application shall allow the portal user to process from the status of WCA based on the Menu Item Access Module code = 'NC' Allow to process from WCA is (T)rue
	 * new implementation 10-07-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1659(Method method) {

		TestStart(method.getName());
		SM_REQN_1659 sM_REQN_1659 = new SM_REQN_1659(obj);
		sM_REQN_1659.login();
		for (int i = 0; i < sM_REQN_1659.iterationCount.size(); i++) {

			sM_REQN_1659.dataRowNo = Integer.parseInt(sM_REQN_1659.iterationCount.get(i).toString());
			sM_REQN_1659.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1659.sM_REQN_1659();
		}
		obj.testFailure = sM_REQN_1659.testFailure;
		sM_REQN_1659.logout();
		TestEnd();
	}

	/***
	 * [TQ-202][SM_REQ_957] The Application shall not use the detail task planning, when disposition manager is active.
	 * new implementation 10-07-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_957(Method method) {

		TestStart(method.getName());
		SM_REQ_957 sM_REQ_957 = new SM_REQ_957(obj);
		sM_REQ_957.login();
		for (int i = 0; i < sM_REQ_957.iterationCount.size(); i++) {

			sM_REQ_957.dataRowNo = Integer.parseInt(sM_REQ_957.iterationCount.get(i).toString());
			sM_REQ_957.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_957.sM_REQ_957();
		}
		obj.testFailure = sM_REQ_957.testFailure;
		sM_REQ_957.logout();
		TestEnd();
	}

	/***
	 * [TQ-209][SM_REQ_970] The Application shall require to close linked CA before NC can be closed based on NC Type setup parameter
	 * new implementation 10-07-2019
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_970(Method method) {

		TestStart(method.getName());
		SM_REQ_970 sM_REQ_970 = new SM_REQ_970(obj);
		sM_REQ_970.login();
		for (int i = 0; i < sM_REQ_970.iterationCount.size(); i++) {

			sM_REQ_970.dataRowNo = Integer.parseInt(sM_REQ_970.iterationCount.get(i).toString());
			sM_REQ_970.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_970.sM_REQ_970();
		}
		obj.testFailure = sM_REQ_970.testFailure;
		sM_REQ_970.logout();
		TestEnd();
	}

	/***
	 * [TQ-180][SM_REQN_1631] The Application shall hide the Defect Location field if disabled in the NC Type Parameter
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1631(Method method) {

		TestStart(method.getName());
		SM_REQN_1631 sM_REQN_1631 = new SM_REQN_1631(obj);
		sM_REQN_1631.login();
		for (int i = 0; i < sM_REQN_1631.iterationCount.size(); i++) {

			sM_REQN_1631.dataRowNo = Integer.parseInt(sM_REQN_1631.iterationCount.get(i).toString());
			sM_REQN_1631.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1631.sM_REQN_1631();
		}
		obj.testFailure = sM_REQN_1631.testFailure;
		sM_REQN_1631.logout();
		TestEnd();
	}

	/***
	 * [TQ-195][SM_REQN_1655] The Application shall allow a portal user to select a Cause Code for each letter from a list.
	 * [TQ-196][SM_REQN_1656] The Application shall require a Cause Code based on NC Type parameter to require a Cause Code at Status = 'WCA'
	 * [TQ-197][SM_REQN_1657] The Application shall allow a portal user to select a Corrective Action Code for each letter from a list.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1655(Method method) {

		TestStart(method.getName());
		SM_REQN_1655To1657 sM_REQN_1655To1657 = new SM_REQN_1655To1657(obj);
		sM_REQN_1655To1657.login();
		for (int i = 0; i < sM_REQN_1655To1657.iterationCount.size(); i++) {

			sM_REQN_1655To1657.dataRowNo = Integer.parseInt(sM_REQN_1655To1657.iterationCount.get(i).toString());
			sM_REQN_1655To1657.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1655To1657.sM_REQN_1655To1657();
		}
		obj.testFailure = sM_REQN_1655To1657.testFailure;
		sM_REQN_1655To1657.logout();
		TestEnd();
	}

	/***
	 * [TQ-210][SM_REQ_983] The Application shall have ability to use NC type to disposition code relation.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_983(Method method) {

		TestStart(method.getName());
		SM_REQ_983 sM_REQ_983 = new SM_REQ_983(obj);
		sM_REQ_983.login();
		for (int i = 0; i < sM_REQ_983.iterationCount.size(); i++) {

			sM_REQ_983.dataRowNo = Integer.parseInt(sM_REQ_983.iterationCount.get(i).toString());
			sM_REQ_983.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_983.sM_REQ_983();
		}
		obj.testFailure = sM_REQ_983.testFailure;
		sM_REQ_983.logout();
		TestEnd();
	}

	/***
	 * [TQ-215][SM_REQN_1663] The Application shall allow a portal user to add/edit Disposition text and attachments for each letter/line.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1663(Method method) {

		TestStart(method.getName());
		SM_REQN_1663 sM_REQN_1663 = new SM_REQN_1663(obj);
		sM_REQN_1663.login();
		for (int i = 0; i < sM_REQN_1663.iterationCount.size(); i++) {

			sM_REQN_1663.dataRowNo = Integer.parseInt(sM_REQN_1663.iterationCount.get(i).toString());
			sM_REQN_1663.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1663.sM_REQN_1663();
		}
		obj.testFailure = sM_REQN_1663.testFailure;
		sM_REQN_1663.logout();
		TestEnd();
	}

	/***
	 * [TQ-216][SM_REQN_1664] The Application shall require Disposition text to be populated when adding a disposition
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1664(Method method) {

		TestStart(method.getName());
		SM_REQN_1664 sM_REQN_1664 = new SM_REQN_1664(obj);
		sM_REQN_1664.login();
		for (int i = 0; i < sM_REQN_1664.iterationCount.size(); i++) {

			sM_REQN_1664.dataRowNo = Integer.parseInt(sM_REQN_1664.iterationCount.get(i).toString());
			sM_REQN_1664.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1664.sM_REQN_1664();
		}
		obj.testFailure = sM_REQN_1664.testFailure;
		sM_REQN_1664.logout();
		TestEnd();
	}

	/***
	 * [TQ-213][SM_REQN_1661] The Application shall not allow a portal user to view the Disposition tab based on the Menu Item Access module code = 'NC' "Allow user to view Disposition tab prior to the status of WCL" = (F)alse
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1661(Method method) {

		TestStart(method.getName());
		SM_REQN_1661 sM_REQN_1661 = new SM_REQN_1661(obj);
		sM_REQN_1661.login();
		for (int i = 0; i < sM_REQN_1661.iterationCount.size(); i++) {

			sM_REQN_1661.dataRowNo = Integer.parseInt(sM_REQN_1661.iterationCount.get(i).toString());
			sM_REQN_1661.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1661.sM_REQN_1661();
		}
		obj.testFailure = sM_REQN_1661.testFailure;
		sM_REQN_1661.logout();
		TestEnd();
	}

	/***
	 * [TQ-221][SM_REQN_1671] The Application shall provide the ability for a portal user to manage Physical Quantity Allocation
	 * [TQ-222][SM_REQN_2110] The Application shall not allow a Portal User to edit the Disposition screen at a status of 'WD' if the NC Type ""Activate Disposition Manager"" parameter is enabled"
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1671(Method method) {

		TestStart(method.getName());
		SM_REQN_1671 sM_REQ_1671 = new SM_REQN_1671(obj);
		sM_REQ_1671.login();
		for (int i = 0; i < sM_REQ_1671.iterationCount.size(); i++) {

			sM_REQ_1671.dataRowNo = Integer.parseInt(sM_REQ_1671.iterationCount.get(i).toString());
			sM_REQ_1671.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_1671.sM_REQ_1671();
		}
		obj.testFailure = sM_REQ_1671.testFailure;
		sM_REQ_1671.logout();
		TestEnd();
	}

	/***
	 * [TQ-223][SM_REQ_943] The Application shall allow portal user to insert task plan using task plan template if Task Plan Required is checked (T)rue at a status of WPD if the NC Type Disposition is not activated
	 * [TQ-224][SM_REQ_944] The Application shall allow supplier to create task plan manually at a status of WPD if the NC Type Disposition is not activated.
	 * [TQ-225][SM_REQ_962] The Application shall auto assign NC to author if all task marked as complete, if it is setup to do so.
	 * [TQ-236][SM_REQN_1679] The Application shall Hide/disable the Closure Tab Task Planning button if no NC Letter "Detail Task Planning Required for this line item" is selected
	 * [TQ-237][SM_REQN_1681] The Application shall provide the ability to edit the Task Plan if the NC Status = WPD, WD, WCL based on NC Type activation
	 * [TQ-238][SM_REQN_1682] The Application shall limit Follow Up Task Plan edits to only Task Complete, Inspection Complete, Result Comments, and Result Attachments if Module Setup "Allow Edit of Key Task Planning Data at WCL" is not selected
	 * [TQ-240][SM_REQN_1684] The Application shall provide the ability to retrieve a "Task Plan Template" from a Task Plan Template dialog selected grid row
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_943(Method method) {

		TestStart(method.getName());
		SM_REQ_943 sM_REQ_943 = new SM_REQ_943(obj);
		sM_REQ_943.login();
		for (int i = 0; i < sM_REQ_943.iterationCount.size(); i++) {

			sM_REQ_943.dataRowNo = Integer.parseInt(sM_REQ_943.iterationCount.get(i).toString());
			sM_REQ_943.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_943.sM_REQ_943();
		}
		obj.testFailure = sM_REQ_943.testFailure;
		sM_REQ_943.logout();
		TestEnd();
	}

	/***
	 * 1. [TQ-217][SM_REQN_1665] The Application shall allow portal user to mark task plan as required at a NC status of WPD based on the Menu Item Access module
	 * 2. [TQ-218][SM_REQN_1666] The Application shall require detail task planning by default, if it is setup to do so.
	 * 3. [TQ-219][SM_REQN_1668] The Application shall allow supplier to create task plan manually at a status of WPD if the NC Type Disposition is not activated
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1665(Method method) {

		TestStart(method.getName());
		SM_REQN_1665 sM_REQN_1665 = new SM_REQN_1665(obj);
		sM_REQN_1665.login();
		for (int i = 0; i < sM_REQN_1665.iterationCount.size(); i++) {

			sM_REQN_1665.dataRowNo = Integer.parseInt(sM_REQN_1665.iterationCount.get(i).toString());
			sM_REQN_1665.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1665.sM_REQN_1665();
		}
		obj.testFailure = sM_REQN_1665.testFailure;
		sM_REQN_1665.logout();
		TestEnd();
	}

	/***
	 * [TQ-220][SM_REQN_1669] The application shall allow the portal user to process from the status of WPD based on the Menu Item Access Module code = 'NC' Allow to process from PRE is (T)rue
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1669(Method method) {

		TestStart(method.getName());
		SM_REQN_1669 sM_REQN_1669 = new SM_REQN_1669(obj);
		sM_REQN_1669.login();
		for (int i = 0; i < sM_REQN_1669.iterationCount.size(); i++) {

			sM_REQN_1669.dataRowNo = Integer.parseInt(sM_REQN_1669.iterationCount.get(i).toString());
			sM_REQN_1669.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1669.sM_REQN_1669();
		}
		obj.testFailure = sM_REQN_1669.testFailure;
		sM_REQN_1669.logout();
		TestEnd();
	}

	/***
	 * [TQ-214][SM_REQN_1662] The Application shall allow portal user to edit the WD Disposition screen when the Menu Item Access Module = 'PS' Tab Level security = 'E' for the Disposition tab
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1662(Method method) {

		TestStart(method.getName());
		SM_REQN_1662 sM_REQN_1662 = new SM_REQN_1662(obj);
		sM_REQN_1662.login();
		for (int i = 0; i < sM_REQN_1662.iterationCount.size(); i++) {

			sM_REQN_1662.dataRowNo = Integer.parseInt(sM_REQN_1662.iterationCount.get(i).toString());
			sM_REQN_1662.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1662.sM_REQN_1662();
		}
		obj.testFailure = sM_REQN_1662.testFailure;
		sM_REQN_1662.logout();
		TestEnd();
	}
	/***
	 * [TQ-227][SM_REQ_964] The Application shall allow the portal user to apply task plan of letter A to entire NC.
	 * [TQ-241][SM_REQN_1685] The Application shall append the selected Task Plan Template rows onto the existing Task Plan and update the Task Sequence of the inserted rows
	 * [TQ-242][SM_REQN_1686] The Application shall re_sequence the Task Plan rows when inserting one or more rows
	 * [TQ-245][SM_REQN_1689] The Application shall allow duplicate Task Plan Task codes
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_964(Method method) {

		TestStart(method.getName());
		SM_REQ_964 sM_REQ_964 = new SM_REQ_964(obj);
		sM_REQ_964.login();
		for (int i = 0; i < sM_REQ_964.iterationCount.size(); i++) {

			sM_REQ_964.dataRowNo = Integer.parseInt(sM_REQ_964.iterationCount.get(i).toString());
			sM_REQ_964.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_964.sM_REQ_964();
		}
		obj.testFailure = sM_REQ_964.testFailure;
		sM_REQ_964.logout();
		TestEnd();
	}

	/***
	 * [TQ-231][SM_REQ_999] The Application shall have ability to use task plan template at WPD or WD if Task Plan is required
	 * [TQ-231][SM_REQN_1673] The Application shall allow portal user to insert task plan using task plan template if Task Plan Required is checked (T)rue at a status of WPD if the NC Type Disposition is not activated
	 * [TQ-233][SM_REQN_1674] The Application shall provide a "Task Planning" button on the Nonconformance and Disposition Tab
	 * [TQ-234][SM_REQN_1677] The Application shall provide a "Task Planning" button on the Closure Tab
	 * [TQ-235][SM_REQN_1678] The Application shall enable the Closure Tab Task Planning button if one or more NC Letter "Detail Task Planning Required for this line item" is selected
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_999(Method method) {

		TestStart(method.getName());
		SM_REQ_999 sM_REQ_999 = new SM_REQ_999(obj);
		sM_REQ_999.login();
		for (int i = 0; i < sM_REQ_999.iterationCount.size(); i++) {

			sM_REQ_999.dataRowNo = Integer.parseInt(sM_REQ_999.iterationCount.get(i).toString());
			sM_REQ_999.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_999.sM_REQ_999();
		}
		obj.testFailure = sM_REQ_999.testFailure;
		sM_REQ_999.logout();
		TestEnd();
	}

	/***
	 * [TQ-239][SM_REQN_1683] The Application shall provide the ability to insert one or more task plan rows from a task code multi_select list, at the currently selected row
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1683(Method method) {

		TestStart(method.getName());
		SM_REQN_1683 sM_REQN_1683 = new SM_REQN_1683(obj);
		sM_REQN_1683.login();
		for (int i = 0; i < sM_REQN_1683.iterationCount.size(); i++) {

			sM_REQN_1683.dataRowNo = Integer.parseInt(sM_REQN_1683.iterationCount.get(i).toString());
			sM_REQN_1683.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1683.sM_REQN_1683();
		}
		obj.testFailure = sM_REQN_1683.testFailure;
		sM_REQN_1683.logout();
		TestEnd();
	}

	/***
	 * [TQ-246][SM_REQN_1690] The Application shall provide the ability to move a task up in the list row position
	 * [TQ-247][SM_REQN_1691] The Application shall provide the ability to move a task down in the list row position
	 * [TQ-248][SM_REQN_1692] The Application shall re_sequence a row when moved up or down without audit trail write until save is pressed
	 * [TQ-249][SM_REQN_1693] The Application shall not allow edit of the Task Sequence field
	 * [TQ-250][SM_REQN_1694] The Application shall provide the ability to "Re_sequence Plan" to re_number task sequence numbers starting with 1, top down.
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1690(Method method) {

		TestStart(method.getName());
		SM_REQN_1690 sM_REQN_1690 = new SM_REQN_1690(obj);
		sM_REQN_1690.login();
		for (int i = 0; i < sM_REQN_1690.iterationCount.size(); i++) {

			sM_REQN_1690.dataRowNo = Integer.parseInt(sM_REQN_1690.iterationCount.get(i).toString());
			sM_REQN_1690.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1690.sM_REQN_1690();
		}
		obj.testFailure = sM_REQN_1690.testFailure;
		sM_REQN_1690.logout();
		TestEnd();
	}

	/***
	 * [TQ-244][SM_REQN_1688] The Application shall not allow Add/Delete/Resequencing of a Task Plan if module setup "Allow Add, Delete, and Sequencing of Task Plan is not selected
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1688(Method method) {

		TestStart(method.getName());
		SM_REQN_1688 sM_REQN_1688 = new SM_REQN_1688(obj);
		sM_REQN_1688.login();
		for (int i = 0; i < sM_REQN_1688.iterationCount.size(); i++) {

			sM_REQN_1688.dataRowNo = Integer.parseInt(sM_REQN_1688.iterationCount.get(i).toString());
			sM_REQN_1688.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1688.sM_REQN_1688();
		}
		obj.testFailure = sM_REQN_1688.testFailure;
		sM_REQN_1688.logout();
		TestEnd();
	}

	/***
	 * [TQ-251][SM_REQN_1695] The Application shall provide the ability to mark a "Task Complete" on a task row to populate the Completed by, Date Completed fields and clear out the Escalation fields with task revision, revised by, date revised, and audit trail
	 * [TQ-271][SM_REQN_1696] The Application shall provide the ability to unmark a "Task Complete" on a task row and clear the Completed by, Date Completed fields, and populate the Escalation fields with task revision, revised by, date revised, and audit trail
	 * [TQ-272][SM_REQN_1697] The Application shall provide the ability to mark a "Inspection Complete" on a task row to populate the Inspected By, Date Inspected fields and clear out the Escalation fields with task revision, revised by, date revised, and audit trail
	 * [TQ-273][SM_REQN_1698] The Application shall provide the ability to unmark a "Task Complete" an "Inspection Complete" on a task row and clear the Inspected By, Date Inspected fields, and populate the Escalation fields
	 * [TQ-276][SM_REQN_1701] The Application shall require an "Date Action Due" for a Task Row if the "Assigned to is populated based on NC Type Escalation parameter.
	 * [TQ-275][SM_REQN_1700] The Application shall validate that the Task Plan "Assigned to" is a valid active TIPQA Login ID
	 * [TQ-279][SM_REQN_1704] The Application shall provide the ability to set the Date Action Due value including escalation based on the NC Type
	 * [TQ-280][SM_REQN_1705] The Application shall provide the ability to set the Date Extended value including escalation based on the NC Type
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1695(Method method) {

		TestStart(method.getName());
		SM_REQN_1695 sM_REQN_1695 = new SM_REQN_1695(obj);
		sM_REQN_1695.login();
		for (int i = 0; i < sM_REQN_1695.iterationCount.size(); i++) {

			sM_REQN_1695.dataRowNo = Integer.parseInt(sM_REQN_1695.iterationCount.get(i).toString());
			sM_REQN_1695.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1695.sM_REQN_1695();
		}
		obj.testFailure = sM_REQN_1695.testFailure;
		sM_REQN_1695.logout();
		TestEnd();
	}

	/***
	 * [TQ-274][SM_REQN_1699] The Application shall set the Escalation fields based on the NC Type parameters when the Assigned to field is populated
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1699(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1699 = new Escalation(obj);
		sM_REQN_1699.login();
		for (int i = 0; i < sM_REQN_1699.iterationCount.size(); i++) {

			sM_REQN_1699.dataRowNo = Integer.parseInt(sM_REQN_1699.iterationCount.get(i).toString());
			sM_REQN_1699.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1699.sM_REQN_1699();
		}
		obj.testFailure = sM_REQN_1699.testFailure;
		sM_REQN_1699.logout();
		TestEnd();
	}

	/***
	 *[TQ-189][SM_REQN_1644] The Application shall reassign the NC to the current portal user's supervisor when processing a NC from a status of NEW to SPR if the Menu Item Access module = NC Module setup parameter "Supervisor review is required" = (T)rue
	 *[TQ-191][SM_REQN_1647] The Application shall hide the "Detail Task Planning Required for this line item" at a status of NEW, SPR, WPD, if WD Disposition status if activated for the NC Type
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1644(Method method) {

		TestStart(method.getName());
		SM_REQN_1644 sM_REQN_1644 = new SM_REQN_1644(obj);
		sM_REQN_1644.login();
		for (int i = 0; i < sM_REQN_1644.iterationCount.size(); i++) {

			sM_REQN_1644.dataRowNo = Integer.parseInt(sM_REQN_1644.iterationCount.get(i).toString());
			sM_REQN_1644.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1644.sM_REQN_1644();
		}
		obj.testFailure = sM_REQN_1644.testFailure;
		sM_REQN_1644.logout();
		TestEnd();
	}

	/***
	 *[TQ-211][SM_REQ_984] The Application shall have ability to split disposition with a zero quantity.
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_984(Method method) {

		TestStart(method.getName());
		SM_REQ_984 sM_REQ_984 = new SM_REQ_984(obj);
		sM_REQ_984.login();
		for (int i = 0; i < sM_REQ_984.iterationCount.size(); i++) {

			sM_REQ_984.dataRowNo = Integer.parseInt(sM_REQ_984.iterationCount.get(i).toString());
			sM_REQ_984.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQ_984.sM_REQ_984();
		}
		obj.testFailure = sM_REQ_984.testFailure;
		sM_REQ_984.logout();
		TestEnd();
	}

	/***
	 * [TQ-277][SM_REQN_1702] The Application shall provide the ability to establish a "Date Action Due" value for each task Plan row
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1702(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1702 = new Escalation(obj);
		sM_REQN_1702.login();
		for (int i = 0; i < sM_REQN_1702.iterationCount.size(); i++) {

			sM_REQN_1702.dataRowNo = Integer.parseInt(sM_REQN_1702.iterationCount.get(i).toString());
			sM_REQN_1702.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1702.sM_REQN_1702();
		}
		obj.testFailure = sM_REQN_1702.testFailure;
		sM_REQN_1702.logout();
		TestEnd();
	}

	/***
	 * [TQ-226][SM_REQ_963] The application shall force the portal user to enter comments prior to completing task, based on setup.
	 * [TQ-228][SM_REQ_965] The Application shall allow the portal user to consolidate task plan work to single task plan separated by NC letter.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_963(Method method) {

		TestStart(method.getName());
		SM_REQ_963 sM_REQ_963 = new SM_REQ_963(obj);
		sM_REQ_963.login();
		for (int i = 0; i < sM_REQ_963.iterationCount.size(); i++) {

			sM_REQ_963.dataRowNo = Integer.parseInt(sM_REQ_963.iterationCount.get(i).toString());
			sM_REQ_963.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_963.sM_REQ_963();
		}
		obj.testFailure = sM_REQ_963.testFailure;
		sM_REQ_963.logout();
		TestEnd();
	}

	/***
	 * [TQ-229][SM_REQ_966] The Application shall auto process NC to CLS when all tasks are Completed.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_966(Method method) {

		TestStart(method.getName());
		SM_REQ_966 sM_REQ_966 = new SM_REQ_966(obj);
		sM_REQ_966.login();
		for (int i = 0; i < sM_REQ_966.iterationCount.size(); i++) {

			sM_REQ_966.dataRowNo = Integer.parseInt(sM_REQ_966.iterationCount.get(i).toString());
			sM_REQ_966.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_966.sM_REQ_966();
		}
		obj.testFailure = sM_REQ_966.testFailure;
		sM_REQ_966.logout();
		TestEnd();
	}

	/***
	 * [TQ-230][SM_REQ_967] The Application shall have ability to restrict task complete editing to �Assigned To� Login ID / Approval Group.
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_967(Method method) {

		TestStart(method.getName());
		SM_REQ_967 sM_REQ_967 = new SM_REQ_967(obj);
		sM_REQ_967.login();
		for (int i = 0; i < sM_REQ_967.iterationCount.size(); i++) {

			sM_REQ_967.dataRowNo = Integer.parseInt(sM_REQ_967.iterationCount.get(i).toString());
			sM_REQ_967.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_967.sM_REQ_967();
		}
		obj.testFailure = sM_REQ_967.testFailure;
		sM_REQ_967.logout();
		TestEnd();
	}

	/***
	 * [TQ-294][SM_REQ_956] The Application shall bypass the Waiting Approval (WA) status as NC processed, from previous NC Status(Waiting Disposition (WD) or Waiting Corrective Action (WCA).
	 * [TQ-295][SM_REQ_958] The Application shall allow portal user to process NC through SPR, WCA, WPD,WD, WA and WCL based on status activation.
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_956(Method method) {

		TestStart(method.getName());
		SM_REQ_956 sM_REQ_956 = new SM_REQ_956(obj);
		sM_REQ_956.login();
		for (int i = 0; i < sM_REQ_956.iterationCount.size(); i++) {

			sM_REQ_956.dataRowNo = Integer.parseInt(sM_REQ_956.iterationCount.get(i).toString());
			sM_REQ_956.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_956.sM_REQ_956();
		}
		obj.testFailure = sM_REQ_956.testFailure;
		sM_REQ_956.logout();
		TestEnd();
	}

	/***
	 * [TQ-293][SM_REQ_1002] The Application shall change escalation date on NC process based on setup.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1002(Method method) {

		TestStart(method.getName());
		Escalation sM_REQ_1002 = new Escalation(obj);
		sM_REQ_1002.login();
		for (int i = 0; i < sM_REQ_1002.iterationCount.size(); i++) {

			sM_REQ_1002.dataRowNo = Integer.parseInt(sM_REQ_1002.iterationCount.get(i).toString());
			sM_REQ_1002.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_1002.sM_REQ_1002();
		}
		obj.testFailure = sM_REQ_1002.testFailure;
		sM_REQ_1002.logout();
		TestEnd();
	}

	/***
	 * [TQ-281][SM_REQN_1706] The Application shall provide the ability to filter the NC Task Plan rows using a NC Letter Filter field
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1706(Method method) {

		TestStart(method.getName());
		Nonconformances sM_REQN_1706 = new Nonconformances(obj);
		sM_REQN_1706.login();
		for (int i = 0; i < sM_REQN_1706.iterationCount.size(); i++) {

			sM_REQN_1706.dataRowNo = Integer.parseInt(sM_REQN_1706.iterationCount.get(i).toString());
			sM_REQN_1706.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1706.sM_REQN_1706();
		}
		obj.testFailure = sM_REQN_1706.testFailure;
		sM_REQN_1706.logout();
		TestEnd();
	}

	/***
	 * [TQ-282][SM_REQN_1707] The Application will not allow a NC to processed from WCL to CLS if any Task Plan rows are not complete with all required completion flags checked.
	 * [TQ-285][SM_REQN_1710] The application shall set the Task and Inspection checkboxes based on the task plan code
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1707(Method method) {

		TestStart(method.getName());
		Nonconformances sM_REQN_1707 = new Nonconformances(obj);
		sM_REQN_1707.login();
		for (int i = 0; i < sM_REQN_1707.iterationCount.size(); i++) {

			sM_REQN_1707.dataRowNo = Integer.parseInt(sM_REQN_1707.iterationCount.get(i).toString());
			sM_REQN_1707.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1707.sM_REQN_1707();
		}
		obj.testFailure = sM_REQN_1707.testFailure;
		sM_REQN_1707.logout();
		TestEnd();
	}

	/***
	 * [TQ-288][SM_REQ_968] The Application shall allow record to be viewed without an assigned Cause Code based on NC Type parameter
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_968(Method method) {

		TestStart(method.getName());
		SM_REQ_968 sM_REQ_968 = new SM_REQ_968(obj);
		sM_REQ_968.login();
		for (int i = 0; i < sM_REQ_968.iterationCount.size(); i++) {

			sM_REQ_968.dataRowNo = Integer.parseInt(sM_REQ_968.iterationCount.get(i).toString());
			sM_REQ_968.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_968.sM_REQ_968();
		}
		obj.testFailure = sM_REQ_968.testFailure;
		sM_REQ_968.logout();
		TestEnd();
	}

	/***
	 * [TQ-357][SQM_35371_0434] The Application shall refresh the NC Approval tab if the user navigates to a different NC record
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0434(Method method) {

		TestStart(method.getName());
		SQM_35371_0434 sQM_35371_0434 = new SQM_35371_0434(obj);
		sQM_35371_0434.login();
		for (int i = 0; i < sQM_35371_0434.iterationCount.size(); i++) {

			sQM_35371_0434.dataRowNo = Integer.parseInt(sQM_35371_0434.iterationCount.get(i).toString());
			sQM_35371_0434.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sQM_35371_0434.sQM_35371_0434();
		}
		obj.testFailure = sQM_35371_0434.testFailure;
		sQM_35371_0434.logout();
		TestEnd();
	}

	/***
	 * [TQ-319][SM_REQN_1730] The Application shall not calculate "Date Next Escalation Due" at status "SPR" when the "Reassign" function is selected and the NC Type parameter "When Reassigning This Document Type, Reset Escalation Information" is unchecked (F)alse
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1730(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1730 = new Escalation(obj);
		sM_REQN_1730.login();
		for (int i = 0; i < sM_REQN_1730.iterationCount.size(); i++) {

			sM_REQN_1730.dataRowNo = Integer.parseInt(sM_REQN_1730.iterationCount.get(i).toString());
			sM_REQN_1730.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1730.sM_REQN_1730();
		}
		obj.testFailure = sM_REQN_1730.testFailure;
		sM_REQN_1730.logout();
		TestEnd();
	}

	/***
	 * [TQ-308][SM_REQN_1719] The Application shall set the "Date Next Escalation Due" date when the Portal User selects the Create function using the NC Type "Warn User" value for status "NEW"
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1719(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1719 = new Escalation(obj);
		sM_REQN_1719.login();
		for (int i = 0; i < sM_REQN_1719.iterationCount.size(); i++) {

			sM_REQN_1719.dataRowNo = Integer.parseInt(sM_REQN_1719.iterationCount.get(i).toString());
			sM_REQN_1719.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1719.sM_REQN_1719();
		}
		obj.testFailure = sM_REQN_1719.testFailure;
		sM_REQN_1719.logout();
		TestEnd();
	}

	/***
	 * [TQ-305][SM_REQN_1716] The Application shall use the NC Type Escalation Parameters when determining the Date Next Escalation Due
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1716(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1716 = new Escalation(obj);
		sM_REQN_1716.login();
		for (int i = 0; i < sM_REQN_1716.iterationCount.size(); i++) {

			sM_REQN_1716.dataRowNo = Integer.parseInt(sM_REQN_1716.iterationCount.get(i).toString());
			sM_REQN_1716.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1716.sM_REQN_1716();
		}
		obj.testFailure = sM_REQN_1716.testFailure;
		sM_REQN_1716.logout();
		TestEnd();
	}

	/***
	 * [TQ-322][SM_REQN_1733] The Application shall calculate "Date Next Escalation Due" at status "WCA" using the "System Date" plus the NC Type "Warn User" value at status "WCA" when the process function is selected and the after status = 'WCA'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1733(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1733 = new Escalation(obj);
		sM_REQN_1733.login();
		for (int i = 0; i < sM_REQN_1733.iterationCount.size(); i++) {

			sM_REQN_1733.dataRowNo = Integer.parseInt(sM_REQN_1733.iterationCount.get(i).toString());
			sM_REQN_1733.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1733.sM_REQN_1733();
		}
		obj.testFailure = sM_REQN_1733.testFailure;
		sM_REQN_1733.logout();
		TestEnd();
	}

	/***
	 * [TQ-320][SM_REQN_1731] The Application shall set the "Date Next Escalation Due" date when the Portal User processes a NC and the after NC status = 'WCA' using the NC Type "Warn User" value for status "WCA"
	 * [TQ-321][SM_REQN_1732] NC's "Date Next Escalation Due" would not be updated due to the number of days for Warn User not existing at Status: WCA.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1731(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1731 = new Escalation(obj);
		sM_REQN_1731.login();
		for (int i = 0; i < sM_REQN_1731.iterationCount.size(); i++) {

			sM_REQN_1731.dataRowNo = Integer.parseInt(sM_REQN_1731.iterationCount.get(i).toString());
			sM_REQN_1731.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1731.sM_REQN_1731();
		}
		obj.testFailure = sM_REQN_1731.testFailure;
		sM_REQN_1731.logout();
		TestEnd();
	}

	/***
	 * [TQ-299][SM_REQN_1713] The Application shall only allow edit of a NC if the NC is assigned to the currently logged in portal user
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1713(Method method) {

		TestStart(method.getName());
		Nonconformances sM_REQN_1713 = new Nonconformances(obj);
		sM_REQN_1713.login();
		for (int i = 0; i < sM_REQN_1713.iterationCount.size(); i++) {

			sM_REQN_1713.dataRowNo = Integer.parseInt(sM_REQN_1713.iterationCount.get(i).toString());
			sM_REQN_1713.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1713.sM_REQN_1713();
		}
		obj.testFailure = sM_REQN_1713.testFailure;
		sM_REQN_1713.logout();
		TestEnd();
	}

	/***
	 * [TQ-284][SM_REQN_1709] The application shall prevent task plan editing if prior tasks are incomplete based on task code parameters
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1709(Method method) {

		TestStart(method.getName());
		SM_REQN_1709 sM_REQN_1709 = new SM_REQN_1709(obj);
		sM_REQN_1709.login();
		for (int i = 0; i < sM_REQN_1709.iterationCount.size(); i++) {

			sM_REQN_1709.dataRowNo = Integer.parseInt(sM_REQN_1709.iterationCount.get(i).toString());
			sM_REQN_1709.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1709.sM_REQN_1709();
		}
		obj.testFailure = sM_REQN_1709.testFailure;
		sM_REQN_1709.logout();
		TestEnd();
	}

	/***
	 * [TQ-301][SM_REQN_1763] The Application shall reassign the NC to the Auto_Assign Value for the NC Type when processing from status to status
	 * [TQ-303][SM_REQN_1767] The Application shall present a list of the Login ID associated to the Auto_Assign Approval Group if the Approval Group parameter "Force Login ID to be used when reassigning to this approval group" is (T)rue
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1763(Method method) {

		TestStart(method.getName());
		SM_REQN_1763 sM_REQN_1763 = new SM_REQN_1763(obj);
		sM_REQN_1763.login();
		for (int i = 0; i < sM_REQN_1763.iterationCount.size(); i++) {

			sM_REQN_1763.dataRowNo = Integer.parseInt(sM_REQN_1763.iterationCount.get(i).toString());
			sM_REQN_1763.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1763.sM_REQN_1763();
		}
		obj.testFailure = sM_REQN_1763.testFailure;
		sM_REQN_1763.logout();
		TestEnd();
	}

	/***
	 * [TQ-323][SM_REQN_1734] The Application shall calculate "Date Next Escalation Due" at status "WCA" using the "Current System Date" plus the NC Type "Warn User" value at status "WCA" when the "Reassign" function is selected and the NC Type parameter
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1734(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1734 = new Escalation(obj);
		sM_REQN_1734.login();
		for (int i = 0; i < sM_REQN_1734.iterationCount.size(); i++) {

			sM_REQN_1734.dataRowNo = Integer.parseInt(sM_REQN_1734.iterationCount.get(i).toString());
			sM_REQN_1734.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1734.sM_REQN_1734();
		}
		obj.testFailure = sM_REQN_1734.testFailure;
		sM_REQN_1734.logout();
		TestEnd();
	}

	/***
	 * [TQ-332][SM_REQN_1743] The Application shall set the "Date Next Escalation Due" date when the Portal User processes a NC and the after NC status = 'WD' using the NC Type "Warn User" value for status "WD"
	 * [TQ-334][SM_REQN_1745] The Application shall calculate "Date Next Escalation Due" at status "WD" using the "Date Created" plus the NC Type "Warn User" value at status "WD"
	 * [TQ-335][SM_REQN_1746] The Application shall calculate "Date Next Escalation Due" at status "WD" using the "Current System Date" plus the NC Type "Warn User" value at status "WD" when the "Reassign" function is selected and the NC Type parameter
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1743(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1743 = new Escalation(obj);
		sM_REQN_1743.login();
		for (int i = 0; i < sM_REQN_1743.iterationCount.size(); i++) {

			sM_REQN_1743.dataRowNo = Integer.parseInt(sM_REQN_1743.iterationCount.get(i).toString());
			sM_REQN_1743.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1743.sM_REQN_1743();
		}
		obj.testFailure = sM_REQN_1743.testFailure;
		sM_REQN_1743.logout();
		TestEnd();
	}

	/***
	 * [TQ-328][SM_REQN_1739] The Application shall calculate "Date Next Escalation Due" at status "WPD" using the "Date Created" plus the NC Type "Warn User" value at status "WPD"
	 * [TQ-329][SM_REQN_1740] The Application shall calculate "Date Next Escalation Due" at status "WPD" using the "Current System Date" plus the NC Type "Warn User" value at status "WPD" when the "Reassign" function is selected and the NC Type parameter
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1739(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1739();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-312][SM_REQN_1722] The Application shall calculate "Date Next Escalation Due" at status "NEW" using the "Current System Date" plus the NC Type "Warn User" value at status "NEW"
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1722(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1722 = new Escalation(obj);
		sM_REQN_1722.login();
		for (int i = 0; i < sM_REQN_1722.iterationCount.size(); i++) {

			sM_REQN_1722.dataRowNo = Integer.parseInt(sM_REQN_1722.iterationCount.get(i).toString());
			sM_REQN_1722.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1722.sM_REQN_1722();
		}
		obj.testFailure = sM_REQN_1722.testFailure;
		sM_REQN_1722.logout();
		TestEnd();
	}

	/***
	 * [TQ-314][SM_REQN_1724] The Application shall not calculate "Date Next Escalation Due" at status "NEW" when the "Reassign" function is selected and the NC Type parameter "When Reassigning This Document Type, Reset Escalation Information" is unchecked (F)alse
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1724(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1724 = new Escalation(obj);
		sM_REQN_1724.login();
		for (int i = 0; i < sM_REQN_1724.iterationCount.size(); i++) {

			sM_REQN_1724.dataRowNo = Integer.parseInt(sM_REQN_1724.iterationCount.get(i).toString());
			sM_REQN_1724.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1724.sM_REQN_1724();
		}
		obj.testFailure = sM_REQN_1724.testFailure;
		sM_REQN_1724.logout();
		TestEnd();
	}

	/***
	 * [TQ-316][SM_REQN_1727] The Application shall calculate "Date Next Escalation Due" at status "SPR" using the "Date Created" plus the NC Type "Warn User" value at status "SPR"
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1727(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1727 = new Escalation(obj);
		sM_REQN_1727.login();
		for (int i = 0; i < sM_REQN_1727.iterationCount.size(); i++) {

			sM_REQN_1727.dataRowNo = Integer.parseInt(sM_REQN_1727.iterationCount.get(i).toString());
			sM_REQN_1727.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1727.sM_REQN_1727();
		}
		obj.testFailure = sM_REQN_1727.testFailure;
		sM_REQN_1727.logout();
		TestEnd();
	}

	/***
	 * [TQ-340][SM_REQN_1751] The Application shall calculate 'Date Next Escalation Due' at status 'WCL' using the 'Date Created' plus the NC Type 'Warn User' value at status 'WCL'
	 * [TQ-341][SM_REQN_1752] The Application shall calculate 'Date Next Escalation Due' at status 'WCL' using the 'Current System Date' plus the NC Type 'Warn User' value at status 'WCL' when the 'Reassign' function is selected and the NC Type parameter
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1751(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1751 = new Escalation(obj);
		sM_REQN_1751.login();
		for (int i = 0; i < sM_REQN_1751.iterationCount.size(); i++) {

			sM_REQN_1751.dataRowNo = Integer.parseInt(sM_REQN_1751.iterationCount.get(i).toString());
			sM_REQN_1751.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1751.sM_REQN_1751();
		}
		obj.testFailure = sM_REQN_1751.testFailure;
		sM_REQN_1751.logout();
		TestEnd();
	}

	/***
	 * [TQ-342][SM_REQN_1753] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'WCL'
	 * [TQ-343][SM_REQN_1754] The Application shall not calculate 'Date Next Escalation Due' at status 'WCL' when the 'Reassign' function is selected and the NC Type parameter 'When Reassigning This Document Type, Reset Escalation Information' is unchecked (F)alse
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1753(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1753 = new Escalation(obj);
		sM_REQN_1753.login();
		for (int i = 0; i < sM_REQN_1753.iterationCount.size(); i++) {

			sM_REQN_1753.dataRowNo = Integer.parseInt(sM_REQN_1753.iterationCount.get(i).toString());
			sM_REQN_1753.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1753.sM_REQN_1753();
		}
		obj.testFailure = sM_REQN_1753.testFailure;
		sM_REQN_1753.logout();
		TestEnd();
	}

	/***
	 * [TQ-356][SQM_35371_0426] The Application shall not support the drag and drop admin UI layout for the NC Approvals tab
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0426(Method method) {

		TestStart(method.getName());
		Nonconformances sM_REQ_35371_0426 = new Nonconformances(obj);
		sM_REQ_35371_0426.login();
		for (int i = 0; i < sM_REQ_35371_0426.iterationCount.size(); i++) {

			sM_REQ_35371_0426.dataRowNo = Integer.parseInt(sM_REQ_35371_0426.iterationCount.get(i).toString());
			sM_REQ_35371_0426.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQ_35371_0426.sM_REQ_35371_0426();
		}
		obj.testFailure = sM_REQ_35371_0426.testFailure;
		sM_REQ_35371_0426.logout();
		TestEnd();
	}

	/***
	 * [TQ-333][SM_REQN_1744] The Application shall not set the 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'WD' if no NC Type 'Warn User' value at status 'WD' exist
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1744(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1744 = new Escalation(obj);
		sM_REQN_1744.login();
		for (int i = 0; i < sM_REQN_1744.iterationCount.size(); i++) {

			sM_REQN_1744.dataRowNo = Integer.parseInt(sM_REQN_1744.iterationCount.get(i).toString());
			sM_REQN_1744.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1744.sM_REQN_1744();
		}
		obj.testFailure = sM_REQN_1744.testFailure;
		sM_REQN_1744.logout();
		TestEnd();
	}

	/***
	 * [TQ-325][SM_REQN_1736] The Application shall not calculate 'Date Next Escalation Due' at status 'WCA' when the 'Reassign' function is selected and the NC Type parameter 'When Reassigning This Document Type, Reset Escalation Information' is unchecked (F)alse
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1736(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1736 = new Escalation(obj);
		sM_REQN_1736.login();
		for (int i = 0; i < sM_REQN_1736.iterationCount.size(); i++) {

			sM_REQN_1736.dataRowNo = Integer.parseInt(sM_REQN_1736.iterationCount.get(i).toString());
			sM_REQN_1736.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1736.sM_REQN_1736();
		}
		obj.testFailure = sM_REQN_1736.testFailure;
		sM_REQN_1736.logout();
		TestEnd();
	}

	/***
	 * [TQ-326][SM_REQN_1737] The Application shall set the 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'WPD' using the NC Type 'Warn User' value for status 'WPD'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1737(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1737 = new Escalation(obj);
		sM_REQN_1737.login();
		for (int i = 0; i < sM_REQN_1737.iterationCount.size(); i++) {

			sM_REQN_1737.dataRowNo = Integer.parseInt(sM_REQN_1737.iterationCount.get(i).toString());
			sM_REQN_1737.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1737.sM_REQN_1737();
		}
		obj.testFailure = sM_REQN_1737.testFailure;
		sM_REQN_1737.logout();
		TestEnd();
	}

	/***
	 * [TQ-327][SM_REQN_1738] The Application shall not set the 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'WPD' if no NC Type 'Warn User' value at status 'WPD' exist
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1738(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1738 = new Escalation(obj);
		sM_REQN_1738.login();
		for (int i = 0; i < sM_REQN_1738.iterationCount.size(); i++) {

			sM_REQN_1738.dataRowNo = Integer.parseInt(sM_REQN_1738.iterationCount.get(i).toString());
			sM_REQN_1738.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1738.sM_REQN_1738();
		}
		obj.testFailure = sM_REQN_1738.testFailure;
		sM_REQN_1738.logout();
		TestEnd();
	}

	/***
	 * [TQ-330][SM_REQN_1741] The Application shall not set the "Date Next Escalation Due" date when the Portal User selects the "Reassign" function if no NC Type "Warn User" value exists at status "WPD"
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1741(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1741();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-331][SM_REQN_1742] The Application shall not calculate "Date Next Escalation Due" at status "WPD" when the "Reassign" function is selected and the NC Type parameter "When Reassigning This Document Type, Reset Escalation Information" is unchecked (F)alse
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1742(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1742();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-336][SM_REQN_1747] The Application shall not set the "Date Next Escalation Due" date when the Portal User selects the "Reassign" function if no NC Type "Warn User" value exists at status "WD"
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1747(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1747();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-376][SQM_35371_0435] The Application shall provide the ability to process and change the NC status to WA when the WA Waiting Approval status has been activated via the NC Type and it is the next status in the workflow
	 * [TQ-377][SQM_35371_0436] The Application shall not provide the ability to change the NC status to WA if the WA Waiting Approval status has not been activated via the NC Type
	 * [TQ-378][SQM_35371_0437] The Application shall change the NC status to WA only when the 'Process' function is selected and WA is the next activated status in the Workflow
	 * [TQ-379][SQM_35371_0438] The Application shall not change the NC status to WA when the 'Process' function is selected and WA is the next activated status in the Workflow if all validations have not been satisfied for the current NC Status
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0435(Method method) {

		TestStart(method.getName());
		Nonconformances nonConfor = new Nonconformances(obj);
		nonConfor.login();
		for (int i = 0; i < nonConfor.iterationCount.size(); i++) {

			nonConfor.dataRowNo = Integer.parseInt(nonConfor.iterationCount.get(i).toString());
			nonConfor.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonConfor.sM_REQ_35371_0435();
		}
		obj.testFailure = nonConfor.testFailure;
		nonConfor.logout();
		TestEnd();
	}

	/***
	 * [TQ-397][SQM_35371_0461] The Application shall use the NC Type 'Warn User' Escalation Parameters when determining the Date Next Escalation Due for status WA
	 * [TQ-401][SQM_35371_0465] The Application shall calculate 'Date Next Escalation Due' at status 'WA' using the 'system date' plus the NC Type 'Warn User' value at status 'WA' for any Reassign change at status WA
	 * [TQ-395][SQM_35371_0459] The Application shall clear the 'Last Escalation ID' when the NC Status changes to 'WA'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0461(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_35371_0461 = new Escalation(obj);
		sM_REQN_35371_0461.login();
		for (int i = 0; i < sM_REQN_35371_0461.iterationCount.size(); i++) {

			sM_REQN_35371_0461.dataRowNo = Integer.parseInt(sM_REQN_35371_0461.iterationCount.get(i).toString());
			sM_REQN_35371_0461.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_35371_0461.sM_REQN_35371_0461();
		}
		obj.testFailure = sM_REQN_35371_0461.testFailure;
		sM_REQN_35371_0461.logout();
		TestEnd();
	}

	/***
	 * [TQ-400][SQM_35371_0464] The Application shall not set the 'Date Next Escalation Due' date when Reassigning to the first Approval Row if no NC Type 'Warn User' value at status 'WA' exist
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0464(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_35371_0464 = new Escalation(obj);
		sM_REQN_35371_0464.login();
		for (int i = 0; i < sM_REQN_35371_0464.iterationCount.size(); i++) {

			sM_REQN_35371_0464.dataRowNo = Integer.parseInt(sM_REQN_35371_0464.iterationCount.get(i).toString());
			sM_REQN_35371_0464.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_35371_0464.sM_REQN_35371_0464();
		}
		obj.testFailure = sM_REQN_35371_0464.testFailure;
		sM_REQN_35371_0464.logout();
		TestEnd();
	}

	/***
	 * [TQ-337][SM_REQN_1748] The Application shall not calculate "Date Next Escalation Due" at status "WD" when the "Reassign" function is selected and the NC Type parameter "When Reassigning This Document Type, Reset Escalation Information" is unchecked (F)alse
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1748(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1748();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-338][SM_REQN_1749] The Application shall set the "Date Next Escalation Due" date when the Portal User processes a NC and the after NC status = 'WCL' using the NC Type "Warn User" value for status "WCL"
	 * [TQ-339][SM_REQN_1750] The Application shall not set the "Date Next Escalation Due" date when the Portal User processes a NC and the after NC status = 'WCL' if no NC Type "Warn User" value at status "WCL" exist
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1749(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1749();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-380][SQM_35371_0439] The Application shall bypass the NC status of WA when the 'Process' function is selected and WA is the next activated status in the Workflow when no NC Approval relation exists for the 'Disposition Code' and the NC Type Parameter
	 * [TQ-381][SQM_35371_0440] The Application shall not bypass the NC status of WA when the 'Process' function is selected and WA is the next activated status in the Workflow when no NC Approval relation exists for the 'Disposition Code' and the NC Type Parameter
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0439(Method method) {

		TestStart(method.getName());
		Nonconformances nonConfor = new Nonconformances(obj);
		nonConfor.login();
		for (int i = 0; i < nonConfor.iterationCount.size(); i++) {

			nonConfor.dataRowNo = Integer.parseInt(nonConfor.iterationCount.get(i).toString());
			nonConfor.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonConfor.sM_REQ_35371_0439();
		}
		obj.testFailure = nonConfor.testFailure;
		nonConfor.logout();
		TestEnd();
	}

	/***
	 * [TQ-324][SM_REQN_1735] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'WCA'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1735(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1735();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-318][SM_REQN_1729] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'SPR'
	 * [TQ-315][SM_REQN_1726] The Application shall not set the 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'SPR' if no NC Type 'Warn User' value at status 'SPR' exist
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1729(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1729();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-317][SM_REQN_1728] The Application shall calculate 'Date Next Escalation Due' at status 'SPR'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1728(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1728();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-433][SQM_35371_0520] The Application shall set the 'Date Next Escalation Due' date when the system processes the NC and the after NC status = 'WCA' using the NC Type 'Warn User' value for status 'WCA'
	 * [TQ-435][SQM_35371_0522] The Application shall calculate 'Date Next Escalation Due' at status 'WCA' using the 'Date processed' plus the NC Type 'Warn User' value at status 'WCA'
	 * [TQ-439][SQM_35371_0526] The Application shall set the 'Date Next Escalation Due' date when the Approvals are complete and the system processes the NC and the after NC status = 'WCL' using the NC Type 'Warn User' value for status 'WCL'
	 * [TQ-403][SQM_35371_0466] The Application shall calculate 'Date Next Escalation Due' at status 'WA' using the 'Current System Date' plus the NC Type 'Warn User' value at status 'WA' when the 'Reassign' function is selected and the NC Type parameter
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0520(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_35371_0520 = new Escalation(obj);
		sM_REQN_35371_0520.login();
		for (int i = 0; i < sM_REQN_35371_0520.iterationCount.size(); i++) {

			sM_REQN_35371_0520.dataRowNo = Integer.parseInt(sM_REQN_35371_0520.iterationCount.get(i).toString());
			sM_REQN_35371_0520.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_35371_0520.sM_REQN_35371_0520();
		}
		obj.testFailure = sM_REQN_35371_0520.testFailure;
		sM_REQN_35371_0520.logout();
		TestEnd();
	}

	/***
	 * [TQ-347][SM_REQN_1758] The Application shall set the "Next Escalation Date "when the required Task and Inspection check boxes are unchecked on the currently selected Task Plan Row
	 * [TQ-348][SM_REQN_1759] The Application shall calculate "Next Escalation Date" at status "WCL" using the "Date Action Due" using the NC Type Task Plan "Warn User" value that could be a negative value when the Portal User assigns loginID
	 * [TQ-441][SQM_35371_0528] The Application shall calculate 'Date Next Escalation Due' at status 'WCL' using the 'Date Created' plus the NC Type 'Warn User' value at status 'WCL'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1758(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1758();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-311][SM_REQN_1721] The Application shall calculate 'Date Next Escalation Due' at status 'NEW' using the 'Date Created' plus the NC Type 'Warn User' value at status 'NEW'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1721(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1721();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-313][SM_REQN_1723] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'NEW'
	 * [TQ-309][SM_REQN_1720] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the Create function if no NC Type 'Warn User' value at status 'NEW' exist
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1723(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1723();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-350][SM_REQN_1761] The Application shall not set the "Next Escalation Date" date when the Portal User changes the "Assigned to" value if no NC Type Task Plan "Warn User" value exists
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1761(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1761();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-396][SQM_35371_0460] The Application shall clear the 'Last Escalation ID' whenever the NC is reassigned for each 'Reassign' update as part of the WA process
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0460(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sQM_35371_0460();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-434][SQM_35371_0521] The Application shall not set the 'Date Next Escalation Due' date when the system processes a NC and the after NC status = 'WCA' if no NC Type 'Warn User' value at status 'WCA' exist
	 * [TQ-438][SQM_35371_0525] The Application shall not Reassign the NC when processing to the next activated status of 'WCL' if no NC Type Auto_Assign value are set for status 'WCL'
	 * [TQ-440][SQM_35371_0527] The Application shall not set the 'Date Next Escalation Due' date when the system processes a NC and the after NC status = 'WCL' if no NC Type 'Warn User' value at status 'WCL' exist
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0521(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_35371_0521 = new Escalation(obj);
		sM_REQN_35371_0521.login();
		for (int i = 0; i < sM_REQN_35371_0521.iterationCount.size(); i++) {

			sM_REQN_35371_0521.dataRowNo = Integer.parseInt(sM_REQN_35371_0521.iterationCount.get(i).toString());
			sM_REQN_35371_0521.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_35371_0521.sM_REQN_35371_0521();
		}
		obj.testFailure = sM_REQN_35371_0521.testFailure;
		sM_REQN_35371_0521.logout();
		TestEnd();
	}

	/***
	 * [TQ-304][SM_REQN_1715] The Application shall clear the 'Last Escalation ID' when the 'Reassign' function is selected regardless of NC Status
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1715(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sM_REQN_1715();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-405][SQM_35371_0468] The Application shall not calculate 'Date Next Escalation Due' at status 'WA' when the 'Reassign' function is selected and the NC Type parameter 'When Reassigning This Document Type, Reset Escalation Information' is unchecked (F)alse
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0468(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sQM_35371_0468();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-429][SQM_35371_0515] The Application shall not change the NC status from 'WA' to 'WCA' if the WCA status is activated in the NC type and the NC type parameter 'Move Cause / Corrective Action Status Between Approvals and Closure' is disabled
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0515(Method method) {

		TestStart(method.getName());
		Nonconformances sM_REQN_35371_0515 = new Nonconformances(obj);
		sM_REQN_35371_0515.login();
		for (int i = 0; i < sM_REQN_35371_0515.iterationCount.size(); i++) {

			sM_REQN_35371_0515.dataRowNo = Integer.parseInt(sM_REQN_35371_0515.iterationCount.get(i).toString());
			sM_REQN_35371_0515.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_35371_0515.sM_SQM_35371_0515();
		}
		obj.testFailure = sM_REQN_35371_0515.testFailure;
		sM_REQN_35371_0515.logout();
		TestEnd();
	}

	/***
	 * [TQ-404][SQM_35371_0467] The Application shall not set the 'Date Next Escalation Due' date when the user selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'WA'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0467(Method method) {

		TestStart(method.getName());
		Escalation sQM_35371_0467 = new Escalation(obj);
		sQM_35371_0467.login();
		for (int i = 0; i < sQM_35371_0467.iterationCount.size(); i++) {

			sQM_35371_0467.dataRowNo = Integer.parseInt(sQM_35371_0467.iterationCount.get(i).toString());
			sQM_35371_0467.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sQM_35371_0467.sQM_35371_0467();
		}
		obj.testFailure = sQM_35371_0467.testFailure;
		sQM_35371_0467.logout();
		TestEnd();
	}

	/***
	 * [TQ-346][SM_REQN_1757] The Application shall clear the "Next Escalation Date" when the required Task and Inspection check boxes are satisficed on the currently selected Task Plan Row
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1757(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1757 = new Escalation(obj);
		sM_REQN_1757.login();
		for (int i = 0; i < sM_REQN_1757.iterationCount.size(); i++) {

			sM_REQN_1757.dataRowNo = Integer.parseInt(sM_REQN_1757.iterationCount.get(i).toString());
			sM_REQN_1757.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1757.sM_REQN_1757();
		}
		obj.testFailure = sM_REQN_1757.testFailure;
		sM_REQN_1757.logout();
		TestEnd();
	}

	/***
	 * [TQ-384][SQM_35371_0446] The Application shall use the 'Location Code' value on the NC Identification tab to load any Location Code specific approval rows if the NC Type 'Enable 'Additional' NC Type to Approval Relations Location Code' is enabled
	 * [TQ-385][SQM_35371_0447] The Application shall not use the 'Location Code' value on the NC Identification tab to load any Location Code specific approval rows if the NC Type 'Enable Additional NC Type to Approval Relations Location Code' is disabled
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0446(Method method) {

		TestStart(method.getName());
		Nonconformances sM_REQN_35371_0446 = new Nonconformances(obj);
		sM_REQN_35371_0446.login();
		for (int i = 0; i < sM_REQN_35371_0446.iterationCount.size(); i++) {

			sM_REQN_35371_0446.dataRowNo = Integer.parseInt(sM_REQN_35371_0446.iterationCount.get(i).toString());
			sM_REQN_35371_0446.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_35371_0446.sM_SQM_35371_0446();
		}
		obj.testFailure = sM_REQN_35371_0446.testFailure;
		sM_REQN_35371_0446.logout();
		TestEnd();
	}

	/***
	 * [TQ-406][SQM_35371_0469] The Application shall insert a NC Action History record for each 'Reassign' transaction
	 * [TQ-407][SQM_35371_0470] The Application shall set the 'Before Status', 'After Status', 'After Resp', 'After Dept', 'Date of Action', 'Date of Previous Action', 'Action Delay Time', 'Action By', 'Revision', 'Has Comments' when inserting an Action History Record
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0469(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sQM_35371_0469();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-436][SQM_35371_0523] The Application shall change the NC status from 'WA' to 'WCL' if the WCL Waiting Closure status is activated in the NC type.
	 * [TQ-432][SQM_35371_0519] The Application shall not Reassign the NC when processing to the next status of 'WCA' if no NC Type Auto_Assign value are set for status WCA
	 * [TQ-430][SQM_35371_0517] The Application shall not Reassign the NC when processing to the next activated status of 'WCA' if no NC Type WCA Auto_Assign value are set.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0523(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sM_REQN_35371_0523();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-447][SQM_35371_0534] The Application shall clear the 'Date Next Escalation Due' date when auto_processing from 'WA' to 'CLS'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0534(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sQM_35371_0534();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-412][SQM_35371_0487] The Application shall set the N/A column value to (T)rue for the currently selected approval row when the user selects 'Yes' on the prompt
	 * [TQ-415][SQM_35371_0490] The Application shall reassign the NC to the first Approval row that has not been marked with a Date/Time Approved
	 * [TQ-416][SQM_35371_0494] The Application shall prompt the user with a 'Change Approval' window with the message 'You have not been authorized to mark approvals fo this Login ID / Group. Mark as another user?'
	 * [TQ-417][SQM_35371_0495] The Application Change Approval window shall include a 'User ID' and 'Password' fields.
	 * [TQ-419][SQM_35371_0497] The Application shall allow the user to cancel the Change Approval window
	 * [TQ-422][SQM_35371_0500] The Application shall allow the user to cancel the Change Approval window
	 * [TQ-418][SQM_35371_0496] The Application shall validate the the User ID and Password are valid and match the current selected Login ID based Approval row and warn the user if they are not valid
	 * [TQ-421][SQM_35371_0499] The Application shall validate the the User ID and Password are valid and match the current selected Login ID based Approval row and warn the user if they are not valid
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0487(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sQM_35371_0487();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-383][SQM_35371_0443] The Application shall set the 'Revision' to match the current NC Revision on each insert
	 * [TQ-387][SQM_35371_0449] The Application shall prompt the user to select a LoginID/Approval Group when the 'Process' function is selected and WA is the next activated status in the Workflow when no NC Approval relation exists for the 'Disposition Code'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0443(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sM_SQM_35371_0443();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-448][SQM_35371_0535] The Application shall clear the 'Date Next Escalation Due' date when the system auto_processes a NC from 'WA' to 'CLS'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0535(Method method) {

		TestStart(method.getName());
		Escalation escalation = new Escalation(obj);
		escalation.login();
		for (int i = 0; i < escalation.iterationCount.size(); i++) {

			escalation.dataRowNo = Integer.parseInt(escalation.iterationCount.get(i).toString());
			escalation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			escalation.sQM_35371_0535();
		}
		obj.testFailure = escalation.testFailure;
		escalation.logout();
		TestEnd();
	}

	/***
	 * [TQ-289][SM_REQN_1711] The Application shall filter Nonconformance based on Security Group NC Type Relation "Allow ability to view"
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1711(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sM_REQN_1711();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-306][SM_REQN_1717] The Application shall use the work days calendar when determining the Date Next Escalation Due
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1717(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sM_REQN_1717();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-307][SM_REQN_1718] The Application shall ignore Saturday and Sunday if the work days calendar is not established
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1718(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sM_REQN_1718();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-409][SQM_35371_0480] The Application shall not change the current NC Assigned to value based on an added user or sort order change
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0480(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sQM_35371_0480();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-344][SM_REQN_1755] The Application shall clear the 'Last Escalation ID' when the 'Assigned to' value is changed to a new ID on the Currently Selected Task Plan Row
	 * [TQ-349][SM_REQN_1760] The Application shall calculate 'Next Escalation Date' at status 'WCL' using the 'Date Extended' if populated and not the 'Date Action Due' using the NC Type Task Plan 'Warn User' value that could be a negative value
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1760(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1760 = new Escalation(obj);
		sM_REQN_1760.login();
		for (int i = 0; i < sM_REQN_1760.iterationCount.size(); i++) {

			sM_REQN_1760.dataRowNo = Integer.parseInt(sM_REQN_1760.iterationCount.get(i).toString());
			sM_REQN_1760.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1760.sM_REQN_1760();
		}
		obj.testFailure = sM_REQN_1760.testFailure;
		sM_REQN_1760.logout();
		TestEnd();
	}

	/***
	 * [TQ-411][SQM_35371_0484] The Application shall not allow a user to set the 'N/A for Approval' to (T)rue for any approval row derived from a Disposition code where the 'Do Not allow NC Approval to be marked N/A' is enabled
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0484(Method method) {

		TestStart(method.getName());
		Escalation sMQ_35371_0484 = new Escalation(obj);
		sMQ_35371_0484.login();
		for (int i = 0; i < sMQ_35371_0484.iterationCount.size(); i++) {

			sMQ_35371_0484.dataRowNo = Integer.parseInt(sMQ_35371_0484.iterationCount.get(i).toString());
			sMQ_35371_0484.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sMQ_35371_0484.sMQ_35371_0484();
		}
		obj.testFailure = sMQ_35371_0484.testFailure;
		sMQ_35371_0484.logout();
		TestEnd();
	}

	/***
	 * [TQ-444][SQM_35371_0531] The Application shall change the NC status from 'WA' to 'CLS' if no status is activated in the NC type after WA
	 * [TQ-445][SQM_35371_0532] The Application shall change the NC status from 'WA' to 'CLS' if the WCA status is activated in the NC type and the NC type parameter 'Move Cause / Corrective Action Status Between Approvals and Closure' is disabled
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0531(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sM_SQM_35371_0531();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-398][SQM_35371_0462] The Application shall use the work days calendar when determining the Date Next Escalation Due
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0462(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sQM_35371_0462();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-399][sQM_35371_0463] The Application shall use the work days calendar when determining the Date Next Escalation Due
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0463(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sQM_35371_0463();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-345][SM_REQN_1756] The Application shall clear the 'Last Escalation ID' when the required Task and Inspection check boxes are satisficed on the currently selected Task Plan Row
	 * [TQ-420][SQM_35371_0498] The Application shall prompt the user upon successful Login ID Validation 'Do you want to mark as 'Approved' the line assigned to ….. (Current value from the 'Responsible for Approval' column
	 * [TQ-428][SQM_35371_0514] The Application shall change the NC status from 'WA' to 'WCA' if the WCA status is activated in the NC type and the NC type parameter 'Move Cause / Corrective Action Status Between Approvals and Closure' is enabled
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_1756(Method method) {

		TestStart(method.getName());
		Escalation sM_REQN_1756 = new Escalation(obj);
		sM_REQN_1756.login();
		for (int i = 0; i < sM_REQN_1756.iterationCount.size(); i++) {

			sM_REQN_1756.dataRowNo = Integer.parseInt(sM_REQN_1756.iterationCount.get(i).toString());
			sM_REQN_1756.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1756.sM_REQN_1756();
		}
		obj.testFailure = sM_REQN_1756.testFailure;
		sM_REQN_1756.logout();
		TestEnd();
	}

	/***
	 * [TQ-408][SQM_35371_0479] The Application shall not allow a user to select the 'Sort Requirements' and change the order if their Menu Item Access Module Setup parameter 'Allow Requirements to be Added' is disabled
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0479(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sQM_35371_0479();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-442][SQM_35371_0529] The Application shall auto_allocate all Serial Numbers when processing to WCL if the NC Type parameter 'Auto_Allocate all Serial Numbers when Procesing to WCL is enabled
	 * [TQ-443][SQM_35371_0530] The Application shall not allocate Serial Numbers when processing to WCL if the NC Type parameter 'Auto_Allocate all Serial Numbers when Procesing to WCL is disabled
	 * [TQ-446][SQM_35371_0533] The Application shall not Reassign the NC when auto processing from 'WA' to 'CLS'
	 *
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0529(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sM_SQM_35371_0529();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-423][SQM_35371_0506] The Application shall reassign the NC to the first Approval row that has not been marked with a Date/Time Approved
	 * [TQ-425][SQM_35371_0511] The Application shall automatically 'Process' the NC to the next activated status of either 'WCL', 'WCA' or 'CLS' when the final approval row is satisifed and no other approval rows are waiting approval
	 * [TQ-426][SQM_35371_0512] The Application shall not 'Process' the NC to the next activated status of either 'WCL', 'WCA' or 'CLS' if open approval rows exist
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0506(Method method) {

		TestStart(method.getName());
		Nonconformances sMQ_35371_0506 = new Nonconformances(obj);
		sMQ_35371_0506.login();
		for (int i = 0; i < sMQ_35371_0506.iterationCount.size(); i++) {

			sMQ_35371_0506.dataRowNo = Integer.parseInt(sMQ_35371_0506.iterationCount.get(i).toString());
			sMQ_35371_0506.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sMQ_35371_0506.sMQ_35371_0506();
		}
		obj.testFailure = sMQ_35371_0506.testFailure;
		sMQ_35371_0506.logout();
		TestEnd();
	}

	/***
	 * [TQ-437][SQM_35371_0524] The Application shall reassign the NC to the NC Type WCL Auto Assign value of 'Assignee', 'Author', 'Buyer', 'Planner', or the first 'Assigned to' in the Task Plan if any value is enabled and the next activated status is 'WCL'
	 * [TQ-431][SQM_35371_0518] The Application shall reassign the NC to the NC Type WCA Auto Assign value of 'Assignee', 'Author', 'Buyer', 'Planner' and the next status is 'WCA'
	 * [TQ-388][SQM_35371_0450] The Application shall 'Reassign' the NC to the NC Type Auto_Assign enabled value of 'Author', 'Buyer', or 'Planner'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0524(Method method) {

		TestStart(method.getName());
		Nonconformances nonconformances = new Nonconformances(obj);
		nonconformances.login();
		for (int i = 0; i < nonconformances.iterationCount.size(); i++) {

			nonconformances.dataRowNo = Integer.parseInt(nonconformances.iterationCount.get(i).toString());
			nonconformances.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			nonconformances.sQM_35371_0524();
		}
		obj.testFailure = nonconformances.testFailure;
		nonconformances.logout();
		TestEnd();
	}

	/***
	 * [TQ-427][SQM_35371_0513] The Application shall evaluate to see all approval rows are satisifed with a 'Date/Time Approved value to move the NC status to the next activated status
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_35371_0513(Method method) {

		TestStart(method.getName());
		Nonconformances sMQ_35371_0513 = new Nonconformances(obj);
		sMQ_35371_0513.login();
		for (int i = 0; i < sMQ_35371_0513.iterationCount.size(); i++) {

			sMQ_35371_0513.dataRowNo = Integer.parseInt(sMQ_35371_0513.iterationCount.get(i).toString());
			sMQ_35371_0513.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sMQ_35371_0513.sMQ_35371_0513();
		}
		obj.testFailure = sMQ_35371_0513.testFailure;
		sMQ_35371_0513.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_NC_PreRequisites(Method method) {

		TestStart(method.getName());
		Prerequisites prerequisites = new Prerequisites(obj);
		prerequisites.login();
		for (int i = 0; i < prerequisites.iterationCount.size(); i++) {

			prerequisites.dataRowNo = Integer.parseInt(prerequisites.iterationCount.get(i).toString());
			prerequisites.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			prerequisites.prerequisites();
		}
		obj.testFailure = prerequisites.testFailure;
		prerequisites.logout();
		TestEnd();
	}

	/***
	 * [TQ-745][WR-VI-35484-0095.02] The Application shall present the 'Add Serials to an inspection' function when the 'Add Serials' is selected
	 * [TQ-744][WR-VI-35484-0095.01] The Application shall allow the user to manage the list of existing Serial Numbers via the 'Add Serials' function on the 'Set Inspection Parameters' window
	 * [TQ-743][WR-VI-35484-0094.60] The Application shall allow the edit user to be able to edit the 'Reinspection' checkbox
	 * [TQ-742][WR-VI-35484-0094.59] The Application shall provide an editable checkbox with the label 'Reinspection' with a default ofnot checked
	 * [TQ-740][WR-VI-35484-0094.10] The Application shall set the 'Site Code' dropdown to read only if the RI Parameters 'Site Code 'Lock' parameter is checked
	 * [TQ-739][WR-VI-35484-0094.09] The Application shall set the 'Supplier field to read only on the 'Set Inspection Parameters' screen
	 * [TQ-733][WR-VI-35484-0093.12] The Application shall allow the user to cancel and close the 'Set Inspection Parameters' window
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0095_02(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0095_02();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-710][WR-VI-35484-0091.01] The Application shall disable the 'Receiving Inspection' RI Process Menu Item if the RI Module Menu Item Access -Process > Receiving Inspection Access Type is set to 'N'
	 * [TQ-711][WR-VI-35484-0091.02] The Application shall allow the 'edit user' to edit the 'Receiving Inspection' RI Process Menu Item if the RI Module Menu Item Menu Item Access -Receiving InspectionAccess Type is set to 'E'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0091_01(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0091_01();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-714][WR-VI-35484-0091.07] The Application Receiving Inspection Mega Menu 'Process' section shall include a Menu 'Receiving Inspection'
	 * [TQ-715][WR-VI-35484-0091.09] The Application shall present the 'Receiving Inspection' menu item focused on the Receiving Inspection List tab when the enabled 'Receiving Inspection' Menu Item is launched
	 * [TQ-716][WR-VI-35484-0091.10] The Application shall provide the ability to query and build an Inspection List of Inspection records with query fields as depicted in the Receiving Inspection Query Builder list of requirements
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0091_07(Method method) {

		TestStart(method.getName());
		General wR_VI_35484_0091_07 = new General(obj);
		wR_VI_35484_0091_07.login();
		for (int i = 0; i < wR_VI_35484_0091_07.iterationCount.size(); i++) {
			wR_VI_35484_0091_07.dataRowNo = Integer.parseInt(wR_VI_35484_0091_07.iterationCount.get(i).toString());
			wR_VI_35484_0091_07.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			wR_VI_35484_0091_07.wR_VI_35484_0091_07();
		}
		obj.testFailure = wR_VI_35484_0091_07.testFailure;
		wR_VI_35484_0091_07.logout();
		TestEnd();
	}

	/***
	 * [TQ-712][WR-VI-35484-0091.03] The Application shall allow View/Edit of a Started Inspections performed by other than the currently logged in User' is checked and the 'Started By' login ID matches the currently logged in user.
	 * [TQ-713][WR-VI-35484-0091.04] The Application shall allow View/Edit of a Started Inspections performed by other than the currently logged in User' is checked and the 'Started By' login ID does not match the currently logged in user.
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0091_03(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0091_03();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-720][WR-VI-35484-0091.15] The Application Inspections Listing shall display a 'No Data' screen hint if no Inspection records are listed as a result of the query.
	 * [TQ-721][WR-VI-35484-0091.17] The Application shall set focus on the first record in the list
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0091_15(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0091_15();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-729][WR-VI-35484-0093.08] The Application shall dynamically set the header of the 'Set Inspection Parameters' window to = '** First Article Inspection Required **' if the 'Inspection Type' = 'F'
	 * [TQ-730][WR-VI-35484-0093.09] The Application shall dynamically set the header of the 'Set Inspection Parameters' window to = '** Standard Lot Inspection **' if the 'Inspection Type' = 'L'
	 * [TQ-731][WR-VI-35484-0093.10] The Application shall dynamically set the header of the 'Set Inspection Parameters' window to = '** Periodic Inspection **' if the 'Inspection Type' = 'P'
	 * [TQ-732][WR-VI-35484-0093.11] The Application shall dynamically set the header of the 'Set Inspection Parameters' window to = '** Engineering Inspection **' if the 'Inspection Type' = 'E'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0093_08(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0093_08();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-723][WR-VI-35484-0091.19] The Application shall set the Header 'Receiver Number' and 'Quantity Received' fields based on the currently selected row
	 * [TQ-724][WR-VI-35484-0093.01] The Application shall provide the ability to present the user with a 'Set Inspection Parameters' window as defined in the wireframe when the 'Initiate' function is selected and 'Inspection Status'='W' and the 'Inspection Origin'='R'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0091_19(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0091_19();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-726][WR-VI-35484-0093.04] The Application shall present the 'Set Inspection Parameters' function to the user when the 'Initiate Function is selected as depicted in the Legacy Screen Show wireframeincluding the appropriate find forms
	 * [TQ-728][WR-VI-35484-0093.07] The application shall provide a dropdown select of including 'F', 'L', 'P', and 'E' where the user can change from the default
	 * [TQ-741][WR-VI-35484-0094.35] The Application shall display and not perform any Manufacturervalidation if the RI Parameters Manufacturer validation field = 'O'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0093_04(Method method) {

		TestStart(method.getName());
		Process wR_VI_35484_0093_04 = new Process(obj);
		wR_VI_35484_0093_04.login();
		for (int i = 0; i < wR_VI_35484_0093_04.iterationCount.size(); i++) {
			wR_VI_35484_0093_04.dataRowNo = Integer.parseInt(wR_VI_35484_0093_04.iterationCount.get(i).toString());
			wR_VI_35484_0093_04.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			wR_VI_35484_0093_04.wR_VI_35484_0093_04();
		}
		obj.testFailure = wR_VI_35484_0093_04.testFailure;
		wR_VI_35484_0093_04.logout();
		TestEnd();
	}

	/***
	 * [TQ-727][WR-VI-35484-0093.06] The Application shall default the 'Inspection Type' field using the RI Parameter 'Default' Tab 'Default Inspection Type' value
	 * [TQ-737][WR-VI-35484-0094.04] The Application shall check the Part Revision entered on the Part Revision field against the Item Master's Part Revision associated to the populated Part Number
	 * [TQ-738][WR-VI-35484-0094.05] The Application shall not check the Part Revision entered on the Part Revision field if the RI Parameter'Check Part Number Revision Against Item Master only when its Part Revision is not Null'is not checked
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0093_06(Method method) {

		TestStart(method.getName());
		Process wR_VI_35484_0093_06 = new Process(obj);
		wR_VI_35484_0093_06.login();
		for (int i = 0; i < wR_VI_35484_0093_06.iterationCount.size(); i++) {
			wR_VI_35484_0093_06.dataRowNo = Integer.parseInt(wR_VI_35484_0093_06.iterationCount.get(i).toString());
			wR_VI_35484_0093_06.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			wR_VI_35484_0093_06.wR_VI_35484_0093_06();
		}
		obj.testFailure = wR_VI_35484_0093_06.testFailure;
		wR_VI_35484_0093_06.logout();
		TestEnd();
	}

	/***
	 * [TQ-734][WR-VI-35484-0093.24] The Application shall not set the 'Manufacturer' field to equal the 'Supplier Number' value if the RI Parameters parameter Default the Manufacturer Field to the Value in the Supplier Field
	 * [TQ-735][WR-VI-35484-0094.01] The Application shall populate the 'Part Revision' field on the 'Set Inspection Parameters' Part Revision field if populated on the associated Inspection
	 * [TQ-736][WR-VI-35484-0094.03] The Application shall not allow edit (Type Over) of the 'Part Revision field if the RI Parameters parameter 'Allow type over of Part Revision' is not checked
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0093_24(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0093_24();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * Sanity Test Suite
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void Sanity_Test_Cases(Method method) {

		TestStart(method.getName());
		SanityTestSuite sanityTestSuite = new SanityTestSuite(obj);
		sanityTestSuite.login();
		sanityTestSuite.sanityTest();
		obj.testFailure = sanityTestSuite.testFailure;
		sanityTestSuite.logout();
		TestEnd();
	}

	/***
	 * [TQ-797][WR-VI-35484-0095.12] The Application shall allow the user to cancel and close the 'Add Serial Number to an Inspection' screenwithout selecting any Serial Numbers
	 * [TQ-798][WR-VI-35484-0095.13] The Application shall provide the ability to add traceable elements to the Inspection using the 'Traceability' function on the 'Set Inspection Parameters' window
	 * [TQ-801][WR-VI-35484-0095.15] The Application shall enable the 'Traceability' function on the 'Set Inspection Parameters' window if the Inspection is serialized, and one or more serial numbers have been assigned to the inspection
	 * [TQ-806][WR-VI-35484-0095.16] The Application shall present the 'Serialized Traceability' style window to the user if the Inspection is serialized
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0095_12(Method method) {
		TestStart(method.getName());
		Process wR_VI_35484_0095_12 = new Process(obj);
		wR_VI_35484_0095_12.login();
		for (int i = 0; i < wR_VI_35484_0095_12.iterationCount.size(); i++) {
			wR_VI_35484_0095_12.dataRowNo = Integer.parseInt(wR_VI_35484_0095_12.iterationCount.get(i).toString());
			wR_VI_35484_0095_12.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			wR_VI_35484_0095_12.wR_VI_35484_0095_12();
		}
		obj.testFailure = wR_VI_35484_0095_12.testFailure;
		wR_VI_35484_0095_12.logout();
		TestEnd();
	}

	/***
	 * [TQ-793][WR-VI-35484-0095.22] The Application shall prevent warn 'PREVENT-UM-0348' the user if Serial Numbers have not been recorded if the 'Trace By Serial Number' flag is selected on the Part Number
	 * [TQ-794][WR-VI-35484-0095.23] The Application shall prevent warn 'PREVENT-UM-0348' the user if Lot Codes have not been recorded if the 'Trace By Lot Code' flag is selected on the Part Number
	 * [TQ-795][WR-VI-35484-0095.24] The Application shall prevent warn 'PREVENT-UM-0348' the user if Date Codes have not been recorded if the 'Trace By Date Code' flag is selected on the Part Number
	 * [TQ-796][WR-VI-35484-0095.25] The Application shall prevent warn 'PREVENT-UM-0348' the user if Heat Codes have not been recorded if the 'Trace By Heat Code' flag is selected on the Part Number
	 * [TQ-802][WR-VI-35484-0095.28] The Application shall prevent warn 'SOFT-UM-0349' the user if Serial Numbers have not been recorded if the 'Trace By Serial Number' flag is selected on the Part Number
	 * [TQ-803][WR-VI-35484-0095.29] The Application shall prevent warn 'SOFT-UM-0349' the user if Lot Codes have not been recorded if the 'Trace By Lot Code' flag is selected on the Part Number
	 * [TQ-804][WR-VI-35484-0095.30] The Application shall prevent warn 'SOFT-UM-0349' the user if Date Codes have not been recorded if the 'Trace By Date Code' flag is selected on the Part Number
	 * [TQ-805][WR-VI-35484-0095.31] The Application shall prevent warn 'SOFT-UM-0349' the user if Heat Codes have not been recorded if the 'Trace By Heat Code' flag is selected on the Part Number
	 * [TQ-807][WR-VI-35484-0095.32] The Application shall cancel the RI Inspection Initiation and return the user to the 'Set Inspection Parameters' window when 'No' is selected on the 'SOFT-UM-0349' message
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0095_22(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0095_22();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-790][WR-VI-35484-0095.04] The application shall present the user with 'Add Serial Numbers to an Inspection' screen with all Serial Number that have been previously transacted
	 * [TQ-791][WR-VI-35484-0095.05] The Application shall not evaluate the Serial Number Part Number Combinations to check for duplicate inspections if the RI Parameter 'Allow User to Enter Duplicate Serial Number / Part Number Combinations' is set to 'N'
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0095_04(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0095_04();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-846][WR-VI-35484-0097.01] The Application shall present the 'Identification' Tab as depicted on the Wireframe Legacy Mockup including find forms and spyglass information popups
	 * [TQ-847][WR-VI-35484-0097.02] The Application shall present the 'Identification' Tab based on the UI Configuration in the RI Parameters for hidden fields and placement
	 * [TQ-848][WR-VI-35484-0097.05] The Application shall set the 'Supplier field to read only on the 'Identification' Tab
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0097_01(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0097_01();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-792][WR-VI-35484-0095.06] The Application shall not evaluate the Serial Number Part Number Combinations to check for duplicate inspections if the RI Parameter 'Allow User to Enter Duplicate Serial Number / Part Number Combinations' is <> 'N
	 * @param method Method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0095_06(Method method) {
		TestStart(method.getName());
		Process wR_VI_35484_0095_06 = new Process(obj);
		wR_VI_35484_0095_06.login();
		for (int i = 0; i < wR_VI_35484_0095_06.iterationCount.size(); i++) {
			wR_VI_35484_0095_06.dataRowNo = Integer.parseInt(wR_VI_35484_0095_06.iterationCount.get(i).toString());
			wR_VI_35484_0095_06.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			wR_VI_35484_0095_06.wR_VI_35484_0095_06();
		}
		obj.testFailure = wR_VI_35484_0095_06.testFailure;
		wR_VI_35484_0095_06.logout();
		TestEnd();
	}

	/***
	 * [TQ-809][WR-VI-35484-0096.01] The Application shall evaluate the RI Parameters parameter 'Display RI History, NC History, or Both for Begin / Continue / and Edit Completed Inspection Menu Items' and do not display any modal history window, if the parameter = 'N'
	 * [TQ-810][WR-VI-35484-0096.02] The Application shall present the user with a RI History window only if the RI Parameters parameter 'Display RI History,NC History,or Both for Begin/Continue/and Edit Completed Inspection Menu Items', if the parameter = 'R'
	 * [TQ-813][WR-VI-35484-0096.03] The Application shall present the user with a NC History window only if the RI Parameters parameter 'Display RI History,NC History,or Both for Begin/Continue/ and Edit Completed Inspection Menu Items', if the parameter='C'
	 * [TQ-814][WR-VI-35484-0096.04] The Application shall present the user with a RI / NC History window if the RI Parameters parameter 'Display RI History, NC History, or Both for Begin / Continue / and Edit Completed Inspection Menu Items', if the parameter='B'
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0096_01(Method method) {
		TestStart(method.getName());
		Process wR_VI_35484_0095_06 = new Process(obj);
		wR_VI_35484_0095_06.login();
		for (int i = 0; i < wR_VI_35484_0095_06.iterationCount.size(); i++) {
			wR_VI_35484_0095_06.dataRowNo = Integer.parseInt(wR_VI_35484_0095_06.iterationCount.get(i).toString());
			wR_VI_35484_0095_06.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			wR_VI_35484_0095_06.wR_VI_35484_0096_01();
		}
		obj.testFailure = wR_VI_35484_0095_06.testFailure;
		wR_VI_35484_0095_06.logout();
		TestEnd();
	}

	/***
	 * [TQ-849][WR-VI-35484-0097.68] The application Program Code find form shall filter the 'Program Code' values returned based on the 'Project to Program Code relation' table as the only values returned, if the RI Parameters Code usage parameter
	 * [TQ-850][WR-VI-35484-0097.69] The application Program Code find form shall not filter the 'Program Code' values returned based on the 'Project to Program Code relation' table as the only values returned, if the RI Parameters Code usage parameter
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0097_68(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0097_68();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-851][WR-35484-MK1020.01] The application shall disable the RI > Process > Purchasing Detail menu item if the if the users RI Module Menu Item Access - Purchasing Detail Form is set to 'N'
	 * [TQ-852][WR-35484-MK1020.02] The application shall allow the user to view the RI > Process > Purchasing Detail menu item if the if the users RI Module Menu Item Access - Purchasing Detail Form is set to 'V'
	 * [TQ-853][WR-35484-MK1020.03] The application shall allow the user to edit the RI > Process > Purchasing Detail menu item if the if the users RI Module Menu Item Access - Purchasing Detail Form is set to 'E'
	 * [TQ-854][WR-35484-MK1020.07] The Purchasing Detail screen shall place the user on the query tab on page load
	 * [TQ-855][WR-35484-MK1020.53] The Purchasing Detail screen shall display a 'Shipments' tab as depicted on the 'PO Detail Shipments tab' legacy mockup located on the 'forms' tab of this document
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_MK1020_01(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_35484_MK1020_01();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-788][WR-VI-35484-0095.19] The Application shall create a Traceable Inspection, using a Traceable Result tab that presents the user with the Serial and /or Traceable elements listed by element and quantity based on the wireframe
	 * @param method Method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0095_19(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0095_19();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-860][WR-VI-35484-0097.77] The Application shall place a red * on the 'Project' field if the RI Parameter Project validation field = 'V' on the '
	 * [TQ-861][WR-VI-35484-0097.78] The Application shall prevent warn 'PREVENT-UM-0060' if the 'Project' entered is not a valid active Project if the RI Parameters Project validation field = 'N'
	 * [TQ-862][WR-VI-35484-0097.79] The Application shall prevent warn 'PREVENT-UM-0060' if the 'Project' entered is not a valid active Project if the RI Parameters Project validation field = 'V'
	 * @param method Method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0097_77(Method method) {

		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {

			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0097_77();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-857][WR-VI-35484-0097.74] The Application shall display and not perform any Project validation if the IP Type Setup Project validation field = 'O'
	 * [TQ-858][WR-VI-35484-0097.75] The Application shall set the 'Project' field to read-only if the RI Parameter 'Lock' is checked
	 * [TQ-859][WR-VI-35484-0097.76] The Application shall allow the edit user to be able to edit the 'Project' field if the RI Parameter 'Lock' is not checked
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0097_74(Method method) {
		TestStart(method.getName());
		Process wR_VI_35484_0097_74 = new Process(obj);
		wR_VI_35484_0097_74.login();
		for (int i = 0; i < wR_VI_35484_0097_74.iterationCount.size(); i++) {
			wR_VI_35484_0097_74.dataRowNo = Integer.parseInt(wR_VI_35484_0097_74.iterationCount.get(i).toString());
			wR_VI_35484_0097_74.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			wR_VI_35484_0097_74.wR_VI_35484_0097_74();
		}
		obj.testFailure = wR_VI_35484_0097_74.testFailure;
		wR_VI_35484_0097_74.logout();
		TestEnd();
	}

	/***
	 * [TQ-870][WR-VI-35484-0097.93] The Application shall soft warn 'SOFT-UM-0063' if the 'Contract' entered is not a valid active Contract if the RI Parameters Contract validation field = 'L'
	 * [TQ-871][WR-VI-35484-0097.95] The Application shall accept the Contract field value when the 'Yes' function is selected on the 'SOFT-UM-0063' message
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0097_93(Method method) {
		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {
			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0097_93();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-925][WR-VI-35484-0097.03] The Application shall perform all 'RI Identification' Tab field validations' listed when the Inspection record is saved with a Status <> 'W'
	 * [TQ-926][WR-VI-35484-0097.06] The Application shall set the 'Site Code' dropdown to read only if the RI Parameters 'Site Code 'Lock' parameter is checked
	 * [TQ-927][WR-VI-35484-0097.07] The Application shall allow the user to select a Site Code value from the list of Site Codes associated to the Supplier field if the RI Parameters 'Site Code 'Lock' parameter is not checked
	 * [TQ-863][WR-VI-35484-0097.81] The Application shall soft warn 'SOFT-UM-0061' if the 'Project' entered is not a valid active Project if the RI Parameters Project validation field = 'L'
	 * [TQ-864][WR-VI-35484-0097.86] The Application shall set the 'Contract' field to read-only if the RI Parameter 'Lock' is checked
	 * [TQ-866][WR-VI-35484-0097.88] The Application shall display and not perform any Contract validation if the RI Parameters Contract validation field = 'O'
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0097_03(Method method) {
		TestStart(method.getName());
		Process wR_VI_35484_0097_03 = new Process(obj);
		wR_VI_35484_0097_03.login();
		for (int i = 0; i < wR_VI_35484_0097_03.iterationCount.size(); i++) {
			wR_VI_35484_0097_03.dataRowNo = Integer.parseInt(wR_VI_35484_0097_03.iterationCount.get(i).toString());
			wR_VI_35484_0097_03.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			wR_VI_35484_0097_03.wR_VI_35484_0097_03();
		}
		obj.testFailure = wR_VI_35484_0097_03.testFailure;
		wR_VI_35484_0097_03.logout();
		TestEnd();
	}

	/***
	 * [TQ-867][WR-VI-35484-0097.89] The Application shall place a red * on the 'Contract' field if the RI Parameters Contract validation field = 'V'
	 * [TQ-901][WR-VI-35484-0097.99] The Application shall place a red * on the PO Number, PO Release Number, PO Line Number fields RI Parameters PO Numbervalidation field = 'V'
	 * [TQ-913]WR-VI-35484-0097.113] The Application shall place a red * on the Part Family function if the RI Parameters Part Familyvalidation field = 'V'
	 * [TQ-928][WR-VI-35484-0097.08] The Application shall place a red * on the Supplier Number if the RI Parameter Supplier validation field = 'V'
	 * [TQ-943][WR-VI-35484-0097.59] The Application shall place a red * on the 'Program Code' field if the RI Parameters Program Code validation field = 'V'
	 * [TQ-949][WR-VI-35484-0097.29] The Application shall place a red * on the Manufacturer function RI Parameters Manufacturervalidation field = 'V'
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0097_89(Method method) {
		TestStart(method.getName());
		Process mandatoryFieldValidation = new Process(obj);
		mandatoryFieldValidation.login();
		for (int i = 0; i < mandatoryFieldValidation.iterationCount.size(); i++) {
			mandatoryFieldValidation.dataRowNo = Integer.parseInt(mandatoryFieldValidation.iterationCount.get(i).toString());
			mandatoryFieldValidation.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			mandatoryFieldValidation.mandatoryFieldValidation();
		}
		obj.testFailure = mandatoryFieldValidation.testFailure;
		mandatoryFieldValidation.logout();
		TestEnd();
	}

	/***
	 * [TQ-942][WR-VI-35484-0097.58] The Application shall display and not perform any Program Codevalidation if the RI Parameters Program Code validation field = 'O'
	 * [TQ-944][WR-VI-35484-0097.60] The Application shall prevent warn 'PREVENT-UM-0056' if the 'Program Code' entered is not a valid active Program Code if the RI Parameters Program Code validation field = 'N'
	 * [TQ-945][WR-VI-35484-0097.61] The Application shall prevent warn 'PREVENT-UM-0056' if the 'Program Code' entered is not a valid active Program Code if the RI Parameters Program Code validation field = 'V'
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0097_58(Method method) {
		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {
			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0097_58();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_Receiving_Inspection_Test_Data_Load(Method method) {

		TestStart(method.getName());
		ReceivingInspectionTestDataLoad prerequisite = new ReceivingInspectionTestDataLoad(obj);
		prerequisite.login();
		for (int i = 0; i < prerequisite.iterationCount.size(); i++) {

			prerequisite.dataRowNo = Integer.parseInt(prerequisite.iterationCount.get(i).toString());
			prerequisite.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			prerequisite.prerequisite();
		}
		obj.testFailure = prerequisite.testFailure;
		prerequisite.logout();
		TestEnd();
	}

	@Test(alwaysRun = true)
	public void TC_Create_RI_WithPreloaded_TestData(Method method) {

		TestStart(method.getName());
		CreateReceivingInspectionWithPreloadedData creatingRI = new CreateReceivingInspectionWithPreloadedData(obj);
		creatingRI.login();
		for (int i = 0; i < creatingRI.iterationCount.size(); i++) {

			creatingRI.dataRowNo = Integer.parseInt(creatingRI.iterationCount.get(i).toString());
			creatingRI.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			creatingRI.createRI();
		}
		obj.testFailure = creatingRI.testFailure;
		creatingRI.logout();
		TestEnd();
	}
	/***
	 * [TQ-956][WR-VI-35484-0097.126] The Application shall populate the 'Part Revision' field on the 'Set Inspection Parameters' Part Revision field if populated on the associated Inspection
	 * [TQ-957][WR-VI-35484-0097.127] The Application shall allow edit (Type Over) of the 'Part Revision field if the RI Parameters parameter 'Allow type over of Part Revision' is checked
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0097_126(Method method) {
		TestStart(method.getName());
		Process wR_VI_35484_0097_126 = new Process(obj);
		wR_VI_35484_0097_126.login();
		for (int i = 0; i < wR_VI_35484_0097_126.iterationCount.size(); i++) {
			wR_VI_35484_0097_126.dataRowNo = Integer.parseInt(wR_VI_35484_0097_126.iterationCount.get(i).toString());
			wR_VI_35484_0097_126.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			wR_VI_35484_0097_126.wR_VI_35484_0097_126();
		}
		obj.testFailure = wR_VI_35484_0097_126.testFailure;
		wR_VI_35484_0097_126.logout();
		TestEnd();
	}

	/***
	 * [TQ-930][WR-VI-35484-0097.38] The Application shall display and not perform any Location Code validation if the RI Parameters Location Code validation field = 'O'
	 * [TQ-931][WR-VI-35484-0097.39] The Application shall place a red * on the Location Code function if the RI Parameters Location Code validation field = 'V'
	 * [TQ-932][WR-VI-35484-0097.40] The Application shall prevent warn 'PREVENT-UM-0066' if the 'Location Code ' entered is not a valid active Location Code if the RI Parameters Location Code validation field = 'N'
	 * [TQ-933][WR-VI-35484-0097.41] The Application shall prevent warn 'PREVENT-UM-0066' if the 'Location Code' entered is not a valid active Location Code if the RI Parameters Location Code validation field = 'V'
	 * [TQ-934][WR-VI-35484-0097.43] The Application shall soft warn 'SOFT-UM-0067' if the 'Location Code' entered is not a valid active Location Code if the RI Parameters Location Code validation field = 'L'
	 * [TQ-935][WR-VI-35484-0097.45] The Application shall accept the Location Code field value when the 'Yes' function is selected on the 'SOFT-UM-0067'
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0097_38(Method method) {
		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {
			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0097_38();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-953][WR-VI-35484-0097.28] The Application shall display and not perform any Manufacturer validation if the RI Parameters Manufacturer validation field = 'O'
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0097_28(Method method) {
		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {
			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0097_28();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-961][WR-VI-35484-0097.129] The Application shall not check the Part Revision against the Item Master's Part Revision associated to the populated Part Number if the RI Parameter'Check Part Number Revision Against Item Master only when its Part...='N'
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void TC_RI_35484_0097_129(Method method) {
		TestStart(method.getName());
		Process process = new Process(obj);
		process.login();
		for (int i = 0; i < process.iterationCount.size(); i++) {
			process.dataRowNo = Integer.parseInt(process.iterationCount.get(i).toString());
			process.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			process.wR_VI_35484_0097_129();
		}
		obj.testFailure = process.testFailure;
		process.logout();
		TestEnd();
	}

	/***
	 * [TQ-1480] Sanity test case for Approval Group sub-menu in Access Control
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AC_Approval_Group(Method method) {
		TestStart(method.getName());
		SanityAccessControl sanityTest = new SanityAccessControl(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.approvalGroupSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1480] Sanity test case for Country code sub-menu in Access Control
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AC_Country_Code(Method method) {
		TestStart(method.getName());
		SanityAccessControl sanityTest = new SanityAccessControl(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.countryCodeSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Action sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Action(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.actionSubmenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Bin Location sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Bin_Location(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.binLocationSubmenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1480] Sanity test case for Department sub-menu in Access Control
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AC_Department(Method method) {
		TestStart(method.getName());
		SanityAccessControl sanityTest = new SanityAccessControl(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.departmentSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1480] Sanity test case for Export Classification sub-menu in Access Control
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AC_Export_Classification(Method method) {
		TestStart(method.getName());
		SanityAccessControl sanityTest = new SanityAccessControl(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.exportClassificationSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 [TQ-1481] Sanity test case for 'Code Maintenance' sub menu items of Audit Management module[Audit Objective Comments]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AM_Audit_Objective_Comments(Method method) {
		TestStart(method.getName());
		SanityAuditManagement auditObjectiveComments = new SanityAuditManagement(obj);
		auditObjectiveComments.login();
		for (int i = 0; i < auditObjectiveComments.iterationCount.size(); i++) {
			auditObjectiveComments.dataRowNo = Integer.parseInt(auditObjectiveComments.iterationCount.get(i).toString());
			auditObjectiveComments.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			auditObjectiveComments.auditObjectiveComments();
		}
		obj.testFailure = auditObjectiveComments.testFailure;
		auditObjectiveComments.logout();
		TestEnd();
	}

	/***
	 [TQ-1481] Sanity test case for 'Code Maintenance' sub menu items of Audit Management module[Pass or Fail Code]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AM_Pass_Or_Fail_Code(Method method) {
		TestStart(method.getName());
		SanityAuditManagement PassOrFailCode = new SanityAuditManagement(obj);
		PassOrFailCode.login();
		for (int i = 0; i < PassOrFailCode.iterationCount.size(); i++) {
			PassOrFailCode.dataRowNo = Integer.parseInt(PassOrFailCode.iterationCount.get(i).toString());
			PassOrFailCode.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			PassOrFailCode.passOrFailCode();
		}
		obj.testFailure = PassOrFailCode.testFailure;
		PassOrFailCode.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Cause Code sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Cause_Code(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.causeCodeSubmenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Commodity Code sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Commodity_Code(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.commodityCodeSubmenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 [TQ-1485] Sanity test case for 'Job Code' sub menu items of Training Management module
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_TM_Job_Code(Method method) {
		TestStart(method.getName());
		SanityTrainingManagement sanityTrainingManagement = new SanityTrainingManagement(obj);
		sanityTrainingManagement.login();
		for (int i = 0; i < sanityTrainingManagement.iterationCount.size(); i++) {
			sanityTrainingManagement.dataRowNo = Integer.parseInt(sanityTrainingManagement.iterationCount.get(i).toString());
			sanityTrainingManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTrainingManagement.jobCode();
		}
		obj.testFailure = sanityTrainingManagement.testFailure;
		sanityTrainingManagement.logout();
		TestEnd();
	}

	/***
	 [TQ-1485] Sanity test case for 'Personnel Class' sub menu items of Training Management module
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_TM_Personnel_Class(Method method) {
		TestStart(method.getName());
		SanityTrainingManagement sanityTrainingManagement = new SanityTrainingManagement(obj);
		sanityTrainingManagement.login();
		for (int i = 0; i < sanityTrainingManagement.iterationCount.size(); i++) {
			sanityTrainingManagement.dataRowNo = Integer.parseInt(sanityTrainingManagement.iterationCount.get(i).toString());
			sanityTrainingManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTrainingManagement.personnelClass();
		}
		obj.testFailure = sanityTrainingManagement.testFailure;
		sanityTrainingManagement.logout();
		TestEnd();
	}

	/***
	 [TQ-1485] Sanity test case for 'Personnel Type' sub menu items of Training Management module
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_TM_Personnel_Type(Method method) {
		TestStart(method.getName());
		SanityTrainingManagement sanityTrainingManagement = new SanityTrainingManagement(obj);
		sanityTrainingManagement.login();
		for (int i = 0; i < sanityTrainingManagement.iterationCount.size(); i++) {
			sanityTrainingManagement.dataRowNo = Integer.parseInt(sanityTrainingManagement.iterationCount.get(i).toString());
			sanityTrainingManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTrainingManagement.personnelType();
		}
		obj.testFailure = sanityTrainingManagement.testFailure;
		sanityTrainingManagement.logout();
		TestEnd();
	}

	/***
	 [TQ-1485] Sanity test case for 'Skill Classification' sub menu items of Training Management module
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_TM_Skill_Classification(Method method) {
		TestStart(method.getName());
		SanityTrainingManagement sanityTrainingManagement = new SanityTrainingManagement(obj);
		sanityTrainingManagement.login();
		for (int i = 0; i < sanityTrainingManagement.iterationCount.size(); i++) {
			sanityTrainingManagement.dataRowNo = Integer.parseInt(sanityTrainingManagement.iterationCount.get(i).toString());
			sanityTrainingManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTrainingManagement.skillClassification();
		}
		obj.testFailure = sanityTrainingManagement.testFailure;
		sanityTrainingManagement.logout();
		TestEnd();
	}

	/***
	 [TQ-1485] Sanity test for Survey Follow-up Frequency sub-menu in Training Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_TM_Survey_Follow_up_Frequency(Method method) {
		TestStart(method.getName());
		SanityTrainingManagement sanityTrainingManagement = new SanityTrainingManagement(obj);
		sanityTrainingManagement.login();
		for (int i = 0; i < sanityTrainingManagement.iterationCount.size(); i++) {
			sanityTrainingManagement.dataRowNo = Integer.parseInt(sanityTrainingManagement.iterationCount.get(i).toString());
			sanityTrainingManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTrainingManagement.surveyFollowUpFrequency();
		}
		obj.testFailure = sanityTrainingManagement.testFailure;
		sanityTrainingManagement.logout();
		TestEnd();
	}

	/***
	 [TQ-1485] Sanity test for Training Method sub-menu in Training Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_TM_Training_Method(Method method) {
		TestStart(method.getName());
		SanityTrainingManagement sanityTrainingManagement = new SanityTrainingManagement(obj);
		sanityTrainingManagement.login();
		for (int i = 0; i < sanityTrainingManagement.iterationCount.size(); i++) {
			sanityTrainingManagement.dataRowNo = Integer.parseInt(sanityTrainingManagement.iterationCount.get(i).toString());
			sanityTrainingManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTrainingManagement.trainingMethod();
		}
		obj.testFailure = sanityTrainingManagement.testFailure;
		sanityTrainingManagement.logout();
		TestEnd();
	}

	/***
	 [TQ-1485] Sanity test for Training Room Setup sub-menu in Training Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_TM_Training_Room_Setup(Method method) {
		TestStart(method.getName());
		SanityTrainingManagement sanityTrainingManagement = new SanityTrainingManagement(obj);
		sanityTrainingManagement.login();
		for (int i = 0; i < sanityTrainingManagement.iterationCount.size(); i++) {
			sanityTrainingManagement.dataRowNo = Integer.parseInt(sanityTrainingManagement.iterationCount.get(i).toString());
			sanityTrainingManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTrainingManagement.trainingRoomSetup();
		}
		obj.testFailure = sanityTrainingManagement.testFailure;
		sanityTrainingManagement.logout();
		TestEnd();
	}

	/***
	 [TQ-1485] Sanity test for Training Type sub-menu in Training Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_TM_Training_Type(Method method) {
		TestStart(method.getName());
		SanityTrainingManagement sanityTrainingManagement = new SanityTrainingManagement(obj);
		sanityTrainingManagement.login();
		for (int i = 0; i < sanityTrainingManagement.iterationCount.size(); i++) {
			sanityTrainingManagement.dataRowNo = Integer.parseInt(sanityTrainingManagement.iterationCount.get(i).toString());
			sanityTrainingManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTrainingManagement.trainingType();
		}
		obj.testFailure = sanityTrainingManagement.testFailure;
		sanityTrainingManagement.logout();
		TestEnd();
	}

	/***
	 [TQ-1484] Sanity test case for 'Code Maintenance' sub menu items of Document Management module[DM Category]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_DM_DM_Category(Method method) {
		TestStart(method.getName());
		SanityDocumentManagement dMCategory = new SanityDocumentManagement(obj);
		dMCategory.login();
		for (int i = 0; i < dMCategory.iterationCount.size(); i++) {
			dMCategory.dataRowNo = Integer.parseInt(dMCategory.iterationCount.get(i).toString());
			dMCategory.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			dMCategory.dMCategory();
		}
		obj.testFailure = dMCategory.testFailure;
		dMCategory.logout();
		TestEnd();
	}

	/***
	 [TQ-1484] Sanity test case for 'Code Maintenance' sub menu items of Document Management module[Keyword]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_DM_Keyword(Method method) {
		TestStart(method.getName());
		SanityDocumentManagement keyword = new SanityDocumentManagement(obj);
		keyword.login();
		for (int i = 0; i < keyword.iterationCount.size(); i++) {
			keyword.dataRowNo = Integer.parseInt(keyword.iterationCount.get(i).toString());
			keyword.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			keyword.keyword();
		}
		obj.testFailure = keyword.testFailure;
		keyword.logout();
		TestEnd();
	}

	/***
	 [TQ-1484] Sanity test case for 'Code Maintenance' sub menu items of Document Management module[Task Code]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_DM_Task_Code(Method method) {
		TestStart(method.getName());
		SanityDocumentManagement taskCode = new SanityDocumentManagement(obj);
		taskCode.login();
		for (int i = 0; i < taskCode.iterationCount.size(); i++) {
			taskCode.dataRowNo = Integer.parseInt(taskCode.iterationCount.get(i).toString());
			taskCode.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			taskCode.taskCode();
		}
		obj.testFailure = taskCode.testFailure;
		taskCode.logout();
		TestEnd();
	}

	/***
	 [TQ-1489] Sanity test for Disposition Code sub-menu in Nonconformance
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_NC_Disposition_Code(Method method) {
		TestStart(method.getName());
		SanityNonconformance sanityNonconformance = new SanityNonconformance(obj);
		sanityNonconformance.login();
		for (int i = 0; i < sanityNonconformance.iterationCount.size(); i++) {
			sanityNonconformance.dataRowNo = Integer.parseInt(sanityNonconformance.iterationCount.get(i).toString());
			sanityNonconformance.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityNonconformance.dispositionCode();
		}
		obj.testFailure = sanityNonconformance.testFailure;
		sanityNonconformance.logout();
		TestEnd();
	}

	/***
	 [TQ-1489] Sanity test for Standard Closure sub-menu in Nonconformance
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_NC_Standard_Closure(Method method) {
		TestStart(method.getName());
		SanityNonconformance sanityNonconformance = new SanityNonconformance(obj);
		sanityNonconformance.login();
		for (int i = 0; i < sanityNonconformance.iterationCount.size(); i++) {
			sanityNonconformance.dataRowNo = Integer.parseInt(sanityNonconformance.iterationCount.get(i).toString());
			sanityNonconformance.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityNonconformance.standardClosure();
		}
		obj.testFailure = sanityNonconformance.testFailure;
		sanityNonconformance.logout();
		TestEnd();
	}

	/***
	 [TQ-1489] Sanity test for Standard Disposition sub-menu in Nonconformance
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_NC_Standard_Disposition(Method method) {
		TestStart(method.getName());
		SanityNonconformance sanityNonconformance = new SanityNonconformance(obj);
		sanityNonconformance.login();
		for (int i = 0; i < sanityNonconformance.iterationCount.size(); i++) {
			sanityNonconformance.dataRowNo = Integer.parseInt(sanityNonconformance.iterationCount.get(i).toString());
			sanityNonconformance.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityNonconformance.standardDisposition();
		}
		obj.testFailure = sanityNonconformance.testFailure;
		sanityNonconformance.logout();
		TestEnd();
	}

	/***
	 [TQ-1489] Sanity test for Task Code sub-menu in Nonconformance
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_NC_Task_Code(Method method) {
		TestStart(method.getName());
		SanityNonconformance sanityNonconformance = new SanityNonconformance(obj);
		sanityNonconformance.login();
		for (int i = 0; i < sanityNonconformance.iterationCount.size(); i++) {
			sanityNonconformance.dataRowNo = Integer.parseInt(sanityNonconformance.iterationCount.get(i).toString());
			sanityNonconformance.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityNonconformance.taskCode();
		}
		obj.testFailure = sanityNonconformance.testFailure;
		sanityNonconformance.logout();
		TestEnd();
	}

	/***
	 * [TQ-1480] Sanity test case for Export License sub-menu in Access Control
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AC_Export_License(Method method) {
		TestStart(method.getName());
		SanityAccessControl sanityTest = new SanityAccessControl(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.exportLicenseSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1480] Sanity test case for Job Code sub-menu in Access Control
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AC_Job_Code(Method method) {
		TestStart(method.getName());
		SanityAccessControl sanityTest = new SanityAccessControl(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.jobCodeSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Complaint Code sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Complaint_Code(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.complaintCodeSubmenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Corrective Action sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Corrective_Action(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.correctiveActionCodeSubmenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1480] Sanity test case for Personnel Class sub-menu in Access Control
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AC_Personnel_Class(Method method) {
		TestStart(method.getName());
		SanityAccessControl sanityTest = new SanityAccessControl(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.personnelClassSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1480] Sanity test case for Personnel Type sub-menu in Access Control
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AC_Personnel_Type(Method method) {
		TestStart(method.getName());
		SanityAccessControl sanityTest = new SanityAccessControl(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.personnelTypeSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1493] Sanity test case for 'Code Maintenance' sub menu items of Serialized Test & Inspection module
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_STI_Specific_Instructions(Method method) {
		TestStart(method.getName());
		SanitySerializedTestInspection sanitySerializedTestInspection = new SanitySerializedTestInspection(obj);
		sanitySerializedTestInspection.login();
		for (int i = 0; i < sanitySerializedTestInspection.iterationCount.size(); i++) {
			sanitySerializedTestInspection.dataRowNo = Integer.parseInt(sanitySerializedTestInspection.iterationCount.get(i).toString());
			sanitySerializedTestInspection.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanitySerializedTestInspection.sTISpecificInstructions();
		}
		obj.testFailure = sanitySerializedTestInspection.testFailure;
		sanitySerializedTestInspection.logout();
		TestEnd();
	}

	/***
	 * [TQ-1488] Sanity test case for 'Code Maintenance' sub menu items of Receiving Inspection module
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_RI_Clause(Method method) {
		TestStart(method.getName());
		SanityReceivingInspection sanityReceivingInspection = new SanityReceivingInspection(obj);
		sanityReceivingInspection.login();
		for (int i = 0; i < sanityReceivingInspection.iterationCount.size(); i++) {
			sanityReceivingInspection.dataRowNo = Integer.parseInt(sanityReceivingInspection.iterationCount.get(i).toString());
			sanityReceivingInspection.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityReceivingInspection.clause();
		}
		obj.testFailure = sanityReceivingInspection.testFailure;
		sanityReceivingInspection.logout();
		TestEnd();
	}

	/***
	 * [TQ-1480] Sanity test case for Subscription Identifier sub-menu in Access Control
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AC_Subscription_Identifier(Method method) {
		TestStart(method.getName());
		SanityAccessControl sanityTest = new SanityAccessControl(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.subscriptionIdentifierSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1480] Sanity test case for Title/Occupation sub-menu in Access Control
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AC_Title_Occupation(Method method) {
		TestStart(method.getName());
		SanityAccessControl sanityTest = new SanityAccessControl(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.titleOccupationSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Criteria Classification sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Criteria_Classification(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.criteriaClassificationSubMenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Criteria Status sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Criteria_Status(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.criteriaStatusSubMenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1487] Sanity test for Capability Code sub-menu in Supplier Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_SM_Capability_Code(Method method) {
		TestStart(method.getName());
		SanitySupplierManagement sanityTest = new SanitySupplierManagement(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.capabilityCode();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1487] Sanity test for Qualitative Indicator sub-menu in Supplier Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_SM_Qualitative_Indicator(Method method) {
		TestStart(method.getName());
		SanitySupplierManagement sanityTest = new SanitySupplierManagement(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.qualitativeIndicator();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1487] Sanity test for Supplier Type sub-menu in Supplier Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_SM_Supplier_Type(Method method) {
		TestStart(method.getName());
		SanitySupplierManagement sanityTest = new SanitySupplierManagement(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.supplierType();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1487] Sanity test for Supplier Status sub-menu in Supplier Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_SM_Supplier_Status(Method method) {
		TestStart(method.getName());
		SanitySupplierManagement sanityTest = new SanitySupplierManagement(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.supplierStatus();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1487] Sanity test for Survey Approval Class sub-menu in Supplier Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_SM_Survey_Approval_Class(Method method) {
		TestStart(method.getName());
		SanitySupplierManagement sanityTest = new SanitySupplierManagement(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.surveyApprovalClass();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Defect Code sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Defect_Code(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.defectCodeSubMenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Defect Location sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Defect_Location(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.defectLocationSubMenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1480] Sanity test case for Work Shift sub-menu in Access Control
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_AC_Work_Shift(Method method) {
		TestStart(method.getName());
		SanityAccessControl sanityTest = new SanityAccessControl(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.workShiftSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1482] Sanity test case for Category sub-menu in Corrective Action
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_CA_Category(Method method) {
		TestStart(method.getName());
		SanityCorrectiveAction sanityTest = new SanityCorrectiveAction(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.categorySanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1482] Sanity test case for Human Factor Category sub-menu in Corrective Action
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_CA_Human_Factor_Category(Method method) {
		TestStart(method.getName());
		SanityCorrectiveAction sanityTest = new SanityCorrectiveAction(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.humanFactorCategorySanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test for Asset Category sub-menu in Gage/Tool Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Asset_Category(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityTest = new SanityGageToolManagement(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.assetCategory();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test for Asset Classification sub-menu in Gage/Tool Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Asset_Classification(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityTest = new SanityGageToolManagement(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.assetClassification();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test for Asset Criticality Code sub-menu in Gage/Tool Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Asset_Criticality_Code(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityTest = new SanityGageToolManagement(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.assetCriticalityCode();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test for Asset Limitation sub-menu in Gage/Tool Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Asset_Limitation(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityTest = new SanityGageToolManagement(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.assetLimitation();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [[TQ-1494] Sanity test case for 'Code Maintenance' sub menu items of Temperature Controlled Material module[Allocation Status]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_TCM_Allocation_Status(Method method) {
		TestStart(method.getName());
		SanityTemperatureControlledMaterial sanityTemperatureControlledMaterial = new SanityTemperatureControlledMaterial(obj);
		sanityTemperatureControlledMaterial.login();
		for (int i = 0; i < sanityTemperatureControlledMaterial.iterationCount.size(); i++) {
			sanityTemperatureControlledMaterial.dataRowNo = Integer.parseInt(sanityTemperatureControlledMaterial.iterationCount.get(i).toString());
			sanityTemperatureControlledMaterial.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTemperatureControlledMaterial.allocationStatus();
		}
		obj.testFailure = sanityTemperatureControlledMaterial.testFailure;
		sanityTemperatureControlledMaterial.logout();
		TestEnd();
	}

	/***
	 * [[TQ-1494] Sanity test case for 'Code Maintenance' sub menu items of Temperature Controlled Material module[Inventory Status]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_TCM_Inventory_Status(Method method) {
		TestStart(method.getName());
		SanityTemperatureControlledMaterial sanityTemperatureControlledMaterial = new SanityTemperatureControlledMaterial(obj);
		sanityTemperatureControlledMaterial.login();
		for (int i = 0; i < sanityTemperatureControlledMaterial.iterationCount.size(); i++) {
			sanityTemperatureControlledMaterial.dataRowNo = Integer.parseInt(sanityTemperatureControlledMaterial.iterationCount.get(i).toString());
			sanityTemperatureControlledMaterial.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTemperatureControlledMaterial.inventoryStatus();
		}
		obj.testFailure = sanityTemperatureControlledMaterial.testFailure;
		sanityTemperatureControlledMaterial.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module[Industrial Security Classification]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Industrial_Security_Classification(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityGageToolManagement = new SanityGageToolManagement(obj);
		sanityGageToolManagement.login();
		for (int i = 0; i < sanityGageToolManagement.iterationCount.size(); i++) {
			sanityGageToolManagement.dataRowNo = Integer.parseInt(sanityGageToolManagement.iterationCount.get(i).toString());
			sanityGageToolManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityGageToolManagement.industrialSecurityClassification();
		}
		obj.testFailure = sanityGageToolManagement.testFailure;
		sanityGageToolManagement.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Design Authority sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Design_Authority(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.designAuthoritySubMenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Factory Code sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Factory_Code(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.factoryCodeSubMenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

/***
	 * [TQ-1482] Sanity test case for Risk Assessment Level sub-menu in Corrective Action
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_CA_Risk_Assessment_Level(Method method) {
		TestStart(method.getName());
		SanityCorrectiveAction sanityTest = new SanityCorrectiveAction(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.riskAssessmentLevelSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1483] Sanity test case for Cost / Work Type sub-menu in Complaint Handling
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_CH_Cost_Work_Type(Method method) {
		TestStart(method.getName());
		SanityComplaintHandling sanityTest = new SanityComplaintHandling(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.costWorkTypeSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1483] Sanity test case for Customer Type sub-menu in Complaint Handling
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_CH_Customer_Type(Method method) {
		TestStart(method.getName());
		SanityComplaintHandling sanityTest = new SanityComplaintHandling(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.customerTypeSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test for Asset Status sub-menu in Gage/Tool Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Asset_Status(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityTest = new SanityGageToolManagement(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.assetStatus();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test for Federal Supply Classification sub-menu in Gage/Tool Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Federal_Supply_Classification(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityTest = new SanityGageToolManagement(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.federalSupplyClassification();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test for Federal Supply Code sub-menu in Gage/Tool Management
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Federal_Supply_Code(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityTest = new SanityGageToolManagement(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.federalSupplyCode();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module[Interval Type]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Interval_Type(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityGageToolManagement = new SanityGageToolManagement(obj);
		sanityGageToolManagement.login();
		for (int i = 0; i < sanityGageToolManagement.iterationCount.size(); i++) {
			sanityGageToolManagement.dataRowNo = Integer.parseInt(sanityGageToolManagement.iterationCount.get(i).toString());
			sanityGageToolManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityGageToolManagement.intervalType();
		}
		obj.testFailure = sanityGageToolManagement.testFailure;
		sanityGageToolManagement.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module[Procedure Code]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Procedure_Code(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityGageToolManagement = new SanityGageToolManagement(obj);
		sanityGageToolManagement.login();
		for (int i = 0; i < sanityGageToolManagement.iterationCount.size(); i++) {
			sanityGageToolManagement.dataRowNo = Integer.parseInt(sanityGageToolManagement.iterationCount.get(i).toString());
			sanityGageToolManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityGageToolManagement.procedureCode();
		}
		obj.testFailure = sanityGageToolManagement.testFailure;
		sanityGageToolManagement.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module[Repair]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Repair(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityGageToolManagement = new SanityGageToolManagement(obj);
		sanityGageToolManagement.login();
		for (int i = 0; i < sanityGageToolManagement.iterationCount.size(); i++) {
			sanityGageToolManagement.dataRowNo = Integer.parseInt(sanityGageToolManagement.iterationCount.get(i).toString());
			sanityGageToolManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityGageToolManagement.repair();
		}
		obj.testFailure = sanityGageToolManagement.testFailure;
		sanityGageToolManagement.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Finding Code sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Finding_Code(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.findingCodeSubMenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for FRACAS Identifier sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_FRACAS_Identifier(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.fracasIdentifierSubMenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1508] Sanity test for Operation Code sub-menu in Shop Floor Execution
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_SFE_Operation_Code(Method method) {
		TestStart(method.getName());
		obj.navigateTo(getConfigProperty("AppURL_SFE"));
		SanityShopFloorExecution sanityTest = new SanityShopFloorExecution(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.operationCode();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Location Code sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Location_Code(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.locationCodeSubMenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Machine Code sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Machine_Code(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.machineCodeSubMenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module[Stock Room]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Stock_Room(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityGageToolManagement = new SanityGageToolManagement(obj);
		sanityGageToolManagement.login();
		for (int i = 0; i < sanityGageToolManagement.iterationCount.size(); i++) {
			sanityGageToolManagement.dataRowNo = Integer.parseInt(sanityGageToolManagement.iterationCount.get(i).toString());
			sanityGageToolManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityGageToolManagement.stockRoom();
		}
		obj.testFailure = sanityGageToolManagement.testFailure;
		sanityGageToolManagement.logout();
		TestEnd();
	}

	/***
	 * [TQ-1486] Sanity test case for 'Code Maintenance' sub menu items of Gage/Tool Management module[Stock Room Location]
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_GT_Stock_Room_Location(Method method) {
		TestStart(method.getName());
		SanityGageToolManagement sanityGageToolManagement = new SanityGageToolManagement(obj);
		sanityGageToolManagement.login();
		for (int i = 0; i < sanityGageToolManagement.iterationCount.size(); i++) {
			sanityGageToolManagement.dataRowNo = Integer.parseInt(sanityGageToolManagement.iterationCount.get(i).toString());
			sanityGageToolManagement.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityGageToolManagement.stockRoomLocation();
		}
		obj.testFailure = sanityGageToolManagement.testFailure;
		sanityGageToolManagement.logout();
		TestEnd();
	}

	/***
	 * [TQ-1483] Sanity test case for Environment sub-menu in Complaint Handling
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_CH_Environment(Method method) {
		TestStart(method.getName());
		SanityComplaintHandling sanityTest = new SanityComplaintHandling(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.environmentSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1483] Sanity test case for Event Location sub-menu in Complaint Handling
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_CH_Event_Location(Method method) {
		TestStart(method.getName());
		SanityComplaintHandling sanityTest = new SanityComplaintHandling(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.eventLocationSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1508] Sanity test for Specific Instructions sub-menu in Shop Floor Execution
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_SFE_Specific_Instructions(Method method) {
		TestStart(method.getName());
		obj.navigateTo(getConfigProperty("AppURL_SFE"));
		SanityShopFloorExecution sanityTest = new SanityShopFloorExecution(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.specificInstructions();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1508] Sanity test for SFE Work Order Priority sub-menu in Shop Floor Execution
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_SFE_SFE_Work_Order_Priority(Method method) {
		TestStart(method.getName());
		obj.navigateTo(getConfigProperty("AppURL_SFE"));
		SanityShopFloorExecution sanityTest = new SanityShopFloorExecution(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.sfeWorkOrderPriority();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1483] Sanity test case for Manufacturer Site sub-menu in Complaint Handling
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_CH_Manufacturer_Site(Method method) {
		TestStart(method.getName());
		SanityComplaintHandling sanityTest = new SanityComplaintHandling(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.manufacturerSiteSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1483] Sanity test case for Source Code sub-menu in Complaint Handling
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_CH_Source_Code(Method method) {
		TestStart(method.getName());
		SanityComplaintHandling sanityTest = new SanityComplaintHandling(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.sourceCodeSanityTest();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for 'Planning Approval Type' Code sub-menu in 'Master Data'
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Planning_Approval_Type(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.planningApprovalType();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Part Criticality Code sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Part_Criticality_Code(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.partCriticalityCodeSubMenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Part Group sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Part_Group(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityMasterData = new SanityMasterData(obj);
		sanityMasterData.login();
		for (int i = 0; i < sanityMasterData.iterationCount.size(); i++) {
			sanityMasterData.dataRowNo = Integer.parseInt(sanityMasterData.iterationCount.get(i).toString());
			sanityMasterData.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityMasterData.partGroupSubMenu();
		}
		obj.testFailure = sanityMasterData.testFailure;
		sanityMasterData.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Process Code sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Process_Code(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityTest = new SanityMasterData(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.processCode();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Product Group sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Product_Group(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityTest = new SanityMasterData(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.productGroup();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Product Subgroup sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Product_Subgroup(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityTest = new SanityMasterData(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.productSubgroup();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Program Code sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Program_Code(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityTest = new SanityMasterData(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.programCode();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * [TQ-1479] Sanity test for Planning Type sub-menu in Master Data
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_MD_Planning_Type(Method method) {
		TestStart(method.getName());
		SanityMasterData sanityTest = new SanityMasterData(obj);
		sanityTest.login();
		for (int i = 0; i < sanityTest.iterationCount.size(); i++) {
			sanityTest.dataRowNo = Integer.parseInt(sanityTest.iterationCount.get(i).toString());
			sanityTest.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			sanityTest.planningTypeSubMenu();
		}
		obj.testFailure = sanityTest.testFailure;
		sanityTest.logout();
		TestEnd();
	}

	/***
	 * Sanity test prerequisite for the sub menu items of Code Maintenance
	 * @param method method name
	 */
	@Test(alwaysRun = true)
	public void ST_CM_PreRequisites(Method method) {
		TestStart(method.getName());
		SanityTestPrerequisite prerequisites = new SanityTestPrerequisite(obj);
		prerequisites.login();
		for (int i = 0; i < prerequisites.iterationCount.size(); i++) {
			prerequisites.dataRowNo = Integer.parseInt(prerequisites.iterationCount.get(i).toString());
			prerequisites.testStepInfo("################################DataSet: " + (i + 1) + "################################");
			prerequisites.sanityTestPrerequisite();
		}
		obj.testFailure = prerequisites.testFailure;
		prerequisites.logout();
		TestEnd();
	}
}
