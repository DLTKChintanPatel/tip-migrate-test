package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;


public class SM_REQN_1607 extends ApplicationKeywords{
	
	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonConformance;
	
	public SM_REQN_1607(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	
	public void sM_REQN_1607() {
		obj.driver = driver;
		nonConformance = new Nonconformance(obj);
		String username = retrieve("username");
		String password= retrieve("password");
	
		login(username, password);
		String linequant = retrieve("Line_quantity");
		String defquan= retrieve("dropdownval");			
		String ncstatus = retrieve("Dropdown3WireFrame");
		String type= retrieve("Dropdown2WireFrame");			
		String ncsum= retrieve("Nonconformancetext");	
		
		clickOnSideTab("Nonconformance");
		clickOnTab("Nonconformance");
		waitTime(3);
		nonConformance.clickOnNonconformanceExistingRow("Status", type, "ncListGridContainer");
		nonConformance.typeInSummaryBox("ncSummary",ncsum);
		//nonConformance.enterText("Lot","1" );	
		//clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.scrollToTop();
		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(2);
		nonConformance.enterDatainTextField("lineQty",linequant);
		nonConformance.selectDropdownValueinNonconformance("disposition",defquan);
	
		clickOnConfigurationButton("Save", "ncPageContainer");	
		//nonConformance.VerifyreviseddateandUser(username,"loginid","ndate");
		
		if (nonConformance.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
		
	}
	
	
}
