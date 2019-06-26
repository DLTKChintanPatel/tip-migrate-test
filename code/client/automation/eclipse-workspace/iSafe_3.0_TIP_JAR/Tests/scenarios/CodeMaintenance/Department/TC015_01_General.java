	package scenarios.CodeMaintenance.Department;
	
	import java.util.Random;
	import baseClass.BaseClass;
	import iSAFE.ApplicationKeywords;
	import pages.AccessControl;
	import pages.Administration;
	import pages.Login_Logout;
	
	public class TC015_01_General extends ApplicationKeywords{
	
		BaseClass obj;
		AccessControl accessControl;
		Login_Logout login_logout;
		Administration administration;
	
		public TC015_01_General(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;
	
		}
	
	
		public void department_General()
		{
			obj.driver = driver;
	
			accessControl = new AccessControl(obj);
			administration = new Administration(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			String departmentNumber = retrieve("DepartmentNumber");
			String departmentCode = retrieve("DepartmentCode");
			String departmentName = retrieve("DepartmentName");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login ID");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			administration.clickOnButton("Ok");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Department");
			
			//WR-35484-MK0030.04
			testStepInfo("WR-35484-MK0030.04");
			clickOnConfigurationButton("New","pageContent");
			administration.verifyCurrentTab("Department");
			administration.verifyInputFieldEnabled("Department Number");
			String newDepartmentNumber = departmentNumber+"_"+new Random().nextInt(9999);
			administration.enterdepartmentcodeI1("Department Number",newDepartmentNumber);
			administration.enterdepartmentcodeI1("Department Code",departmentCode);	
			administration.enterdepartmentcodeI1("Department  Name",departmentName);	
			clickOnConfigurationButton("Save","pageContent");
			administration.verifyDataisAlreadyCreated("Country Code","A duplicate record exists. Please re-enter.","A duplicate inactive record already exists in the database. Please re-enter.", "Ok",newDepartmentNumber);
			clickOnConfigurationButton("Save","pageContent");
			clickOnTab("Query");
			//administration.enterdepartmentcodeI1("Department Number",newDepartmentNumber);
			administration.clickok("Ok");
			clickOnTab("List");
			waitTime(2);
			administration.verifyuserMayCreateRecord("CodeMaintenanceDepartmentListGridContainer", newDepartmentNumber,"Department Number");
	
			//WR-35484-MK0030.20
			testStepInfo("WR-35484-MK0030.20");
			administration.clickOnExistingRow("Department Number", newDepartmentNumber, "CodeMaintenanceDepartmentListGridContainer");
			waitTime(5);
			administration.movetobutton("Delete");
			administration.clickonPopupButton("Delete Record?", "No");
			administration.verifyTableContains("Department Number", newDepartmentNumber, "CodeMaintenanceDepartmentListGridContainer");

			//WR-35484-MK0030.05
			testStepInfo("WR-35484-MK0030.05");
			administration.clickOnExistingRow("Department Number", newDepartmentNumber, "CodeMaintenanceDepartmentListGridContainer");
			administration.movetobutton("Delete");
			waitTime(2);
			administration.clickonDeletePopupButton("Delete Record?", "Yes");
			verifyRecordIsDeleted("Department Number", newDepartmentNumber, "CodeMaintenanceDepartmentListGridContainer");

			//WR-35484-MK0030.09
			testStepInfo("WR-35484-MK0030.09");
			clickOnTab("Query");
			administration.clickOnCountryCodeActiveCheckboxtoMakeInactive("Active");
			//administration.verifyDivCheckboxState("Active","false");
			administration.clickok("Ok");
			//failed here 
			administration.verifyTableContains("Department Number", newDepartmentNumber, "CodeMaintenanceDepartmentListGridContainer");
	
			//WR-35484-MK0030.06
			testStepInfo("WR-35484-MK0030.06");
			administration.clickOnExistingRow("Department Number", newDepartmentNumber, "CodeMaintenanceDepartmentListGridContainer");
			scrollToTop();
			scrollToTop();
			administration.clickOnButton("Reactivate");
			clickOnTab("Query");
			administration.clickOnCountryCodeInActiveCheckboxtoMakeActive("Active");
			administration.clickok("Ok");
			administration.verifyuserMayCreateRecord("CodeMaintenanceDepartmentListGridContainer", newDepartmentNumber,"Department Number");	
	
	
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
			waitTime(2);
			administration.verifyCurrentTab("List");
	
			//WR-35484-MK0030.16
			testStepInfo("WR-35484-MK0030.16");
			administration.clickOnTabs("Department");
			waitTime(5);
			administration.verifyInputFieldEnabled("Department Number");
	
			//WR-35484-MK0030.17
			testStepInfo("WR-35484-MK0030.17");
			administration.verifyInputFieldEnabled("Department  Name");
	
			//WR-35484-MK0030.18
			testStepInfo("WR-35484-MK0030.18");
			waitTime(5);
			administration.validateDivCheckboxDisplayedI2("Allow Department Number to be available on the DM Viewer Query dropdown selections when the user is not logged in");
	
			//WR-35484-MK0030.21
			testStepInfo("WR-35484-MK0030.21");
			//NOTE: The departmentNumber used here should have the check box on this screen unchecked since it VALaults that way when creating a new record.
			//Although I don't think that matters for the duplicate message; I think only the number and Business Unit have to be identical?
			clickOnConfigurationButton("New","pageContent");
			administration.verifyCurrentTab("Department");
			administration.verifyInputFieldEnabledI1("Department Number","456");
			administration.enterdepartmentcodeI1("Department Number",newDepartmentNumber);
			administration.enterdepartmentcodeI1("Department Code",departmentCode);	
			administration.enterdepartmentcodeI1("Department  Name",departmentName);	
			clickOnConfigurationButton("Save","pageContent");
			waitTime(2);
			administration.clickonPopupButton("A duplicate record exists. Please re-enter.", "Ok");	
			clickOnConfigurationButton("Cancel","pageContent");

			//WR-35484-MK0030.01
			testStepInfo("WR-35484-MK0030.01");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			administration.clickonMenuItemAccessDropdownIcon("Access Type","Department","tab_identification","Form");
			administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
			administration.scrollUpMenuItemAccess();
			administration.clickOnTabs("Menu Item Access");
			waitTime(2);
			clickOnAccessControlButton("Save","tab_identification");
			logout();
			login();
			clickOnSideTab("Access Control");
			administration.verifyACTabMayNotPresent("Department");
	
			//WR-35484-MK0030.02
			testStepInfo("WR-35484-MK0030.02");
			clickOnAccessControlTab("Menu Item Access");
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			administration.clickonMenuItemAccessDropdownIcon("Access Type","Department","tab_identification","Form");
			administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
			administration.scrollUpMenuItemAccess();
			administration.clickOnTabs("Menu Item Access");
			waitTime(2);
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
			accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
			accessControl.selectDropdownMenuItemAccessValue("AC");
			clickOnTab("Menu Item Access");
			administration.clickonMenuItemAccessDropdownIcon("Access Type","Department","tab_identification","Form");
			administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
			administration.scrollUpMenuItemAccess();
			accessControl.SelectValueFromDropdownMenuItemAccess("E");
			clickOnButton("Default All");
			waitTime(2);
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
			waitTime(2);
			administration.clickOnExistingRow("Department Number", newDepartmentNumber, "CodeMaintenanceDepartmentListGridContainer");
			administration.movetobutton("Delete");
			waitTime(2);
			administration.clickonDeletePopupButton("Delete Record?", "Yes");
			
			
			
	
			//TODO: WR-35484-MK0030.10 - Must be logged in to MBU for this one
			//TODO: WR-35484-MK0030.11 - Must be logged in to MBU for this one
			//TODO: WR-35484-MK0030.12 - Must be logged in to MBU for this one
			//WR-35484-MK0030.19 - Out of Scope: Requirement related to Report Printing.
	
	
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