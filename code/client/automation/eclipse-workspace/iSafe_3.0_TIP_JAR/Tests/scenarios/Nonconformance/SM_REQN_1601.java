/***
 * The Application shall populate the Part Number, Part Revision, Commodity Code, End Use Part/Model Number, Part Criticality,
 * Moisture Sensitivity, manufacturer, buyer fields associated to the PO Number/Line Number/release number combination populated 
 * as read only fields
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_REQN_1601 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQN_1601(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify Date field is a read only field for NC creation.
	 * 
	 */
	public void sM_REQN_1601() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		
		waitTime(20);						
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		
		//Part Number is enabled so provide value
		ncSetup.typeInputLabel("Part Number","PartView", "SKG001");
		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(5);
		ncSetup.warningkOk();
		
		//Part Revision is read only field get value
		nonConformance.isReadOnly("ncPnRev", "Part Revision");
		ncSetup.existingFieldValue("Part Revision", "PartView");
		
		//Commodity Code is enabled so provide value
		ncSetup.typeInputLabel("Commodity Code","PartView", "456");
		
		//End Use Part/Model Number is enabled so provide value
		ncSetup.typeInputLabel("End Use Part/Model Number","PartView", "789");
		
		//Part Criticality is enabled so provide value
		ncSetup.typeInputLabel("Part Criticality","PartView", "1");
		
		//Moisture Sensitivity is read only field get value
		nonConformance.isReadOnly("mslLevel", "Moisture Sensitivity");
		ncSetup.existingFieldValue("Moisture Sensitivity", "PartView");
		
		//Manufacturer is enabled so provide value
		ncSetup.typeInputLabel("Manufacturer","StandardView", "1");
		
		//Buyer is enabled so provide value
		ncSetup.typeInputLabel("Buyer","StandardView", "1");
		
		//PO Number/Line Number/release number is enabled so provide value
		ncSetup.typeInputLabel("PO Number","CriticalView", "1");
		
		
		ncSetup.typeInputLabel("Lot","QuantityView", "1");		
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		

		if (nonConformance.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}

	}

	public void login() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}
