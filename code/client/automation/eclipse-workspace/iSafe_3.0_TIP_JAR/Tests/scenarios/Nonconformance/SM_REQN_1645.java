package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.SupplierManagementModule.SupplierManagement;
public class SM_REQN_1645 extends ApplicationKeywords{
 
	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonconformance;
	NC_Type_Setup nc_Type_Setup;
	SupplierManagement supplierManagement;
	public SM_REQN_1645(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void sM_REQN_1645() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		nc_Type_Setup = new NC_Type_Setup(obj);
		supplierManagement = new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String new_Btn = retrieve("New_Button");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnTab("Nonconformance");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonconformance.clickOnNonconformanceExistingRow("NC Type","VR","ncTypeListGridContainer");
		nc_Type_Setup.typeInputLabel("NC Summary", "CriticalView", "Automation Test");
		nc_Type_Setup.clickOnTripleDot("Work Order");
		clickOnConfigurationButton("Query", "findWorkOrderQuery");
		nc_Type_Setup.clickOnfirstRowinFindForm("findWorkOrderQueryResult",1);
		accessControl.clickOnOkButtonForFindProject("findWorkOrderQueryResult", "OK");
		nc_Type_Setup.clickOnTripleDot("PO Number");
		nc_Type_Setup.enterFindForminputData("findPoNumberQuery","PO Number", "%");
		nc_Type_Setup.enterFindForminputData("findPoNumberQuery","Part Number", "%");
		clickOnConfigurationButton("Query", "poNumberQuery");
		nc_Type_Setup.clickOnfirstRowinFindForm("findPoNumberQueryResult",1);
		accessControl.clickOnOkButtonForFindProject("findPoNumberQueryResult", "Ok");
		nc_Type_Setup.typeInputLabel("Drawing Number", "StandardView", "123");
		nc_Type_Setup.typeInputLabel("Lot", "QuantityView", "1");
		nc_Type_Setup.typeInputLabel("Nonconforming", "QuantityView", "2");
		nc_Type_Setup.typeInputLabel("Work Order", "CriticalView", "05.01.1.2");
		clickOnConfigurationButton("Save", "ncPageContainer");
		nonconformance.selectAlertPopUp("tracebility", "Save");
		supplierManagement.navigatedTabCheckv2("Discrepancy");
		nc_Type_Setup.labelDropdownSelection("Process Code", "GeneralView", 1);
		nc_Type_Setup.labelDropdownSelection("Cause Code", "GeneralView", 1);
		nc_Type_Setup.labelDropdownSelection("Predisposition", "GeneralView", 1);
		nc_Type_Setup.typeInputLabel("Quantity", "GeneralView", "1");
		nc_Type_Setup.typeInputLabel("Nonconformance Description", "StandardView", "Automation Testing");	
		clickOnConfigurationButton("Save", "pageContent");
		clickOnButton("Process");
		nonconformance.getTextNc("SPR");
		clickOnButton("Process");
		nonconformance.getTextNc("WCA");
		clickOnButton("Process");
		nonconformance.getTextNc("WPD");	
		
		
		
		
		
		if (login_logout.testFailure || accessControl.testFailure || nonconformance.testFailure || supplierManagement.testFailure) {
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
