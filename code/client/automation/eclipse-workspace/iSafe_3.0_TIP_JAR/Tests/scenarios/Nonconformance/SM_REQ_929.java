/***
* [TQ-137][SM_REQ_929] The Application shall allow a portal user to select a defect location for each letter from a list.
* [TQ-182][SM_REQN_1633] The Application shall require a Nonconformance description to be populated.
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQ_929 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;

	
	public SM_REQ_929(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	/***
	* Validate defect location field status based on NC setup page.
	* Nonconformance description field population
	*/
	public void sM_REQ_929_1633() {
		obj.driver = driver;
		nonConformance =new Nonconformance(obj);
		ncSetup = new NC_Type_Setup(obj);
		
		//TEST1: defect location field status based on NC setup page
		//TEST1: Nonconformance description field population for P
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		clickOnTab("Discrepancy");
		ncSetup.SelectLabelUIConfigurationMIcons("Defect Location","lock");
		clickOnConfigurationButton("Save","pageContent");
		clickOnTab("Validation");
		selectDropDownValue("Require Discrepancy Description", "P", false);
		clickOnConfigurationButton("Save","pageContent");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
		nonConformance.enterLOT_QTY("1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		nonConformance.verifySelectFieldsDisabled("defectLocation");
		selectDropDownValue("Predisposition", "", true);
		nonConformance.setValueInNonconformanceDiscrepancyDescription("UAT_TEST");
		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");
		assertEquals(nonConformance.getNcStatus(), "SPR", "Status has not been processed to SPR.");
		clickOnButton("Process");
		assertEquals(nonConformance.getNcStatus(), "WCA", "Status has not been processed to WCA.");
		clickOnButton("Process");
		assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to WPD.");

		//TEST2: Nonconformance description field population for M
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		clickOnTab("Discrepancy");
		ncSetup.deSelectLabelUIConfigurationMIcons("Defect Location","lock");
		ncSetup.SelectLabelUIConfigurationMIcons("Defect Location","eye");
		clickOnConfigurationButton("Save","pageContent");
		clickOnTab("Validation");
		selectDropDownValue("Require Discrepancy Description", "M", false);
		clickOnConfigurationButton("Save","pageContent");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
		nonConformance.enterLOT_QTY("1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Defect Location", "", true);
		selectDropDownValue("Predisposition", "", true);
		nonConformance.setValueInNonconformanceDiscrepancyDescription("UAT_TEST");
		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");
		assertEquals(nonConformance.getNcStatus(), "SPR", "Status has not been processed to SPR.");
		clickOnButton("Process");
		assertEquals(nonConformance.getNcStatus(), "WCA", "Status has not been processed to WCA.");
		clickOnButton("Process");
		assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to WPD.");

		//Revert back Require Discrepancy Description to N Value
		//Revert back  defect location field status
		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Validation");
		selectDropDownValue("Require Discrepancy Description", "N", false);
		clickOnConfigurationButton("Save","pageContent");
		clickOnTab("UI Configuration");
		clickOnTab("Discrepancy");
		ncSetup.deSelectLabelUIConfigurationMIcons("Defect Location","eye");
		clickOnConfigurationButton("Save","pageContent");

		if (nonConformance.testFailure ) {
			this.testFailure = true;
		}
	}
}
