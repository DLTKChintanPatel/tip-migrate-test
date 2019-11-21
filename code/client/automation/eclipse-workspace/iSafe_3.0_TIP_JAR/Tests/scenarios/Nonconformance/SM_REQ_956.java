/***
* [TQ-294][SM_REQ_956] The Application shall bypass the Waiting Approval (WA) status as NC processed, from previous NC Status(Waiting Disposition (WD) or Waiting Corrective Action (WCA).
* [TQ-295][SM_REQ_958] The Application shall allow portal user to process NC through SPR, WCA, WPD,WD, WA and WCL based on status activation.
*  
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;

public class SM_REQ_956 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_956(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify that the Application shall bypass the Waiting Approval (WA) status as NC processed, from previous NC Status(Waiting Disposition (WD) or Waiting Corrective Action (WCA).
	 * Verify that the Application shall allow portal user to process NC through SPR, WCA, WPD,WD, WA and WCL based on status activation.
	 * 
	 */
	public void sM_REQ_956() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		String ncType;

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		ncType = retrieve("NC_Type");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		
		clickOnTab("Approval Group");
		if (verifyGridIsEmpty(ncSetup.divIDApprovalGroupGrid)){
		ncSetup.insertDispositionCodeAppGroup("ENO", "indium");
		}else{
			testStepPassed("Alteast 1 approval group availabe in the grid");
		}

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type",ncType,"ncTypeListGridContainer");
		nonConformance.enterLOT_QTY("1");
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", "", true);
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("SPR");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WCA");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WPD");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WA");

        //Disable all the Active Status
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		ncType = retrieve("NC_Type");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", false);

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type",ncType,"ncTypeListGridContainer");
		nonConformance.enterLOT_QTY("1");
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", "", true);
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
        clickOnButton("Process");
		nonConformance.verifyNcStatus("CLS");
        
        /* Revert back Activation settings in NC Type Setup */
		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		ncType = retrieve("NC_Type");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		
		clickOnTab("Approval Group");
		ncSetup.deleteAllExistingDataFromApprovalGroupTable();
		clickOnConfigurationButton("Save","pageContent");
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}

	}
}
