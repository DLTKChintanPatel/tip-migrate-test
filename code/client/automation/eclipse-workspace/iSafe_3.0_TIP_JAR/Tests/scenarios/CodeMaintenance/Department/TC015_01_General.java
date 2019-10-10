	package scenarios.CodeMaintenance.Department;
	
	import java.util.Random;
	import baseClass.BaseClass;
	import iSAFE.ApplicationKeywords;
	import pages.AccessControl;
	import pages.Administration;
	import pages.ReceivingInspectionModule.ReceivingInspection;

	public class TC015_01_General extends ApplicationKeywords{
	
		BaseClass obj;
		AccessControl accessControl;
		Administration administration;
		ReceivingInspection receivingInspection;
	
		public TC015_01_General(BaseClass obj) {
			super(obj);
			this.obj = obj;
		}

		public void department_General()
		{
			obj.driver = driver;
			accessControl = new AccessControl(obj);
			administration = new Administration(obj);
			receivingInspection = new ReceivingInspection(obj);

			String loginId = retrieve("LoginId");
			String departmentNumber = retrieve("DepartmentNumber");
			String departmentCode = retrieve("DepartmentCode");
			String departmentName = retrieve("DepartmentName");
			int iteration = 1;

			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login ID");	
			accessControl.enterQueryDetails("Login ID", loginId);
			administration.clickOnButton("Ok");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Department");
			
			//WR-35484-MK0030.04
			testStepInfo("WR-35484-MK0030.04");
			setValueInSpecificField("print-view-container", "Department Number", departmentNumber, false);
			clickOnConfigurationButton("Ok","print-view-container");
			if(verifyGridIsEmpty("CodeMaintenanceDepartmentListGridContainer")) {
				clickOnTab("Query");
				setValueInSpecificField("print-view-container", "Department Number", departmentNumber, false);
				receivingInspection.selectDeselectCheckboxInReceivingInspection("Active", false);
				clickOnConfigurationButton("Ok","print-view-container");
				if(verifyGridIsEmpty("CodeMaintenanceDepartmentListGridContainer")){
					iteration = 2;
				}else{
					administration.clickOnButtonTitle("Reactivate");
				}
			}
			for(int i=1; i<=iteration; i++) {
				clickOnConfigurationButton("New", "pageContent");
				administration.verifyCurrentTab("Department");
				administration.verifyInputFieldEnabled("Department Number");
				administration.enterdepartmentcodeI1("Department Number", departmentNumber);
				administration.enterdepartmentcodeI1("Department Code", departmentCode);
				administration.enterdepartmentcodeI1("Department  Name", departmentName);
				clickOnConfigurationButton("Save", "pageContent");
			}
			administration.verifyDataisAlreadyCreated("Country Code","A duplicate record exists. Please re-enter.","A duplicate inactive record already exists in the database. Please re-enter.", "Ok", departmentNumber);
			clickOnConfigurationButton("Save","pageContent");
			clickOnTab("Query");
			administration.clickok("Ok");
			clickOnTab("List");
			filterGridColumn("Department Number", departmentNumber);
			administration.verifyuserMayCreateRecord("CodeMaintenanceDepartmentListGridContainer", departmentNumber,"Department Number");
	
			//WR-35484-MK0030.20
			testStepInfo("WR-35484-MK0030.20");
			administration.clickOnExistingRow("Department Number", departmentNumber, "CodeMaintenanceDepartmentListGridContainer");
			administration.movetobutton("Delete");
			administration.clickonPopupButton("Delete Record?", "No");
			administration.verifyTableContains("Department Number", departmentNumber, "CodeMaintenanceDepartmentListGridContainer");

			//WR-35484-MK0030.05
			testStepInfo("WR-35484-MK0030.05");
			administration.clickOnExistingRow("Department Number", departmentNumber, "CodeMaintenanceDepartmentListGridContainer");
			administration.movetobutton("Delete");
			administration.clickonDeletePopupButton("Delete Record?", "Yes");

			//WR-35484-MK0030.09
			testStepInfo("WR-35484-MK0030.09");
			clickOnTab("Query");
			administration.clickOnCountryCodeActiveCheckboxtoMakeInactive("Active");
			administration.clickok("Ok");
			filterGridColumn("Department Number", departmentNumber);
			administration.verifyTableContains("Department Number", departmentNumber, "CodeMaintenanceDepartmentListGridContainer");
	
			//WR-35484-MK0030.06
			testStepInfo("WR-35484-MK0030.06");
			administration.clickOnExistingRow("Department Number", departmentNumber, "CodeMaintenanceDepartmentListGridContainer");
			scrollToTop();
			scrollToTop();
			administration.clickOnButton("Reactivate");
			clickOnTab("Query");
			administration.clickOnCountryCodeInActiveCheckboxtoMakeActive("Active");
			administration.clickok("Ok");
			filterGridColumn("Department Number", departmentNumber);
			administration.verifyuserMayCreateRecord("CodeMaintenanceDepartmentListGridContainer", departmentNumber,"Department Number");

			//WR-35484-MK0030.07
			testStepInfo("WR-35484-MK0030.07");
			scrollToTop();
			clickOnTab("Query");
			administration.verifyTabMayPresent("Query");
			administration.validateInputFieldDisplayed("Department Number");
			administration.validateInputFieldDisplayed("Department Code");
			administration.validateInputFieldDisplayed("Department  Name");
			administration.verifyButtonisDisplayedI1("Ok");
			administration.verifyButtonisDisplayedI1("Clear");
			administration.validateDivCheckboxDisplayedI1("Active");
			administration.verifyDivCheckboxisActiveI1("Active");

			//WR-35484-MK0030.08
			testStepInfo("WR-35484-MK0030.08");
			administration.verifyQueryTabByDefault("Query", "Department Number");
		
			//WR-35484-MK0030.13
			testStepInfo("WR-35484-MK0030.13");
			administration.verifyTabMayPresent("List");
			administration.clickOnTabs("List");
			administration.verifyGridMayPresent("CodeMaintenanceDepartmentListGridContainer");
			administration.verifyColumnHeader("Department Number", "CodeMaintenanceDepartmentListGridContainer");
			administration.verifyColumnHeader("Department Code", "CodeMaintenanceDepartmentListGridContainer");
			administration.verifyColumnHeader("Department Name", "CodeMaintenanceDepartmentListGridContainer");
			administration.verifyColumnHeader("Business Unit", "CodeMaintenanceDepartmentListGridContainer");
			administration.verifyColumnHeader("Allow Department Number to be available on the DM Viewer Query dropdown selections when the user is not logged in", "CodeMaintenanceDepartmentListGridContainer");

			//WR-35484-MK0030.14
			testStepInfo("WR-35484-MK0030.14");
			administration.verifyTabMayPresent("Department");
			administration.clickOnTabs("Department");
			administration.verifyCurrentTab("Department");
			administration.validateInputFieldDisplayed("Department Number");
			administration.validateInputFieldDisplayed("Department Code");
			administration.validateInputFieldDisplayed("Department  Name");
			administration.validateInputFieldDisplayed("Business Unit");
			administration.validateDivCheckboxDisplayedI2("Allow Department Number to be available on the DM Viewer Query dropdown selections when the user is not logged in");
	
			//WR-35484-MK0030.15
			testStepInfo("WR-35484-MK0030.15");
			clickOnTab("Query");
			administration.clickok("Ok");
			administration.verifyCurrentTab("List");

			//WR-35484-MK0030.16
			testStepInfo("WR-35484-MK0030.16");
			administration.clickOnTabs("Department");
			administration.verifyInputFieldEnabled("Department Number");
	
			//WR-35484-MK0030.17
			testStepInfo("WR-35484-MK0030.17");
			administration.verifyInputFieldEnabled("Department  Name");
	
			//WR-35484-MK0030.18
			testStepInfo("WR-35484-MK0030.18");
			administration.validateDivCheckboxDisplayedI2("Allow Department Number to be available on the DM Viewer Query dropdown selections when the user is not logged in");
	
			//WR-35484-MK0030.21
			testStepInfo("WR-35484-MK0030.21");
			//NOTE: The departmentNumber used here should have the check box on this screen unchecked since it VALaults that way when creating a new record.
			//Although I don't think that matters for the duplicate message; I think only the number and Business Unit have to be identical?
			clickOnConfigurationButton("New","pageContent");
			administration.verifyCurrentTab("Department");
			administration.verifyInputFieldEnabledI1("Department Number","456");
			administration.enterdepartmentcodeI1("Department Number", departmentNumber);
			administration.enterdepartmentcodeI1("Department Code",departmentCode);	
			administration.enterdepartmentcodeI1("Department  Name",departmentName);	
			clickOnConfigurationButton("Save","pageContent");
			administration.clickonPopupButton("A duplicate record exists. Please re-enter.", "Ok");
			clickOnConfigurationButton("Cancel","pageContent");

			//WR-35484-MK0030.01
			testStepInfo("WR-35484-MK0030.01");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			filterGridColumn("Security Group", "SUPERUSER");
			accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Department","Form","N");
			clickOnAccessControlButton("Save","tab_identification");

			clickOnTab("Security Group List");
			filterGridColumn("Security Group", "ENGINEER");
			accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Department","Form","N");
			clickOnAccessControlButton("Save","tab_identification");

			logout();
			login();

			clickOnSideTab("Access Control");
			administration.verifyACTabMayNotPresent("Department");
	
			//WR-35484-MK0030.02
			testStepInfo("WR-35484-MK0030.02");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			filterGridColumn("Security Group", "SUPERUSER");
			accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Department","Form","V");
			clickOnAccessControlButton("Save","tab_identification");

			clickOnTab("Security Group List");
			filterGridColumn("Security Group", "ENGINEER");
			accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Department","Form","V");
			clickOnAccessControlButton("Save","tab_identification");

			logout();
			login();

			clickOnSideTab("Access Control");
			administration.verifyACTabMayPresent("Department");
			clickOnAccessControlTab("Department");
			accessControl.verifyButtonisDisabled("New","pageContent");			
			
			//WR-35484-MK0030.03
			testStepInfo("WR-35484-MK0030.03");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			filterGridColumn("Security Group", "SUPERUSER");
			accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Department","Form","E");
			accessControl.SelectValueFromDropdownMenuItemAccess("E");
			clickOnButton("Default All");
			clickOnAccessControlButton("Save","tab_identification");
			clickOnAccessControlButton("Save","tab_identification");

			clickOnTab("Security Group List");
			filterGridColumn("Security Group", "ENGINEER");
			accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Department","Form","E");
			accessControl.SelectValueFromDropdownMenuItemAccess("E");
			clickOnButton("Default All");
			clickOnAccessControlButton("Save","tab_identification");

			logout();
			login();

			clickOnSideTab("Access Control");
			administration.verifyACTabMayPresent("Department");
			clickOnAccessControlTab("Department");
			administration.verifyQueryTabByDefault("Query", "Department Number");
			administration.clickOnTabs("List");
			administration.verifyButtonIsEnabled("pageContent", "New");
			
			testStepInfo("To Stablize the application");
			administration.clickOnTabs("Query");
			clickOnButton("Ok");
			administration.clickOnExistingRow("Department Number", departmentNumber, "CodeMaintenanceDepartmentListGridContainer");
			administration.movetobutton("Delete");
			administration.clickonDeletePopupButton("Delete Record?", "Yes");

			//TODO: WR-35484-MK0030.10 - Must be logged in to MBU for this one
			//TODO: WR-35484-MK0030.11 - Must be logged in to MBU for this one
			//TODO: WR-35484-MK0030.12 - Must be logged in to MBU for this one
			//WR-35484-MK0030.19 - Out of Scope: Requirement related to Report Printing.

			if(accessControl.testFailure || administration.testFailure || receivingInspection.testFailure) {
				this.testFailure = true;
			}
		}
	}