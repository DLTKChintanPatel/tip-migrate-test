	package scenarios.CodeMaintenance.WorkShift;
	
	import baseClass.BaseClass;
	import iSAFE.ApplicationKeywords;
	import pages.AccessControl;
	import pages.Administration;
	import pages.Login_Logout;
	
	public class TC018_01_General extends ApplicationKeywords{
	
		BaseClass obj;
		AccessControl accessControl;
		Login_Logout login_logout;
		Administration administration;
	
		public TC018_01_General(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;
	
		}
	
	
		public void workShift_General()
		{
			obj.driver = driver;
	
			accessControl = new AccessControl(obj);
			administration = new Administration(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			String workShift = retrieve("WorkShift");
			String description = retrieve("Description");
			String inactiveWorkShift = retrieve("InactiveWorkShift");
			String mbu = retrieve("MasterBusinessUnit");
			String cbu = retrieve("ChildBusinessUnit");
			clickOnSideTab("Access Control");
			//clickOnAccessControlTab("Work Shift");
			
			
			
	
			
	
		
			//WR-35484-MK0060.01
			testStepInfo("WR-35484-MK0060.01");
			clickOnAccessControlTab("Menu Item Access");
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			waitTime(3);
			administration.clickonMenuItemAccessDropdownIcon("Access Type","Work Shift","tab_identification","Form");
			waitTime(3);
			administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
			waitTime(3);
			administration.scrollUpMenuItemAccess();
			administration.clickOnTabs("Menu Item Access");
			clickOnAccessControlButton("Save","tab_identification");
			logout();
			login();
			clickOnSideTab("Access Control");
			administration.verifyACTabMayNotPresent("Work Shift");
	
	
			//WR-35484-MK0060.02
			testStepInfo("WR-35484-MK0060.02");
			clickOnAccessControlTab("Menu Item Access");
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			waitTime(3);
			administration.clickonMenuItemAccessDropdownIcon("Access Type","Work Shift","tab_identification","Form");
			waitTime(3);
			administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
			administration.scrollUpMenuItemAccess();
			administration.clickOnTabs("Menu Item Access");
			clickOnAccessControlButton("Save","tab_identification");
			logout();
			login();
			clickOnSideTab("Access Control");
			administration.verifyACTabMayPresent("Work Shift");
			clickOnAccessControlTab("Work Shift");
			accessControl.verifyButtonisDisabled("New","pageContent");
	
			//WR-35484-MK0060.03
			testStepInfo("WR-35484-MK0060.03");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			waitTime(3);
			administration.clickonMenuItemAccessDropdownIcon("Access Type","Work Shift","tab_identification","Form");
			waitTime(3);
			administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
			administration.scrollUpMenuItemAccess();
			administration.clickOnTabs("Menu Item Access");
			clickOnAccessControlButton("Save","tab_identification");
			logout();
			login();
			clickOnSideTab("Access Control");
			administration.verifyACTabMayPresent("Work Shift");
			clickOnAccessControlTab("Work Shift");
			waitTime(3);
	
			
			//WR-35484-MK0060.04
			testStepInfo("WR-35484-MK0060.04");
			clickOnConfigurationButton("New","pageContent");
			administration.verifyCurrentTab("Work Shift");
			administration.verifyInputFieldEnabled("Work Shift");
			//administration.validateInputFieldContains("Work Shift", "");
			administration.enterdepartmentcodeI1("Work Shift","DAY");
			administration.enterdepartmentcodeI1("Description","Morning");		
			clickOnConfigurationButton("Save","pageContent");
			administration.clickonPopupButton("A duplicate record exists. Please re-enter.", "Ok");
		//	administration.clickonPopupButton("A duplicate inactive record already exists in the database. Please re-enter.", "Ok");
			
			clickOnConfigurationButton("Cancel","pageContent");
			clickOnTab("Query");
			//administration.clickOnDivCheckbox("Active");
			administration.clickok("Ok");
			clickOnTab("List");
			administration.verifyuserMayCreateRecord("CodeMaintenanceWorkShiftGridContainer", "DAY","Work Shift");
			
			
			
			
			
			//WR-35484-MK0060.19
			testStepInfo("WR-35484-MK0060.19");
			administration.clickOnExistingRow("Work Shift", "DAY", "CodeMaintenanceWorkShiftGridContainer");
		    //clickOnButton("Delete");
			administration.movetobutton("Delete");
			administration.clickonDeletePopupButton("Delete Record?", "No");
						

			//WR-35484-MK0060.05
			testStepInfo("WR-35484-MK0060.05");
			administration.clickOnExistingRow("Work Shift", "DAY", "CodeMaintenanceWorkShiftGridContainer");
			administration.movetobutton("Delete");
			administration.clickonDeletePopupButton("Delete Record?", "Yes");
			
			
			//WR-35484-MK0060.09
			testStepInfo("WR-35484-MK0060.09");
			clickOnTab("Query");
			administration.clickOnCountryCodeActiveCheckboxtoMakeInactive("Active");
			//administration.verifyDivCheckboxState("Active","false");
			administration.clickok("Ok");
			administration.verifyTableContains("Work Shift", "DAY", "CodeMaintenanceWorkShiftGridContainer");
			
			
			
			
			//WR-35484-MK0060.06
			testStepInfo("WR-35484-MK0060.06");			
			//administration.clickOnActiveCheckboxI1("Active");
			//administration.clickok("Ok");
			administration.clickOnExistingRow("Work Shift", "DAY", "CodeMaintenanceWorkShiftGridContainer");
			scrollToTop();
			administration.clickOnButton("Reactivate");
			clickOnTab("Query");
			administration.clickOnActiveCheckboxI1("Active");
			administration.clickok("Ok");
			administration.clickOnExistingRow("Work Shift", "DAY", "CodeMaintenanceWorkShiftGridContainer");
			//clickOnButton("Reactivate"); //TODO: find out name of button; don't see it anywhere presently	
			//Go back to query tab and reset check box to active for future test steps:
			/*administration.clickOnTabs("Query");
			administration.clickOnDivCheckbox("Active");
			administration.verifyDivCheckboxState("Active","true");*/
	
			
			//WR-35484-MK0060.07
			testStepInfo("WR-35484-MK0060.07");
			scrollToTop();
			clickOnTab("Query");
			administration.verifyTabMayPresent("Query");
			administration.validateInputFieldDisplayed("Work Shift");
			administration.validateInputFieldDisplayed("Description");
			administration.verifyButtonisDisplayed("Ok");
			administration.verifyButtonisDisplayed("Clear");
			administration.validateDivCheckboxDisplayed("Active");
			administration.verifyDivCheckboxisActive("Active");
	
	
		
			//WR-35484-MK0060.08
			testStepInfo("WR-35484-MK0060.08");
			administration.verifyCurrentTab("Query");
		
			//administration.verifyQueryTabByDefault("QUERY", "Work Shift");
	
			
			/*//WR-35484-MK0060.09
			testStepInfo("WR-35484-MK0060.09");
			administration.clickOnDivCheckbox("Active");
			administration.verifyDivCheckboxState("Active","false");
			administration.clickOnButton("Ok");
			administration.verifyTableContains("Work Shift", "ZEE", "CodeMaintenanceWorkShiftGridContainer");
	
			//WR-35484-MK0060.06
			testStepInfo("WR-35484-MK0060.06");
			clickOnTab("Query");
			administration.clickOnActiveCheckboxI1("Active");
			administration.clickok("Ok");
			administration.clickOnExistingRow("Work Shift", "ZEE", "CodeMaintenanceWorkShiftGridContainer");
			scrollToTop();
			administration.clickOnButton("Reactivate");
			clickOnTab("Query");
			administration.clickOnActiveCheckboxI1("Active");
			administration.clickok("Ok");
			administration.clickOnExistingRow("Work Shift", "ZEE", "CodeMaintenanceWorkShiftGridContainer");
			
		    //WR-35484-MK0060.10
			testStepInfo("WR-35484-MK0060.10");
			//TODO: This requirement is only for users logged in to child business unit. Not sure how best to ensure that.
			administration.verifyTableContains("Business Unit", mbu, "CodeMaintenanceWorkShiftGridContainer");
			administration.verifyTableContains("Business Unit", cbu, "CodeMaintenanceWorkShiftGridContainer");
					
						
						
			*/
	
			
			

			//WR-35484-MK0060.13
			testStepInfo("WR-35484-MK0060.13");
			administration.verifyTabMayPresent("List");
			administration.clickOnTabs("List");
			administration.verifyGridMayPresent("CodeMaintenanceWorkShiftGridContainer");
			administration.verifyColumnHeader("Work Shift", "CodeMaintenanceWorkShiftGridContainer");
			administration.verifyColumnHeader("Description", "CodeMaintenanceWorkShiftGridContainer");
			administration.verifyColumnHeader("Business Unit", "CodeMaintenanceWorkShiftGridContainer");
			
			

			//WR-35484-MK0060.14
			testStepInfo("WR-35484-MK0060.14");
			administration.verifyTabMayPresent("Work Shift");
			administration.clickOnTabs("Work Shift");
			administration.verifyCurrentTab("Work Shift");
			administration.validateInputFieldDisplayed("Work Shift");
			administration.validateInputFieldDisplayed("Description");
			administration.validateInputFieldDisplayed("Business Unit");
	
	
			//WR-35484-MK0060.15
			testStepInfo("WR-35484-MK0060.15");
			clickOnTab("Query");
			administration.clickok("Ok");
		    waitTime(2);
			administration.verifyCurrentTab("List");
		
			
			
			//WR-35484-MK0060.16
			testStepInfo("WR-35484-MK0060.16");
			administration.clickOnTabs("Work Shift");
			administration.verifyInputFieldEnabled("Description");
			
			
			//WR-35484-MK0060.20
			testStepInfo("WR-35484-MK0060.20");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Work Shift");
			administration.clickOnTabs("Work Shift");
			clickOnConfigurationButton("New","pageContent");
			administration.enterDatainInputBox("Work Shift", "DAY");
			administration.enterDatainInputBox("Description", "Morning");
			clickOnConfigurationButton("Save","pageContent");
			administration.clickonPopupButton("A duplicate record exists. Please re-enter.", "Ok");	
			clickOnConfigurationButton("Cancel","pageContent");
	
	
			
		
	
			/*//WR-35484-MK0060.20
			testStepInfo("WR-35484-MK0060.20");
			administration.clickOnTabs("Work Shift");
			administration.enterDatainInputBox("Work Shift", "");
			administration.enterDatainInputBox("Description", "");
			clickOnConfigurationButton("Save","pageContent");
			//clickOnButton("Save");
			administration.clickonPopupButton("A duplicate record already exists. Please re-enter.", "OK");	
			clickOnButton("Cancel");*/
	
		
	
			
	
	        //TODO: WR-35484-MK0060.10 - Partially Done Must be logged in to MBU for this one
			//TODO: WR-35484-MK0060.11 - Must be logged in to MBU for this one
			//TODO: WR-35484-MK0060.12 - Must be logged in to MBU for this one
			//WR-35484-MK0060.17 - Out of Scope: No such field exists in Legacy. This appears to be a copied and pasted requirement from the Subscription Identifier section.
			//WR-35484-MK0060.18 - Out of Scope: Requirement related to Report Printing.
	
	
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
