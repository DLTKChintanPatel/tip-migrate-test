package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.AccessControl_MenuItemAccess;

public class TC008_04_CA extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	AccessControl_MenuItemAccess accessControl_MenuItemAccess;

	public TC008_04_CA(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void menuItemAccess_CA()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		accessControl_MenuItemAccess = new AccessControl_MenuItemAccess(obj);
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
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, logInId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");	
				
		//WR-V-35484-0013.01
		testStepInfo("WR-V-35484-0013.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("CA");
		clickOnTab("Menu Item Access");


		//WR-V-35484-0013.02  Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess();

		//WR-V-35484-0013.05 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.05");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Maintain Module Specific Message of the Day");

		//WR-V-35484-0013.06 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.06");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Creation of CA Docuements");

		//WR-V-35484-0013.07 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.07");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow FRACAS Record Identification and Reporting");

		//WR-V-35484-0013.08 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.08");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Mass Emailing from CA Process");

		//WR-V-35484-0013.09 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.09");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Users with Edit Capability Access to All Unlocked Fields, else editing limited to Containment Only");

		//WR-V-35484-0013.10 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.10");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow user to edit Date Containment Due");

		//WR-V-35484-0013.11 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.11");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow user to edit Date Response Due");

		//WR-V-35484-0013.12 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.12");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow user to edit Date Extended");

		//WR-V-35484-0013.13 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.13");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow user to edit Date Action Due");

		//WR-V-35484-0013.14 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.14");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow Pre-Filling of Closure Comments");

		//WR-V-35484-0013.15 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.15");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow user to edit and maintain First Pass Yield Information");

		//WR-V-35484-0013.16 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.16");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow user to edit the CA Associated Documents Grid");

		//WR-V-35484-0013.17 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0013.17");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow user to edit the Risk Assessment Enhanced CA Section");//WR-V-35484-0013.18
		
		//WR-V-35484-0013.18 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.18");
		accessControl_MenuItemAccess.verifyMenuItemAccessTabPopupGroupName("Approvals Tab Sheet Located in Process Menu Item");
		
		//WR-V-35484-0013.19 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.19");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Requirements to be Added");
		
		//WR-V-35484-0013.20 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.20");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Approval Override to Mark as Not Applicable");
				
		//WR-V-35484-0013.21 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.21");
		accessControl_MenuItemAccess.verifyMenuItemAccessTabPopupGroupName("Corrective Action Privilege After Data is Processed");
		
		//WR-V-35484-0013.22 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.22");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Reassign");
		
		//WR-V-35484-0013.23 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.23");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Reverse / Revise for statuses other than closed");
		
		//WR-V-35484-0013.24 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.24");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Reverse / Revise for status of closed");
		
		//WR-V-35484-0013.25 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.25");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Clearing of Data When Reversing");
				
		//WR-V-35484-0013.26 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.26");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Edit Without Reversing for Status(es) other than Closed");
						
		//WR-V-35484-0013.27 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.27");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Edit Without Reversing for Status of Closed");
		
		//WR-V-35484-0013.28 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.28");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow Selection of Cc... Email Login ID When Reassigning a Document");
		
		//WR-V-35484-0013.29 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.29");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow Process Report to be Printed/Previewed");
		
		//WR-V-35484-0013.30 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.30");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow Process Data Grid to be Exported / Printed");
				
		//WR-V-35484-0013.31 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.31");
		accessControl_MenuItemAccess.verifyMenuItemAccessTabPopupGroupName("Task Planning");
		
		//WR-V-35484-0013.32 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.32");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow Edit of Key Task Planning at WFL");

		//WR-V-35484-0013.33 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.33");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow process and execution of the Task Plan at status of WCA");
		
		//WR-V-35484-0013.34 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.34");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow Editing of Detail Task Planning Required Checkbox on the WCA tab");

		//WR-V-35484-0013.35 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.35");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow Add, Delete and Sequencing of Task Plan");

		//WR-V-35484-0013.36 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.36");
		accessControl_MenuItemAccess.verifyMenuItemAccessTabPopupGroupName("Allow Process from Status");
		
		//WR-V-35484-0013.37 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.37");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Process from NEW");
		
		//WR-V-35484-0013.38 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.38");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Process from WCA");
		
		//WR-V-35484-0013.39 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.39");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Process from WFL");
		
		//WR-V-35484-0013.40 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.40");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Allow Process from WCL");
	
		//WR-V-35484-0013.41 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.41");
		accessControl_MenuItemAccess.verifyMenuItemAccessTabPopupGroupName("Allow Users to Subscribe to Documents");
		
		//WR-V-35484-0013.42 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.42");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow Subscription of Documents to Currently Logged In User Only");

		//WR-V-35484-0013.43 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.43");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow Subscription of Documents to Any Login ID");

		//WR-V-35484-0013.44 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.44");
		accessControl_MenuItemAccess.verifyMenuItemAccessTabPopupGroupName("Mass Corrective Action Creation / Process");
		
		//WR-V-35484-0013.45 Base Script Developed We want to insert Model Name not yet Tested. Developed on 10/1/2019
		testStepInfo("WR-V-35484-0013.45");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Allow Mass Comments in CA");

		// access control WR-V-35484-0013.03 12/03/2019
		testStepInfo("WR-V-35484-0013.03");
		//clickOnButton("Module Setup");
		accessControl.verifyPage("Corrective Action Setup");
		accessControl.okAndCancelButton(id, action);
		

		// access control WR-V-35484-0013.04 12/03/2019
		testStepInfo("WR-V-35484-0013.04");
		clickOnButton("Module Setup");
		accessControl.verifyPage("Corrective Action Setup");
		accessControl.innerText(titilevalues);
		accessControl.okAndCancelButton(id, action);
		
		// access control WR-V-35484-0013.46 12/03/2019

		testStepInfo("WR-V-35484-0013.46");
		clickOnButton("Module Setup");
		accessControl.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Maintain Module Specific Message of the Day");
		accessControl.clickOnCheckbox("Corrective Action Setup","Maintain Module Specific Message of the Day","true");
		accessControl.clickOnButton1("Ok","correctiveActionModule");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Corrective Action Setup");
		accessControl.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Maintain Module Specific Message of the Day");

		
		// access control WR-V-35484-0013.47 12/03/2019
		testStepInfo("WR-V-35484-0013.47");
		accessControl.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Maintain Module Specific Message of the Day");
		accessControl.clickOnCheckbox("Corrective Action Setup","Maintain Module Specific Message of the Day","false");
		accessControl.clickOnButton1("Cancel","correctiveActionModule");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Corrective Action Setup");
		accessControl.verifyCheckboxDefaultValueisFalse("Corrective Action Setup","Maintain Module Specific Message of the Day");

		testStepInfo("To stablize the application");
		accessControl.clickOnCheckbox("Corrective Action Setup","Maintain Module Specific Message of the Day","false");
		accessControl.clickOnButton1("Ok","correctiveActionModule");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Corrective Action Setup");
		accessControl.verifyCheckboxDefaultValueisTrue("Corrective Action Setup","Maintain Module Specific Message of the Day");
		accessControl.clickOnButton1("Ok","correctiveActionModule");

		if(accessControl.testFailure || login_logout.testFailure || accessControl_MenuItemAccess.testFailure) {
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
