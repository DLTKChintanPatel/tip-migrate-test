package scenarios.ListTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC003_03 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC003_03 (BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	public void queryFormAutoFill()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String departmentNumberFieldName = retrieve("DepartmentNumberFieldName");
		String departmentNumber = retrieve("DepartmentNumber");
		String viewingScreen=retrieve("ViewingScreen");
		String printingReport=retrieve("PrintingReport");
		//String departmentNumberLabelName=retrieve("DepartmentNumberLabel");
		String updatedDepartmentNumber=retrieve("UpdatedDepartmentNumber");
		String supervisorLabelName=retrieve("SupervisorLabelName");
		String updatedSupervisorName=retrieve("UpdatedSupervisorName");
		
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		accessControl.clickOnCheckbox();
		clickOnButton("Mass Update");
		
		accessControl.verifyIfCheckBoxIsDisplayedForOption(viewingScreen);
		accessControl.verifyIfCheckBoxIsDisplayedForOption(printingReport);
		
		accessControl.enterDataInto(departmentNumberFieldName,updatedDepartmentNumber);
		
		accessControl.clickOnOkbuttonForMassUpdate();
		
		clickOnTab("QUERY");
		clickOnButton("Clear");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		accessControl.enterQueryDetails(departmentNumberFieldName, departmentNumber);
		clickOnButton("Ok");
		
		//validate updated department number.
		
		clickOnButton("Mass Update");		
		accessControl.clickOnOptions(departmentNumberFieldName);
		//validate find department window
		accessControl.clickOnOkbuttonForMassUpdate();
		clickOnButton("Mass Update");		
		accessControl.enterDataInto(supervisorLabelName,updatedSupervisorName);		
		accessControl.clickOnOkbuttonForMassUpdate();
		
		clickOnTab("QUERY");
		clickOnButton("Clear");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		accessControl.enterQueryDetails(supervisorLabelName, updatedSupervisorName);
		clickOnButton("Ok");
		//validate updated supervisor name.
		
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
