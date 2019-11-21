/***
* [TQ-215][SM_REQN_1663] The Application shall allow a portal user to add/edit Disposition text and attachments for each letter/line.
*
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.GeneralTabPage;
import pages.Administration;
import iSAFE.GOR;


public class SM_REQN_1663 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	GeneralTabPage generalTab;
	Administration administration;
	
	public SM_REQN_1663(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify the Application shall allow a portal user to add/edit Disposition text and attachments for each letter/line.
	 * 
	 */
	public void sM_REQN_1663() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		generalTab = new GeneralTabPage(obj);
		administration = new Administration(obj);
		 
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.UncheckbeforeProcessingFollowingStatus("Status Activation", "WCA - Waiting Corrective Action");
		ncSetup.UncheckbeforeProcessingFollowingStatus("Status Activation", "WPD - Waiting Predisposition");
		clickOnConfigurationButton("Save","pageContent");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();

		selectDropDownValue("Predisposition", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "WD", "Status has not been processed to WD for NC Type Defect Code.");
		
		nonConformance.clickOnAddLetterButton();
		
		nonConformance.enterDatainTextFields("dispDescription", "Enosis Testing Text");
		generalTab.uploadAttachment("Insert File", "Ok", "Yes", "Automation_Test.txt");        
		administration.verifyFileMayInsert("Automation_Test.txt");
		
		clickOnConfigurationButton("Save","ncPageContainer");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.checkbeforeProcessingFollowingStatus("Status Activation", "WCA - Waiting Corrective Action");
		ncSetup.checkbeforeProcessingFollowingStatus("Status Activation", "WPD - Waiting Predisposition");
		clickOnConfigurationButton("Save","pageContent");
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}
