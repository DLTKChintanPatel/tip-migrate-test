	package scenarios.CodeMaintenance.Title_Occupation;
	
	import java.util.Random;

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
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login ID");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			administration.clickOnButton("Ok");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Title/Occupation");
			
			//WR-35484-MK0050.04
			testStepInfo("WR-35484-MK0050.04");			
			administration.clickOnTabs("Title/Occupation");
			administration.verifyCurrentTab("Title/Occupation");
			clickOnConfigurationButton("New","pageContent");
			administration.verifyInputFieldEnabled("Title/Occupation");
			String newTitleOrOccupation = title_Occupation+"_"+new Random().nextInt(9999);
			administration.validateInputFieldTitle("Title/Occupation",newTitleOrOccupation);
			administration.validateInputFieldTitle("Description",description);
			clickOnConfigurationButton("Save","pageContent");
			//administration.clickonPopupButton("A duplicate record exists. Please re-enter.", "Ok");
			administration.verifyDataisAlreadyCreated("Country Code","A duplicate active Personnel Title exist. Please re-enter.","A duplicate Inactive Personnel Title exist. Please re-enter.", "Ok",newTitleOrOccupation);
			//A duplicate active Personnel Title exist. Please re-enter.
			clickOnConfigurationButton("Cancel","pageContent");
			clickOnTab("Query");
			//administration.clickOnDivCheckbox("Active");
			administration.clickTitleok("Ok");
			clickOnTab("List");
			administration.verifyuserMayCreateRecord("specificInstructionListGridContainer", newTitleOrOccupation,"Title/Occupation");
	
	
	
			//WR-35484-MK0050.19
			testStepInfo("WR-35484-MK0050.19");
			administration.clickOnExistingRow("Title/Occupation", newTitleOrOccupation, "specificInstructionListGridContainer");
			scrollToTop();
			administration.movetobutton("Delete");
			administration.clickonPopupButton("Do you want to Delete the Record?", "No");
			administration.verifyTableContains("Title/Occupation", newTitleOrOccupation, "specificInstructionListGridContainer");

			//WR-35484-MK0050.05
			testStepInfo("WR-35484-MK0050.05");
			administration.clickOnExistingRow("Title/Occupation", newTitleOrOccupation, "specificInstructionListGridContainer");
			administration.movetobutton("Delete");
			//Do you want to Delete the Record?
			administration.clickonDeletePopupButton("Do you want to Delete the Record?", "Yes");
			verifyRecordIsDeleted("Title/Occupation", newTitleOrOccupation, "specificInstructionListGridContainer");

			//WR-35484-MK0050.09
			testStepInfo("WR-35484-MK0050.09");
			administration.clickOnTabs("Query");
			administration.clickOnDivCheckboxTitle("Active");
			administration.verifyDivCheckboxisFalseTitle("Active");
			administration.clickTitleok("Ok");
			// here it should redirect to List page but it is redirecting to titlepage 
			administration.clickOnTabs("List");
			administration.verifyTableContains("Title/Occupation",newTitleOrOccupation, "specificInstructionListGridContainer");
	
	
			//WR-35484-MK0050.06
			testStepInfo("WR-35484-MK0050.06");
			administration.clickOnExistingRow("Title/Occupation",newTitleOrOccupation, "specificInstructionListGridContainer");
			scrollToTop();
			administration.clickOnButtonTitle("Reactivate");
			administration.clickOnTabs("Query");
			
			administration.clickTitleok("Ok");
			
			
			//WR-35484-MK0050.07
			testStepInfo("WR-35484-MK0050.07");
			administration.clickOnTabs("Title/Occupation");
			administration.verifyTabMayPresent("Title/Occupation");
			administration.validateInputFieldDisplayed("Title/Occupation");
			administration.validateInputFieldDisplayed("Description");
		
			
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
			administration.validateInputFieldTitle("Title/Occupation", newTitleOrOccupation);
			administration.validateInputFieldTitle("Description",description);
			clickOnConfigurationButton("Save","pageContent");
			waitTime(2);
			administration.clickonPopupButton("A duplicate active Personnel Title exist. Please re-enter", "Ok");
			clickOnConfigurationButton("Cancel","pageContent");
			
			//WR-35484-MK0050.01
			testStepInfo("WR-35484-MK0050.01");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			administration.clickonMenuItemAccessDropdownIcon("Access Type","Title/Occupation","tab_identification","Form");
			administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
			administration.scrollUpMenuItemAccess();
			administration.clickOnTabs("Menu Item Access");
			waitTime(2);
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
			administration.clickonMenuItemAccessDropdownIcon("Access Type","Title/Occupation","tab_identification","Form");
			administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
			administration.scrollUpMenuItemAccess();
			administration.clickOnTabs("Menu Item Access");
			waitTime(2);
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
			administration.clickonMenuItemAccessDropdownIcon("Access Type","Title/Occupation","tab_identification","Form");
			administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
			administration.scrollUpMenuItemAccess();
			accessControl.SelectValueFromDropdownMenuItemAccess("E");
			clickOnButton("Default All");
			waitTime(2);
			clickOnAccessControlButton("Save","tab_identification");
			administration.clickOnTabs("Menu Item Access");
			clickOnAccessControlButton("Save","tab_identification");
			logout();
			login();
			clickOnSideTab("Access Control");
			administration.verifyACTabMayPresent("Title/Occupation");
			clickOnAccessControlTab("Title/Occupation");
			administration.verifyQueryTabByDefault("Query", "Title/Occupation");
			administration.clickOnTabs("Title/Occupation");
			administration.verifyButtonIsEnabled("pageContent", "New");
			
			testStepInfo("To Stablize the application");
			administration.clickOnTabs("Query");
			clickOnButton("Ok");
			waitTime(2);
			administration.clickOnExistingRow("Title/Occupation", newTitleOrOccupation, "specificInstructionListGridContainer");
			administration.movetobutton("Delete");
			//Do you want to Delete the Record?
			administration.clickonDeletePopupButton("Do you want to Delete the Record?", "Yes");
	
			//TODO: WR-35484-MK0050.10 - Must be logged in to MBU for this one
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
