package TestCases;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.lang.reflect.Method;
import java.util.Properties;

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
import DataCreation.pages.LoginID_Tabs;
import de.sstoehr.harreader.HarReaderException;
import scenarios.LoginID.TC001_01_LoginId;
import scenarios.LoginID.TC001_02_CBU;
import scenarios.LoginID.TC001_03_SuppilerAccess;
import scenarios.LoginID.TC001_04_ProjectAccess;
import scenarios.LoginID.TC001_05_SecurityGroup;
import scenarios.LoginID.TC001_06_ExportLicense;
import scenarios.LoginID.TC001_07_LoginIdList;
import scenarios.QueryTab.TC002_01;
import scenarios.QueryTab.TC002_02;
import scenarios.QueryTab.TC002_03;
import scenarios.ListTab.TC003_01;
import scenarios.ListTab.TC003_02;
import scenarios.ListTab.TC003_03;
import scenarios.Logins.TC003_04_LoginID;
import scenarios.CurrenBusinessUnitTab.TC003_05;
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
		//sM_REQN_1573.login();
		for (int i = 0; i < sM_REQ_560.iterationCount.size(); i++) {
			
			sM_REQ_560.dataRowNo = Integer.parseInt(sM_REQ_560.iterationCount.get(i).toString());
			sM_REQ_560.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_560.sM_REQ_560();
		}
		obj.testFailure = sM_REQ_560.testFailure;
		//sM_REQN_1573.logout();
		TestEnd();
	}
	
	
	@Test(alwaysRun = true)
	public void SM_REQ_562(Method method) {

		TestStart(method.getName());
		SM_REQ_562 sM_REQ_562 = new SM_REQ_562(obj);
		//sM_REQN_1573.login();
		for (int i = 0; i < sM_REQ_562.iterationCount.size(); i++) {
			
			sM_REQ_562.dataRowNo = Integer.parseInt(sM_REQ_562.iterationCount.get(i).toString());
			sM_REQ_562.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_562.sM_REQ_562();
		}
		obj.testFailure = sM_REQ_562.testFailure;
		//sM_REQN_1573.logout();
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
		//sM_REQN_1573.login();
		for (int i = 0; i < sM_REQ_564.iterationCount.size(); i++) {
			
			sM_REQ_564.dataRowNo = Integer.parseInt(sM_REQ_564.iterationCount.get(i).toString());
			sM_REQ_564.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_564.sM_REQ_564();
		}
		obj.testFailure = sM_REQ_564.testFailure;
		//sM_REQN_1573.logout();
		TestEnd();
	}
	
	
	
	@Test(alwaysRun = true)
	public void SM_REQ_565 (Method method) {

		TestStart(method.getName());
		SM_REQ_565 sM_REQ_565 = new SM_REQ_565(obj);
		//sM_REQN_1573.login();
		for (int i = 0; i < sM_REQ_565.iterationCount.size(); i++) {
			
			sM_REQ_565.dataRowNo = Integer.parseInt(sM_REQ_565.iterationCount.get(i).toString());
			sM_REQ_565.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_565.sM_REQ_565();
		}
		obj.testFailure = sM_REQ_565.testFailure;
		//sM_REQN_1573.logout();
		TestEnd();
	}
	
	
	
	@Test(alwaysRun = true)
	public void SM_REQ_566 (Method method) {

		TestStart(method.getName());
		SM_REQ_566 sM_REQ_566 = new SM_REQ_566(obj);
		//sM_REQN_1573.login();
		for (int i = 0; i < sM_REQ_566.iterationCount.size(); i++) {
			
			sM_REQ_566.dataRowNo = Integer.parseInt(sM_REQ_566.iterationCount.get(i).toString());
			sM_REQ_566.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_566.sM_REQ_566();
		}
		obj.testFailure = sM_REQ_566.testFailure;
		//sM_REQN_1573.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void SM_REQN_1573(Method method) {

		TestStart(method.getName());
		SM_REQN_1573 sM_REQN_1573 = new SM_REQN_1573(obj);
		//sM_REQN_1573.login();
		for (int i = 0; i < sM_REQN_1573.iterationCount.size(); i++) {
			
			sM_REQN_1573.dataRowNo = Integer.parseInt(sM_REQN_1573.iterationCount.get(i).toString());
			sM_REQN_1573.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_1573.sM_REQN_1573();
		}
		obj.testFailure = sM_REQN_1573.testFailure;
		//sM_REQN_1573.logout();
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
		//sM_REQN_1573.login();
		for (int i = 0; i < sM_REQN_2019.iterationCount.size(); i++) {
			
			sM_REQN_2019.dataRowNo = Integer.parseInt(sM_REQN_2019.iterationCount.get(i).toString());
			sM_REQN_2019.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQN_2019.sM_REQN_2019();
		}
		obj.testFailure = sM_REQN_2019.testFailure;
		//sM_REQN_1573.logout();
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
			sM_REQN_1574.sM_REQN_2019();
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
		//currentBusinessUnit.login();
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
		//menuItemAccess_GT.logout();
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
	public void SM_REQ_474(Method method) {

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
	public void SM_REQN_1550_1(Method method) {

		TestStart(method.getName());
		SM_REQN_1550_1 tC_SM_REQN_1550_1 = new SM_REQN_1550_1(obj);
		tC_SM_REQN_1550_1.login();
		System.out.println(tC_SM_REQN_1550_1.iterationCount.size());
		for (int i = 0; i < tC_SM_REQN_1550_1.iterationCount.size(); i++) {
			
			tC_SM_REQN_1550_1.dataRowNo = Integer.parseInt(tC_SM_REQN_1550_1.iterationCount.get(i).toString());
			tC_SM_REQN_1550_1.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			tC_SM_REQN_1550_1.sM_REQN_1550();
		}
		obj.testFailure = tC_SM_REQN_1550_1.testFailure;
		tC_SM_REQN_1550_1.logout();
		TestEnd();
	}
	
	@Test(alwaysRun = true)
	public void SM_REQN_1592(Method method) {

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
	public void SM_REQN_1593(Method method) {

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
	public void SM_REQN_1762(Method method) {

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
	public void SQM_35371_0501(Method method) {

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
	public void SQM_35371_0507(Method method) {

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

	public void SM_REQN_1628(Method method) {

	TestStart(method.getName());
	SM_REQN_1628 SM_REQN_1628 = new SM_REQN_1628(obj);
	SM_REQN_1628.login();
	for (int i = 0; i < SM_REQN_1628.iterationCount.size(); i++) {
	SM_REQN_1628.dataRowNo = Integer.parseInt(SM_REQN_1628.iterationCount.get(i).toString());
	SM_REQN_1628.testStepInfo(
	"################################DataSet: " + (i + 1) + "################################");
	SM_REQN_1628.SM_REQN_1628();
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
	public void SM_REQN_1602(Method method) {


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
	public void SM_REQN_2103(Method method) {

		TestStart(method.getName());
		SM_REQN_2103 SM = new SM_REQN_2103(obj);
	//	SM.login();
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
	public void SM_REQN_1658(Method method) {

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
	public void SM_REQ_947(Method method) {

		TestStart(method.getName());
		SM_REQ_947 SM = new SM_REQ_947(obj);
	//	SM.login();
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
	public void SM_REQN_1675(Method method) {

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
	public void SM_REQN_1676(Method method) {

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
	
//	@Test(alwaysRun = true)
//	public void SM_REQN_1611(Method method) {
//
//		TestStart(method.getName());
//		SM_REQN_1611 sM_REQN_1611 = new SM_REQN_1611(obj);
//		sM_REQN_1611.login();
//		for (int i = 0; i < sM_REQN_1611.iterationCount.size(); i++) {
//			
//			sM_REQN_1611.dataRowNo = Integer.parseInt(sM_REQN_1611.iterationCount.get(i).toString());
//			sM_REQN_1611.testStepInfo(
//					"################################DataSet: " + (i + 1) + "################################");
//			sM_REQN_1611.sM_REQN_1611();
//			
//		}
//		obj.testFailure = sM_REQN_1611.testFailure;
//		sM_REQN_1611.logout();
//		TestEnd();
//	}
	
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
		Properties properties = new Properties();
		File file = new File("./config/AutoLoginCreatedDetails.properties");
		FileOutputStream fileOut = new FileOutputStream(file);
		TestStart(method.getName());
		autoLogin_generation ag = new autoLogin_generation(obj);
		LoginID_Tabs loginTabs = new LoginID_Tabs(obj);
		ag.login();
		for (int i = 0; i < ag.iterationCount.size(); i++) {
			ag.dataRowNo = Integer.parseInt(ag.iterationCount.get(i).toString());
			ag.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
		}
		
		
		
		

obj.testFailure = ag.testFailure;
ag.logout();
TestEnd();
}	
	/***
	 * The Application shall not allow any portal user NC access if the PS module Menu Item access is set to "N"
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
	 * The Application shall require a PO Number/Release Number/Line number be entered, if the fields are not locked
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
	 * The Application shall populate the read only Date Created field using current date when portal user is creating a NC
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
	 * The Application shall populate the Part Number, Part Revision, Commodity Code, End Use Part/Model Number, Part Criticality, 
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
	 * The Application shall display a list of Nonconformance with a matching Serial Number / Part Number Combination prior to navigating 
	 * to the Create/Predisposition screen.
	 * ReqNumber SM_REQ_954
	 * new implementation 24-06-2019
	 * 
	 * @param method
	 */
	@Test(alwaysRun = true)
	public void TC_NC_954(Method method) {

		TestStart(method.getName());
		SM_REQ_954 sM_REQ_954 = new SM_REQ_954(obj);
		sM_REQ_954.login();
		for (int i = 0; i < sM_REQ_954.iterationCount.size(); i++) {
			
			sM_REQ_954.dataRowNo = Integer.parseInt(sM_REQ_954.iterationCount.get(i).toString());
			sM_REQ_954.testStepInfo(
					"################################DataSet: " + (i + 1) + "################################");
			sM_REQ_954.sM_REQ_954();
		}
		obj.testFailure = sM_REQ_954.testFailure;
		sM_REQ_954.logout();
		TestEnd();
	}
	
	/***
	 * The Application shall display the date revised.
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
	
	@Test(alwaysRun = true)
	public void TC_NC_2104_874(Method method) {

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


private void TestEnd() {		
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
	public void before() {
		obj.testFailure = false;
		obj.deleteAllCookies();
		
	}
	
	@AfterMethod
	public void aftermethod()
	{

		obj.deleteAllCookies();
		obj.driver.get("http://10.0.1.189:8080/TipQAWeb/views/login.html");


	}
}


