package scenarios.SecurityGroupListTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC006_01 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC006_01(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void SupplierAccessTab()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String securityGroup = retrieve("SecurityGroupValue");
		String securityGroupDescription = retrieve("SecurityGroupDescription");

		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	

		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnTab("Security Group List");
		accessControl.deleteExistingGridRow("reporting", "Delete");

		//WR-V-35484-0008.06
		//WR-V-35484-0008.09
		accessControl.clickonConfigurationButton("reporting","New");
		accessControl.enterQueryDetailsofProjectAccess("Security Group", securityGroup);
		accessControl.enterQueryDetailsofProjectAccess("Description", securityGroupDescription);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("findSecurityGroupQueryResult","Ok");
		accessControl.clickonConfigurationButton("pageContent","Save");
		//WR-V-35484-0008.01
		accessControl.verifyGridConfigurationFieldLabels("Security Group");
		//WR-V-35484-0008.02
		accessControl.verifyGridConfigurationFieldLabels("Description");
		//WR-V-35484-0008.03
		accessControl.verifyGridConfigurationFieldLabels("Manage Public Grid Settings");
		accessControl.validateManagePublicDefaultToFalse("Manage Public Grid Settings",securityGroup);
		//WR-V-35484-0008.04
		accessControl.verifyGridConfigurationFieldLabels("Revised By");
		//WR-V-35484-0008.05
		accessControl.verifyGridConfigurationFieldLabels("Date Revised");

		//WR-V-35484-0008.10
		accessControl.verifyColumnData("Security Group",securityGroup );
		//WR-V-35484-0008.11
		accessControl.verifyColumnData("Description", securityGroupDescription);
		//WR-V-35484-0008.12
		accessControl.verifyLoginDetailsforSecurityRevisebByField(loginId, "Revised By", "ex12");
		//WR-V-35484-0008.13
		accessControl.validateSecurityDateRevised("Date Revised",securityGroup);


		//WR-V-35484-0008.14
		accessControl.verifyConfigurationButtons("Audit Trail");
		//WR-V-35484-0008.16
		accessControl.verifyConfigurationButtons("All Business Units");

		//WR-V-35484-0008.15
		accessControl.validateSecurityGroupDateRevisedWithTime("Date Revised", securityGroup);

		//WR-V-35484-0008.07
		accessControl.clickonConfigurationButton("reporting","Delete");	
		administration.clickonPopupButton("Delete the Record?", "Yes");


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
