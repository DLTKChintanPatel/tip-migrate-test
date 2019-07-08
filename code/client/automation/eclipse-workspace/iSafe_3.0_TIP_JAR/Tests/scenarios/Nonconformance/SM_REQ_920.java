package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQ_920  extends ApplicationKeywords{

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_920(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	public void sM_REQ_920() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonConformance = new Nonconformance(obj);
		ncSetup = new NC_Type_Setup(obj);
	
     
	
		
		login("presup1","presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");		
		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","VR","ncTypeListGridContainer");
		ncSetup.typeInputLabel("NC Summary", "CriticalView", "Test Demo");
		ncSetup.clickOnTripleDot("Work Order");
		clickOnConfigurationButton("Query", "findWorkOrderQuery");
		ncSetup.clickOnfirstRowinFindForm("findWorkOrderQueryResult");
		accessControl.clickOnOkButtonForFindProject("findWorkOrderQueryResult", "OK");

		ncSetup.clickOnTripleDot("PO Number");
		clickOnConfigurationButton("Query", "poNumberQuery");
		ncSetup.clickOnfirstRowinFindForm("poNumberListGridContainer");
		accessControl.clickOnOkButtonForFindProject("poNumberListGridContainer", "OK");

		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		ncSetup.typeInputLabel("Nonconforming", "QuantityView", "2");

		ncSetup.typeInputLabel("Drawing Number", "StandardView", "3");
		
		ncSetup.typeInputLabel("Drawing Revision", "StandardView", "2");
		
		ncSetup.typeInputLabel("Reference Document", "StandardView", "2");
		
		clickOnConfigurationButton("Save", "pageContent");
		nonConformance.selectAlertPopUp("tracebility", "Save");
		
		ncSetup.labelDropdownSelection("Defect Code", "GeneralView", 1);
		ncSetup.typeInputLabel("Quantity", "GeneralView", "1");
		ncSetup.labelDropdownSelection("Predisposition", "GeneralView", 1);
		ncSetup.labelDropdownSelection("Defect Location", "GeneralView", 1);
		ncSetup.labelDropdownSelection("Predisposition", "GeneralView", 1);
		ncSetup.labelDropdownSelection("Cause Code", "GeneralView", 1);
		clickOnConfigurationButton("Save", "pageContent");
		
		ncSetup.clickOnAddLetter();
		
		ncSetup.labelDropdownSelection("Defect Code", "GeneralView", 1);
		ncSetup.typeInputLabel("Quantity", "GeneralView", "1");
		ncSetup.labelDropdownSelection("Predisposition", "GeneralView", 1);
		ncSetup.labelDropdownSelection("Defect Location", "GeneralView", 1);
		ncSetup.labelDropdownSelection("Predisposition", "GeneralView", 1);
		ncSetup.labelDropdownSelection("Cause Code", "GeneralView", 1);
		clickOnConfigurationButton("Save", "pageContent");
		
		clickOnButton("Process");
		nonConformance.getTextNc("SPR");

		clickOnButton("Process");
		nonConformance.getTextNc("WCA");
		
		clickOnButton("Process");
		nonConformance.getTextNc("WCA");
		
		ncSetup.labelDropdownSelection("Cause Code", "GeneralView", 1);
		ncSetup.labelDropdownSelection("Corrective Action", "GeneralView", 1);
		
		clickOnConfigurationButton("Save", "pageContent");
		clickOnButton("Process");
		nonConformance.getTextNc("WPD");

		ncSetup.getTextFieldValue("Quantity", "GeneralView", "1");
		
		logout();
		

		
		
		if (login_logout.testFailure || accessControl.testFailure || nonConformance.testFailure) {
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

