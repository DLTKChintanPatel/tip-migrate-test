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
		String loginId = getConfigProperty("UserName");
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
		clickOnButton("Mass Update");
		
		accessControl.verifyIfCheckBoxIsDisplayedForOption(viewingScreen);
		accessControl.verifyIfCheckBoxIsDisplayedForOption(printingReport);
		
		clickOnDots("Department Number");
		clickOnConfigurationButton("Query", "departmentQuery");
		departmentNumber = getGridColumnValue("departmentListGridContainer","Department Number");
		clickOnConfigurationButton("Ok", "findDepartmentQueryResult");
		clickOnConfigurationButton("Ok", "loginIdMassUpdateModal");
		assertEquals(getGridColumnValue("accessControlLoginIdListGridContainer","Department Number"),departmentNumber,"Department Number is not saved");

		clickOnButton("Mass Update");
		clickOnDots("Supervisor");
		accessControl.setValueInFindLoginIDPopup("Login Id", getConfigProperty("secondUsername"));
		clickOnConfigurationButton("Query", "loginIdQuery");
		clickOnConfigurationButton("Ok", "loginIdQuery");
		clickOnConfigurationButton("Ok", "loginIdMassUpdateModal");
		assertEquals(getGridColumnValue("accessControlLoginIdListGridContainer","Supervisor"),getConfigProperty("secondUsername"),"Supervisor is not saved");

		if(accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}
