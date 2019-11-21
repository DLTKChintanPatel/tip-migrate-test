/***
* [TQ-209][SM_REQ_970] The Application shall require to close linked CA before NC can be closed based on NC Type setup parameter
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


public class SM_REQ_970 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_970(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify to close linked CA before NC can be closed based on NC Type setup parameter
	 * 
	 */
	public void sM_REQ_970() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		 
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Integration");
		nonConformance.clickOnCheckBox("Allow Generation of Linked Corrective Actions");
		nonConformance.clickOnCheckBox("Require Linked CA to be Closed Before NC Document can be Closed");

		clickOnConfigurationButton("Save","pageContent");
		
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		
		clickOnConfigurationButton("Save","pageContent");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		
		clickOnButton("Create CA");
		nonConformance.clickOnNonconformanceExistingRow("CA Type","IC","caTypeGridContainerLinkedCa");
		nonConformance.clickOnOkButtonCAPopupWindow();
		
		nonConformance.enterDatainTextFields("caSummary", "Testing Enosis");
		
		ncSetup.typeInputLabel("Date Submitted to Customer", "StandardView", "07072019");
		
		clickOnConfigurationButton("Save","pageContent");
		clickOnButton("Done");
		clickOnButton("Process");
		clickOnButton("Process");
		clickOnButton("Process"); 
		assertEquals(nonConformance.getNcStatus(), "WCL", "Status has not been processed to WCL for NC Type.");
		
		clickOnButton("Process");
		nonConformance.iSSpecificPopUpMessageVisible("Nonconformance cannot be closed. Please close associated Corrective Action record.");
		nonConformance.clickInWarningMessageButton("Ok", "warningMessNcClose");

		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Integration");
		ncSetup.uncheckNCTypeActivationTabCheckbox("Corrective Action", "Require Linked CA to be Closed Before NC Document can be Closed");
		ncSetup.uncheckNCTypeActivationTabCheckbox("Corrective Action", "Allow Generation of Linked Corrective Actions");
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		
		clickOnConfigurationButton("Save","pageContent");
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}
