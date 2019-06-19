package scenarios.CodeMaintenance.ExportLicense;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC011_05_LoginID_Relation extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC011_05_LoginID_Relation(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void exportLicense_LoginIDRelation()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String testLoginId = retrieve("testLoginId");
		String exportLicense = retrieve("ExportLicense");
		String exportLoginId = retrieve("ExportLoginId");
		String multipleLoginId = retrieve("MultipleLoginId");
		String popupHeaderName = retrieve("popupHeaderName");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Export License");
		administration.enterDatainInputBox("Export License",exportLicense,"reporting");
		clickOnButton("Ok");		
		administration.clickOnExistingColumn("gridListContainer","Export License",exportLicense);
		administration.doubleClickOnElement("Export License",exportLicense);
		clickOnTab("Login ID Relation");
		administration.deleteExistingRowFromGrid("Login ID", "print-view-container", "Delete","Do you want to Delete the Record?", "Yes");
		

		
		//WR-V-35484-0440.01
		testStepInfo("WR-V-35484-0440.01");
		administration.verifyTabMayPresent("Login ID Relation");
		//WR-V-35484-0440.03
		testStepInfo("WR-V-35484-0440.03");
		administration.verifyExportLicenseGridContainingData("Login ID","Login Id",exportLoginId , "loginIdExportRelListGridContainer", "loginIdQuery");
		
		//WR-V-35484-0440.04
		testStepInfo("WR-V-35484-0440.04");
		administration.verifyExportLicenseGridContainingDatas("Login ID","First Name",exportLoginId , "loginIdExportRelListGridContainer", "loginIdQuery");
		
		//WR-V-35484-0440.05
		testStepInfo("WR-V-35484-0440.05");
		administration.verifyExportLicenseGridContainingDatas("Login ID","Last Name",exportLoginId , "loginIdExportRelListGridContainer", "loginIdQuery");
		
		
		//WR-V-35484-0440.02
		testStepInfo("WR-V-35484-0440.02");
		administration.verifyGridMayPresent("loginIdExportRelListGridContainer");
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", exportLoginId);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","pageContent");
		
		//WR-V-35484-0440.10
		testStepInfo("WR-V-35484-0440.10");
		administration.isInsertMultipleButtonPresentinGridHeader("loginIdExportRelListGridContainer");
		//WR-V-35484-0440.06
		testStepInfo("WR-V-35484-0440.06");
		administration.verifyExportLicenseGridContainingCheckboxisDefaultValue("Permission", "true", exportLoginId, "loginIdExportRelListGridContainer");
		
		//WR-V-35484-0440.07
		testStepInfo("WR-V-35484-0440.07");
		administration.verifyLoginIdRelationGridDataWithExportLicensePage("Login ID","Revision",exportLoginId , "loginIdExportRelListGridContainer","gridListContainer" );
		
		//WR-V-35484-0440.08
		testStepInfo("WR-V-35484-0440.08");
		administration.verifyLoginIdRelationGridDataWithExportLicensePage("Login ID","Date Revised",exportLoginId ,"loginIdExportRelListGridContainer","gridListContainer");
		
		//WR-V-35484-0440.09
		testStepInfo("WR-V-35484-0440.09");
		administration.verifyLoginIdRelationGridDataWithExportLicensePage("Login ID","Revised By",exportLoginId , "loginIdExportRelListGridContainer","gridListContainer");
		
		//WR-V-35484-0440.15
		testStepInfo("WR-V-35484-0440.15");
		administration.clickOnExistingGridColumns("Login ID", exportLoginId, "loginIdExportRelListGridContainer");
		waitTime(2);
		administration.insertOrDeleteButton("minus");
		administration.verifyPopUp("Yes","Do you want to Delete the Record?");
		clickOnConfigurationButton("Save","pageContent");
		
		//WR-V-35484-0440.16
		testStepInfo("WR-V-35484-0440.16");
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", exportLoginId);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		waitTime(2);
		administration.clickOnExistingGridColumns("Login ID", exportLoginId, "loginIdExportRelListGridContainer");
		administration.insertOrDeleteButton("minus");
		administration.verifyPopUp("Yes","Do you want to Delete the Record?");
		
		//WR-V-35484-0440.17
		testStepInfo("WR-V-35484-0440.17");
		administration.verifyHeaderButtoninEditMode("Save");
		administration.verifyHeaderButtoninEditMode("Cancel");
		
		//WR-V-35484-0440.18
		testStepInfo("WR-V-35484-0440.18");
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Login ID",loginId);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Cancel","pageContent");
		clickOnConfigurationButton("Save","pageContent");
		administration.verifyTableIsEmpty("loginIdExportRelListGridContainer");
		
		//WR-V-35484-0440.19
		testStepInfo("WR-V-35484-0440.19");
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", exportLoginId);
		clickOnButton("Query");
		clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
		clickOnConfigurationButton("Save","pageContent");
		administration.verifyDataAddedInGrid("Login ID", exportLoginId,"loginIdExportRelListGridContainer" );
		
		//WR-V-35484-0440.20
		testStepInfo("WR-V-35484-0440.20");
		int revisionNoBeforeClickApply=administration.verifyRevisionNoInLoginIdRelationTab("Revision",exportLoginId,"loginIdExportRelListGridContainer" );
		administration.clickOnExistingGridColumns("Login ID", exportLoginId, "loginIdExportRelListGridContainer");
		clickOnConfigurationButton("Delete", "print-view-container");
		administration.clickonPopupButton("Do you want to Delete the Record?", "Yes");
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", exportLoginId);
		clickOnButton("Query");
		clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
		clickOnConfigurationButton("Save","pageContent");
		int revisionNoAfterClickApply =administration.verifyRevisionNoInLoginIdRelationTab("Revision",exportLoginId,"loginIdExportRelListGridContainer" );
		administration.verifyRevisionIncrement(revisionNoBeforeClickApply,revisionNoAfterClickApply);
		
		//WR-V-35484-0440.12
		testStepInfo("WR-V-35484-0440.12");
		administration.clickOnExistingGridColumns("Login ID", exportLoginId, "loginIdExportRelListGridContainer");
		administration.deleteExistingRowFromGrid("Login ID", "print-view-container", "Delete","Do you want to Delete the Record?", "Yes");
		clickOnConfigurationButton("Save","pageContent");
		administration.clickonGridButton("pageContent","Insert Multiple");
		clickOnButton("Query");
		administration.selectMultipleFindFormdata("loginIdListGridContainer","Login Id","admin,indium","findLoginIdQueryResult");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		clickOnConfigurationButton("Save","pageContent");
		
		//WR-V-35484-0440.11  
		testStepInfo("WR-V-35484-0440.11 ");
		administration.deleteExistingRowFromGrid("Login ID", "print-view-container", "Delete","Do you want to Delete the Record?", "Yes");
		administration.clickonGridButton("pageContent","Insert Multiple");
		administration.verifyPopUpWindow(popupHeaderName);
		accessControl.enterQueryDetailsofProjectAccess("Login ID", exportLoginId);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Cancel");
		
		
	
	if(accessControl.testFailure || administration.testFailure) {
			this.testFailure = true;
		}

	}

	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}
