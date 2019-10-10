/***
 * [TQ-126][SM_REQ_874] The Application shall allow portal user to enter lot quantity if not locked by NC Type parameter
 * [TQ-140][SM_REQN_2104] The Application shall not allow a Release Number if the PO Number field is not populated
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_R_2104_874 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_R_2104_874(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify Lot Quantity and PO Number is editable when those field are not locked.
	 * 
	 */
	public void sM_R_2104_874() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" NC Type Setup ");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("UI Configuration");

		ncSetup.SelectLabelUIConfigurationMIcons("PO Number", "lock");
		ncSetup.SelectLabelUIConfigurationMIcons("Lot", "lock");
		nonConformance.clickOnSaveConfigButton("Save Configuration");
				
		//verification of fields
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		
		nonConformance.isReadOnly("ncPo", "PO Number");
		nonConformance.isReadOnly("ncLotQty", "Lot"); // This line will cause failure cause Lot number field will be always accessible
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" NC Type Setup ");
		nonConformance.clickOnNCPopupSaveBtn();
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons("PO Number", "lock");
		ncSetup.deSelectLabelUIConfigurationMIcons( "Lot", "lock");
		nonConformance.clickOnSaveConfigButton("Save Configuration");
				
		//verification of fields
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("PO Number", "CriticalView", "1");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		
		if (nonConformance.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}
	}
}
