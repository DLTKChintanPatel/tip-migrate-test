package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;

public class TC008_05_CH extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	AccessControl_MenuItemAccess accessControl_MenuItemAccess;

	public TC008_05_CH(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void menuItemAccess_CH()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		accessControl_MenuItemAccess = new AccessControl_MenuItemAccess(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String logInId = retrieve("logIn Id");
		String fieldValue = retrieve("FieldValue");
		String tabelColumndata = retrieve("TabelColumndata");
		String pageTitle = retrieve("pageTitle");
		String contents = retrieve("contents");
		String id = retrieve("id");
		String action = retrieve("action");
		String action1= retrieve("action1");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, logInId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");	

		//WR-V-35484-0014.01
		testStepInfo("WR-V-35484-0014.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("CH");
		clickOnTab("Menu Item Access");

		//WR-V-35484-0014.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0014.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);

		//WR-V-35484-0014.04
		testStepInfo("WR-V-35484-0014.04");
		clickOnButton("Module Setup");
		accessControl.verifyMenuItemAccessTabPopupGroupheaderName("General CH Setup");

		//WR-V-35484-0014.05
		testStepInfo("WR-V-35484-0014.05");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Complaint Handling Setup","Maintain Module Specific Message of the Day");

		//WR-V-35484-0014.06
		testStepInfo("WR-V-35484-0014.06");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Complaint Handling Setup","Allow Creation of CH Documents");

		//WR-V-35484-0014.07
		testStepInfo("WR-V-35484-0014.07");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow FRACAS Record Identification and Reporting");		

		//WR-V-35484-0014.08
		testStepInfo("WR-V-35484-0014.08");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow Pre-Filling of Closure Comments");	

		//WR-V-35484-0014.09
		testStepInfo("WR-V-35484-0014.09");
		accessControl.verifyMenuItemAccessTabPopupGroupheaderName("Approvals Tab Sheet Located in Process Menu Item");

		//WR-V-35484-0014.10
		testStepInfo("WR-V-35484-0014.10");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow Requirements to be Added");	

		//WR-V-35484-0014.11
		testStepInfo("WR-V-35484-0014.11");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow Approval Override to Mark as Not Applicable");	

		//WR-V-35484-0014.12
		testStepInfo("WR-V-35484-0014.12");
		accessControl.verifyMenuItemAccessTabPopupGroupheaderName("Complaint Privilege After Data is Processed");

		//WR-V-35484-0014.13
		testStepInfo("WR-V-35484-0014.13");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Complaint Handling Setup","Allow Reassign");

		//WR-V-35484-0014.14
		testStepInfo("WR-V-35484-0014.14");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Complaint Handling Setup","Allow Reverse / Revise for statuses other than closed");

		//WR-V-35484-0014.15
		testStepInfo("WR-V-35484-0014.15");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow Clearing of Data When Reversing");

		//WR-V-35484-0014.16
		testStepInfo("WR-V-35484-0014.16");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow Selection of Cc... Email Login ID When Reassigning a Document");

		//WR-V-35484-0014.17
		testStepInfo("WR-V-35484-0014.17");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow Edit Without Reversing");

		//WR-V-35484-0014.18
		testStepInfo("WR-V-35484-0014.18");
		accessControl.verifyMenuItemAccessTabPopupGroupheaderName("Allow Process from Status");

		//WR-V-35484-0014.19
		testStepInfo("WR-V-35484-0014.19");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow Process from WC");

		//WR-V-35484-0014.20
		testStepInfo("WR-V-35484-0014.20");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow Process from WE");

		//WR-V-35484-0014.21
		testStepInfo("WR-V-35484-0014.21");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow Process from WCA");

		//WR-V-35484-0014.22
		testStepInfo("WR-V-35484-0014.22");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow Process from WCL");

		//WR-V-35484-0014.23
		testStepInfo("WR-V-35484-0014.23");
		accessControl.verifyMenuItemAccessTabPopupGroupheaderName("Allow Users to Subscribe to Documents");

		//WR-V-35484-0014.24
		testStepInfo("WR-V-35484-0014.24");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow Subscription of Documents to Currently Logged In User Only");

		//WR-V-35484-0014.25
		testStepInfo("WR-V-35484-0014.25");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Complaint Handling Setup","Allow Subscription of Documents to Any Login ID");

		//WR-V-35484-0014.03 12/03/2019
		testStepInfo("WR-V-35484-0014.03");
		accessControl.verifyPage(pageTitle);
		accessControl.okAndCancelButton(id, action);



		//WR-V-35484-0014.26
		testStepInfo("WR-V-35484-0014.26");
		clickOnButton("Module Setup");
		accessControl.moduleSetUpSingleCheckBoxUnCheck(contents, action, id);
		clickOnButton("Module Setup");
		accessControl.moduleSetUpSingleCheckBox(contents, action, id);




		//WR-V-35484-0014.27
		testStepInfo("WR-V-35484-0014.27");
		clickOnButton("Module Setup");
		accessControl.moduleSetUpSingleCheckBoxUnCheck(contents, action1, id);
		clickOnButton("Module Setup");
		accessControl.moduleSetUpSingleCheckBox(contents, action, id);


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
