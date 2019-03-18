package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC008_05_CH extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC008_05_CH(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void menuItemAccess_CH()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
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
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, logInId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");	
		
		//Ruban
		
		//WR-V-35484-0014.01
		testStepInfo("WR-V-35484-0014.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("CH");
		clickOnTab("Menu Item Access");

		
		/*	
		
		//WR-V-35484-0014.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0014.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
		
		//WR-V-35484-0014.04 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.04");
		accessControl.verifyMenuItemAccessTabPopupGroupName("General CH Setup");
		
		//WR-V-35484-0014.05 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.05");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Maintain Module Specific Message of the Day");

		//WR-V-35484-0014.06 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.06");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Creation of CH Documents");
		
		//WR-V-35484-0014.07 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.07");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow FRACAS Record Identification and Reporting");		
	
		//WR-V-35484-0014.08 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.08");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Pre-Filling of Closure Comments");	
		
		//WR-V-35484-0014.09 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.09");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Approvals Tab Sheet Located in Process Menu Item");
		
		//WR-V-35484-0014.10 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.10");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Requirements to be Added");	

		//WR-V-35484-0014.11 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.11");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","'Allow Approval Override to Mark as Not Applicable");	
		
		//WR-V-35484-0014.12 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.12");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Complaint Privilege After Data is Processed");
				
		//WR-V-35484-0014.13 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.13");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Reassign");
		
		//WR-V-35484-0014.14 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.14");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Reverse / Revise for statuses other than Closed");
		
		//WR-V-35484-0014.15 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.15");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Clearing of Dara when Reversing");
		
		//WR-V-35484-0014.16 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.16");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Selection of Cc.. Email Login ID when Reassigning a Document");
		
		//WR-V-35484-0014.17 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.17");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit Without Reversing");
	
		//WR-V-35484-0014.18 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.18");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Allow Process from Status");
		
		//WR-V-35484-0014.19 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.19");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Process from WC");
		
		//WR-V-35484-0014.20 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.20");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Process from WE");
		
		//WR-V-35484-0014.21 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.21");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Process from WCA");
		
		//WR-V-35484-0014.22 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.22");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Process from WCL");

		//WR-V-35484-0014.23 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.23");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Allow Users to Subscribe to Documents");
		
		//WR-V-35484-0014.24 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.24");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Subscription of Documents to Currentoy Logged in User Only");
		
		//WR-V-35484-0014.25 Base Script Developed We want to insert Model Name not yet Tested. Developed on 11/1/2019
		testStepInfo("WR-V-35484-0014.25");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Subscription of Documents to any Login ID");
		*/
		
		//Vasanth
		
		//WR-V-35484-0014.03 12/03/2019
		testStepInfo("WR-V-35484-0014.03");
		clickOnButton("Module Setup");
		accessControl.verifyPage(pageTitle);
		accessControl.okAndCancelButton(id, action);
		
		
		
		//WR-V-35484-0014.26 12/03/2019
		testStepInfo("WR-V-35484-0014.26");
		clickOnButton("Module Setup");
		accessControl.moduleSetUpSingleCheckBoxUnCheck(contents, action, id);
		clickOnButton("Module Setup");
		accessControl.moduleSetUpSingleCheckBox(contents, action, id);
		
		
		
		
		//WR-V-35484-0014.27 12/03/2019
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
