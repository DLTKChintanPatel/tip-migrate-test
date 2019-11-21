/***
* [TQ-127][SM_REQ_891] The Application shall allow supplier to enter reference document.
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQ_891 extends ApplicationKeywords  {

	BaseClass obj;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_891(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	/***
	* Validate Reference Document field is Mandatory/Optional.
	*/
	public void sM_REQ_891() {
		obj.driver = driver;
		nonConformance =new Nonconformance(obj);
		ncSetup =new NC_Type_Setup(obj);

		//TEST1: Reference Document field is Mandatory
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.SelectLabelUIConfigurationMIcons("Reference Document","registered");
		clickOnConfigurationButton("Save","pageContent");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
		nonConformance.enterLOT_QTY("1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.iSSpecificPopUpMessageVisible("Please enter a valid Reference Document before continuing");
		nonConformance.clickInWarningMessageButton("Ok", "");
		clickOnConfigurationButton("Cancel","ncPageContainer");
		nonConformance.clickOnYesNoButtonInDataSaveWarningMessage("Yes");
		
		
		//TEST2: Reference Document field is not Mandatory
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("UI Configuration");
		ncSetup.deSelectLabelUIConfigurationMIcons("Reference Document","registered");
		clickOnConfigurationButton("Save","pageContent");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
		nonConformance.enterLOT_QTY("1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		
		if (nonConformance.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}
	}
}
