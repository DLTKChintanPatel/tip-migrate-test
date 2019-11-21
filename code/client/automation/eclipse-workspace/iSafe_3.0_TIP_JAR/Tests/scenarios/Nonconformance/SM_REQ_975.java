/***
* [TQ-145][SM_REQ_975]The Application shall force to use specific Cause code, Disposition Code and Process Code, if setup to do so.
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQ_975 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	String ForceTheCauseCode;
	String ForceTheDispositionCode;
	String ForceTheProcessCode;
	String Predisposition;
	String ProcessCode;
	String CauseCode;


	public SM_REQ_975(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	/***
	* Predisposition, Process Code and Cause Code are auto population.
	*/
	public void sM_REQ_975() {
		obj.driver = driver;
		nonConformance =new Nonconformance(obj);
		
		//TEST1: Predisposition, Process Code and Cause Code are auto populate
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		waitForLoadingSpinner();
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Code Usage");
		waitForLoadingSpinner();
		deselectAllItemInDropDown("Force the Cause Code Field on NC Discrepancy tab to");
		deselectAllItemInDropDown("Force the Disposition Code Field on NC Discrepancy tab to");
		deselectAllItemInDropDown("Force the Process Code Field on NC Discrepancy tab to");
		clickOnConfigurationButton("Save","pageContent");
		waitForLoadingSpinner();
		selectDropDownValue("Force the Cause Code Field on NC Discrepancy tab to", "", true);
		selectDropDownValue("Force the Disposition Code Field on NC Discrepancy tab to", "", true);
		selectDropDownValue("Force the Process Code Field on NC Discrepancy tab to", "", true);
		ForceTheCauseCode = getSelectedTextFromDropDown("Force the Cause Code Field on NC Discrepancy tab to");
		ForceTheDispositionCode = getSelectedTextFromDropDown("Force the Disposition Code Field on NC Discrepancy tab to");
		ForceTheProcessCode = getSelectedTextFromDropDown("Force the Process Code Field on NC Discrepancy tab to");
		clickOnConfigurationButton("Save","pageContent");
		waitForLoadingSpinner();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		waitForLoadingSpinner();
		nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
		waitForLoadingSpinner();
		nonConformance.enterLOT_QTY("1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		waitForLoadingSpinner();
		Predisposition = getSelectedTextFromDropDown("Predisposition");
		ProcessCode = getSelectedTextFromDropDown("Process Code");
		CauseCode = getSelectedTextFromDropDown("Cause Code");
		assertEquals(ForceTheCauseCode, CauseCode, "TEST1: Both Cause Code are not same, hence test Step Verificaion Failed");
		assertEquals(ForceTheDispositionCode, Predisposition, "TEST1: Both Predisposition are not same, hence test Step Verificaion Failed");
		assertEquals(ForceTheProcessCode, ProcessCode, "TEST1: Both Process Code are not same, hence test Step Verificaion Failed");
		
		//TEST2: Predisposition, Process Code and Cause Code are not auto populate
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		waitForLoadingSpinner();
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Code Usage");
		waitForLoadingSpinner();
		deselectAllItemInDropDown("Force the Cause Code Field on NC Discrepancy tab to");
		deselectAllItemInDropDown("Force the Disposition Code Field on NC Discrepancy tab to");
		deselectAllItemInDropDown("Force the Process Code Field on NC Discrepancy tab to");
		clickOnConfigurationButton("Save","pageContent");
		waitForLoadingSpinner();
		ForceTheCauseCode = getSelectedTextFromDropDown("Force the Cause Code Field on NC Discrepancy tab to");
		ForceTheDispositionCode = getSelectedTextFromDropDown("Force the Disposition Code Field on NC Discrepancy tab to");
		ForceTheProcessCode = getSelectedTextFromDropDown("Force the Process Code Field on NC Discrepancy tab to");
		clickOnConfigurationButton("Save","pageContent");
		waitForLoadingSpinner();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		waitForLoadingSpinner();
		nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
		waitForLoadingSpinner();
		nonConformance.enterLOT_QTY("1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		waitForLoadingSpinner();
		Predisposition = getSelectedTextFromDropDown("Predisposition");
		ProcessCode = getSelectedTextFromDropDown("Process Code");
		CauseCode = getSelectedTextFromDropDown("Cause Code");
		assertEquals(ForceTheCauseCode, CauseCode, "TEST2: Both Cause Code are not same, hence test Step Verificaion Failed");
		assertEquals(ForceTheDispositionCode, Predisposition, "TEST2: Both Predisposition are not same, hence test Step Verificaion Failed");
		assertEquals(ForceTheProcessCode, ProcessCode, "TEST2: Both Process Code are not same, hence test Step Verificaion Failed");
		
		
		if (nonConformance.testFailure ) {
			this.testFailure = true;
		}

	}

	/***
	* Validate login in application.
	*/	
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
	
	/***
	* Validate logout from application.
	*/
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
