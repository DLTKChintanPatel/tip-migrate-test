/***
 * [TQ-147][SM_REQ_993] The Application shall have ability to use NC type to defect code location relation. (Confirmed with dd).
 * [TQ-149][SM_REQ_994] The Application shall have ability to use defect location to defect code relation.
 * [TQ-150][SM_REQ_995] The Application shall have ability to use the process code to defect code relation.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQ_993To995 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	MasterData masterData;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_993To995(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify the ability to use defect location to defect code relation
	 * Verify the ability to use the process code to defect code relation
	 * Verify the ability to use NC type to defect code location relation
	 * 
	 */
	public void sM_REQ_993To995() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		masterData = new MasterData(obj);
		String ncStatusValue, ncType;
		
		//[SM_REQ_993] Ability to use NC type to defect code location relation
		testStepInfo("===[Start] [SM_REQ_993] Ability to use NC type to defect code location relation===");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		ncType = retrieve("NC_Type");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		clickOnTab("Code Usage");
		ncSetup.subTabCodeUsage("Code Usage");
		ncSetup.verifySelectDeselectCheckboxInNCSetup( "Use NC Type to Defect Code Relation", true);
		clickOnTab("UI Configuration");
		clickOnTab("Discrepancy");
		ncSetup.deSelectLabelUIConfigurationMIcons("Defect Location","eye");
		ncSetup.deSelectLabelUIConfigurationMIcons("Defect Location","lock");
		clickOnConfigurationButton("Save","pageContent");

		clickOnTab("Defect Code Relation");
		if (verifyGridIsEmpty(nonConformance.divIDncTypeDefectCodeRelationListGridContainer)){
			clickOnButton("Insert Multiple");
			clickOnConfigurationButton("Query", "findDefectCodeQuery");
			ncSetup.selectDeselectDefectCodeRelationCodeGridColumnAllRowCheckbox(true);
			clickOnConfigurationButton("Ok", "findDefectCodeResult");
		}

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
		nonConformance.enterLOT_QTY("1");
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", "", true);
		selectDropDownValue("Defect Code", "", true);
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("SPR");
		testStepInfo("===[End] [SM_REQ_993] Ability to use NC type to defect code location relation===");

		//[SM_REQ_994] Ability to use defect location to defect code relation
		testStepInfo("===[Start] [SM_REQ_994] Ability to use defect location to defect code relation===");
		reLogin();
		clickOnSideTab("Master Data");
		clickOnAccessControlTab(GOR.defectLocationToDefectSubMenu);
		clickOnButton("Ok");
		clickOnTab("Defect Code Relation");
		if(verifyGridIsEmpty(masterData.divIDmdDefectCodeToDefectRelationGridListContainer)){
			clickOnButton("Insert Multiple");
			clickOnConfigurationButton("Query", "findDefectCodeQuery");
			masterData.selectDeselectFindDefectCodeGridColumnAllRowCheckbox(true);
			clickOnConfigurationButton("Ok", "findDefectCodeResult");
		}

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		ncType = retrieve("NC_Type");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Code Usage");
		ncSetup.subTabCodeUsage("Code Usage");
		ncSetup.verifySelectDeselectCheckboxInNCSetup( "Use Defect Location to Defect Code Relation", true);

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
		nonConformance.enterLOT_QTY("1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", "", true);
		selectDropDownValue("Defect Location", "", true);
		selectDropDownValue("Defect Code", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("SPR");
		testStepInfo("===[End] [SM_REQ_994] Ability to use defect location to defect code relation===");

		//[SM_REQ_995] Ability to use the process code to defect code relation
		testStepInfo("===[Start] [SM_REQ_995] Ability to use the process code to defect code relation===");
		reLogin();
		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Process to Defect");
		clickOnButton("Ok");
		clickOnTab("Defect Code Relation");
		if(verifyGridIsEmpty(masterData.divIDgridListContainer)){
			clickOnButton("Insert Multiple");
			clickOnConfigurationButton("Query", "findDefectCodeQuery");
			masterData.selectDeselectFindDefectCodeGridColumnAllRowCheckbox(true);
			clickOnConfigurationButton("Ok", "findDefectCodeResult");
		}

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		ncType = retrieve("NC_Type");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Code Usage");
		ncSetup.subTabCodeUsage("Code Usage");
		ncSetup.verifySelectDeselectCheckboxInNCSetup( "Use Process Code to Defect Code Relation", true);
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
		nonConformance.enterLOT_QTY("1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", "", true);
		selectDropDownValue("Process Code", "", true);
		selectDropDownValue("Defect Code", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("SPR");
		testStepInfo("===[End] [SM_REQ_995] Ability to use the process code to defect code relation===");
		
		// Revert Back
		reLogin();
		clickOnSideTab("Nonconformance");		
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
		clickOnTab("Code Usage");
		ncSetup.subTabCodeUsage("Code Usage");
		ncSetup.verifySelectDeselectCheckboxInNCSetup( "Use Factory to Defect Code Relation", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup( "Use NC Type to Defect Code Relation", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup( "Use Defect Location to Defect Code Relation", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup( "Use Process Code to Defect Code Relation", false);
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}
