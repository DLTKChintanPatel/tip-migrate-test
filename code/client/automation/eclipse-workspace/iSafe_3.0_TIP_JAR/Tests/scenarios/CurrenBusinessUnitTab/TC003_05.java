package scenarios.CurrenBusinessUnitTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC003_05 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Login_Logout login_logout;

	public TC003_05(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void currentBusinessUnit() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
	//	 String newLoginId = retrieve("NewLoginId");
		   String title = retrieve("Title/Occupation");
		   String titleDescription =  retrieve("title/OccupationDescription"); 
		   String departmentNumber =  retrieve("DepartmentNumber"); 
		   String departmentNumberDescription =  retrieve("DepartmentNumberDescription");
		 
		String restrictAccesstoCustomer = retrieve("RestrictAccesstoCustomer");
		String customerName = retrieve("CustomerName");
		login("indium", "indium");
//String lastRevisedBy = retrieve("LastRevisedBy");
//String lastDateRevised = retrieve("LastDateRevised");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");

		accessControl.enterQueryDetails(loginIdFieldName, "indium");
		clickOnButton("Ok");
		waitTime(5);
		clickOnTab("Current Business Unit");

		
		  //WR-V-35484-0005.09 testStepInfo("WR-V-35484-0005.09");
		  accessControl.verifyCheckboxDefaultingtoFalse1("AC");
		  
		  //WR-V-35484-0005.10 testStepInfo("WR-V-35484-0005.10");
		  accessControl.verifyCheckboxDefaultingtoFalse1("CA"); //WR-V-35484-0005.11
		  testStepInfo("WR-V-35484-0005.11");
		  accessControl.verifyCheckboxDefaultingtoFalse1("GT"); //WR-V-35484-0005.12
		  testStepInfo("WR-V-35484-0005.12");
		  accessControl.verifyCheckboxDefaultingtoFalse1("NC"); //WR-V-35484-0005.13
		  testStepInfo("WR-V-35484-0005.13");
		  accessControl.verifyCheckboxDefaultingtoFalse1("SN"); //WR-V-35484-0005.14
		  testStepInfo("WR-V-35484-0005.14");
		  accessControl.verifyCheckboxDefaultingtoFalse1("SR"); //WR-V-35484-0005.15
		  testStepInfo("WR-V-35484-0005.15");
		  accessControl.verifyCheckboxDefaultingtoFalse1("AM"); //WR-V-35484-0005.16
		  testStepInfo("WR-V-35484-0005.16");
		  accessControl.verifyCheckboxDefaultingtoFalse1("CH"); //WR-V-35484-0005.17
		  testStepInfo("WR-V-35484-0005.17");
		  accessControl.verifyCheckboxDefaultingtoFalse1("IP"); //WR-V-35484-0005.18
		  testStepInfo("WR-V-35484-0005.18");
		  accessControl.verifyCheckboxDefaultingtoFalse1("RI"); //WR-V-35484-0005.19
		  testStepInfo("WR-V-35484-0005.19");
		  accessControl.verifyCheckboxDefaultingtoFalse1("SPC"); //WR-V-35484-0005.21
		  testStepInfo("WR-V-35484-0005.21");
		  accessControl.verifyCheckboxDefaultingtoFalse1("TM"); //WR-V-35484-0005.22
		  testStepInfo("WR-V-35484-0005.22");
		  accessControl.verifyCheckboxDefaultingtoFalse1("DM");
		  
		  //WR-V-35484-0005.24 
		  testStepInfo("WR-V-35484-0005.24");
		  accessControl.verifyCheckboxDefaultingtoFalse1("SFE");
		  
		  // WR-V-35484-0005.48
		testStepInfo("WR-V-35484-0005.48");
		accessControl.verifyUIAdministratorCheckboxDefaultingtoFalse("UI Administrator");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");

		accessControl.enterQueryDetails(loginIdFieldName, "indium");
		clickOnButton("Ok");
		waitTime(5);
		clickOnTab("Current Business Unit");

		
		  //WR-V-35484-0005.01
			testStepInfo("WR-V-35484-0005.01"); // Modified
		//  accessControl.verifyCheckboxDefaultingtoTrue("Allow Access to Current Business Unit"); 
		 // accessControl.verifyCheckboxDefaultingtoFalse2("Allow Access to Current Business Unit");
		  accessControl. verifyCheckboxDefaultingtoTrueI1("Allow Access to Current Business Unit");
		  
		  //WR-V-35484-0005.02
		  testStepInfo("WR-V-35484-0005.02"); 
		  accessControl. verifyCurrentBusinessUnitInputBoxRelationship("Allow Access to Current Business Unit"
		  );
		 
		
		  //WR-V-35484-0005.04 testStepInfo("WR-V-35484-0005.04");
		  testStepInfo("NOTE:Sometimes it may cause error. Because proximity of this field to the \"Audit Trail\" button"
		  ); accessControl.verifyCurrentBusinessUnitfieldValues("Revised By"
		  ,"vm.domain.currentBusinessUnitDetail.revisedBy",
		  "currentBusinessUnitAuditTrailModal","Revision"); accessControl.popUp();
		  accessControl.verifyCurrentBusinessUnitfieldValues("Date Revised"
		  ,"vm.domain.currentBusinessUnitDetail.dateRevisedText",
		  "currentBusinessUnitAuditTrailModal","Revision");
		  
		  accessControl.popUp();
		  
		  
		  //WR-V-35484-0005.05 testStepInfo("WR-V-35484-0005.05");
		  testStepInfo("NOTE:Sometimes it may cause error. Because proximity of this field to the \"Audit Trail\" button sometime fail"
		  ); accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Revised By");
		  accessControl.verifyCurrentBusinessUnitfieldValues("Revised By"
		  ,"vm.domain.currentBusinessUnitDetail.revisedBy",
		  "currentBusinessUnitAuditTrailModal","Ok"); accessControl.popUp();
		  
		  testStepInfo("NOTE: Unable to automate checking the proximity of this field to the \"Audit Trail\" button sometime fail"
		  );
		  
		  
		  //NOTE: Unable to automate checking the proximity of this field to the
		//  "Audit Trail" button
		  
		 

		
		  //WR-V-35484-0005.06 testStepInfo("WR-V-35484-0005.06");
		  testStepInfo("NOTE:Sometimes it may cause error. Because proximity of this field to the \"Audit Trail\" button sometime fail"
		  ); accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Date Revised");
		  accessControl.verifyCurrentBusinessUnitfieldValues("Date Revised"
		  ,"vm.domain.currentBusinessUnitDetail.dateRevisedText",
		  "currentBusinessUnitAuditTrailModal","Ok");
		  testStepInfo("NOTE: Unable to automate checking the proximity of this field to the \"Audit Trail\" button"
		  ); accessControl.popUp(); 
		  //NOTE: Unable to automate checking the proximity of this field to the "Audit Trail" button
		 
		
		  //WR-V-35484-0005.07 testStepInfo("WR-V-35484-0005.07");
		  administration.validateLabelDisplayed("Menu Item Access");
		  
		  //WR-V-35484-0005.08
		  testStepInfo("WR-V-35484-0005.08"); administration.validateLabelDisplayed("Allow User to Maintain Security Access to following modules as checked."
		  );
		  
		  
		  
		  
		  //WR-V-35484-0005.26 testStepInfo("WR-V-35484-0005.26");
		  accessControl.verifyDefaultBorderedLabel("Show Part Cost");
		  
		  //WR-V-35484-0005.27 testStepInfo("WR-V-35484-0005.27");
		  accessControl.verifyCheckboxDefaultingtoFalse1("When Viewing a Screen");
		  
		  //WR-V-35484-0005.28 testStepInfo("WR-V-35484-0005.28");
		  accessControl.verifyCheckboxDefaultingtoFalse1("When Printing a Report");
		  
		  
		  
		  //WR-V-35484-0005.31 testStepInfo("WR-V-35484-0005.31");
		  accessControl.verifyCurrentyBusinessUnitTabFieldLabels1("Title/Occupation");
		  
		  //WR-V-35484-0005.32
		  testStepInfo("WR-V-35484-0005.32");
		  accessControl.clickonRightScopeIconinInputBox("Title/Occupation");
		  accessControl.enterQueryDetailsofBusinessUnit("findPersonnelTitleQuery",
		  "Title/Occupation",title );
		  accessControl.clickOnButtonForQuery("findPersonnelTitleQuery","Query");
		  accessControl.clickOnOkButtonForFindProject("findPersonnelTitleQueryResult",
		  "Ok"); // 
		  accessControl.verifytextBoxdata("Title / Occupation",
		  "vm.domain.currentBusinessUnitDetail.personnelTitle", title);
		  accessControl.verifytextBoxdata1("Title / Occupation", title);
		  
		  //WR-V-35484-0005.33
		  
		  testStepInfo("WR-V-35484-0005.33");
		  
		  accessControl.verifytextBoxdata2(titleDescription, "wes-Aut");
		  
		  //WR-V-35484-0005.34
		  testStepInfo("WR-V-35484-0005.34");
		  accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Supervisor(Login Id)" );
		  
		  //WR-V-35484-0005.36 
		  testStepInfo("WR-V-35484-0005.36");
		  accessControl.verifyFieldNameToTheRight("Supervisor(Login Id)",
		  "First Name");
		  accessControl.verifyFieldNameToTheRight("Supervisor(Login Id)", "Last Name");
		  
		  //WR-V-35484-0005.37 
		  testStepInfo("WR-V-35484-0005.37");
		  accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Department Number");
		  
		  //WR-V-35484-0005.38 
		  testStepInfo("WR-V-35484-0005.38");
		  accessControl.clickonRightScopeIconinInputBox("Department Number");
		  accessControl.enterQueryDetailsofBusinessUnit(
		  "departmentQuery","Department Number",departmentNumber );
		  accessControl.clickOnButtonForQuery("departmentQuery","Query");
		  accessControl.clickOnOkButtonForFindProject("findDepartmentQueryResult","Ok")
		  ; 
		  accessControl.verifytextBoxdata2(departmentNumber, "wes-Aut");
		/*  accessControl.verifytextBoxdata("Department Number",
		  "vm.domain.currentBusinessUnitDetail.deptNum", departmentNumber);
*/		  
		  //WR-V-35484-0005.39 
		  testStepInfo("WR-V-35484-0005.39");
		  accessControl.verifytextBoxdata2(departmentNumberDescription, "wes-Aut");
	/*	  accessControl.verifytextBoxdata("Description",
		  "vm.domain.currentBusinessUnitDetail.deptNumDescription",
		  departmentNumberDescription);
	*/	  
		  
		  //WR-V-35484-0005.40 
		  testStepInfo("WR-V-35484-0005.40");
		  accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Work Shift");
		 
//WR-V-35484-0005.42
		testStepInfo("WR-V-35484-0005.42");
		accessControl.verifyFieldNameToTheRight("Work Shift", "Description");

//WR-V-35484-0005.43
		testStepInfo("WR-V-35484-0005.43");
		accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Restrict Access to Customer");

//WR-V-35484-0005.44
		testStepInfo("WR-V-35484-0005.44");
		accessControl.clickonRightScopeIconinInputBox("Restrict Access to Customer");
		accessControl.enterQueryDetailsofBusinessUnit("findCustomerQuery", "Customer", restrictAccesstoCustomer);
		accessControl.clickOnButtonForQuery("findCustomerQuery", "Query");
		accessControl.verifytextBoxdata("Restrict Access to Customer","vm.domain.currentBusinessUnitDetail.restrictCustomer", restrictAccesstoCustomer);
		accessControl.cancelButtonClicking();

//WR-V-35484-0005.45
		testStepInfo("WR-V-35484-0005.45");
		accessControl.verifytextBoxdata("Customer Name", "vm.domain.currentBusinessUnitDetail.restrictCustomerName",
				customerName);

//WR-V-35484-0005.46
		testStepInfo("WR-V-35484-0005.46");
		accessControl.verifyDefaultPasswordRevalidation1("Password Revalidation Time(seconds)");

//WR-V-35484-0005.50
		testStepInfo("WR-V-35484-0005.50");
		accessControl.verifyCurrentyBusinessUnitTabFieldLabels("Business Unit Comments");
		clickOnConfigurationButton("Save", "pageContent");

//WR-V-35484-0005.25
		testStepInfo("WR-V-35484-0005.25");
		logout();
		login("indium", "indium");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, "indium");
		clickOnButton("Ok");
		accessControl.verifyModuleAreNotShownCBUuncheckedValue("Menu Item Access");

//WR-V-35484-0005.49
		testStepInfo("WR-V-35484-0005.49");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, "indium");
		clickOnButton("Ok");
		clickOnTab("Current Business Unit");
		accessControl.clickOnUIAdministrationCheckboxforDeselect("UI Administrator");
		clickOnConfigurationButton("Save", "pageContent");
		logout();
		login("indium", "indium");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, "indium");
		clickOnButton("Ok");
		clickOnSideTab("Corrective Action");
		clickOnTab("Corrective Action");
		accessControl.verifyTabisNotPresent("UI Configuration");

//To stabilize the application
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnTab("Current Business Unit");
		accessControl.clickOnUIAdministrationCheckboxforselect("UI Administrator");
		clickOnConfigurationButton("Save", "pageContent");

//Possibly Out of Scope WR-V-35484-0005.23

		if (accessControl.testFailure) {
			this.testFailure = true;
		}

	}

	public void login() {

		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if (login_logout.testFailure) {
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
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}