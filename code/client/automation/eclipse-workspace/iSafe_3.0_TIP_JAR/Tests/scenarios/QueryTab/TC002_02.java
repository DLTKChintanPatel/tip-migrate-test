package scenarios.QueryTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class TC002_02 extends ApplicationKeywords {
	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Administration administration;
	Nonconformance nonConformance;

	public TC002_02(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void fillAndValidateQueryDetails() {

		obj.driver = driver;
		MasterData masterData = new MasterData(obj);
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		nonConformance = new Nonconformance(obj);

		String loginGridId = "accessControlLoginIdListGridContainer";
		//String fieldName=retrieve("FieldName");
		String inactiveLoginId = "inactive";
		String activeLoginId = getConfigProperty("UserName");
		String partialSearchTerm = retrieve("PartialSearchTerm");
		//String fullSearchTerm = retrieve("FullSearchTerm");
		String fromDate = retrieve("FromDate");
		String toDate = getCurrentDate("M/dd/yyyy");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		nonConformance.setValueInSpecificField("reporting", "Login Id", inactiveLoginId, false);
		clickOnButton("Ok");
		if (verifyGridIsEmpty("accessControlLoginIdListGridContainer")){
			clickOnTab("Query");
			nonConformance.setValueInSpecificField("reporting", "Login Id", inactiveLoginId, false);
			masterData.selectDeselectCheckboxInMasterData("Active", false);
			clickOnButton("Ok");
			if (!verifyGridIsEmpty("accessControlLoginIdListGridContainer")) {
				clickOnButton("Reactivate");
				administration.clickonDeletePopupButtoninApprovalGroup("This login id is currently inactive. Would you like to reactivate?", "Yes");
				administration.clickonDeletePopupButtoninApprovalGroup("Successfully Done", "Ok");
			}
		}
		//WR-V-35484-0002.25
		testStepInfo("WR-V-35484-0002.25");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		accessControl.verifyDateFieldisDisplayed("Date Last Logged In");

		//WR-V-35484-0002.26 & WR-V-35484-0002.27
		testStepInfo("WR-V-35484-0002.26 & WR-V-35484-0002.27");
		accessControl.enterDateinInputBox("To:", toDate, "pageContent");
		accessControl.enterDateinInputBox("From:", fromDate, "pageContent");
		nonConformance.setValueInSpecificField("reporting", "Login Id", "", false);
		clickOnButton("Ok");
		accessControl.validateQueryDetails("Date Last Logged In", "Date Last Logged In");

		//WR-V-35484-0002.31
		testStepInfo("WR-V-35484-0002.31");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		administration.validateDivCheckboxDisplayed("Active");
		administration.verifyDivCheckboxState("Active", "checked");

		//WR-V-35484-0002.32
		testStepInfo("WR-V-35484-0002.32");
		clickOnButton("Ok");
		filterGridColumn("Login Id", inactiveLoginId);
		administration.verifyTableDoesNotContain("Login Id", inactiveLoginId, loginGridId);
		clickOnTab("Query");
		clickOnButton("Clear", false);
		clickOnButton("Ok");
		filterGridColumn("Login Id", activeLoginId);
		administration.verifyTableContains("Login Id", activeLoginId, loginGridId);
		administration.clickOnTab("Query");
		clickOnButton("Clear");

		//WR-V-35484-0002.33
		testStepInfo("WR-V-35484-0002.33");
		masterData.selectDeselectCheckboxInMasterData("Active", true);
		administration.verifyDivCheckboxState("Active", "false");
		clickOnButton("Ok");
		filterGridColumn("Login Id", inactiveLoginId);
		administration.verifyTableContains("Login Id", inactiveLoginId, loginGridId);


		//WR-V-35484-0002.34
		testStepInfo("WR-V-35484-0002.34");
		administration.clickOnTab("Query");
		clickOnButton("Clear");
		administration.verifyDivCheckboxState("Active","checked");
		administration.enterDatainInputBox("Login Id", partialSearchTerm);
		clickOnButton("Ok");
		accessControl.verifyListofDetaisDisplayed();

		if (obj.testFailure || accessControl.testFailure || administration.testFailure) {
			this.testFailure = true;
		}
	}
}
