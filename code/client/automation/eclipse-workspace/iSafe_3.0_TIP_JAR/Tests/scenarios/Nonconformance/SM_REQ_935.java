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
		String module_Name = retrieve("Module_Name");
		String new_Button = retrieve("New_Button");
		String nc_Type = retrieve("NC_Type");
		String nc_Type_headerName = retrieve("NC_Type_headerName");
		String nc_Summary_headerName = retrieve("NC_Summary_headerName");
		String po_Number_headerName = retrieve("PO_Number_headerName");
		String drawing_Number_headerName = retrieve("Drawing_Number_headerName");
		String lot_headerName = retrieve("Lot_headerName");
		String nonconforming_headerName = retrieve("Nonconforming_headerName");
		String work_Order_headerName = retrieve("Work_Order_headerName");
		String letter_fieldName = retrieve("Letter_fieldName");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab(module_Name);
		clickOnAccessControlTab(module_Name);
		clickOnConfigurationButton(new_Button, "ncPageContainer");
		nonconformance.clickOnNonConformanceExistingRow("NC Type", "VR", "NcTypeSelect");
		nc_Type_Setup.typeInputLabel("NC Summary", "CriticalView", "Automation Test");
		nc_Type_Setup.typeInputLabel("PO Number", "CriticalView", "18520");
		nc_Type_Setup.typeInputLabel("Drawing Number", "StandardView", "123");
		nc_Type_Setup.typeInputLabel("Lot", "QuantityView", "1");
		nc_Type_Setup.typeInputLabel("Nonconforming", "QuantityView", "2");//Work Order
		nc_Type_Setup.typeInputLabel("Work Order", "QuantityView", "05.01.1.2");//ncPageContainer
		clickOnConfigurationButton("Save", "pageContent");
		nonconformance.selectAlertPopUp("tracebility", "Save");		
		supplierManagement.navigatedTabCheckv2("Discrepancy");
		nc_Type_Setup.typeInputLabel("Quantity", "GeneralView", "1");
		nc_Type_Setup.typeInputLabel("Defect Quantity", "GeneralView", "1");
		nc_Type_Setup.labelDropdownSelection("Defect Code", "GeneralView", 1);
		nc_Type_Setup.labelDropdownSelection("Predisposition", "GeneralView", 1);
		nc_Type_Setup.labelDropdownSelection("Defect Location", "GeneralView", 1);
		nc_Type_Setup.labelDropdownSelection("Cause Code", "GeneralView", 1);
		nc_Type_Setup.labelDropdownSelection("Process Code", "GeneralView", 1);
		nc_Type_Setup.typeInputLabel("Nonconformance Description", "StandardView", "Testing");
		nc_Type_Setup.verifyinputFieldData("Letter", "GeneralView", "A");
		clickOnConfigurationButton("Save", "pageContent");
		nonconformance.insertOrDeleteButton("plus");
		nc_Type_Setup.typeInputLabel("Quantity", "GeneralView", "1");
		nc_Type_Setup.typeInputLabel("Defect Quantity", "GeneralView", "1");
		nc_Type_Setup.labelDropdownSelection("Defect Code", "GeneralView", 1);
		nc_Type_Setup.labelDropdownSelection("Predisposition", "GeneralView", 1);
		nc_Type_Setup.labelDropdownSelection("Defect Location", "GeneralView", 1);
		nc_Type_Setup.labelDropdownSelection("Cause Code", "GeneralView", 1);
		nc_Type_Setup.labelDropdownSelection("Process Code", "GeneralView", 1);
		nc_Type_Setup.typeInputLabel("Nonconformance Description", "StandardView", "Testing");
		nc_Type_Setup.verifyinputFieldData("Letter", "GeneralView", "B");
		clickOnConfigurationButton("Save", "pageContent");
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
