package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC008_03_AM extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC008_03_AM(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void menuItemAccess_AM()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String fieldValue = retrieve("FieldValue");
		String tabelColumndata = retrieve("TabelColumndata");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");	

		//WR-V-35484-0012.01
		testStepInfo("WR-V-35484-0012.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("AM");
		clickOnTab("Menu Item Access");

		//WR-V-35484-0012.02
		testStepInfo("WR-V-35484-0025.12");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
		
		//WR-V-35484-0012.04 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.04");
		accessControl.verifyMenuItemAccessTabModulefieldHeader("General AM Setup");

		//WR-V-35484-0012.05 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.05");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Maintain Module Specific Message of the Day");

		//WR-V-35484-0012.06 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.06");
		accessControl.verifyMenuItemAccessTabModulefieldHeader("Audit Management After Data is Processed");

		//WR-V-35484-0012.07 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.07");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Audit to be Completed");

		//WR-V-35484-0012.08 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.08");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Reverse / Revise for statuses other than Closed");

		//WR-V-35484-0012.09 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.09");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Reverse / Revise for status Closed");

		//WR-V-35484-0012.10 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.10");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Delete Only for Status of New");

		//WR-V-35484-0012.11 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.11");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Delete Only for Any Status");

		//WR-V-35484-0012.12 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.12");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit Only if the Audit is 'Assigned To' the Current User");

		//WR-V-35484-0012.13 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.13");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Insert/ Edit / Delete of Criteria Steps from Existing Started or Completed Audits");

		//WR-V-35484-0012.14 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.14");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Process Report to be Printed/ Previewed");

		//WR-V-35484-0012.15 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.15");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Process Data Grid to be Exported / Printed");

		//WR-V-35484-0012.16 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.16");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow User to Approve an Audit");

		//WR-V-35484-0012.17 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.17");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow User to Unapprove an Audit");
		
		//WR-V-35484-0012.18 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.18");
		accessControl.verifyMenuItemAccessTabModulefieldHeader("Supplier Status View/ Edit Capability");

		//WR-V-35484-0012.19 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.19");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow user to View the Supplier Status from the Audit Result Screen");
		
		//WR-V-35484-0012.20 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.20");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow user to Edit the Supplier Status from the Audit Result Screen");
		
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
