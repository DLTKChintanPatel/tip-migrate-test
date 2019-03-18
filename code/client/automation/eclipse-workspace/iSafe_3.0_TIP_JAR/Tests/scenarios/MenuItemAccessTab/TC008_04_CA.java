package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC008_04_CA extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC008_04_CA(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void menuItemAccess_CA()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String logInId = retrieve("logIn Id");
		String fieldValue = retrieve("FieldValue");
		String tabelColumndata = retrieve("TabelColumndata");
		String titilevalues=retrieve("values");
		String contents = retrieve("contents");
		String action = retrieve("action");
		String pageTitle= retrieve("pageTitle");
		String action1= retrieve("action1");
		String id = retrieve("id");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, logInId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");	
		
		
		// Ruban
		
		//WR-V-35484-0013.01
		testStepInfo("WR-V-35484-0013.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("CA");
		clickOnTab("Menu Item Access");
/*
		//WR-V-35484-0013.02  Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
		
		//WR-V-35484-0013.04 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.04");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Allow Viewing/ Editing of Investigation Text");

		//WR-V-35484-0013.05 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.05");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Maintain Module Specific Message of the Day");

		//WR-V-35484-0013.06 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.06");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Creation of CA Docuements");

		//WR-V-35484-0013.07 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.07");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow FRACAS Record Identification and Reporting");

		//WR-V-35484-0013.08 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.08");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Mass Emailing from CA Process");

		//WR-V-35484-0013.09 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.09");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Users with Edit Capability Access to All Unlocked Fields, else editing limited to Containment Only");

		//WR-V-35484-0013.10 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.10");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow user to edit Date Containment Due");

		//WR-V-35484-0013.11 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.11");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow user to edit Date Response Due");

		//WR-V-35484-0013.12 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.12");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow user to edit Date Extended");

		//WR-V-35484-0013.13 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.13");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow user to edit Date Action Due");

		//WR-V-35484-0013.14 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.14");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Pre-Filling of Closure Comments");

		//WR-V-35484-0013.15 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.15");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow user to edit and maintain First Pass Yield Information");

		//WR-V-35484-0013.16 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.16");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow user to edit the CA Associated Documents Grid");

		//WR-V-35484-0013.17 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.17");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow user to edit the Risk Assessment Enhanced CA Section");//WR-V-35484-0013.18
		
		//WR-V-35484-0013.18 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.18");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Approvals Tab Sheet Located in Process Menu Item");
		
		//WR-V-35484-0013.19 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.19");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Requirements to be Added");
		
		//WR-V-35484-0013.20 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.20");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Approval Override to Mark as Not Applicable");
				
		//WR-V-35484-0013.21 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.21");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Corrective Action Privilege After Data is Processed");
		
		//WR-V-35484-0013.22 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.22");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Reassign");
		
		//WR-V-35484-0013.23 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.23");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Reverse / Revise for statuses other than Closed");
		
		//WR-V-35484-0013.24 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.24");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Reverse / Revise for status of Closed");
		
		//WR-V-35484-0013.25 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.25");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Clearing of Data When Reversing");
				
		//WR-V-35484-0013.26 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.26");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit Without Reversing for Statuses other than Closed");
						
		//WR-V-35484-0013.27 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.27");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit Without Reversing for Status of Closed");
		
		//WR-V-35484-0013.28 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.28");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Selection of Cc.. Email Login ID when Reassigning a Document");
		
		//WR-V-35484-0013.29 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.29");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Process Report to be Printed/ Previewed");
		
		//WR-V-35484-0013.30 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.30");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Process Data Grid to be Exported/ Printed");
				
		//WR-V-35484-0013.31 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.31");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Task Planning");
		
		//WR-V-35484-0013.32 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.32");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit of Key Task Planning at WFL");

		//WR-V-35484-0013.33 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.33");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow process and execution of the Task Plan at status of WCA");
		
		//WR-V-35484-0013.34 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.34");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Editing of Detail Task Planning Required Checkbox on the WCA tab");

		//WR-V-35484-0013.35 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.35");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Add, Delete and Sequencing of Task Plan");

		//WR-V-35484-0013.36 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.36");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Allow Process from Status");
		
		//WR-V-35484-0013.37 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.37");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Process from NEW");
		
		//WR-V-35484-0013.38 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.38");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Process from WCA");
		
		//WR-V-35484-0013.39 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.39");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Process from WFL");
		
		//WR-V-35484-0013.40 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.40");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Process from WCL");
	
		//WR-V-35484-0013.41 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.41");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Allow Users to Subscribe to Documents");
		
		//WR-V-35484-0013.42 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.42");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Subscription of Documents to Currently Logged In User Only");

		//WR-V-35484-0013.43 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.43");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Subscription of Documents to Any Login ID");

		//WR-V-35484-0013.44 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.44");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Mass Corrective Action Creation / Process");
		
		//WR-V-35484-0013.45 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.45");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Mass Comments in CA");
		*/
		
		
		// Vasanth
		
		// access control WR-V-35484-0013.03 12/03/2019
		testStepInfo("WR-V-35484-0013.03");
		clickOnButton("Module Setup");
		accessControl.verifyPage(pageTitle);
		accessControl.okAndCancelButton(id, action);
		

		// access control WR-V-35484-0013.04 12/03/2019
		testStepInfo("WR-V-35484-0013.04");
		clickOnButton("Module Setup");
		accessControl.verifyPage(pageTitle);
		accessControl.innerText(titilevalues);
		accessControl.okAndCancelButton(id, action);
		
		// access control WR-V-35484-0013.46 12/03/2019

		testStepInfo("WR-V-35484-0013.46");
		clickOnButton("Module Setup");
		accessControl.verifyPage(pageTitle);
		accessControl.moduleSetUpSingleCheckBoxUnCheck(contents, action, id);
		clickOnButton("Module Setup");
		accessControl.verifymoduleSetUpSingleCheckBoxUnChecked(contents,action);
		accessControl.moduleSetUpSingleCheckBox(contents, action,id);
		
		// access control WR-V-35484-0013.47 12/03/2019
		testStepInfo("WR-V-35484-0013.47");
		clickOnButton("Module Setup");
		accessControl.verifyPage(pageTitle);
		accessControl.moduleSetUpSingleCheckBoxUnCheck(contents, action1,id);
		clickOnButton("Module Setup");
		accessControl.moduleSetUpSingleCheckBox(contents, action,id);
		
		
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
