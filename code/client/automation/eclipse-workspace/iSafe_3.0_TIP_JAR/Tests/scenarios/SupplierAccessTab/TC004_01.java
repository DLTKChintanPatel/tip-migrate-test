package scenarios.SupplierAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC004_01 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC004_01(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void supplierAccessTab()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String suppilerFieldValue1 = retrieve("SuppilerFieldValue1");
		String suppilerFieldValue2 = retrieve("SuppilerFieldValue2");
		String sitecode1 = retrieve("Sitecode1"); 
		String sitecode2 = retrieve("Sitecode2"); 

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnTab("Supplier Access");
		
	

		//WR-V-35484-0006.01
		testStepInfo("WR-V-35484-0006.01");
		accessControl.verifyGridConfigurationFieldLabels("Default");
		
		//WR-V-35484-0006.02
		testStepInfo("WR-V-35484-0006.02");
		accessControl.verifyGridConfigurationFieldLabels("Supplier");
		
		//WR-V-35484-0006.03
		testStepInfo("WR-V-35484-0006.03");
		accessControl.verifyGridConfigurationFieldLabels("Supplier Name");
		
		//WR-V-35484-0006.04
		testStepInfo("WR-V-35484-0006.04");
		accessControl.verifyGridConfigurationFieldLabels("Site Code");
		
		//WR-V-35484-0006.05
		testStepInfo("WR-V-35484-0006.05");
		accessControl.verifyGridConfigurationFieldLabels("Revised By");
		
		//WR-V-35484-0006.06
		testStepInfo("WR-V-35484-0006.06");
		accessControl.verifyGridConfigurationFieldLabels("Date Revised");
			
		//WR-V-35484-0006.09
		testStepInfo("WR-V-35484-0006.09");
		clickOnConfigurationButton("New","reporting");
		accessControl.enterQueryDetailsofProjectAccess("Supplier",suppilerFieldValue1);
		accessControl.enterQueryDetailsofProjectAccess("Site Code",sitecode1);
		clickOnButton("QUERY");
		accessControl.clickOnOkButtonForFindProject("findSupplierQueryResult","Ok");
		clickOnConfigurationButton("Save","pageContent");
		
		
		//WR-V-35484-0006.15
		testStepInfo("WR-V-35484-0006.15");
		clickOnConfigurationButton("New","reporting");
		accessControl.enterQueryDetailsofProjectAccess("Supplier",suppilerFieldValue2);
		accessControl.enterQueryDetailsofProjectAccess("Site Code",sitecode2);
		clickOnButton("QUERY");
		accessControl.clickOnProcessExistingGridColumn("Site Code",sitecode2 , "supplierListGridContainer");
		accessControl.clickOnOkButtonForFindProject("findSupplierQueryResult","Ok");
		accessControl.verifyGridContainingCheckboxisDefaultValue(sitecode2,"Default", "false");
		
		//WR-V-35484-0006.18
		testStepInfo("WR-V-35484-0006.18");
		accessControl.verifyConfigurationButtons("Audit Trail");
		
		//WR-V-35484-0006.20
		testStepInfo("WR-V-35484-0006.20");
		accessControl.verifyConfigurationButtons("All Business Units");

		
		testStepInfo("Delete existing table row");
		accessControl.deleteSuppilerExistingGridRow("reporting", "Delete");
		clickOnConfigurationButton("Save","pageContent");


	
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
