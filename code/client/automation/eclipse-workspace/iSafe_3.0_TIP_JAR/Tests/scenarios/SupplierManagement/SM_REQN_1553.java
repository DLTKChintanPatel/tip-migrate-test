
package scenarios.SupplierManagement;

import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;
import pages.Administration;

public class SM_REQN_1553 extends ApplicationKeywords {

	//private static final String gridXpath = "Grid xpaths#xpath=//td[text()='DEFAULT']";
	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Administration administration;
	GeneralTabPage gt;
	SupplierManagement sm;

	public SM_REQN_1553(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1553() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		administration = new Administration(obj);
		gt = new GeneralTabPage(obj);
		sm=new SupplierManagement(obj);
		String txt_primary=retrieve("Primary");
		String txt_primaryVal=retrieve("Primary value");
		String txt_sec=retrieve("Secondary");
		String txt_secVal=retrieve("SecondVal");
		String txt_supVal=retrieve("SupVal");
		
	
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab(" Supplier Category");
		clickOnTab("List");
		gt.clickOnSuppilerMasterExistingRow("SR Category","DEFAULT","categoryListGridContainer");
		sm.doubleclickonGrid();
		//clickOn(gridXpath);
		//clickOn(gridXpath);
		//clickOnTab("General");
	//	sm.enterTextInInternalCont(txt_primary, txt_primaryVal);
		//sm.enterTextInInternalCont(txt_sec, txt_secVal);
		
		clickOnTab("Comments");
		clickOnConfigurationButton("Save","supplierCategory");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
	   
		clickOnButton("Find");
		clickOnTab("General");
	//	gt.clickOnPlus();
		gt.supplierNumber(txt_supVal);
		clickOnButton("Save");
		clickOnTab("Address");
		//gt.getPrimaryValue();
		
		
	    
		
		if (login_logout.testFailure || accessControl.testFailure || supplierMaster.testFailure||sm.testFailure) {
			this.testFailure = true;
		}

	}

	public void login() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}
}
