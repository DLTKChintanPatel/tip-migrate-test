/***
* [TQ-211][SM_REQ_984] The Application shall have ability to split disposition with a zero quantity.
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


public class SM_REQ_984 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_984(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify that the Application shall have ability to split disposition with a zero quantity.
	 * 
	 */
	public void sM_REQ_984() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		 
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Code Usage");
		ncSetup.subTabCodeUsage("Code Usage");
		ncSetup.checkbeforeProcessingFollowingStatus("Disposition Code", "Allow Split Disposition with a Zero Quantity");
		clickOnConfigurationButton("Save","pageContent");
		
		clickOnTab("Activation");
		ncSetup.checkbeforeProcessingFollowingStatus("Multiple Work Orders / Receivers", "Allow adding multiple Work Orders to a single Nonconformance");
		clickOnConfigurationButton("Save","pageContent");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.findAndClickOnExistingGridColumn("SUPERUSER");
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.selectNCSetupModalCheckbox("Allow Split NC at Create");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.selectNCSetupModalCheckbox("Allow Split NC at Disposition");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.findAndClickOnExistingGridColumn("ENGINEER");
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.selectNCSetupModalCheckbox("Allow Split NC at Create");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.selectNCSetupModalCheckbox("Allow Split NC at Disposition");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "2");
		ncSetup.typeInputLabel("Inspected", "QuantityView", "1");
		ncSetup.typeInputLabel("Nonconforming", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.assignTracebility("Serial Number Traceable");
		nonConformance.clickOnPopupSave();
		nonConformance.addSerialNumber("startSerialNum", "1", "endSerialNum", "2");
        nonConformance.allocateAllUnassignedSerialNumber();

		selectDropDownValue("Predisposition", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Split NC");
		nonConformance.verifySelectDeselectCheckbox("Split by Serial Number", true);
		nonConformance.clickOnOkButtonSplitPopupWindow();
		nonConformance.selectFirstItemToSplit();
		
		assertEquals(nonConformance.getTextFromInputField("Quantity"), "1", "Given Quantity value is not on the text field.");
		
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "2");
		ncSetup.typeInputLabel("Inspected", "QuantityView", "1");
		ncSetup.typeInputLabel("Nonconforming", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.assignTracebility("Serial Number Traceable");
		nonConformance.clickOnPopupSave();
		nonConformance.addSerialNumber("startSerialNum", "1", "endSerialNum", "2");
        nonConformance.allocateAllUnassignedSerialNumber();

		selectDropDownValue("Predisposition", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		
		clickOnButton("Process");
		nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", false);
		clickOnButton("Process");
		clickOnButton("Process");
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "WD", "Status has not been processed to WD for NC Type.");
		
		nonConformance.clickOnAddLetterButton();
		nonConformance.allocateAllUnassignedSerialNumber();
		clickOnConfigurationButton("Save", "ncPageContainer");
		
		clickOnButton("Split NC");
		nonConformance.verifySelectDeselectCheckbox("Split by Serial Number", true);
		nonConformance.clickOnOkButtonSplitPopupWindow();
		nonConformance.selectFirstItemToSplit();
		
		assertEquals(nonConformance.getTextFromInputField("Quantity"), "1", "Given Quantity value is not on the text field.");
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}

	}

}
