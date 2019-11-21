/***
* [TQ-216][SM_REQN_1664] The Application shall require Disposition text to be populated when adding a disposition
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.GeneralTabPage;
import pages.Administration;
import iSAFE.GOR;

public class SM_REQN_1664 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	GeneralTabPage generalTab;
	Administration administration;
	
	public SM_REQN_1664(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	/***
	* Verify the Application shall require Disposition text to be populated when adding a disposition
	* 
	*/
	public void sM_REQN_1664() {
		obj.driver = driver;
		nonConformance =new Nonconformance(obj);
		ncSetup = new NC_Type_Setup(obj);
		generalTab = new GeneralTabPage(obj);
		administration = new Administration(obj);
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Validation");
		selectDropDownValue("Require Discrepancy Description", "P", false);
		clickOnConfigurationButton("Save","pageContent");
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		clickOnConfigurationButton("Save","pageContent");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		
		selectDropDownValue("Predisposition", "", true);
		nonConformance.checkFieldMandatory("Nonconformance Discrepancy Description");
		
		nonConformance.enterDatainTextFields("ncDesc", "Enosis Testing Text");
		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "WD", "Status has not been processed to WD for NC Type.");
		
		nonConformance.clickOnAddLetterButton();
		
		nonConformance.setValueInNonconformanceDiscrepancyDescription("Enosis Testing Text");
		generalTab.uploadAttachment("Insert File", "Ok", "Yes", "Automation_Test.txt");        
		administration.verifyFileMayInsert("Automation_Test.txt");
		
		clickOnConfigurationButton("Save","ncPageContainer");

		//Revert back Require Discrepancy Description to N Value
		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Validation");
		selectDropDownValue("Require Discrepancy Description", "N", false);
		clickOnTab("Activation");
		ncSetup.checkbeforeProcessingFollowingStatus("Status Activation", "WCA - Waiting Corrective Action");
		ncSetup.checkbeforeProcessingFollowingStatus("Status Activation", "WPD - Waiting Predisposition");
		clickOnConfigurationButton("Save","pageContent");

		if (nonConformance.testFailure ) {
			this.testFailure = true;
		}
	}
}
