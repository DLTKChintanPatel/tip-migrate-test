package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;

public class SM_REQN_1589 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;

	public SM_REQN_1589(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	public void sM_REQN_1589()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance=new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdown1  = retrieve("Dropdown1");
		String dropdown2  = retrieve("Dropdown2");
		String ncType = retrieve("NCType");
	//	String ncNumber = retrieve("NCnumber");
		//String summaryValue = retrieve("SummaryValue");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("SR");
		clickOnTab("Menu Item Access");
		nonconformance.clickonAccessDropdownOption("E");
		clickOnButton("Default All");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login(loginId, loginId);
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonconformance.insertOrDeleteButton("plus");
		nonconformance.clickOnNonconformanceExistingRow("NC Type", ncType, "NcTypeSelect");
		nonconformance.clickOnNcPopupOkButton();
		nonconformance.selectNonConformanceCategory(dropdown1);
		nonconformance.selectNonConformanceCategorySearchOptions(dropdown2);
		clickOnConfigurationButton("Save", "ncPageContainer");
		clickOnTab("List");
		/*clickOnButton("Find");
		nonconformance.clickOnNonconformanceExistingRow("Supplier", ncNumber, "ncListGrid");
		clickOnTab("Identification");
		nonconformance.typeInSummaryBox("ncSummary",summaryValue);
		clickOnConfigurationButton("Save", "ncPageContainer");
		clickOnTab("List");*/
		if(accessControl.testFailure ||nonconformance.testFailure) {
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
