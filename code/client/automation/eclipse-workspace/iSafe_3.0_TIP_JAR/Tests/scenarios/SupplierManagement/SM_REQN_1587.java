
package scenarios.SupplierManagement;

import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;
import pages.Administration;

public class SM_REQN_1587 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Administration administration;
	GeneralTabPage gt;

	public SM_REQN_1587(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1587() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		administration = new Administration(obj);
		gt = new GeneralTabPage(obj);
		
		String txt_supp=retrieve("supp");
		String txt_suppValue=retrieve("supp_value");
		
		String txt_suppName=retrieve("suppName");
		String txt_suppNaValue=retrieve("suppName_value");
		
		String txt_type=retrieve("type");
		String txt_typeValue=retrieve("type_value");
		
		String txt_supp1=retrieve("supp1");
		String txt_suppValue1=retrieve("supp_value1");
		
		String txt_suppName1=retrieve("suppName1");
		String txt_suppNaValue1=retrieve("suppName_value1");
		
		String txt_type1=retrieve("type1");
		String txt_typeValue1=retrieve("type1_value");
		
		String txt_typeVNew=retrieve("typeValueNew");
		
		
		
		
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		//waitTime(5);
		clickOnButton("Find");
		clickOnTab("General");
	//	gt.clickOnPlus();
		//supplierMaster.enterText(txt_supp, txt_suppValue);
	  gt.supplierNumber(txt_suppValue);
	   
	   supplierMaster.enterText(txt_suppName, txt_suppNaValue);
		gt.selectDropdownValueinSuppilerManagement(txt_type,txt_typeValue );
		clickOnButton("Save");
		String val =gt.getSupplierNumber_value();
		
		clickOnTab("General");
		//gt.clickOnPlus();
		//supplierMaster.enterText(txt_type, txt_typeValue);
		//supplierMaster.enterText(txt_supp1, txt_suppValue1);
		gt.supplierNumber(txt_suppValue);
		//supplierMaster.enterText(txt_suppName1,txt_suppNaValue1);
		//supplierMaster.enterText(txt_type1,txt_typeValue1);
		
		gt.selectDropdownValueinSuppilerManagement(txt_type1,txt_typeValue1 );
		clickOnButton("Save");
		clickOnTab("Query");
		clickOnButton("Find");
		//clickOnButton("Find");
	    gt.clickOnSuppilerMasterExistingRow("Supplier",val , "smListGridContainer");
	    clickOnTab("General");
	    gt.selectDropdownValueinSuppilerManagement(txt_type, txt_typeVNew);
		
		
		if (login_logout.testFailure || accessControl.testFailure || supplierMaster.testFailure) {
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
