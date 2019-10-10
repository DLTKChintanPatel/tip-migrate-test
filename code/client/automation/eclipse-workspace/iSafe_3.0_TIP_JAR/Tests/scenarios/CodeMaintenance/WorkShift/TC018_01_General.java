	package scenarios.CodeMaintenance.WorkShift;
	
	import baseClass.BaseClass;
	import iSAFE.ApplicationKeywords;
	import pages.AccessControl;
	import pages.Administration;
	import pages.ReceivingInspectionModule.ReceivingInspection;

	public class TC018_01_General extends ApplicationKeywords{
	
		BaseClass obj;
		AccessControl accessControl;
		Administration administration;
		ReceivingInspection receivingInspection;
	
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
			receivingInspection = new ReceivingInspection(obj);

			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			int iteration = 1;

			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login ID");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			administration.clickOnButton("Ok");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Work Shift");

			//WR-35484-MK0060.04
			testStepInfo("WR-35484-MK0060.04");
			setValueInSpecificField("print-view-container", "Work Shift", "DAY", false);
			clickOnConfigurationButton("Ok","print-view-container");
			if(verifyGridIsEmpty("CodeMaintenanceWorkShiftGridContainer")){
				clickOnTab("Query");
				setValueInSpecificField("print-view-container", "Work Shift", "DAY", false);
				receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", false);
				clickOnConfigurationButton("Ok","print-view-container");
				if(!(administration.verifyIsCurrentTabSelected("Work Shift"))){
					iteration = 2;
				}else{
					administration.clickOnButtonTitle("Reactivate");
				}
			}
			for(int i=1; i<=iteration; i++){
				clickOnConfigurationButton("New","pageContent");
				administration.verifyCurrentTab("Work Shift");
				administration.verifyInputFieldEnabled("Work Shift");
				administration.enterdepartmentcodeI1("Work Shift","DAY");
				administration.enterdepartmentcodeI1("Description","Morning");
				clickOnConfigurationButton("Save","pageContent");
			}

			administration.clickonPopupButton("A duplicate record exists. Please re-enter.", "Ok");
			clickOnConfigurationButton("Cancel","pageContent");
			clickOnTab("Query");
			administration.clickok("Ok");
			clickOnTab("Query");
			administration.clickok("Ok");
			clickOnTab("List");
			filterGridColumn("Work Shift", "DAY");
			administration.verifyuserMayCreateRecord("CodeMaintenanceWorkShiftGridContainer", "DAY","Work Shift");

			//WR-35484-MK0060.19
			testStepInfo("WR-35484-MK0060.19");
			administration.clickOnExistingRow("Work Shift", "DAY", "CodeMaintenanceWorkShiftGridContainer");
			administration.movetobutton("Delete");
			administration.clickonPopupButton("Delete Record?", "No");
			administration.verifyTableContains("Work Shift", "DAY", "CodeMaintenanceWorkShiftGridContainer");

			//WR-35484-MK0060.05
			testStepInfo("WR-35484-MK0060.05");
			administration.clickOnExistingRow("Work Shift", "DAY", "CodeMaintenanceWorkShiftGridContainer");
			administration.movetobutton("Delete");
			administration.clickonDeletePopupButton("Delete Record?", "Yes");

			//WR-35484-MK0060.09
			testStepInfo("WR-35484-MK0060.09");
			clickOnTab("Query");
			receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", false);
			administration.clickok("Ok");
			clickOnTab("Query");
			receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", false);
			administration.clickok("Ok");
			filterGridColumn("Work Shift", "DAY");
			administration.verifyTableContains("Work Shift", "DAY", "CodeMaintenanceWorkShiftGridContainer");
			
			//WR-35484-MK0060.06
			testStepInfo("WR-35484-MK0060.06");			
			administration.clickOnExistingRow("Work Shift", "DAY", "CodeMaintenanceWorkShiftGridContainer");
			scrollToTop();
			administration.clickOnButton("Reactivate");
			clickOnTab("Query");
			receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", true);
			administration.clickok("Ok");
			clickOnTab("Query");
			receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", true);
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
	
			//WR-35484-MK0060.01
			testStepInfo("WR-35484-MK0060.01");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			filterGridColumn("Security Group", "SUPERUSER");
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Work Shift","Form","N");
			clickOnAccessControlButton("Save","tab_identification");

			clickOnTab("Security Group List");
			filterGridColumn("Security Group", "ENGINEER");
			accessControl.clickOnExistingGridColumn("Security Group", "ENGINEER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Work Shift","Form","N");
			clickOnAccessControlButton("Save","tab_identification");

			logout();
			login();
			clickOnSideTab("Access Control");
			administration.verifyACTabMayNotPresent("Work Shift");

			//WR-35484-MK0060.02
			testStepInfo("WR-35484-MK0060.02");
			clickOnAccessControlTab("Menu Item Access");
			filterGridColumn("Security Group", "SUPERUSER");
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Work Shift","Form","V");
			clickOnAccessControlButton("Save","tab_identification");

			clickOnTab("Security Group List");
			filterGridColumn("Security Group", "ENGINEER");
			accessControl.clickOnExistingGridColumn("Security Group", "ENGINEER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Work Shift","Form","V");
			clickOnAccessControlButton("Save","tab_identification");

			logout();
			login();
			clickOnSideTab("Access Control");
			administration.verifyACTabMayPresent("Work Shift");
			clickOnAccessControlTab("Work Shift");
			accessControl.verifyButtonisDisabled("New","pageContent");
	
			//WR-35484-MK0060.03
			logout();
			login();
			testStepInfo("WR-35484-MK0060.03");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			filterGridColumn("Security Group", "SUPERUSER");
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Work Shift","Form","E");
			clickOnAccessControlButton("Save","tab_identification");

			clickOnTab("Security Group List");
			filterGridColumn("Security Group", "ENGINEER");
			accessControl.clickOnExistingGridColumn("Security Group", "ENGINEER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Work Shift","Form","E");
			clickOnAccessControlButton("Save","tab_identification");

			logout();
			login();
			clickOnSideTab("Access Control");
			administration.verifyACTabMayPresent("Work Shift");
			clickOnAccessControlTab("Work Shift");
			administration.verifyQueryTabByDefault("Query", "Work Shift");
			administration.verifyButtonIsEnabled("pageContent", "New");

	        //TODO: WR-35484-MK0060.10 - Partially Done Must be logged in to MBU for this one
			//TODO: WR-35484-MK0060.11 - Must be logged in to MBU for this one
			//TODO: WR-35484-MK0060.12 - Must be logged in to MBU for this one
			//WR-35484-MK0060.17 - Out of Scope: No such field exists in Legacy. This appears to be a copied and pasted requirement from the Subscription Identifier section.
			//WR-35484-MK0060.18 - Out of Scope: Requirement related to Report Printing.
	
			if(accessControl.testFailure || administration.testFailure) {
				this.testFailure = true;
			}
		}
	}
