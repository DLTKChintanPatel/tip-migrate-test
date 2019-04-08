package scenarios.QueryTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC002_02 extends ApplicationKeywords {
	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Administration administration;

	public TC002_02(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void fillAndValidateQueryDetails() {
	
			obj.driver = driver;

			accessControl = new AccessControl(obj);
			administration = new Administration(obj);
			String loginGridId = "accessControlLoginIdListGridContainer";
			//String fieldName=retrieve("FieldName");
			String inactiveLoginId = retrieve("InactiveLoginId");
			String activeLoginId = retrieve("ActiveLoginId");
			String partialSearchTerm = retrieve("PartialSearchTerm");
			//String fullSearchTerm = retrieve("FullSearchTerm");
			String fromDate = retrieve("FromDate");
			String toDate = retrieve("ToDate");
			
			
			/*//WR-V-35484-0002.25
			testStepInfo("WR-V-35484-0002.25");
			accessControl.verifyDateFieldisDisplayed("Date Last Logged In");			
			
			//WR-V-35484-0002.26
			testStepInfo("WR-V-35484-0002.26");
			accessControl.enterDateinInputBox("To:", toDate, "vm.domain.loginIdQuery.lastLoggedInDateTo");
			accessControl.enterDateinInputBox("From:", fromDate, "vm.domain.loginIdQuery.lastLoggedInDateFrom");
			clickOnButton("Ok");
			accessControl.validateQueryDetails("Date Last Logged In", "Date Last Logged In");
			*/
		/*//WR-V-35484-0002.31
			testStepInfo("WR-V-35484-0002.31");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login ID");
			administration.validateDivCheckboxDisplayed("Active");
			//administration.verifyDivCheckboxEnabled("Active");
			administration.verifyDivCheckboxState("Active", "checked");
			*/
			//WR-V-35484-0002.32
			testStepInfo("WR-V-35484-0002.32");
			clickOnButton("Ok");
			accessControl.clickOnLoginIdExistingRow("Login ID", activeLoginId, loginGridId);
			//administration.verifyTableDoesNotContain("Login ID", inactiveLoginId, loginGridId);
			administration.verifyTableContains("Login ID", activeLoginId, loginGridId);
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login ID");
			administration.clickOnTab("Query");
			clickOnButton("Clear");
			
		//WR-V-35484-0002.33
			testStepInfo("WR-V-35484-0002.33");
			administration.clickOnActiveCheckbox("Active");
			administration.verifyDivCheckboxState("Active", "false");
			clickOnButton("Ok");
			//accessControl.clickOnLoginIdExistingRow("Login ID", inactiveLoginId, loginGridId);
			//administration.verifyTableDoesNotContain("Login ID", activeLoginId, loginGridId);
			administration.verifyTableContains("Login ID", inactiveLoginId, loginGridId);
			
		
			//WR-V-35484-0002.34
			testStepInfo("WR-V-35484-0002.34");
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login ID");
			administration.clickOnTab("Query");
			clickOnButton("Clear");
			administration.verifyDivCheckboxState("Active","checked");
			administration.enterDatainInputBox("Login ID", partialSearchTerm);
			clickOnButton("Ok");
			accessControl.verifyListofDetaisDisplayed();
			
			/*accessControl.clickOnFormIcon(fieldName);
			
			switch (fieldName) {
			
			//WR-V-35484-0002.22
			case "Department Number":
				accessControl.fillAndValidateQueryForm("Department Number", dataRowNo);
				accessControl.clickOnButtonInFormList("Department Number", "Cancel");
				break;
				
			//WR-V-35484-0002.28
			case "Supplier":
				accessControl.fillAndValidateQueryForm("Supplier", dataRowNo);
				accessControl.clickOnButtonInFormList("Supplier", "Cancel");
				break;
			
			//WR-V-35484-0002.23
			case "Security Group":
				accessControl.fillAndValidateQueryForm("Security Group", dataRowNo);
				accessControl.clickOnButtonInFormList("Security Group", "Cancel");
				break;
		
			//WR-V-35484-0002.24
			case "Country Code":
				accessControl.fillAndValidateQueryForm("Country Code", dataRowNo);
				accessControl.clickOnButtonInFormList("Country Code", "Cancel");
				break;
			
			
			case "Restrict Access To Customer":
				accessControl.fillAndValidateQueryForm("Restrict Access To Customer", dataRowNo);
				accessControl.clickOnButtonInFormList("Restrict Access To Customer", "Cancel");
				break;
			
			//WR-V-35484-0002.30
			case "Project":
				accessControl.fillAndValidateQueryForm("Project", dataRowNo);
				accessControl.clickOnButtonInFormList("Project", "Cancel");
				break;
				
			//WR-V-35484-0002.29
			case "Customer":
				accessControl.fillAndValidateQueryForm("Customer", dataRowNo);
				accessControl.clickOnButtonInFormList("Customer", "Cancel");
				break;
				
			
			default:
				break;
			}*/
		
			

		if (login_logout.testFailure || accessControl.testFailure) {
			this.testFailure = true;
		}

	}
	
	public void login() {
		try {
			login_logout = new Login_Logout(obj);
			accessControl = new AccessControl(obj);
			
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login ID");
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}
