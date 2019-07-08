package scenarios.ListTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC003_01 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC003_01(BaseClass obj) 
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

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");


		//WR-V-35484-0003.01
		testStepInfo("WR-V-35484-0003.01");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnTab("Query");
		accessControl.verifyLoginIdInputFieldValue(loginIdFieldName, loginId);

		//WR-V-35484-0003.02
		testStepInfo("WR-V-35484-0003.02");
		clickOnButton("Clear");
		clickOnButton("Ok");
		accessControl.verifyTabPresent("List");


		//WR-V-35484-0003.03
		testStepInfo("WR-V-35484-0003.03");
		accessControl.isColumnHeaderPresent("Login Id");
		//WR-V-35484-0003.04
		testStepInfo("WR-V-35484-0003.04");
		accessControl.isColumnHeaderPresent("Business Unit");
		//WR-V-35484-0003.05
		testStepInfo("WR-V-35484-0003.05");
		accessControl.isColumnHeaderPresent("First Name");
		//WR-V-35484-0003.06
		testStepInfo("WR-V-35484-0003.06");
		accessControl.isColumnHeaderPresent("Last Name");
		//WR-V-35484-0003.07
		testStepInfo("WR-V-35484-0003.07");
		accessControl.isColumnHeaderPresent("Default Business Unit");
		//WR-V-35484-0003.08
		testStepInfo("WR-V-35484-0003.08");
		accessControl.isColumnHeaderPresent("Department Number");
		//WR-V-35484-0003.09
		testStepInfo("WR-V-35484-0003.09");
		accessControl.isColumnHeaderPresent("Supervisor");
		//WR-V-35484-0003.10
		testStepInfo("WR-V-35484-0003.10");
		accessControl.isColumnHeaderPresent("Inspection Stamp");
		//WR-V-35484-0003.11
		testStepInfo("WR-V-35484-0003.11");
		accessControl.isColumnHeaderPresent("Restrict Access to Customer");
		//WR-V-35484-0003.12
		testStepInfo("WR-V-35484-0003.12");
		accessControl.isColumnHeaderPresent("Customer Name");
		//WR-V-35484-0003.14
		testStepInfo("WR-V-35484-0003.14");
		accessControl.isColumnHeaderPresent("Date Last Logged In");
		//WR-V-35484-0003.15
		testStepInfo("WR-V-35484-0003.15");
		accessControl.isColumnHeaderPresent("Failed Login Count");
		//WR-V-35484-0003.16
		testStepInfo("WR-V-35484-0003.16");
		accessControl.isColumnHeaderPresent("Force Change Next Login");
		//WR-V-35484-0003.17
		testStepInfo("WR-V-35484-0003.17");
		accessControl.isColumnHeaderPresent("Part Buyer");
		//WR-V-35484-0003.18
		testStepInfo("WR-V-35484-0003.18");
		accessControl.isColumnHeaderPresent("Part Planner");
		//WR-V-35484-0003.19
		testStepInfo("WR-V-35484-0003.19");
		accessControl.isColumnHeaderPresent("Login Alias");
		//WR-V-35484-0003.20
		testStepInfo("WR-V-35484-0003.20");
		accessControl.isColumnHeaderPresent("Personnel Id");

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
