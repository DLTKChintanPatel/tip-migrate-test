package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;

public class TC008_03_AM extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	AccessControl_MenuItemAccess accesscontrol_menuitemaccess;

	public TC008_03_AM(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void menuItemAccess_AM() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		accesscontrol_menuitemaccess = new AccessControl_MenuItemAccess(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String fieldValue = retrieve("FieldValue");
		String tabelColumndata = retrieve("TabelColumndata");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab(" LogIn Id ");

		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");


      testStepInfo("WR-V-35484-0012.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("AM");
		clickOnTab("Menu Item Access");
		
		
		/* //WR-V-35484-0012.02
		testStepInfo("WR-V-35484-0025.12");
		 accessControl.verifyDefaultDropdownOption("N");
		 accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);*/
		
		//WR-V-35484-0012.04 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019 
		testStepInfo("WR-V-35484-0012.04");
		clickOnButton("Module Setup");
		accessControl.verifyMenuItemAccessTabModulefieldHeader("General AM Setup");

		 //WR-V-35484-0012.05 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019 
		testStepInfo("WR-V-35484-0012.05");
		accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Maintain Module Specific Message of the Day");
		// accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Maintain Module Specific Message of the Day");
		
    /*    //WR-V-35484-0012.06 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019 
		testStepInfo("WR-V-35484-0012.06");
		 accessControl.verifyMenuItemAccessTabModulefieldHeader("Audit Management After Data is Processed");
		 */
		
		 //WR-V-35484-0012.07 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019 
		 testStepInfo("WR-V-35484-0012.07");
		 accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Audit to be Completed");
		// accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess "","Allow Audit to be Completed");
		
		 //WR-V-35484-0012.08 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019 
		 testStepInfo("WR-V-35484-0012.08");
		 accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Reverse / Revise for statuses other than closed");
		 //accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess( "","Allow Reverse / Revise for statuses other than Closed");
		
		 //WR-V-35484-0012.09 Base Script Developed We want to insert Model Name no yet Tested. Developed on 9/1/2019
		 testStepInfo("WR-V-35484-0012.09");
		 accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Reverse / Revise for status Closed");
	//	 accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Reverse / Revise for status Closed");
	
		 //WR-V-35484-0012.10 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019 
		testStepInfo("WR-V-35484-0012.10");
		accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Delete Only for Status of New");
		// accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Delete Only for Status of New");
		
		//WR-V-35484-0012.11 Base Script Developed We want to insert Model Name notyet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0012.11");
		accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Delete Only for Any Status");
		//accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess( "","Allow Delete Only for Any Status");
		 
	 //WR-V-35484-0012.12 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019 
		testStepInfo("WR-V-35484-0012.12");
		accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Edit Only if the Audit is Assigned To the Current User");
		// accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit Only if the Audit is 'Assigned To' the Current User");
	 
	 //WR-V-35484-0012.13 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019 
		testStepInfo("WR-V-35484-0012.13");
		accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Insert/ Edit / Delete of Criteria Steps from Existing Started or Completed Audits");
	 //accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess( "","Allow Insert/ Edit / Delete of Criteria Steps from Existing Started or Completed Audits");
 
		//WR-V-35484-0012.14 Base Script Developed We want to insert Model Name notyet Tested. Developed on 9/1/2019 
	 testStepInfo("WR-V-35484-0012.14");
	 accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Process Report to be Printed / Previewed");
		// accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess( "","Allow Process Report to be Printed/ Previewed");
		 
	
		testStepInfo("WR-V-35484-0012.15");
		 accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Process Data Grid to be Exported / Printed");
		
		testStepInfo("WR-V-35484-0012.16");
		 accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow User to Approve an Audit");
		
		 		
		testStepInfo("WR-V-35484-0012.17");
		
		accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow User to Unapprove an Audit");
		
		
		/*testStepInfo("WR-V-35484-0012.18");
		 accessControl.verifyMenuItemAccessTabModulefieldHeader("Supplier Status View/ Edit Capability" );
	*/
		 
		 testStepInfo("WR-V-35484-0012.19");
		 accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow user to View the Supplier Status from the Audit Result Screen");

		testStepInfo("WR-V-35484-0012.20");
		accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow user to Edit the Supplier Status from the Audit Result Screen");
		
		// WR-V-35484-0012.03
		testStepInfo("WR-V-35484-0012.03");
		/*accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("AM");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");*/
		accesscontrol_menuitemaccess.Validatetext();



		// WR-V-35484-0012.21 
		testStepInfo("WR-V-35484-0012.21");
		/* accessControl.validateDropdownFields(fieldValue);
		  accessControl.selectDropdownMenuItemAccessValue("AM");
		  clickOnTab("Menu Item Access"); clickOnButton("Module Setup");
		*/
		// accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Audit to be Completed");
		accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Audit to be Completed");
		accessControl.VerifyCheckboxstatus("Allow Audit to be Completed");
		accessControl.clickOnButton1("Ok","auditManagementModule");
		clickOnButton("Module Setup");
		accessControl.verifyCheckboxDefaultingtoFalse("Allow Audit to be Completed");
		//accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Audit Management Setup","Allow Audit to be Completed");
		accessControl.Selectcheckbox("Allow Audit to be Completed");

		//WR-V-35484-0012.22 
		testStepInfo("WR-V-35484-0012.22");
		/* accessControl.validateDropdownFields(fieldValue);
		  accessControl.selectDropdownMenuItemAccessValue("AM");
		  clickOnTab("Menu Item Access"); clickOnButton("Module Setup");
	*/	//  accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Edit of Completed Audits");
		accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Edit of Completed Audits");
		accessControl.VerifyCheckboxstatus("Allow Edit of Completed Audits");
		accessControl.clickOnButton1("Cancel","auditManagementModule");
		clickOnButton("Module Setup");
		accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Audit Management Setup","Allow Edit of Completed Audits");
		accessControl.clickOnButton1("Ok","auditManagementModule");
		if (accessControl.testFailure || accesscontrol_menuitemaccess.testFailure) {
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
