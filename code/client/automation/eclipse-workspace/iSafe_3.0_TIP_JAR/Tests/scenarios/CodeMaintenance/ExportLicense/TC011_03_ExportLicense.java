package scenarios.CodeMaintenance.ExportLicense;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC011_03_ExportLicense extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC011_03_ExportLicense(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	

	public void exportLicense_ExportLicense()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String comments = retrieve("Comments");
		String partNumber=retrieve("PartNumber");
		String countryCode=retrieve("CountryCode");
		String exportLicense = retrieve("ExportLicense");
		String popupHeaderName=retrieve("popupHeaderName");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Export License");
		//WR-V-35484-0420.01
		testStepInfo("WR-V-35484-0420.01");
		administration.verifyTabMayPresent("Export License");
		//WR-V-35484-0420.02
		testStepInfo("WR-V-35484-0420.02");
		administration.clickOnTabs("Query");
		administration.enterDatainInputBox("Export License",exportLicense,"reporting");
		clickOnButton("Ok");
		administration.clickOnExistingColumn("gridListContainer","Export License",exportLicense);
		administration.doubleClickOnElement("Export License",exportLicense);
		administration.verifyExportLicenseTabisDisplayed("reporting","Export License");
		//WR-V-35484-0420.03
		testStepInfo("WR-V-35484-0420.03");
		administration.verifyTextboxFieldData("gridListContainer","Export License");
		//WR-V-35484-0420.04
		testStepInfo("WR-V-35484-0420.04");
		administration.verifyTextboxFieldData("gridListContainer","Description");
		//WR-V-35484-0420.05
		testStepInfo("WR-V-35484-0420.05");
		administration.verifyTextboxFieldData("gridListContainer","Issuing Agency");
		//WR-V-35484-0420.06
		testStepInfo("WR-V-35484-0420.06");
		administration.verifyTextboxFieldData("gridListContainer","Destination Country");
		//WR-V-35484-0420.07
		testStepInfo("WR-V-35484-0420.07");
		administration.verifyDateTextboxFieldLabels("gridListContainer","Date Prepared");
		//WR-V-35484-0420.08
		testStepInfo("WR-V-35484-0420.08");
		administration.verifyDateTextboxFieldLabels("gridListContainer","License Valid Until");
		
		//WR-V-35484-0420.10
		testStepInfo("WR-V-35484-0420.10");
		administration.verifyTextboxFieldData("gridListContainer","PM/DDTC Applicant/Registrant Code");
		//WR-V-35484-0420.11
		testStepInfo("WR-V-35484-0420.11");
		administration.verifyTextboxFieldData("gridListContainer","Business Unit");

		//WR-V-35484-0420.12
		testStepInfo("WR-V-35484-0420.12");
		accessControl.verifyConfigurationButtonisPresent("Audit Trail");
		//WR-V-35484-0420.13
		testStepInfo("WR-V-35484-0420.13");
		administration.verifyTextboxFieldData("gridListContainer","Revision");
 	    //WR-V-35484-0420.14
		testStepInfo("WR-V-35484-0420.14");
		administration.verifyDateTextboxFieldLabels("gridListContainer","Date Revised");
		//WR-V-35484-0420.15
		testStepInfo("WR-V-35484-0420.15");
		administration.verifyTextboxFieldData("gridListContainer","Revised By");
		administration.scrollDown("Audit Trail");

		//WR-V-35484-0420.09
		testStepInfo("WR-V-35484-0420.09");
		administration.verifyLicenseTypeRadioGroup("Permanent Export");
		administration.verifyLicenseTypeRadioGroup("Temporary Export");
		administration.verifyLicenseTypeRadioGroup("Temporary Import");
	
		//WR-V-35484-0420.33
		testStepInfo("WR-V-35484-0420.33");
		administration.enterDatainInputBox("Export License","AUTOMATION","reporting");
		clickOnConfigurationButton("Save","pageContent");
		administration.verifyModifyData("Export License", "Save", "AUTOMATION");
				
		testStepInfo("WR-V-35484-0420.32");
		administration.clickOnTabs("Export License");
		administration.enterDatainInputBox("Export License","Sample","reporting");
		clickOnConfigurationButton("Cancel","pageContent");
		administration.verifyModifyData("Export License", "Cancel", exportLicense);
		
		/*//WR-V-35484-0420.34
		testStepInfo("WR-V-35484-0420.34");
		//clickOnButton("Audit Trail");
		administration.verifyRevisionNo("Revision","Save","pageContent","Ok","auditTrailExportLicense","Audit Trail","AUTOMATION1");
				
		//WR-V-35484-0420.18
		testStepInfo("WR-V-35484-0420.18");
		administration.clickOnAuditButton("Audit Trail");
		administration.verifyBeforeStatus("Export License","Save","AUTOMATION", exportLicense,"Ok","auditTrailExportLicense","Audit Trail");
		administration.enterDatainInputBox("Export License",exportLicense,"reporting");
		clickOnConfigurationButton("Save","pageContent");
		
		//WR-V-35484-0420.17
		testStepInfo("WR-V-35484-0420.17");
		administration.clickOnAuditButton("Audit Trail");
		administration.verifyCodeMaintainanceTabMayPresent("Export License","auditTrailExportLicense");
		//WR-V-35484-0420.19
		testStepInfo("WR-V-35484-0420.19");
		administration.verifyCodeMaintainanceTabMayPresent("Part Number Relation","auditTrailExportLicense");
		//WR-V-35484-0420.21
		testStepInfo("WR-V-35484-0420.21");
		administration.verifyCodeMaintainanceTabMayPresent("Login ID Relation","auditTrailExportLicense");
		//WR-V-35484-0420.23
		testStepInfo("WR-V-35484-0420.23");
		administration.verifyCodeMaintainanceTabMayPresent("Country Code Relation","auditTrailExportLicense");
		//administration.clickOnOkButton();
		administration.clickOnpopupOkButton("Ok","auditTrailExportLicense");
		
		//WR-V-35484-0420.31
		testStepInfo("WR-V-35484-0420.31");
		administration.enterDatainInputBox("Export License","AUTOMATION1","reporting");
		administration.verifyHeaderButtoninEditMode("Save");
		administration.verifyHeaderButtoninEditMode("Cancel");
		
		
		//WR-V-35484-0420.26
		testStepInfo("WR-V-35484-0420.26");
		administration.enterDatainCommentInputBox("Comments",comments);
		clickOnConfigurationButton("Save","pageContent");
		//clickOnButton("Audit Trail");
		administration.verifyCommentBox("resultInstructionsContainer",comments);
		
		//WR-V-35484-0420.20//No data avaliable
		testStepInfo("WR-V-35484-0420.20");
		clickOnTab("Part Number Relation");
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Part Number",partNumber);
		clickOnButton("QUERY");
		//administration.selectMultipleFromFindForm("findPartNumberQueryResult","Login Id",partNumber,"findPartNumberQueryResult");
		administration.clickOnpopupOkButton("OK","findPartNumberRelationQueryResult");
		clickOnConfigurationButton("Save","pageContent");
		clickOnTab("Export License");
		clickOnButton("Audit Trail");
	    administration.clickOnTabs("Part Number Relation");
		administration.verifyBeforeStatusInPartNumber("Upper Part Number","Save","pageContent", "F50020","Ok","auditTrailExportLicense","Audit Trail");
		
		//WR-V-35484-0420.24
		testStepInfo("WR-V-35484-0420.24");
		clickOnTab("Country Code Relation");
		//administration.clickonGridButton("pageContent","Delete");
		administration.deleteExistingGridRowFromCountryCodeTab("Country Code", "countryCodeExportRelListGridContainer", "Delete", "Do you want to Delete the Record?", "Yes");
		administration.clickonGridButton("pageContent","Insert Multiple");
		accessControl.enterQueryDetailsofProjectAccess("Country Code",countryCode);
		clickOnButton("Query");
		administration.clickOnpopupOkButton("Ok","findCountryCodeQueryResult");
		//administration.clickOnpopupOkButton("OK","countryCodeRelWarningMess");
		clickOnConfigurationButton("Save","pageContent");
		clickOnTab("Export License");
		clickOnButton("Audit Trail");
		administration.verifyBeforeStatusInCountryCode("Country Code","Save","pageContent", "CAN","Ok","auditCountryCodeRelationListGridContainer","Audit Trail");
		
		//WR-V-35484-0420.27
		testStepInfo("WR-V-35484-0420.27");
		administration.uploadAttachments("Insert File", "Ok", "Yes");
		administration.verifyFileMayInsert("Automation Test");
		
		//WR-V-35484-0420.28
		testStepInfo("WR-V-35484-0420.28");
		administration.deleteAttachment("Remove Attachment", "Ok", "Yes");
		administration.verifyFileMayDelete("Automation Test");
		
		//WR-V-35484-0420.29
		testStepInfo("WR-V-35484-0420.29");
		clickOnConfigurationButton("New","pageContent");
		administration.enterDatainInputBox("Export License","Test","reporting");
		clickOnConfigurationButton("Cancel","pageContent");
		clickOnConfigurationButton("New","pageContent");
		administration.enterDatainInputBox("Export License","Test","reporting");
		clickOnConfigurationButton("Save","pageContent");
		
		//WR-V-35484-0420.30
		testStepInfo("WR-V-35484-0420.30");
		administration.enterDatainInputBox("Export License","Test1","reporting");
		clickOnConfigurationButton("Save","pageContent");
		administration.enterDatainInputBox("Export License","Test","reporting");
		clickOnConfigurationButton("Cancel","pageContent");
		clickOnConfigurationButton("Save","pageContent");
		
		//WR-V-35484-0420.16 need to script
		testStepInfo("WR-V-35484-0420.16");
		clickOnButton("Audit Trail");
		administration.verifyPopUpWindow(popupHeaderName);
		administration.clickOnpopupOkButton("Ok","auditTrailExportLicense");
*/	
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
