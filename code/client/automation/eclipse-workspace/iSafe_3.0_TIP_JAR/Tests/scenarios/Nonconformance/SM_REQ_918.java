/***
* [TQ-128][SM_REQ_918] The Application shall allow portal user to save incomplete NC
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQ_918 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncTypeSetup;
	String ncStatus = null;
	
	public SM_REQ_918(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	/***
	* Validate Identification and discrepancy tabs are available.
	*/
	public void sM_REQ_918() {
		obj.driver = driver;
		nonConformance =new Nonconformance(obj);
		ncTypeSetup = new NC_Type_Setup(obj);
		
		//TEST1, TEST2, TEST3: Identification and discrepancy tabs are availableclickOnSideTab("Nonconformance");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type", "RI", "ncTypeListGridContainer");
		clickOnTab("Activation");
		ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
		ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
		ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
		ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
		ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
		nonConformance.enterLOT_QTY("1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		verifytheSpecifiedTabisAvailable("Identification");
		verifytheSpecifiedTabisAvailable("Discrepancy");
		selectDropDownValue("Predisposition", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");
		ncStatus = nonConformance.GetStatus("Status");
		assertEquals("SPR", ncStatus, "NC status is not same");
		verifytheSpecifiedTabisAvailable("Identification");
		verifytheSpecifiedTabisAvailable("Discrepancy");
		clickOnButton("Process");
		ncStatus = nonConformance.GetStatus("Status");
		assertEquals("WCA", ncStatus, "NC status is not same");
		verifytheSpecifiedTabisAvailable("Identification");
		verifytheSpecifiedTabisAvailable("Discrepancy");
		clickOnButton("Process");
		ncStatus = nonConformance.GetStatus("Status");
		assertEquals("WPD", ncStatus, "NC status is not same");
		verifytheSpecifiedTabisAvailable("Identification");
		verifytheSpecifiedTabisAvailable("Discrepancy");
		
		if (nonConformance.testFailure ) {
			this.testFailure = true;
		}
	}
}
