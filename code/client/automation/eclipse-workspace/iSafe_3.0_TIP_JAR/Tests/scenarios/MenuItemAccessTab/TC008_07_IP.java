package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC008_07_IP extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC008_07_IP(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void menuItemAccess_IP()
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
		
		//WR-V-35484-0017.01
		testStepInfo("WR-V-35484-0017.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("IP");
		clickOnTab("Menu Item Access");
		
		//WR-V-35484-0017.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0025.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
		
		//WR-V-35484-0017.03 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.03");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("In-Process Inspection Setup");
		
		//WR-V-35484-0017.04 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.04");
		accessControl.verifyMenuItemAccessTabPopupGroupName("General IP Setup");
		
		//WR-V-35484-0017.05 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.05");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Maintain Module Specific Message of the Day");
		
		//WR-V-35484-0017.06 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.06");
		accessControl.verifyMenuItemAccessTabPopupGroupName("In-Process Inspection Screen");
		
		//WR-V-35484-0017.07 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.07");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Edit of Closed Inspections with the Exception of Quantities on the Lot Results Tab");
		
		//WR-V-35484-0017.08 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.08");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Edit of Inspection Criteria Code lines for Closed Inspections where Criteria Status is Complete");
		
		//WR-V-35484-0017.09 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.09");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Edit of Quantities for Closed Inspections on the Lot Results Tab");
		
		//WR-V-35484-0017.10 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.10");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Edit of Serial Numbers for Closed Inspections on the Lot Results Tab");
		
		//WR-V-35484-0017.11 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.11");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Use of Templates on the New In Process Settings Screen");
				
		//WR-V-35484-0017.12 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.12");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Insert/ Edit/ Delete of Criteria Steps from Existing Started or Completed Inspections");
				
		//WR-V-35484-0017.13 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.13");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Editing of Key Data");
				
		//WR-V-35484-0017.14 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.14");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Users to Check Out Inspections of Offline");
				
		//WR-V-35484-0017.15 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.15");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Offline Locked Records to be Unlocked");
				
		//WR-V-35484-0017.16 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.16");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow user to create a Traceable Configuration from an Inspection transaction");
				
		//WR-V-35484-0017.17 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.17");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow user to update a Traceable Configuration from an Inspection transaction");
		
		//WR-V-35484-0017.18 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.18");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow View/ Edit of Started/ Completed Inspections performed by other than the currently logged in User");
		
		//WR-V-35484-0017.19 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.19");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Editing of the Inspected by Field on the Lot Results Tab");
		
		//WR-V-35484-0017.20 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.20");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Inspections to be Completed");
		
		//WR-V-35484-0017.21 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.21");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow users to uncheck FAI Complete Flag on a previously satisfied (Partial) Criteria");
		
		//WR-V-35484-0017.22 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.22");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow users to Reverse an In-Process Inspection");
		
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
