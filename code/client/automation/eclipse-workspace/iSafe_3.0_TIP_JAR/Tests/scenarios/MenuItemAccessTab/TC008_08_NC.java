package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;
import pages.Setup;

public class TC008_08_NC extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	AccessControl_MenuItemAccess accessControl_MenuItemAccess;
	public TC008_08_NC(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void menuItemAccess_NC()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		accessControl_MenuItemAccess = new AccessControl_MenuItemAccess(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String fieldValue = retrieve("FieldValue");
		String tabelColumndata = retrieve("TabelColumndata");
		String radioButtonName1=retrieve("radioButtonName1");
		String radioButtonName2=retrieve("radioButtonName2");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");	

		//WR-V-35484-0018.01
		testStepInfo("WR-V-35484-0018.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");

		/*	//WR-V-35484-0018.02
		testStepInfo("WR-V-35484-0018.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
		
		//WR-V-35484-0018.04
		testStepInfo("WR-V-35484-0018.04");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Nonconformance Setup");
		waitTime(2);
		
		//WR-V-35484-0018.05	
		testStepInfo("WR-V-35484-0018.05");
		accessControl.verifyMenuItemAccessTabPopupGroupName("General NC Setup");
		
		//WR-V-35484-0018.06
		testStepInfo("WR-V-35484-0018.06");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Maintain Module Specific Message of the Day");
		
		//WR-V-35484-0018.07
		testStepInfo("WR-V-35484-0018.07");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Creation of NC documents");

		//WR-V-35484-0018.08
		testStepInfo("WR-V-35484-0018.08");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Supervisor Approval Required");

		
		//WR-V-35484-0018.09
		testStepInfo("WR-V-35484-0018.09");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Alow FRACAS Record Identification and Reporting");
		
		//WR-V-35484-0018.10
		testStepInfo("WR-V-35484-0018.10");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Use of Templates on the NC Process Screen");
		
		//WR-V-35484-0018.11
		testStepInfo("WR-V-35484-0018.11");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Physical Accountability Processing");
		
		//WR-V-35484-0018.12
		testStepInfo("WR-V-35484-0018.12");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow user to link new IP Inspection to existing NC");
		
		//WR-V-35484-0018.13
		testStepInfo("WR-V-35484-0018.13");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow to Mark Disposition Manager Action Complete");
		
		//WR-V-35484-0018.14
		testStepInfo("WR-V-35484-0018.14");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow user to update a serialized configuration when NC Type allows integration");
		
		//WR-V-35484-0018.15
		testStepInfo("WR-V-35484-0018.15");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Pre-Filling of Closure Comments");
		
		//WR-V-35484-0018.16
		testStepInfo("WR-V-35484-0018.16");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Pre-Filling of Cause / Corrective Action Comments");
		
		//WR-V-35484-0018.21
		testStepInfo("WR-V-35484-0018.21");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow to Mark Disposition Manager Inspection Complete");
		
		//WR-V-35484-0018.23
		testStepInfo("WR-V-35484-0018.23");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Requirements to be Added");	
		
		//WR-V-35484-0018.24
		testStepInfo("WR-V-35484-0018.24");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Approval Override to Mark as Not Applicable");	
		
		
		
		//WR-V-35484-0018.32
		testStepInfo("WR-V-35484-0018.32");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Selection of Cc... Email Login ID When Reassigning a Document");
		
		//WR-V-35484-0018.33
		testStepInfo("WR-V-35484-0018.33");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Maintenance of the NC Priority Field");
		
		//WR-V-35484-0018.34
		testStepInfo("WR-V-35484-0018.34");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Editing of Key Data");
		
		//WR-V-35484-0018.37
		testStepInfo("WR-V-35484-0018.37");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Visibility to the Purchasing Detail Button");
		
				
		//WR-V-35484-0018.39
		testStepInfo("WR-V-35484-0018.39");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Mass Comments in NC on Create Tab");
		
		
		//WR-V-35484-0018.40
		testStepInfo("WR-V-35484-0018.40");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Creation of Multiple NCs");
				
				
		//WR-V-35484-0018.41
		testStepInfo("WR-V-35484-0018.41");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Split NC at Create");

		testStepInfo("WR-V-35484-0018.17");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow user to view Dispositon Tab prior to the status of WCL");
		
		//WR-V-35484-0018.18
		testStepInfo("WR-V-35484-0018.18");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Allow Viewing/ Editing of Investigation Text");
		
		//WR-V-35484-0018.35
		testStepInfo("WR-V-35484-0018.35");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Process Report to be Printed/Previewed");
		
		//WR-V-35484-0018.36
		testStepInfo("WR-V-35484-0018.36");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Process Data Grid to be Exported / Printed");
		
		//WR-V-35484-0018.42
		testStepInfo("WR-V-35484-0018.42");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Mass Emailing from NC Process");
		
		//WR-V-35484-0018.43
		testStepInfo("WR-V-35484-0018.43");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Process of Multiple NCs");
		
		//WR-V-35484-0018.44
		testStepInfo("WR-V-35484-0018.44");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Split NC at Disposition");
		
		//WR-V-35484-0018.45
		testStepInfo("WR-V-35484-0018.45");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Reverse of Multiple NCs");
				
		//WR-V-35484-0018.46
		testStepInfo("WR-V-35484-0018.46");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Copying of NCs");
		
		//WR-V-35484-0018.47
		testStepInfo("WR-V-35484-0018.47");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Allow Process from Status");
		
		//WR-V-35484-0018.48
		testStepInfo("WR-V-35484-0018.48");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Process from PRE");
		
		//WR-V-35484-0018.49
		testStepInfo("WR-V-35484-0018.49");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Process from WCA");
		
		//WR-V-35484-0018.50
		testStepInfo("WR-V-35484-0018.50");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Process from DIS");
		
		//WR-V-35484-0018.51
		testStepInfo("WR-V-35484-0018.51");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Process from WCL");
		
		
		//WR-V-35484-0018.52
		testStepInfo("WR-V-35484-0018.52");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Allow Users to Subscribe to Documents");
		
		//WR-V-35484-0018.53
		testStepInfo("WR-V-35484-0018.53");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Subscription of Documents to Currently Logged In User Only");
			
		//WR-V-35484-0018.54
		testStepInfo("WR-V-35484-0018.54");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Subscription of Documents to Any Login ID");
			
		//WR-V-35484-0018.55
		testStepInfo("WR-V-35484-0018.55");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Task Planning");
		
		//WR-V-35484-0018.56
		testStepInfo("WR-V-35484-0018.56");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Editing of Detail Task Planning Required Check Box");
		
		//WR-V-35484-0018.57
		testStepInfo("WR-V-35484-0018.57");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow to Unmark Task / Inspection Complete");
		
		//WR-V-35484-0018.58
		testStepInfo("WR-V-35484-0018.58");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow to Mark Task Complete");
		
		
		//WR-V-35484-0018.59
		testStepInfo("WR-V-35484-0018.59");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow to Mark Inspection Complete");
		
		//WR-V-35484-0018.60
		testStepInfo("WR-V-35484-0018.60");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Add, Delete and Sequencing of Task Plan");
				
		//WR-V-35484-0018.61
		testStepInfo("WR-V-35484-0018.61");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Editing of NC Task Planning Tasks out of Sequence");
		
		//WR-V-35484-0018.62
		testStepInfo("WR-V-35484-0018.62");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Editing of Task Code Description in an NC Task Planning Template");
		
		//WR-V-35484-0018.63
		testStepInfo("WR-V-35484-0018.63");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Editing of Task Code Description in an NC Task Plan");
				
		//WR-V-35484-0018.64
		testStepInfo("WR-V-35484-0018.64");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow user to mark Task / Inspection Complete if they are not the Assigned To Login ID / Approval Group");	
		
		//WR-V-35484-0018.65
		testStepInfo("WR-V-35484-0018.65");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow User to Add/Modify Assigned To field");
		
		//WR-V-35484-0018.66
		testStepInfo("WR-V-35484-0018.66");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow edit of key task planning data only at WCL");
		
		//WR-V-35484-0018.19	
		testStepInfo("WR-V-35484-0018.19");
		accessControl.verifyRadioButtonsPresent("Nonconformance Setup",radioButtonName1);
		
		//WR-V-35484-0018.20	
		testStepInfo("WR-V-35484-0018.20");
		accessControl.verifyRadioButtonDefaultingtoTrueInMenuItemAccess("Nonconformance Setup","Allow Viewing/ Editing of Investigation Text","No Access");
		
		
		//WR-V-35484-0018.22	
		testStepInfo("WR-V-35484-0018.22");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Nonconformance Tab Sheet Located in Process Menu Item");
		
		//WR-V-35484-0018.25	
		testStepInfo("WR-V-35484-0018.25");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Nonconformance privilege after data is processed");
		
		//WR-V-35484-0018.26	
		testStepInfo("WR-V-35484-0018.26");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Reassign");
		
		
		//WR-V-35484-0018.27
		testStepInfo("WR-V-35484-0018.27");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Edit Without Reversing for Status(es) other than Closed");
		
		
		//WR-V-35484-0018.28	
		testStepInfo("WR-V-35484-0018.28");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Edit Without Reversing for Status of Closed");
		
		
		//WR-V-35484-0018.29
		testStepInfo("WR-V-35484-0018.29");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Reverse / Revise for statuses other than closed");
		
		
		//WR-V-35484-0018.30
		testStepInfo("WR-V-35484-0018.30");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Reverse / Revise for status of closed");
		
		
		//WR-V-35484-0018.31
		testStepInfo("WR-V-35484-0018.31");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Clearing of Data When Reversing");
		
		
		
		//WR-V-35484-0018.38	
		testStepInfo("WR-V-35484-0018.38");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Mass Nonconformance Creation / Process");
		
		//WR-V-35484-0018.67	
		testStepInfo("WR-V-35484-0018.67");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Editing of Skill Level Controlled Tasks - Skill Level is:");
				
		//WR-V-35484-0018.68	
		testStepInfo("WR-V-35484-0018.68");
		accessControl.verifyRadioButtonsPresent("Nonconformance Setup",radioButtonName2);
		
		//WR-V-35484-0018.69	
		testStepInfo("WR-V-35484-0018.69");
		accessControl.verifyRadioButtonDefaultingtoTrueInMenuItemAccess("Nonconformance Setup","Editing of Skill Level Controlled Tasks - Skill Level is:","Not Required");
		*/
		//WR-V-35484-0018.70	
		testStepInfo("WR-V-35484-0018.70");		
		accessControl.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Requirements to be Added");
		accessControl.clickOnCheckbox("Nonconformance Setup","Allow Requirements to be Added","true");
		accessControl.clickOnButton1("Ok","nonConformanceModule");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Nonconformance Setup");
		accessControl.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Requirements to be Added");
		
		//WR-V-35484-0018.71	
		testStepInfo("WR-V-35484-0018.71");
		accessControl.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Requirements to be Added");
		accessControl.clickOnCheckbox("Nonconformance Setup","Allow Requirements to be Added","false");
		accessControl.clickOnButton1("Cancel","nonConformanceModule");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Nonconformance Setup");
		accessControl.verifyCheckboxDefaultValueisFalse("Nonconformance Setup","Allow Requirements to be Added");
		accessControl.clickOnCheckbox("Nonconformance Setup","Allow Requirements to be Added","false");
		accessControl.clickOnButton1("Ok","nonConformanceModule");

		testStepInfo("To stablize for the application");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Nonconformance Setup");
		accessControl.verifyCheckboxDefaultValueisTrue("Nonconformance Setup","Allow Requirements to be Added");
		accessControl.clickOnButton1("Ok","nonConformanceModule");
		
		
		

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
