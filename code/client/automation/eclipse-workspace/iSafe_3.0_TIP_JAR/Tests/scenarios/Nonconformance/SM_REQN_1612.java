package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.PartStatus;
import pages.SupplierManagementModule.SupplierManagement;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_1612 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	public SM_REQN_1612(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQN_1612() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonConformance =new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		//String suppilerQuery  = retrieve("SuppilerQuery");
		String dropdown1  = retrieve("Dropdown1");
		String dropdown2  = retrieve("Dropdown2");
		String ncType = retrieve("NCType");
		String ncNumber = retrieve("NCnumber");
		String summaryValue = retrieve("SummaryValue");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.insertOrDeleteButton("plus");
		nonConformance.clickOnNonconformanceExistingRow("NC Type", ncType, "NcTypeSelect");
		nonConformance.clickOnNcPopupOkButton();
		nonConformance.selectNonConformanceCategory(dropdown1);
		nonConformance.selectNonConformanceCategorySearchOptions(dropdown2);
		waitTime(5);
		clickOnButton("Find");
		nonConformance.clickOnNonconformanceExistingRow("Supplier", ncNumber, "ncListGrid");
		clickOnTab("Identification");
		nonConformance.typeInSummaryBox("ncSummary",summaryValue);
		clickOnConfigurationButton("Save", "ncPageContainer");
		clickOnTab("List");

		
		
		

		
		
		
		if (accessControl.testFailure || obj.testFailure || nonConformance.testFailure) {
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