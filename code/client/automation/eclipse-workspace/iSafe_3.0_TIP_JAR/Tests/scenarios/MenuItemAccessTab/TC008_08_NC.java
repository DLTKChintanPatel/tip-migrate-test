package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.Setup;

public class TC008_08_NC extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;

	public TC008_08_NC(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void menuItemAccess_NC()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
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

		//WR-V-35484-0018.02
		testStepInfo("WR-V-35484-0018.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
		
		//WR-V-35484-0018.04
		testStepInfo("WR-V-35484-0018.04");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Nonconformance Setup");
		waitTime(2);
		
		//WR-V-35484-0018.06
		testStepInfo("WR-V-35484-0018.06");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("vm.nonConformance.modSpecificMotd","");
		
		//WR-V-35484-0018.09
		testStepInfo("WR-V-35484-0018.09");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowFracasReporting","Alow FRACAS Record Identification and Reporting");
		
		//WR-V-35484-0018.10
		testStepInfo("WR-V-35484-0018.10");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.useTemplates","Allow Use of Templates on the NC Process Screen");
		
		//WR-V-35484-0018.12
		testStepInfo("WR-V-35484-0018.12");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowLinkIpToNc","Allow user to link new IP Inspection to existing NC");
		
		//WR-V-35484-0018.13
		testStepInfo("WR-V-35484-0018.13");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowMarkDispActionComp","Allow to Mark Disposition Manager Action Complete");
		
		//WR-V-35484-0018.14
		testStepInfo("WR-V-35484-0018.14");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowConfigUpdate","Allow user to update a serialized configuration when NC Type allows integration");
		
		//WR-V-35484-0018.15
		testStepInfo("WR-V-35484-0018.15");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowEarlyEditWclComments","Allow Pre-Filling of Closure Comments");
		
		//WR-V-35484-0018.16
		testStepInfo("WR-V-35484-0018.16");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowEarlyEditWcaComments","Allow Pre-Filling of Cause / Corrective Action Comments");
		
		//WR-V-35484-0018.21
		testStepInfo("WR-V-35484-0018.21");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowMarkDispInspectComp","Allow to Mark Disposition Manager Inspection Complete");
		
		//WR-V-35484-0018.32
		testStepInfo("WR-V-35484-0018.32");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowReassignEmailCc","Allow Selection of Cc... Email Login ID When Reassigning a Document");
		
		//WR-V-35484-0018.33
		testStepInfo("WR-V-35484-0018.33");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowMaintainPriority","Allow Maintenance of the NC Priority Field");
		
		//WR-V-35484-0018.34
		testStepInfo("WR-V-35484-0018.34");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowEditKeyData","Allow Editing of Key Data");
		
		//WR-V-35484-0018.37
		testStepInfo("WR-V-35484-0018.37");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowViewPurchDetailsBtn","Allow Visibility to the Purchasing Detail Button");
		
				
		//WR-V-35484-0018.39
		testStepInfo("WR-V-35484-0018.39");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowMassComments","Allow Mass Comments in NC on Create Tab");
		
		
		//WR-V-35484-0018.40
		testStepInfo("WR-V-35484-0018.40");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowMultipleNc","Allow Creation of Multiple NCs");
				
				
		//WR-V-35484-0018.41
		testStepInfo("WR-V-35484-0018.41");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowSplitNcFromCreate","Allow Split NC at Create");

		testStepInfo("WR-V-35484-0018.17");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("vm.nonConformance.allowViewWdPriorToWcl","Allow user to view Dispositon Tab prior to the status of WCL");
		
		//WR-V-35484-0018.18
		testStepInfo("WR-V-35484-0018.18");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Allow Viewing/ Editing of Investigation Text");
		
		//WR-V-35484-0018.35
		testStepInfo("WR-V-35484-0018.35");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("vm.nonConformance.alwProcessRptPrint","Allow Process Report to be Printed/Previewed");
		
		//WR-V-35484-0018.36
		testStepInfo("WR-V-35484-0018.36");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("vm.nonConformance.alwProcessGridExport","Allow Process Data Grid to be Exported / Printed");
		
		//WR-V-35484-0018.42
		testStepInfo("WR-V-35484-0018.42");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowMassEmail","Allow Mass Emailing from NC Process");
		
		//WR-V-35484-0018.43
		testStepInfo("WR-V-35484-0018.43");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowMassProcess","Allow Process of Multiple NCs");
		
		//WR-V-35484-0018.44
		testStepInfo("WR-V-35484-0018.44");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowSplitNcFromDisp","Allow Split NC at Disposition");
		
		//WR-V-35484-0018.45
		testStepInfo("WR-V-35484-0018.45");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowMassReverse","Allow Reverse of Multiple NCs");
				
		//WR-V-35484-0018.46
		testStepInfo("WR-V-35484-0018.46");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("vm.nonConformance.allowCopyNc","Allow Copying of NCs");
		
		//WR-V-35484-0018.47
		testStepInfo("WR-V-35484-0018.47");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Allow Process from Status");
		
		//WR-V-35484-0018.52
		testStepInfo("WR-V-35484-0018.52");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Allow Users to Subscribe to Documents");
		
		//WR-V-35484-0018.53
		testStepInfo("WR-V-35484-0018.53");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowSubscribeOwnLogin","Allow Subscription of Documents to Currently Logged In User Only");
			
		//WR-V-35484-0018.54
		testStepInfo("WR-V-35484-0018.54");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowSubscribeAllLogin","Allow Subscription of Documents to Any Login ID");
			
		//WR-V-35484-0018.55
		testStepInfo("WR-V-35484-0018.55");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Task Planning");
		
		//WR-V-35484-0018.56
		testStepInfo("WR-V-35484-0018.56");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowEditTaskPlanReq","Allow Editing of Detail Task Planning Required Check Box");
		
		//WR-V-35484-0018.57
		testStepInfo("WR-V-35484-0018.57");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowRemoveTaskComplete","Allow to Unmark Task / Inspection Complete");
		
		//WR-V-35484-0018.58
		testStepInfo("WR-V-35484-0018.58");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowMarkTaskComplete","Allow to Mark Task Complete");
		
		
		//WR-V-35484-0018.59
		testStepInfo("WR-V-35484-0018.59");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowMarkInspectComplete","Allow to Mark Inspection Complete");
		
		//WR-V-35484-0018.60
		testStepInfo("WR-V-35484-0018.60");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowTaskPlanSequence","Allow Add, Delete and Sequencing of Task Plan");
				
		//WR-V-35484-0018.61
		testStepInfo("WR-V-35484-0018.61");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("vm.nonConformance.allowTaskEditOutOfSeq","Allow Editing of NC Task Planning Tasks out of Sequence");
		
		//WR-V-35484-0018.62
		testStepInfo("WR-V-35484-0018.62");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowEditDescTaskPlanTemp","Allow Editing of Task Code Description in an NC Task Planning Template");
		
		//WR-V-35484-0018.63
		testStepInfo("WR-V-35484-0018.63");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowEditDescTaskPlan","Allow Editing of Task Code Description in an NC Task Plan");
				
		//WR-V-35484-0018.64
		testStepInfo("WR-V-35484-0018.64");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("vm.nonConformance.allowCompleteBesidesAssign","Allow user to mark Task / Inspection Complete if they are not the Assigned To Login ID / Approval Group");	
		
		//WR-V-35484-0018.65
		testStepInfo("WR-V-35484-0018.65");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowEditAssignedTo","Allow User to Add/Modify Assigned To field");
		
		//WR-V-35484-0018.66
		testStepInfo("WR-V-35484-0018.66");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowEditKeyTaskData","Allow edit of key task planning data only at WCL");//WR-V-35484-0018.19	
		testStepInfo("WR-V-35484-0018.19");
		accessControl.verifyRadioButtonsPresent(radioButtonName1);
		
		//WR-V-35484-0018.20	
		testStepInfo("WR-V-35484-0018.20");
		accessControl.verifyRadioButtonDefaultingtoTrueInMenuItemAccess("vm.nonConformance.allowEditInvestigation","Allow Viewing/ Editing of Investigation Text");
		
		
		//WR-V-35484-0018.22	
		testStepInfo("WR-V-35484-0018.22");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Nonconformance Tab Sheet Located in Process Menu Item");
		
		//WR-V-35484-0018.25	
		testStepInfo("WR-V-35484-0018.25");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Nonconformance privilege after data is processed");
		
		//WR-V-35484-0018.38	
		testStepInfo("WR-V-35484-0018.38");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Mass Nonconformance Creation / Process");
		
		//WR-V-35484-0018.67	
		testStepInfo("WR-V-35484-0018.67");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Editing of Skill Level Controlled Tasks - Skill Level is:");
				
		//WR-V-35484-0018.68	
		testStepInfo("WR-V-35484-0018.68");
		accessControl.verifyRadioButtonsPresent(radioButtonName2);
		
		//WR-V-35484-0018.69	
		testStepInfo("WR-V-35484-0018.69");
		accessControl.verifyRadioButtonDefaultingtoTrueInMenuItemAccess("vm.nonConformance.allowTaskPlanWoSkill","Not Required");
		
		//WR-V-35484-0018.70	
		testStepInfo("WR-V-35484-0018.70");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowFracasReporting","Alow FRACAS Record Identification and Reporting");
		setup.clickOnCheckbox("Alow FRACAS Record Identification and Reporting");
		clickOnButton("Ok");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Nonconformance Setup");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("vm.nonConformance.allowFracasReporting","Alow FRACAS Record Identification and Reporting");
		
		//WR-V-35484-0018.71	
		testStepInfo("WR-V-35484-0018.71");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("vm.nonConformance.allowFracasReporting","Alow FRACAS Record Identification and Reporting");
	    setup.clickOnCheckbox("Alow FRACAS Record Identification and Reporting");
		clickOnButton("Cancel");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Nonconformance Setup");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("vm.nonConformance.allowFracasReporting","Alow FRACAS Record Identification and Reporting");	
						
		
		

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
