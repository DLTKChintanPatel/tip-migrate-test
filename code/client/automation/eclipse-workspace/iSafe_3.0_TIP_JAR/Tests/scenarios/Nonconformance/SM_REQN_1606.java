/***
 * [TQ-114][SM_REQN_1606] The Application shall populate the read only Date Created field using current date when portal user is creating a NC
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_REQN_1606 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQN_1606(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify Date field is a read only field for NC creation.
	 * 
	 */
	public void sM_REQN_1606() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		String currentDate = getCurrentDate("yyyy-MM-dd");
								
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" NC Type Setup ");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.SelectLabelUIConfigurationMIcons("Date Created", "lock");
		
		nonConformance.clickOnSaveConfigButton("Save Configuration");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot","QuantityView", "1");
		nonConformance.isReadOnly("ncDateCreat", "Date Created");
		
		ncSetup.getExistingFieldValue("Date Created", "CriticalView", currentDate);
		
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();

		//Reset the Configuration for PO Line number field
		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" NC Type Setup ");
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons("Date Created", "lock");
		nonConformance.clickOnSaveConfigButton("Save Configuration");

		if (nonConformance.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}
	}
}
