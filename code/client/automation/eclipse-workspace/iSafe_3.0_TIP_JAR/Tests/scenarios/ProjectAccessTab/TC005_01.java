package scenarios.ProjectAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC005_01 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC005_01(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void ProjectAccessTab()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String projectFieldName = retrieve("ProjectFieldName");
		String contractFieldName = retrieve("ContractFieldName");
		String projectFieldValue = retrieve("ProjectFieldValue");
		String contactFieldValue = retrieve("ContactFieldValue");
		
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		
		
		clickOnTab("Project Access");	
		accessControl.clickonConfigurationButton("reporting","New");
		accessControl.enterQueryDetailsofProjectAccess(projectFieldName,projectFieldValue);
		accessControl.enterQueryDetailsofProjectAccess(contractFieldName,contactFieldValue);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("findProjectQueryResult","Ok");
		accessControl.clickonConfigurationButton("pageContent","Save");
		accessControl.validateColumnDetails(contractFieldName, contactFieldValue);
		accessControl.verifyLoginDetailsforRevisebByField(loginId, "Revised By", "ex12");
		accessControl.validateDateRevised("Date Revised", "P2-DYNAMIC ENGINES-BILL.1.0");
		accessControl.verifyGridConfigurationFieldLabels("Revised By");
		accessControl.verifyGridConfigurationFieldLabels("Date Revised");
		accessControl.verifyGridConfigurationFieldLabels("Site Code");
		accessControl.verifyGridConfigurationFieldLabels("Project");
		accessControl.verifyGridConfigurationFieldLabels("Contract");
		accessControl.verifyGridConfigurationFieldLabels("Priority");
		accessControl.verifyConfigurationButtons("Audit Trail");
		accessControl.verifyConfigurationButtons("All Business Units");
		accessControl.clickonConfigurationButton("reporting","Delete");
		accessControl.selectFromSettingsDropDown("A");
		accessControl.selectFromSettingsDropDown("D");
		accessControl.ProjectAccessdropdownvalueAbbrevation("A = Allow Access To Only These Projects");
		accessControl.ProjectAccessdropdownvalueAbbrevation("D = Deny Access To These Projects");
		
		if(accessControl.testFailure) {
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
