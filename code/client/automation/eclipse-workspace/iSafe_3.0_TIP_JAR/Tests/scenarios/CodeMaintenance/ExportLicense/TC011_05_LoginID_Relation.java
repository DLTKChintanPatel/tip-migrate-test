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

		administration.deleteExistingGridRow("Login ID", "loginIdExportRelListGridContainer", "Delete", "Do you want to Delete the Record?", "Yes");
		//WR-V-35484-0440.01
		administration.verifyTabMayPresent("Login ID Relation");
		
		//WR-V-35484-0440.02
		/*administration.verifyGridMayPresent("loginIdExportRelListGridContainer");
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", loginId);
		clickOnButton("QUERY");
		
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		
		accessControl.clickonConfigurationButton("pageContent","Save");*/
	
		
		//administration.clickonGridButton("pageContent","Insert Multiple");
		//WR-V-35484-0440.03
		administration.verifyExportLicenseGridContainingData("Login ID","Login Id",exportLoginId , "loginIdExportRelListGridContainer", "loginIdQuery");
		//WR-V-35484-0440.04
		/*administration.verifyExportLicenseGridContainingData("First Name","First Name",exportLoginId , "loginIdExportRelListGridContainer", "loginIdQuery");
		//WR-V-35484-0440.05
		administration.verifyExportLicenseGridContainingData("Last Name","Last Name",exportLoginId , "loginIdExportRelListGridContainer", "loginIdQuery");

		//WR-V-35484-0440.10
		administration.isInsertMultipleButtonPresentinGridHeader("loginIdExportRelListGridContainer");
		//WR-V-35484-0440.06
		administration.verifyExportLicenseGridContainingCheckboxisDefaultValue("Permission", "true", exportLoginId, "loginIdExportRelListGridContainer");
		//WR-V-35484-0440.07
		administration.verifyExportLicenseGridContainDataWithLoginIdRelation("Revision","Revision",exportLoginId , "loginIdExportRelListGridContainer","auditExportLicenseGridContainer" );
		//WR-V-35484-0440.08
		administration.verifyExportLicenseGridContainDataWithLoginIdRelation("Date Revised","Date Revised",exportLoginId ,"loginIdExportRelListGridContainer","auditExportLicenseGridContainer" );
		//WR-V-35484-0440.09
		administration.verifyExportLicenseGridContainDataWithLoginIdRelation("Revised By","Revised By",exportLoginId , "loginIdExportRelListGridContainer","auditExportLicenseGridContainer");
		//WR-V-35484-0440.15
		administration.clickOnExistingColumn("Login ID");
		accessControl.clickonConfigurationButton("print-view-container", "Delete");
		administration.clickonDeletePopupButton("Delete Record","Yes");

		//WR-V-35484-0440.16
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", exportLoginId);
		clickOnButton("QUERY");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		administration.clickOnExistingColumn("Login ID");
		accessControl.clickonConfigurationButton("print-view-container", "Delete");
		administration.clickonDeletePopupButton("Delete Record","Yes");
		//WR-V-35484-0440.17
		administration.verifyButtonIsEnabled("pageContent", "New");
		administration.verifyButtonIsEnabled("pageContent", "Delete");
		//WR-V-35484-0440.18
		administration.deleteExistingGridRow("Login ID", "print-view-container", "Delete", "Do you want to Delete the Record?", "Yes");
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", exportLoginId);
		clickOnButton("QUERY");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("pageContent","Cancel");
		administration.verifyTableIsEmpty("loginIdExportRelListGridContainer");
		//administration.verifyTableDoesNotContain("Login ID", exportLoginId,"loginIdExportRelListGridContainer" );
		//WR-V-35484-0440.19
		administration.deleteExistingGridRow("Login ID", "print-view-container", "Delete", "Do you want to Delete the Record?", "Yes");
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", exportLoginId);
		clickOnButton("QUERY");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("pageContent","Save");
		administration.verifyTableContains("Login ID", exportLoginId,"loginIdExportRelListGridContainer" );
		//WR-V-35484-0440.20
		int revisionNoBeforeClickApply=administration.verifyRevisionNoInLoginIdRelationTab("Revision",exportLoginId,"loginIdExportRelListGridContainer" );
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", exportLoginId);
		clickOnButton("QUERY");
		accessControl.clickOnOkButtonForFindProject("loginIdQuery","Ok");
		accessControl.clickonConfigurationButton("pageContent","Save");
		int revisionNoAfterClickApply =administration.verifyRevisionNoInLoginIdRelationTab("Revision",exportLoginId,"loginIdExportRelListGridContainer" );
		administration.verifyRevisionIncrement(revisionNoBeforeClickApply,revisionNoAfterClickApply);
		
		//WR-V-35484-0440.12
		administration.deleteExistingGridRow("Login ID", "print-view-container", "Delete", "Do you want to Delete the Record?", "Yes");
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Login ID", exportLoginId);
		clickOnButton("QUERY");
		administration.selectMultipleFromFindForm("findLoginIdQueryResult","Login Id",multipleLoginId,"findLoginIdQueryResult");
		clickOnButton("OK");*/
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
