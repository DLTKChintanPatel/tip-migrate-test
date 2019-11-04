/***
 * [TQ-113][SM_REQN_1600] The Application shall require a PO Number/Release Number/Line number be entered, if the fields are not locked
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_REQN_1600 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQN_1600(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify PO Number & PO Line Number field are required and provide warning message 
	 * after changing the permission to not locked.
	 * 
	 */
	public void sM_REQN_1600() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		String ncType;
		
		// -----------Verify Required Field for PO Number ---------------						
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("NC Type Setup");
		ncType = retrieve("NC_Type");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons( "PO Number", "lock");
		ncSetup.SelectLabelUIConfigurationMIcons("PO Number", "shield");
		
		nonConformance.clickOnSaveConfigButton("Save Configuration");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
		clickOnConfigurationButton("Save","ncPageContainer");
		warningVerification("Please enter a valid PO Number before continuing");
		ncSetup.warningkOk();
		nonConformance.setValueInSpecificField("PO Number", "ABC");
		nonConformance.setValueInSpecificField("Lot","1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		
		warningVerification("Please enter a valid PO Number before continuing");
		ncSetup.warningkOk();
		
		//Reset the Configuration for PO number field
		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("NC Type Setup");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons("PO Number", "shield");
		
		// -----------Verify Required Field for PO Line Number ---------------
		ncSetup.deSelectLabelUIConfigurationMIcons("PO Line Number", "lock");
		ncSetup.SelectLabelUIConfigurationMIcons("PO Line Number", "shield");
		nonConformance.clickOnSaveConfigButton("Save Configuration");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
		clickOnConfigurationButton("Save","ncPageContainer");
		warningVerification("Please enter a PO Line Number quantity before continuing");
		ncSetup.warningkOk();
		nonConformance.setValueInSpecificField("Lot","1");
		clickOnConfigurationButton("Save","ncPageContainer");
		
		warningVerification("Please enter a PO Line Number quantity before continuing");
		ncSetup.warningkOk();
		
		//Reset the Configuration for PO Line number field
		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("NC Type Setup");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons("PO Line Number", "shield");
		nonConformance.clickOnSaveConfigButton("Save Configuration");

		if (accessControl.testFailure || setup.testFailure|| nonConformance.testFailure || obj.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}
	}
}
