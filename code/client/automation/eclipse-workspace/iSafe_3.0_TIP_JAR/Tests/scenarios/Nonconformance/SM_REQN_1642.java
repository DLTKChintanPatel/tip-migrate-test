package scenarios.Nonconformance;

import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.SupplierManagement;


public class SM_REQN_1642 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	SupplierManagement sManagement;
	
	public SM_REQN_1642(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void sM_REQN_1642() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		sManagement = new SupplierManagement(obj);
		login("presup1", "presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","VR","ncTypeListGridContainer");
		ncSetup.typeInputLabel("NC Summary", "CriticalView", "Automation Test");
		ncSetup.clickOnTripleDot("Work Order");
		clickOnConfigurationButton("Query", "findWorkOrderQuery");
		ncSetup.clickOnfirstRowinFindForm("findWorkOrderQueryResult",1);
		accessControl.clickOnOkButtonForFindProject("findWorkOrderQueryResult", "OK");
		ncSetup.clickOnTripleDot("PO Number");
		ncSetup.enterFindForminputData("findPoNumberQuery","PO Number", "%");
		ncSetup.enterFindForminputData("findPoNumberQuery","Part Number", "%");
		clickOnConfigurationButton("Query", "poNumberQuery");
		ncSetup.clickOnfirstRowinFindForm("findPoNumberQueryResult",1);
		accessControl.clickOnOkButtonForFindProject("findPoNumberQueryResult", "Ok");
		ncSetup.typeInputLabel("Drawing Number", "StandardView", "123");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		ncSetup.typeInputLabel("Nonconforming", "QuantityView", "2");
		ncSetup.typeInputLabel("Work Order", "CriticalView", "05.01.1.2");
		clickOnConfigurationButton("Save", "ncPageContainer");
		nonConformance.selectAlertPopUp("tracebility", "Save");
		sManagement.navigatedTabCheckv2("Discrepancy");
		ncSetup.labelDropdownSelection("Process Code", "GeneralView", 1);
		ncSetup.labelDropdownSelection("Cause Code", "GeneralView", 1);
		ncSetup.labelDropdownSelection("Predisposition", "GeneralView", 1);
		ncSetup.typeInputLabel("Quantity", "GeneralView", "1");
		ncSetup.typeInputLabel("Nonconformance Description", "StandardView", "Automation Testing");	
		clickOnConfigurationButton("Save", "pageContent");
		clickOnButton("Process");
		nonConformance.getTextNc("SPR");
		String existingFieldValue = ncSetup.existingFieldValue("Nonconformance Description", "StandardView");
		ncSetup.verifyUserCanAllowEditinSPR("Nonconformance Description", "StandardView", "Automation", existingFieldValue);
		
		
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
