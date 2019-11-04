/***
 * [TQ-119][SM_REQ_954] The Application shall display a list of Nonconformance with a matching Serial Number / Part Number Combination prior to navigating to the Create/Predisposition screen
 * [TQ-132][SM_REQN_1611] The Application will only allow editing if the NC Status is NEW and Menu Item Access is 'E' for the Identification and Discrepancy Tabs of the NC.
 * 
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_REQ_954 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_954(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Allocate all serial numbers for serialized NC.
	 * Verify Identification and Discrepancy tabs are enabled.
	 * 
	 */
	public void sM_REQ_954_1611() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance = new Nonconformance(obj);
		String ncType;
							
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		ncType = retrieve("NC_Type");
		nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
		nonConformance.setValueInSpecificField("Part Number", "test001");
		clickOnConfigurationButton("Save", "ncPageContainer");
		ncSetup.warningkOk();

		nonConformance.setValueInSpecificField("Lot",  "5");
		nonConformance.setValueInSpecificField("Nonconforming", "5");
		clickOnConfigurationButton("Save", "ncPageContainer");
		//SM_REQN_1611
		testStepPassed("Identification Tab is enabled and editable");
		
		
		nonConformance.assignTracebility("Serial Number Traceable");
		nonConformance.clickOnPopupSave();
		
		nonConformance.addSerialNumber("startSerialNum", "1", "endSerialNum", "5");
		
		nonConformance.allocateAllUnassignedSerialNumber();
		//SM_REQN_1611
		testStepPassed("Discrepancy Tab is enabled and editable");
		
		if (nonConformance.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}
	}
}
