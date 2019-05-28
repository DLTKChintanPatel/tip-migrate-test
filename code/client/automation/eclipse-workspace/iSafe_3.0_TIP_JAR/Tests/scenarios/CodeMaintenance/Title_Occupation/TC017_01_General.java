	package scenarios.CodeMaintenance.Title_Occupation;
	
	import baseClass.BaseClass;
	import iSAFE.ApplicationKeywords;
	import pages.AccessControl;
	import pages.Administration;
	import pages.Login_Logout;
	
	public class TC017_01_General extends ApplicationKeywords{
	
		BaseClass obj;
		AccessControl accessControl;
		Login_Logout login_logout;
		Administration administration;
	
		public TC017_01_General(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;
	
		}
	
	
		public void title_Occupation_General()
		{
			obj.driver = driver;
	
			accessControl = new AccessControl(obj);
			administration = new Administration(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			String title_Occupation = retrieve("Title_Occupation");
			String description = retrieve("Description");
			String inactiveTitle_Occupation = retrieve("InactiveTitle_Occupation");
			String mbu = retrieve("MasterBusinessUnit");
			String cbu = retrieve("ChildBusinessUnit");
			clickOnSideTab("Access Control");
			//clickOnAccessControlTab("Title/Occupation");
	
	
	
			//WR-35484-MK0050.01
			testStepInfo("WR-35484-MK0050.01");
			clickOnAccessControlTab("Menu Item Access");
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			waitTime(3);
			administration.clickonMenuItemAccessDropdownIcon("Access Type","Title/Occupation","tab_identification","Form");
			waitTime(3);
			administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
			waitTime(3);
			administration.scrollUpMenuItemAccess();
			administration.clickOnTabs("Menu Item Access");
			clickOnAccessControlButton("Save","tab_identification");
			logout();
			login();
			clickOnSideTab("Access Control");
			administration.verifyACTabMayNotPresent("Title/Occupation");
	
			
			//WR-35484-MK0050.02
			testStepInfo("WR-35484-MK0050.02");
			clickOnAccessControlTab("Menu Item Access");
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			waitTime(3);
			administration.clickonMenuItemAccessDropdownIcon("Access Type","Title/Occupation","tab_identification","Form");
			waitTime(3);
			administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
			waitTime(3);
			administration.scrollUpMenuItemAccess();
			administration.clickOnTabs("Menu Item Access");
			clickOnAccessControlButton("Save","tab_identification");
			logout();
			login();
			clickOnSideTab("Access Control");
			administration.verifyACTabMayPresent("Title/Occupation");
			clickOnAccessControlTab("Title/Occupation");
			accessControl.verifyButtonisDisabled("New","pageContent");
	
			//WR-35484-MK0050.03
			testStepInfo("WR-35484-MK0050.03");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			waitTime(3);
			administration.clickonMenuItemAccessDropdownIcon("Access Type","Title/Occupation","tab_identification","Form");
			waitTime(3);
			administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
			waitTime(3);
			administration.scrollUpMenuItemAccess();
			accessControl.SelectValueFromDropdownMenuItemAccess("E");
			clickOnButton("Default All");
			clickOnAccessControlButton("Save","tab_identification");
			administration.clickOnTabs("Menu Item Access");
			clickOnAccessControlButton("Save","tab_identification");
			logout();
			login();
			clickOnSideTab("Access Control");
			administration.verifyACTabMayPresent("Title/Occupation");
			clickOnAccessControlTab("Title/Occupation");
	
	
			//WR-35484-MK0050.04
			testStepInfo("WR-35484-MK0050.04");			
			administration.clickOnTabs("Title/Occupation");
			administration.verifyCurrentTab("Title/Occupation");
			clickOnConfigurationButton("New","pageContent");
			administration.verifyInputFieldEnabled("Title/Occupation");
			administration.validateInputFieldTitle("Title/Occupation","TEST");
			administration.validateInputFieldTitle("Description","TEST");
			clickOnConfigurationButton("Save","pageContent");
			//administration.clickonPopupButton("A duplicate record exists. Please re-enter.", "Ok");
			administration.clickonPopupButton("A duplicate active Personnel Title exist. Please re-enter.", "Ok");
			//A duplicate active Personnel Title exist. Please re-enter.
			clickOnConfigurationButton("Cancel","pageContent");
			clickOnTab("Query");
			//administration.clickOnDivCheckbox("Active");
			administration.clickTitleok("Ok");
			clickOnTab("List");
			administration.verifyuserMayCreateRecord("specificInstructionListGridContainer", "TEST","Title/Occupation");
	
	
	
			//WR-35484-MK0050.19
			testStepInfo("WR-35484-MK0050.19");
			administration.clickOnExistingRow("Title/Occupation", "TEST", "specificInstructionListGridContainer");
			scrollToTop();
		
			administration.movetobutton("Delete");
			administration.clickonDeletePopupButton("Do you want to Delete the Record?", "No");
	
			//WR-35484-MK0050.05
			testStepInfo("WR-35484-MK0050.05");
			administration.clickOnExistingRow("Title/Occupation", "TEST", "specificInstructionListGridContainer");
			administration.movetobutton("Delete");
			//Do you want to Delete the Record?
			administration.clickonDeletePopupButton("Do you want to Delete the Record?", "Yes");
	
			//WR-35484-MK0050.09
			testStepInfo("WR-35484-MK0050.09");
			administration.clickOnTabs("Query");
			administration.clickOnDivCheckboxTitle("Active");
			administration.verifyDivCheckboxisFalseTitle("Active");
			administration.clickTitleok("Ok");
			// here it should redirect to List page but it is redirecting to titlepage 
			administration.clickOnTabs("List");
			administration.verifyTableContains("Title/Occupation", "TEST", "specificInstructionListGridContainer");
	
	
			//WR-35484-MK0050.06
			testStepInfo("WR-35484-MK0050.06");
			administration.clickOnExistingRow("Title/Occupation", "TEST", "specificInstructionListGridContainer");
			scrollToTop();
			administration.clickOnButtonTitle("Reactivate");
			//TODO: find out name of button; don't see it anywhere presently		
			//Go back to query tab and reset check box to active for future test steps:
			administration.clickOnTabs("Query");
			//administration.clickOnDivCheckboxTitle("Active");
			//administration.clickok("Ok");
			/*administration.clickOnDivCheckbox("Active");
			administration.verifyDivCheckboxState("Active","true");*/
			administration.clickTitleok("Ok");
			
			
			//WR-35484-MK0050.07
			testStepInfo("WR-35484-MK0050.07");
			administration.clickOnTabs("Title/Occupation");
			administration.verifyTabMayPresent("Title/Occupation");
			administration.validateInputFieldDisplayed("Title/Occupation");
			administration.validateInputFieldDisplayed("Description");
			//administration.verifyButtonisDisplayedI1("Ok");
			//administration.verifyButtonisDisplayedI1("Clear");
			//administration.validateDivCheckboxDisplayedI1("Active");
			//administration.verifyDivCheckboxisActiveTitle("Active");
	
			
			
			//WR-35484-MK0050.16
			testStepInfo("WR-35484-MK0050.16");
			administration.verifyInputFieldEnabled("Description");		
	
	
			//WR-35484-MK0050.08
			testStepInfo("WR-35484-MK0050.08");
			administration.clickOnTabs("Query");
			administration.verifyCurrentTab("Query");
			administration.verifyQueryTabByDefault("Query", "Title/Occupation");
			//WR-35484-MK0050.15
			testStepInfo("WR-35484-MK0050.15");
			clickOnTab("Query");
			administration.clickTitleok("Ok");
			waitTime(2);
			administration.verifyCurrentTab("List");
	
			
			
		
			
		/*	//WR-35484-MK0050.10
			testStepInfo("WR-35484-MK0050.10");
			//TODO: This requirement is only for users logged in to child business unit. Not sure how best to ensure that.
			administration.verifyTableContains("Business Unit", mbu, "specificInstructionListGridContainer");
			administration.verifyTableContains("Business Unit", cbu, "specificInstructionListGridContainer");
	*/
	
			//WR-35484-MK0050.13
			testStepInfo("WR-35484-MK0050.13");
			administration.verifyTabMayPresent("List");
			administration.verifyGridMayPresent("specificInstructionListGridContainer");
			administration.verifyColumnHeader("Title/Occupation", "specificInstructionListGridContainer");
			administration.verifyColumnHeader("Description", "specificInstructionListGridContainer");
			administration.verifyColumnHeader("Business Unit", "specificInstructionListGridContainer");
	       
			//WR-35484-MK0050.14
			testStepInfo("WR-35484-MK0050.14");
			administration.verifyTabMayPresent("Title/Occupation");
			administration.clickOnTabs("Title/Occupation");
			administration.verifyCurrentTab("Title/Occupation");
			administration.validateInputFieldDisplayed("Title/Occupation");
			administration.validateInputFieldDisplayed("Description");
			administration.validateInputFieldDisplayed("Business Unit");
		
			
			
		
			//WR-35484-MK0050.20
			testStepInfo("WR-35484-MK0050.20");
			administration.clickOnTabs("Title/Occupation");
			clickOnConfigurationButton("New","pageContent");
			administration.validateInputFieldTitle("Title/Occupation", "TEST");
			administration.validateInputFieldTitle("Description", "TEST");
			clickOnConfigurationButton("Save","pageContent");
			administration.clickonPopupButton("A duplicate active Personnel Title exist. Please re-enter", "Ok");
			//administration.clickonPopupButton("A duplicate record already exists. Please re-enter.", "OK");
			//A duplicate active Personnel Title exist. Please re-enter
			clickOnConfigurationButton("Cancel","pageContent");
			
	
	
	
	
	

	
	
			//TODO: WR-35484-MK0050.11 - Must be logged in to MBU for this one
			//TODO: WR-35484-MK0050.12 - Must be logged in to MBU for this one
			//WR-35484-MK0050.17 - Out of Scope: No such field exists in Legacy. This appears to be a copied and pasted requirement from the Subscription Identifier section.
			//WR-35484-MK0050.18 - Out of Scope: Requirement related to Report Printing.
	
	
			if(accessControl.testFailure || administration.testFailure||login_logout.testFailure) {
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
