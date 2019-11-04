/***
 * [TQ-188][SM_REQN_1643] The Application shall allow portal user to edit the SPR Nonconformance Screen when the Menu Item Access Module = 'PS' Tab Level security = 'E' for the (Supervisor Review) tab
 * [TQ-190][SM_REQN_1646] The Application shall allow portal user to edit the WPD Nonconformance Screen when the Menu Item Access Module = 'PS' Tab Level security = 'E' for the (Predisposition) tab
 *
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;

public class SM_REQN_1643_1646 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	Administration administration;
	
	public SM_REQN_1643_1646(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	/***
	 * Verify edit the SPR Nonconformance Screen when the Menu Item Access Module = 'PS' Tab Level security = 'E' 
	 * for the (Supervisor Review) tab
	 * Verify edit the WPD Nonconformance Screen when the Menu Item Access Module = 'PS' Tab Level security = 'E' 
	 * for the (Predisposition) tab
	 * 
	 */
	public void sM_REQN_1643_1646() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Create / Predisposition   (Create)","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");				
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Create / Predisposition  (Supervisor Review)","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");	
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Create / Predisposition  (Predisposition)","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");	
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");		
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();

		selectDropDownValue("Predisposition", "", true);

		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "SPR", "Status has not been processed to SPR for NC Type Defect Code.");
		
		clickOnTab("Discrepancy");
		selectDropDownValue("Predisposition", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		
		clickOnButton("Process");

		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to SPR for NC Type Defect Code.");
		
		clickOnTab("Discrepancy");
		selectDropDownValue("Predisposition", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");

		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}
