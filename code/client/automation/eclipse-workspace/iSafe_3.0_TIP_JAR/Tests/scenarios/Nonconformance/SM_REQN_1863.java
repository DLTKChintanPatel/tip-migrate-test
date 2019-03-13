package scenarios.Nonconformance;

import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.SupplierManagement;


public class SM_REQN_1863 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	SupplierManagement sManagement;
	
	public SM_REQN_1863(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void SM_REQN_1863() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		sManagement = new SupplierManagement(obj);
		
		login("presup1", "presup1");
		clickOnSideTab("Nonconformance");
		waitTime(3);
		clickOnAccessControlTab(" NC Type Setup ");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","VR","ncTypeListGridContainer");
//		nonConformance.clickOnNcTypeOkButton("Ok");
		//clickOnConfigurationButton("New", "pageContent");
		//double click Needed may be
		scrollToTop();
		clickOnTab("Code Usage");
		ncSetup.subTabCodeUsage("Code Usage");
		ncSetup.checkbeforeProcessingFollowingStatus("Cause Code","Use NC Type to Cause Code Relation");
		scrollToTop();
	//	scrollToTheElement("Save", "pageContent");
		
		clickOnConfigurationButton("Save", "pageContent");
		////
		clickOnSideTab("Nonconformance");
		waitTime(3);
		clickOnAccessControlTab(" NC Type Setup ");
		clickOnTab("Cause Code Relation");
// Have to check		clickOnConfigurationButton("New", "ncPageContainer");
 		int columnHeaderLocator  = nonConformance.getColumnIndex("Cause Code");
	    int rowSize = nonConformance.getRowSize("ncTypeCauseCodeRelationListGridContainer");
	    for(int i = 0;i<rowSize;i++)
	    {
		ncSetup.clickOnfirstRowinFindForm("ncTypeCauseCodeRelationListGridContainer");
		clickOnConfigurationButton("Delete", "pageContent");
		sManagement.deleteYesNov2("Delete Record");
	    }
		click("button", "Insert Multiple");
//		ncSetup.subTabCodeUsage("Insert Multiple");
		clickOnConfigurationButton("Query", "causeCodeQuery");
		sManagement.multiselectPartyStatus(2);
		accessControl.clickOnOkButtonForFindProject("findPoNumberQueryResult", "Ok");
		//int columnHeaderLocator  = nonConformance.getColumnIndex("Cause Code");
		
		
	/*	//
		clickOnSideTab("Nonconformance");
		waitTime(3);
		clickOnAccessControlTab(" Nonconformance ");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","VR","ncTypeListGridContainer");
		nonConformance.clickOnNcTypeOkButton("Ok");
		ncSetup.typeInputLabel("NC Summary", "CriticalView", "Automation Test");
		ncSetup.typeInputLabel("PO Number", "CriticalView", "18520");
		ncSetup.typeInputLabel("Drawing Number", "StandardView", "123");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		ncSetup.typeInputLabel("Nonconforming", "QuantityView", "2");
		ncSetup.typeInputLabel("Work Order", "CriticalView", "05.01.1.2");
		clickOnConfigurationButton("Save", "ncPageContainer");
		nonConformance.selectAlertPopUp("tracebility", "Save");
		sManagement.navigatedTabCheckv2("Discrepancy");
		*/
		
	
		
		//Mass Delete for Cause code
	     rowSize = nonConformance.getRowSize("ncTypeCauseCodeRelationListGridContainer");
	    for(int i = 0;i<rowSize;i++)
	    {
		ncSetup.clickOnfirstRowinFindForm("findPoNumberQueryResult");
		clickOnConfigurationButton("Delete", "pageContent");
		sManagement.deleteYesNo("Yes");
	    }
		
		
		////
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","VR","ncTypeListGridContainer");
		//ok needed
		
		
		

		if (accessControl.testFailure || setup.testFailure|| nonConformance.testFailure || obj.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}

	}

	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if (login_logout.testFailure) {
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
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}
