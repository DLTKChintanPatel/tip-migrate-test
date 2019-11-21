/***
 * [TQ-120][SM_REQN_1613] The Application shall display the date revised.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQN_1613 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQN_1613(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Allocate all serial numbers for serialized NC.
	 * 
	 */
	public void sM_REQN_1613() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		String ncType, ncNumber;

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		ncType = retrieve("NC_Type");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");

		nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
		ncSetup.typeInputLabel("Lot","QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		ncNumber = nonConformance.GetStatus("NC Number");

		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.selectQueryOption("NC Number");
		nonConformance.selectQueryConditionOption("Equals");
		nonConformance.insertDataInSearchField(ncNumber);
		clickOnButton("Find");
		nonConformance.verifyNcStatus("NEW");
		
		clickOnTab("Identification");
		clickOnButton("Change Type");
		filterGridColumn(nonConformance.divIDncTypeUpdateListGridContainer,"NC Type", "NC");
		clickOnGridRow(nonConformance.divIDncTypeUpdateListGridContainer, "", true);
		clickOnButton("Apply");
		nonConformance.warningMessYesNoNcTypeChangeWarning();
		nonConformance.setValueInSpecificField("PO Number", "20");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();
		ncSetup.existingFieldValue("Date Revised", "GeneralView");
		
		if (nonConformance.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}
	}
}
