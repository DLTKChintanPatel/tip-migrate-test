package TestCases;

import java.lang.reflect.Method;

import org.testng.annotations.AfterClass;
import org.testng.annotations.BeforeClass;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Listeners;
import org.testng.annotations.Parameters;
import org.testng.annotations.Test;

import automationFramework.GenericKeywords;
import baseClass.BaseClass;
import pages.CurrentBusinessUnit;
import scenarios.ListTab.TC003_01;
import scenarios.ListTab.TC003_02;
import scenarios.ListTab.TC003_03;
import scenarios.QueryTab.TC002_01;
import scenarios.QueryTab.TC002_02;
import scenarios.CurrenBusinessUnitTab.TC003_05;
import scenarios.SupplierAccessTab.TC004_01;
import scenarios.ProjectAccessTab.TC005_01;
import scenarios.SecurityGroupListTab.TC006_01;
import scenarios.ExportLicenseList.TC007_01;
import scenarios.MenuItemAccessTab.TC008_01;
import scenarios.MenuItemAccessTab.TC008_02_AC;
import scenarios.Administration.SecurityGroup.TC009_01_QueryTab;
import scenarios.Administration.SecurityGroup.TC009_02_ListTab;
import scenarios.Administration.SecurityGroup.TC009_03_SecurityView;
import scenarios.Administration.SecurityGroup.TC009_04_LoginIDListTab;
import scenarios.Administration.SecurityGroup.TC009_08_CA_Type_RelationTab;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_01_General;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_02_ApprovalGroup;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_03_ApprovalGroup_AM;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_07_ApprovalGroup_NC;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_08_ApprovalGroup_TM;
import scenarios.CodeMaintenance.ApprovalGroup.TC010_09_ApprovalGroup_Approval;
import scenarios.CodeMaintenance.ExportLicense.TC011_01_Query;
import scenarios.CodeMaintenance.ExportLicense.TC011_02_List;
import scenarios.CodeMaintenance.ExportLicense.TC011_03_ExportLicense;
import scenarios.CodeMaintenance.ExportLicense.TC011_05_LoginID_Relation;
import scenarios.Setup.BussinessUnit.TC012_01_BusinessUnitList;
import scenarios.Setup.BussinessUnit.TC012_02_Activationtab;
import scenarios.Setup.BussinessUnit.TC012_03_Integration;
import scenarios.Setup.BussinessUnit.TC012_04_BusinessSetup;
import scenarios.Setup.BussinessUnit.TC012_05_History;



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
		obj.setup(machineName, host, port, browser, os, browserVersion, osVersion, sheetNo);
	}

	@AfterClass
	public void closeSessions() {
		obj.closeAllSessions();
	}

	
	@Test(alwaysRun = true)
	public void TC002_01(Method method) {

		TestStart(method.getName());
		TC002_01 queryAccessControl = new TC002_01(obj);
		queryAccessControl.login();
		for (int i = 0; i < queryAccessControl.iterationCount.size(); i++) {
			
			queryAccessControl.dataRowNo = Integer.parseInt(queryAccessControl.iterationCount.get(i).toString());
			queryAccessControl.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			queryAccessControl.queryAccessControl();
		}
		obj.testFailure = queryAccessControl.testFailure;
		queryAccessControl.logout();
		TestEnd();
	}
	
	@SuppressWarnings("null")
	@Test(alwaysRun = true)
	public void TC002_02(Method method) {

		TestStart(method.getName());
		
		CurrentBusinessUnit currentbusinessunit = null;
		TC002_02 queryAccessControl = new TC002_02(obj);
		queryAccessControl.login();
		for (int i = 0; i < queryAccessControl.iterationCount.size(); i++) {
			
			queryAccessControl.dataRowNo = Integer.parseInt(queryAccessControl.iterationCount.get(i).toString());
			queryAccessControl.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			currentbusinessunit.validateBusinessUnitDetails("Supervisorname", "TestSteppassed");
		}
		obj.testFailure = queryAccessControl.testFailure;
		queryAccessControl.logout();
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
			queryAccessControl.QueryFormAutoFill();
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
			queryAccessControl.QueryFormAutoFill();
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
			queryAccessControl.QueryFormAutoFill();
		}
		obj.testFailure = queryAccessControl.testFailure;
		queryAccessControl.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC003_04(Method method) {

		TestStart(method.getName());
		TC003_03 queryAccessControl = new TC003_03(obj);
		queryAccessControl.login();
		for (int i = 0; i < queryAccessControl.iterationCount.size(); i++) {
			
			queryAccessControl.dataRowNo = Integer.parseInt(queryAccessControl.iterationCount.get(i).toString());
			queryAccessControl.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			queryAccessControl.QueryFormAutoFill();
		}
		obj.testFailure = queryAccessControl.testFailure;
		queryAccessControl.logout();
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
			currentBusinessUnit.CurrentBusinessUnitTab();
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
			suppilerAccess.SupplierAccessTab();
		}
		obj.testFailure = suppilerAccess.testFailure;
		suppilerAccess.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC005_01(Method method) {

		TestStart(method.getName());
		TC005_01 ProjectAccess = new TC005_01(obj);
		ProjectAccess.login();
		for (int i = 0; i < ProjectAccess.iterationCount.size(); i++) {
			
			ProjectAccess.dataRowNo = Integer.parseInt(ProjectAccess.iterationCount.get(i).toString());
			ProjectAccess.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ProjectAccess.ProjectAccessTab();
		}
		obj.testFailure = ProjectAccess.testFailure;
		ProjectAccess.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC006_01(Method method) {

		TestStart(method.getName());
		TC006_01 SecurityGroupList = new TC006_01(obj);
		SecurityGroupList.login();
		for (int i = 0; i < SecurityGroupList.iterationCount.size(); i++) {
			
			SecurityGroupList.dataRowNo = Integer.parseInt(SecurityGroupList.iterationCount.get(i).toString());
			SecurityGroupList.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SecurityGroupList.SupplierAccessTab();
		}
		obj.testFailure = SecurityGroupList.testFailure;
		SecurityGroupList.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC007_01(Method method) {

		TestStart(method.getName());
		TC007_01 ExportLicenseList = new TC007_01(obj);
		ExportLicenseList.login();
		for (int i = 0; i < ExportLicenseList.iterationCount.size(); i++) {
			
			ExportLicenseList.dataRowNo = Integer.parseInt(ExportLicenseList.iterationCount.get(i).toString());
			ExportLicenseList.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ExportLicenseList.ExportLicenseListTab();
		}
		obj.testFailure = ExportLicenseList.testFailure;
		ExportLicenseList.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC008_01(Method method) {

		TestStart(method.getName());
		TC008_01 MenuItemAccess = new TC008_01(obj);
		MenuItemAccess.login();
		for (int i = 0; i < MenuItemAccess.iterationCount.size(); i++) {
			
			MenuItemAccess.dataRowNo = Integer.parseInt(MenuItemAccess.iterationCount.get(i).toString());
			MenuItemAccess.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			MenuItemAccess.MenuItemAccessSecurityGroup();
		}
		obj.testFailure = MenuItemAccess.testFailure;
		MenuItemAccess.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC008_02_AC(Method method) {

		TestStart(method.getName());
		TC008_02_AC MenuItemAccessAC = new TC008_02_AC(obj);
		MenuItemAccessAC.login();
		for (int i = 0; i < MenuItemAccessAC.iterationCount.size(); i++) {
			
			MenuItemAccessAC.dataRowNo = Integer.parseInt(MenuItemAccessAC.iterationCount.get(i).toString());
			MenuItemAccessAC.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			MenuItemAccessAC.MenuItemAccessAC();
		}
		obj.testFailure = MenuItemAccessAC.testFailure;
		MenuItemAccessAC.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC009_01_QueryTab(Method method) {

		TestStart(method.getName());
		TC009_01_QueryTab QueryTab = new TC009_01_QueryTab(obj);
		QueryTab.login();
		for (int i = 0; i < QueryTab.iterationCount.size(); i++) {
			
			QueryTab.dataRowNo = Integer.parseInt(QueryTab.iterationCount.get(i).toString());
			QueryTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			QueryTab.QueryTab();
		}
		obj.testFailure = QueryTab.testFailure;
		QueryTab.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC009_02_ListTab(Method method) {

		TestStart(method.getName());
		TC009_02_ListTab ListTab = new TC009_02_ListTab(obj);
		ListTab.login();
		for (int i = 0; i < ListTab.iterationCount.size(); i++) {
			
			ListTab.dataRowNo = Integer.parseInt(ListTab.iterationCount.get(i).toString());
			ListTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ListTab.ListTab();
		}
		obj.testFailure = ListTab.testFailure;
		ListTab.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC009_03_SecurityView(Method method) {

		TestStart(method.getName());
		TC009_03_SecurityView SecurityView = new TC009_03_SecurityView(obj);
		SecurityView.login();
		for (int i = 0; i < SecurityView.iterationCount.size(); i++) {
			
			SecurityView.dataRowNo = Integer.parseInt(SecurityView.iterationCount.get(i).toString());
			SecurityView.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			SecurityView.SecurityViewTab();
		}
		obj.testFailure = SecurityView.testFailure;
		SecurityView.logout();
		TestEnd();
	}
	@Test(alwaysRun = true)
	public void TC009_04_LoginIDListTab(Method method) {

		TestStart(method.getName());
		TC009_04_LoginIDListTab LoginIDList = new TC009_04_LoginIDListTab(obj);
		LoginIDList.login();
		for (int i = 0; i < LoginIDList.iterationCount.size(); i++) {
			
			LoginIDList.dataRowNo = Integer.parseInt(LoginIDList.iterationCount.get(i).toString());
			LoginIDList.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			LoginIDList.LoginIDListTab();
		}
		obj.testFailure = LoginIDList.testFailure;
		LoginIDList.logout();
		TestEnd();
	}
	@Test(alwaysRun = true)
	public void TC009_08_CA_Type_RelationTab(Method method) {

		TestStart(method.getName());
		TC009_08_CA_Type_RelationTab CA_Type_RelationTab = new TC009_08_CA_Type_RelationTab(obj);
		CA_Type_RelationTab.login();
		for (int i = 0; i < CA_Type_RelationTab.iterationCount.size(); i++) {
			
			CA_Type_RelationTab.dataRowNo = Integer.parseInt(CA_Type_RelationTab.iterationCount.get(i).toString());
			CA_Type_RelationTab.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			CA_Type_RelationTab.CA_Type_RelationTab();
		}
		obj.testFailure = CA_Type_RelationTab.testFailure;
		CA_Type_RelationTab.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC010_01_General(Method method) {

		TestStart(method.getName());
		TC010_01_General ApprovalGroup_General = new TC010_01_General(obj);
		ApprovalGroup_General.login();
		for (int i = 0; i < ApprovalGroup_General.iterationCount.size(); i++) {
			
			ApprovalGroup_General.dataRowNo = Integer.parseInt(ApprovalGroup_General.iterationCount.get(i).toString());
			ApprovalGroup_General.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ApprovalGroup_General.ApprovalGroup_General();
		}
		obj.testFailure = ApprovalGroup_General.testFailure;
		ApprovalGroup_General.logout();
		TestEnd();
	}

	
	@Test(alwaysRun = true)
	public void TC010_02_ApprovalGroup(Method method) {

		TestStart(method.getName());
		TC010_02_ApprovalGroup ApprovalGroup_ApprovalGroup = new TC010_02_ApprovalGroup(obj);
		ApprovalGroup_ApprovalGroup.login();
		for (int i = 0; i < ApprovalGroup_ApprovalGroup.iterationCount.size(); i++) {
			
			ApprovalGroup_ApprovalGroup.dataRowNo = Integer.parseInt(ApprovalGroup_ApprovalGroup.iterationCount.get(i).toString());
			ApprovalGroup_ApprovalGroup.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ApprovalGroup_ApprovalGroup.ApprovalGroup_ApprovalGroup();
		}
		obj.testFailure = ApprovalGroup_ApprovalGroup.testFailure;
		ApprovalGroup_ApprovalGroup.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC010_03_ApprovalGroup_AM(Method method) {

		TestStart(method.getName());
		TC010_03_ApprovalGroup_AM ApprovalGroup_AM = new TC010_03_ApprovalGroup_AM(obj);
		ApprovalGroup_AM.login();
		for (int i = 0; i < ApprovalGroup_AM.iterationCount.size(); i++) {
			
			ApprovalGroup_AM.dataRowNo = Integer.parseInt(ApprovalGroup_AM.iterationCount.get(i).toString());
			ApprovalGroup_AM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ApprovalGroup_AM.ApprovalGroup_AM();
		}
		obj.testFailure = ApprovalGroup_AM.testFailure;
		ApprovalGroup_AM.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC010_07_ApprovalGroup_NC(Method method) {

		TestStart(method.getName());
		TC010_07_ApprovalGroup_NC ApprovalGroup_NC = new TC010_07_ApprovalGroup_NC(obj);
		ApprovalGroup_NC.login();
		for (int i = 0; i < ApprovalGroup_NC.iterationCount.size(); i++) {
			
			ApprovalGroup_NC.dataRowNo = Integer.parseInt(ApprovalGroup_NC.iterationCount.get(i).toString());
			ApprovalGroup_NC.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ApprovalGroup_NC.ApprovalGroup_NC();
		}
		obj.testFailure = ApprovalGroup_NC.testFailure;
		ApprovalGroup_NC.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC010_08_ApprovalGroup_TM(Method method) {

		TestStart(method.getName());
		TC010_08_ApprovalGroup_TM ApprovalGroup_TM = new TC010_08_ApprovalGroup_TM(obj);
		ApprovalGroup_TM.login();
		for (int i = 0; i < ApprovalGroup_TM.iterationCount.size(); i++) {
			
			ApprovalGroup_TM.dataRowNo = Integer.parseInt(ApprovalGroup_TM.iterationCount.get(i).toString());
			ApprovalGroup_TM.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ApprovalGroup_TM.ApprovalGroup_TM();
		}
		obj.testFailure = ApprovalGroup_TM.testFailure;
		ApprovalGroup_TM.logout();
		TestEnd();
	}
	
	
	@Test(alwaysRun = true)
	public void TC010_09_ApprovalGroup_Approval(Method method) {

		TestStart(method.getName());
		TC010_09_ApprovalGroup_Approval ApprovalGroup_Approval = new TC010_09_ApprovalGroup_Approval(obj);
		ApprovalGroup_Approval.login();
		for (int i = 0; i < ApprovalGroup_Approval.iterationCount.size(); i++) {
			
			ApprovalGroup_Approval.dataRowNo = Integer.parseInt(ApprovalGroup_Approval.iterationCount.get(i).toString());
			ApprovalGroup_Approval.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ApprovalGroup_Approval.ApprovalGroup_Approval();
		}
		obj.testFailure = ApprovalGroup_Approval.testFailure;
		ApprovalGroup_Approval.logout();
		TestEnd();
	}
	@Test(alwaysRun = true)
	public void TC011_01_Query(Method method) {

		TestStart(method.getName());
		TC011_01_Query ExportLicense_Query = new TC011_01_Query(obj);
		ExportLicense_Query.login();
		for (int i = 0; i < ExportLicense_Query.iterationCount.size(); i++) {
			
			ExportLicense_Query.dataRowNo = Integer.parseInt(ExportLicense_Query.iterationCount.get(i).toString());
			ExportLicense_Query.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ExportLicense_Query.CodeMaintainance_Query();
		}
		obj.testFailure = ExportLicense_Query.testFailure;
		ExportLicense_Query.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC011_02_List(Method method) {

		TestStart(method.getName());
		TC011_02_List ExportLicense_List = new TC011_02_List(obj);
		ExportLicense_List.login();
		for (int i = 0; i < ExportLicense_List.iterationCount.size(); i++) {
			
			ExportLicense_List.dataRowNo = Integer.parseInt(ExportLicense_List.iterationCount.get(i).toString());
			ExportLicense_List.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ExportLicense_List.CodeMaintainance_List();
		}
		obj.testFailure = ExportLicense_List.testFailure;
		ExportLicense_List.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC011_03_ExportLicense(Method method) {

		TestStart(method.getName());
		TC011_03_ExportLicense ExportLicense_ExportLicense = new TC011_03_ExportLicense(obj);
		ExportLicense_ExportLicense.login();
		for (int i = 0; i < ExportLicense_ExportLicense.iterationCount.size(); i++) {
			
			ExportLicense_ExportLicense.dataRowNo = Integer.parseInt(ExportLicense_ExportLicense.iterationCount.get(i).toString());
			ExportLicense_ExportLicense.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			ExportLicense_ExportLicense.CodeMaintainance_ExportLicense();
		}
		obj.testFailure = ExportLicense_ExportLicense.testFailure;
		ExportLicense_ExportLicense.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC011_05_LoginID_Relation(Method method) {

		TestStart(method.getName());
		TC011_05_LoginID_Relation CodeMaintainance_LoginID_Relation = new TC011_05_LoginID_Relation(obj);
		CodeMaintainance_LoginID_Relation.login();
		for (int i = 0; i < CodeMaintainance_LoginID_Relation.iterationCount.size(); i++) {
			
			CodeMaintainance_LoginID_Relation.dataRowNo = Integer.parseInt(CodeMaintainance_LoginID_Relation.iterationCount.get(i).toString());
			CodeMaintainance_LoginID_Relation.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			CodeMaintainance_LoginID_Relation.CodeMaintainance_LoginID_Relation();
		}
		obj.testFailure = CodeMaintainance_LoginID_Relation.testFailure;
		CodeMaintainance_LoginID_Relation.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC012_02_Activationtab(Method method) {

		TestStart(method.getName());
		TC012_02_Activationtab Activation = new TC012_02_Activationtab(obj);
		Activation.login();
		for (int i = 0; i < Activation.iterationCount.size(); i++) {
			
			Activation.dataRowNo = Integer.parseInt(Activation.iterationCount.get(i).toString());
			Activation.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			Activation.ActivationTab();
		}
		obj.testFailure = Activation.testFailure;
		Activation.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void TC012_01_BusinessUnitList(Method method) {

		TestStart(method.getName());
		TC012_01_BusinessUnitList BusinessUnitList = new TC012_01_BusinessUnitList(obj);
		BusinessUnitList.login();
		for (int i = 0; i < BusinessUnitList.iterationCount.size(); i++) {
			
			BusinessUnitList.dataRowNo = Integer.parseInt(BusinessUnitList.iterationCount.get(i).toString());
			BusinessUnitList.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			BusinessUnitList.BusinessUnitListTab();
		}
		obj.testFailure = BusinessUnitList.testFailure;
		BusinessUnitList.logout();
		TestEnd();
	}
	
	
	
	@Test(alwaysRun = true)
	public void TC012_03_Integration(Method method) {

		TestStart(method.getName());
		TC012_03_Integration Integration = new TC012_03_Integration(obj);
		Integration.login();
		for (int i = 0; i < Integration.iterationCount.size(); i++) {
			
			Integration.dataRowNo = Integer.parseInt(Integration.iterationCount.get(i).toString());
			Integration.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			Integration.IntegrationTab();
		}
		obj.testFailure = Integration.testFailure;
		Integration.logout();
		TestEnd();
	}
	
	
	@Test(alwaysRun = true)
	public void TC012_04_BusinessSetup(Method method) {

		TestStart(method.getName());
		TC012_04_BusinessSetup BusinessSetup = new TC012_04_BusinessSetup(obj);
		BusinessSetup.login();
		for (int i = 0; i < BusinessSetup.iterationCount.size(); i++) {
			
			BusinessSetup.dataRowNo = Integer.parseInt(BusinessSetup.iterationCount.get(i).toString());
			BusinessSetup.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			BusinessSetup.BusinessSetupTab();
		}
		obj.testFailure = BusinessSetup.testFailure;
		BusinessSetup.logout();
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
			history.HistoryTab();
		}
		obj.testFailure = history.testFailure;
		history.logout();
		TestEnd();
	}
	
	
	private void TestEnd() {
		obj.waitTime(1);
		if (obj.testFailure) {
			GenericKeywords.testFailed();
		}
	}

	@BeforeMethod
	public void before() {
		obj.testFailure = false;
	}
	
	
}


