package scenarios.QueryTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC002_03 extends ApplicationKeywords {
	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;

	public TC002_03(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void fillAndValidateQueryDetails() {
		try {
			accessControl = new AccessControl(obj);

			//String input = retrieve("InputData");

			//WR-V-35484-0002.21
			testStepInfo("WR-V-35484-0002.21");
			accessControl.QueryinLoginIdPage("Personnel Id");
			accessControl.clickQueryInFindPage("findPersonnelQuery","Query");
			accessControl.clickonDepartmentQueryCancel();	
			
			//WR-V-35484-0002.22
			testStepInfo("WR-V-35484-0002.22");
			accessControl.QueryinLoginIdPage("Department Number");
			accessControl.clickQueryInFindPage("findDepartmentQuery","Query");
			accessControl.clickonDepartmentQueryCancel();
			//accessControl.fillAndValidateQueryForm("Department Number", dataRowNo);

			//WR-V-35484-0002.28
			testStepInfo("WR-V-35484-0002.28");
			accessControl.QueryinLoginIdPage("Supplier");
			accessControl.clickQuerySupplierInFindPage("Query");
			accessControl.clickonSupplierQueryCancel();
			
			//WR-V-35484-0002.23
			testStepInfo("WR-V-35484-0002.23");
			accessControl.QueryinLoginIdPage("Security Group");
			accessControl.clickQueryInFindPage("findSecurityGroupQuery","Query");
			accessControl.clickonSecurityQueryCancel();
			
			
			//WR-V-35484-0002.24
			testStepInfo("WR-V-35484-0002.24");
			accessControl.QueryinLoginIdPage("Country Code");
			accessControl.clickQueryInFindPage("findCountryCodeQuery", "Query");
			accessControl.clickonCountryQueryCancel();
			
			//WR-V-35484-0002.30
			testStepInfo("WR-V-35484-0002.30");
			accessControl.QueryinLoginIdPage("Project");
			accessControl.clickQueryInFindPage("findProjectQuery", "Query");
			accessControl.clickonProjectQueryCancel();
		
			//WR-V-35484-0002.29
			testStepInfo("WR-V-35484-0002.29");
			accessControl.QueryinLoginIdPage("Restrict Access to Customer");
			accessControl.clickQueryInFindCustomerPage("customer find form");
			accessControl.clickonProjectQueryCancel();

		} catch (Exception e) {
			testStepFailed("Verify active status query results case failed. ERROR :" + e.getClass());
			e.printStackTrace();
		}
		if (login_logout.testFailure || accessControl.testFailure) {
			this.testFailure = true;
		}

	}
	public void login() {
		try {
			login_logout = new Login_Logout(obj);
			accessControl = new AccessControl(obj);
			
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login ID");
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}
