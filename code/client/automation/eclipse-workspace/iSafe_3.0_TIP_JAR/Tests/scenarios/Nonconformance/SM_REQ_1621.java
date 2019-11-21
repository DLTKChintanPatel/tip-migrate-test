/***
* The Application shall require a defect Code based on NC Type parameter to require a Defect Code at Status = NEW, SPR or WPD
*
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQ_1621 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_1621(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	/***
	 * Verify a defect Code based on NC Type parameter to require a Defect Code at Status = NEW, SPR or WPD
	 * 
	 */
	public void sM_REQ_1621() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);

		//[SM_REQ_1621] Defect Code based on NC Type parameter to require a Defect Code at Status = NEW, SPR or WPD
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
		clickOnTab("Code Usage");
		nonConformance.verifySelectDeselectCheckbox("Status NEW", "Defect Code", true);
		nonConformance.verifySelectDeselectCheckbox("Status WPD", "Defect Code", true);
		nonConformance.verifySelectDeselectCheckbox("Status SPR", "Defect Code", true);
		clickOnConfigurationButton("Save","pageContent");

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		nonConformance.checkFieldMandatoryDiscrepency("Defect Code");
		assertEquals(nonConformance.getNcStatus(), "NEW", "Status has not been processed to SPR for NC Type Defect Code.");
		
		selectDropDownValue("Predisposition", "", true);
		selectDropDownValue("Defect Code", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");

		nonConformance.checkFieldMandatoryDiscrepency("Defect Code");
		assertEquals(nonConformance.getNcStatus(), "SPR", "Status has not been processed to SPR for NC Type Defect Code.");
		clickOnButton("Process");
		clickOnButton("Process");
		nonConformance.checkFieldMandatoryDiscrepency("Defect Code");
		assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to SPR for NC Type Defect Code.");

		/* Revert back code usage settings */
		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Code Usage");
		nonConformance.verifySelectDeselectCheckbox("Status NEW", "Defect Code", false);
		nonConformance.verifySelectDeselectCheckbox("Status WPD", "Defect Code", false);
		nonConformance.verifySelectDeselectCheckbox("Status SPR", "Defect Code", false);
		clickOnConfigurationButton("Save","pageContent");
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}
