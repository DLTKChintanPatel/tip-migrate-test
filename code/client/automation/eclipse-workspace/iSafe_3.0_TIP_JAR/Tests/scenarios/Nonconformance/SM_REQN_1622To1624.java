/***
 * [TQ-152][SM_REQN_1622] The Application shall filter the predisposition list based on the NC Type disposition relation
 * [TQ-156][SM_REQN_1623] The Application shall filter the predisposition list based on the portal user's logged in security group NC Disposition Relation
 * [TQ-178][SM_REQN_1624] The Application shall require a Predisposition Code based on NC Type parameter to require a Predisposition Code at Status = NEW, SPR, or WPD
 *
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.MasterData;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQN_1622To1624 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
    MasterData masterData;
	
	public SM_REQN_1622To1624(BaseClass obj) {
		super(obj);
		this.obj = obj;

	} 
	
	/***
	 * Verify the predisposition list based on the NC Type disposition relation
	 * Verify the predisposition list based on the portal user's logged in security group NC Disposition Relation
	 * Verify the Predisposition Code based on NC Type parameter to require a Predisposition Code at Status = NEW, SPR, or WPD
	 * 
	 */
	public void sM_REQN_1622To1624() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		masterData = new MasterData(obj);
		String predispositionValue, ncType;
		
		//[SM_REQ_1622] Application shall filter the predisposition list based on the NC Type disposition relation
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		ncType = retrieve("NC_Type");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
		clickOnTab("Code Usage");
		ncSetup.subTabCodeUsage("Code Usage");
		ncSetup.checkbeforeProcessingFollowingStatus("Disposition Code", "Use NC Type to Disposition Code Relation");
		clickOnConfigurationButton("Save","pageContent");
		
		clickOnTab("Disposition Code Relation");
		if (verifyGridIsEmpty(nonConformance.divIDncTypeCauseCodeRelationListGridContainer)){
			ncSetup.insertCodeNCType("disp", "RR");
			clickOnConfigurationButton("Save","pageContent");
		}
		predispositionValue = getGridColumnValue("ncTypeDispCodeRelationListGridContainer", "Disposition Code") +" - "+getGridColumnValue("ncTypeDispCodeRelationListGridContainer", "Description");

		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();

		selectDropDownValue("Predisposition", predispositionValue, false);
		assertEquals(nonConformance.getNcStatus(), "NEW", "Status has not been processed to SPR for NC Type Defect Code.");
		assertEquals(getSelectedTextFromDropDown("Predisposition"), predispositionValue, "Given disposition value is not on the dropdown.");

		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();

		assertEquals(nonConformance.getNcStatus(), "SPR", "Status has not been processed to SPR for NC Type Defect Code.");
		assertEquals(getSelectedTextFromDropDown("Predisposition"), predispositionValue, "Given disposition value is not on the dropdown.");
		
		nonConformance.ChangeStatus();
		nonConformance.ChangeStatus();

		assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to SPR for NC Type Defect Code.");
		assertEquals(getSelectedTextFromDropDown("Predisposition"), predispositionValue, "Given disposition value is not on the dropdown.");
				
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Code Usage");
		ncSetup.subTabCodeUsage("Code Usage");
		ncSetup.UncheckbeforeProcessingFollowingStatus("Disposition Code", "Use NC Type to Disposition Code Relation");
		clickOnConfigurationButton("Save","pageContent");
		
		//[SM_REQ_1623] Application shall filter the predisposition list based on the portal user's logged in security group NC Disposition Relation
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		accessControl.enterQueryDetails("Security Group", "SUPERUSER");
		accessControl.clickOnOK_Btn();
		clickOnTab("NC Disposition Relation");
		if (verifyGridIsEmpty(masterData.divIDgridListContainer))
		{accessControl.insertDispositionCodeNCType("ENO");}
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		accessControl.enterQueryDetails("Security Group", "ENGINEER");
		accessControl.clickOnOK_Btn();
		
		clickOnTab("NC Disposition Relation");
        if (verifyGridIsEmpty(masterData.divIDgridListContainer)){
		accessControl.insertDispositionCodeNCType("RR");}
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", predispositionValue, false);
		assertEquals(nonConformance.getNcStatus(), "NEW", "Status has not been processed to SPR for NC Type Defect Code.");
		assertEquals(getSelectedTextFromDropDown("Predisposition"), predispositionValue, "Given disposition value is not on the dropdown.");
		
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();

		assertEquals(nonConformance.getNcStatus(), "SPR", "Status has not been processed to SPR for NC Type Defect Code.");
		assertEquals(getSelectedTextFromDropDown("Predisposition"), predispositionValue, "Given disposition value is not on the dropdown.");
		
		nonConformance.ChangeStatus();
		nonConformance.ChangeStatus();

		assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to SPR for NC Type Defect Code.");
		assertEquals(getSelectedTextFromDropDown("Predisposition"), predispositionValue, "Given disposition value is not on the dropdown.");
		
		//[SM_REQ_1624] Application shall require a Predisposition Code based on NC Type parameter to require a Predisposition Code 
		//at Status = NEW, SPR, or WPD
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Code Usage");
		nonConformance.verifySelectDeselectCheckbox("Status NEW", "Predisposition", true);
		nonConformance.verifySelectDeselectCheckbox("Status WPD", "Predisposition", true);
		nonConformance.verifySelectDeselectCheckbox("Status SPR", "Predisposition", true);
		clickOnConfigurationButton("Save","pageContent");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		nonConformance.checkFieldMandatoryDiscrepency("Predisposition");
		assertEquals(nonConformance.getNcStatus(), "NEW", "Status has not been processed to SPR for NC Type Defect Code.");
		
		selectDropDownValue("Predisposition", predispositionValue, false);
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();
		
		nonConformance.checkFieldMandatoryDiscrepency("Predisposition");
		assertEquals(nonConformance.getNcStatus(), "SPR", "Status has not been processed to SPR for NC Type Defect Code.");
		
		nonConformance.ChangeStatus();
		nonConformance.ChangeStatus();
		
		nonConformance.checkFieldMandatoryDiscrepency("Predisposition");
		assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to SPR for NC Type Defect Code.");
		
		// Revert Back
		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Code Usage");
		nonConformance.verifySelectDeselectCheckbox("Status WPD", "Predisposition", false);
		nonConformance.verifySelectDeselectCheckbox("Status SPR", "Predisposition", false);
		clickOnConfigurationButton("Save","pageContent");

		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}
