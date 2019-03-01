package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQ_935 extends ApplicationKeywords {
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;
	NC_Type_Setup nc_Type_Setup;
	SupplierManagement supplierManagement;
	public SM_REQ_935(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	public void sM_REQ_935() {
		
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		nc_Type_Setup = new NC_Type_Setup(obj);
		supplierManagement = new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonconformance.clickOnNonConformanceExistingRow("NC Type", "VR", "NcTypeSelect");
		nc_Type_Setup.typeInputLabel("NC Summary", "CriticalView", "Automation Test");
		nc_Type_Setup.typeInputLabel("PO Number", "CriticalView", "18520");
		nc_Type_Setup.typeInputLabel("Drawing Number", "StandardView", "123");
		nc_Type_Setup.typeInputLabel("Lot", "QuantityView", "1");
		nc_Type_Setup.typeInputLabel("Nonconforming", "QuantityView", "2");//Work Order
		nc_Type_Setup.typeInputLabel("Work Order", "QuantityView", "05.01.1.2");//ncPageContainer
		clickOnConfigurationButton("Save", "ncPageContainer");
		nonconformance.selectAlertPopUp("tracebility", "Save");		
		supplierManagement.navigatedTabCheckv2("Discrepancy");
		nc_Type_Setup.typeInputLabel("Quantity", "GeneralView", "1");
		nonconformance.insertOrDeleteButton("plus");
		nc_Type_Setup.verifyinputFieldData("Letter", "GeneralView", "A");
		nonconformance.insertOrDeleteButton("plus");
		nc_Type_Setup.verifyinputFieldData("Letter", "GeneralView", "B");
		nonconformance.insertOrDeleteButton("backward");
		nc_Type_Setup.verifyinputFieldData("Letter", "GeneralView", "A");
		

		
	
		if (obj.testFailure ||accessControl.testFailure || nonconformance.testFailure || supplierManagement.testFailure) {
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
