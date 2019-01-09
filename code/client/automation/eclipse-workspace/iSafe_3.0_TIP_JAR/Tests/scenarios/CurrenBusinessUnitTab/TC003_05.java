package scenarios.CurrenBusinessUnitTab;

import com.google.common.base.CharMatcher;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC003_05 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Login_Logout login_logout;

	public TC003_05(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void CurrentBusinessUnitTab()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String title = retrieve("Title/Occupation");
		String lastRevisedBy = retrieve("LastRevisedBy");
		String lastDateRevised = retrieve("LastDateRevised");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	

		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");

		clickOnTab("Current Business Unit");
		/*//WR-V-35484-0005.01
		accessControl.verifyCheckboxDefaultingtoTrue("Allow Access to Current Business Unit");

		//WR-V-35484-0005.02
		accessControl.verifyCurrentBusinessUnitInputBoxRelationship("Allow Access to Current Business Unit");
		*/

		//WR-V-35484-0005.05
		administration.validateInputFieldDisplayed("Revised By");
		administration.validateInputFieldContains("Revised By", lastRevisedBy);
		//NOTE: Unable to automate checking the proximity of this field to the "Audit Trail" button

		//WR-V-35484-0005.06
		administration.validateInputFieldDisplayed("Date Revised");
		administration.validateInputFieldContains("Date Revised", lastDateRevised);
		//NOTE: Unable to automate checking the proximity of this field to the "Audit Trail" button
		
		//WR-V-35484-0005.07
		administration.validateLabelDisplayed("Menu Item Access");
		
		//WR-V-35484-0005.08
		administration.validateLabelDisplayed("Allow user to Maintain Security Access to the following modules:");
		
		//WR-V-35484-0005.27
		accessControl.verifyCheckboxDefaultingtoFalse("When Viewing a Screen");
		
		//WR-V-35484-0005.28
		accessControl.verifyCheckboxDefaultingtoFalse("When Printing a Report");
		
		
		//WR-V-35484-0005.31
		accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Title / Occupation");
		//WR-V-35484-0005.34
		accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Supervisor(Login Id)");

		//WR-V-35484-0005.36
		accessControl.verifyFieldNameToTheRight("Supervisor(Login Id)", "First Name");
		accessControl.verifyFieldNameToTheRight("Supervisor(Login Id)", "Last Name");

		//WR-V-35484-0005.37
		accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Department Number");

		//WR-V-35484-0005.40
		accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Work Shift");

		//WR-V-35484-0005.42
		accessControl.verifyFieldNameToTheRight("Work Shift", "Description");

		//WR-V-35484-0005.43
		accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Restrict Access to Customer");



		//WR-V-35484-0005.46
		accessControl.verifyDefaultPasswordRevalidation("Default Password Revalidation Time(seconds)");

		//WR-V-35484-0005.50
		accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Business Unit Comments");

		//WR-V-35484-0005.35
		accessControl.clickonRightScopeIconinInputBox("Title / Occupation");
		accessControl.enterQueryDetailsofBusinessUnit("findPersonnelTitleQuery","Title / Occupation",title );
		accessControl.clickOnButtonForQuery("findPersonnelTitleQuery","Query");
		accessControl.clickOnOkButtonForFindProject("findPersonnelTitleQueryResult","Ok");
		accessControl.clickonConfigurationButton("pageContent","Save");

		//WR-V-35484-0005.25
		accessControl.verifyModuleAreNotShownCBUuncheckedValue("Menu Item Access");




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
