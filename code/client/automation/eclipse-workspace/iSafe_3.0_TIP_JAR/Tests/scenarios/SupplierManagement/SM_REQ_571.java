package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.GeneralTabPage;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;
import pages.SupplierManagementModule.SurveyResultsPage;

public class SM_REQ_571 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	//Setup setup;
	SupplierMaster supplierMaster;
	SupplierManagement SupplierManagement;
	GeneralTabPage gt;
	SurveyResultsPage surveyResultsPage;
	//Nonconformance nonconformance;

	public SM_REQ_571(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	public void sM_REQ_571() 
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		gt = new GeneralTabPage(obj); 
		supplierMaster =new SupplierMaster(obj);
		SupplierManagement = new SupplierManagement(obj);
		surveyResultsPage = new SurveyResultsPage(obj);
          
		/*String username = getConfigProperty("UserName"); 
		String password = getConfigProperty("Password");
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdown1WireFrame = retrieve("dropdown1WireFrame");
		String dropdown2WireFrame = retrieve("dropdown2WireFrame");
		//String suppilerName = retrieve("SuppilerName");
*/

		login("indium","indium");
		
		clickOnSideTab("Supplier Management");
		
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		/*supplierMaster.clickOnSuppilerMasterExistingRow("Supplier", "DEMO-SUPPLIER-1", "smListGridContainer");
		gt.supplierNumber("SUP");
		supplierMaster.selectDropdownValueinSuppilerManagement("subtierType", "Primary");
		clickOnButton("Save");
		
		clickOnTab("Address");*/
		
		supplierMaster.clickOnSuppilerMasterExistingRow("Supplier", "NEW", "smListGridContainer");
		clickOnTab("General");
		supplierMaster.insertOrDeleteButton("plus");
		gt.supplierNumber("SUP");
		//gentab.supplierNumber("TEST");	
		supplierMaster.selectDropdownValueinSuppilerManagement("subtierType", "Primary");
		//nonconformance.selectDropdownValueinNonconformance("subtierType","Primary");
		supplierMaster.clickButton("Save");
		clickOnTab("Address");
		surveyResultsPage.enterDateinInputBox("Site Code","101");
		surveyResultsPage.clickOnButton("Save");
		clickOnTab("General");
		supplierMaster.insertOrDeleteButton("plus");
		gt.supplierNumber("SUP");
		
		//gentab.supplierNumber("TEST");	
		supplierMaster.selectDropdownValueinSuppilerManagement("subtierType", "Both");
		
		//nonconformance.selectDropdownValueinNonconformance("subtierType","Both");
		supplierMaster.clickButton("Save");
		String val=gt.getSupplierNumber_value();
		clickOnTab("Address");
		surveyResultsPage.enterDateinInputBox("Site Code","101");
		surveyResultsPage.clickOnButton("Save");
		clickOnTab("Associated Sub-tiers");
		//supplierMaster.insertOrDeleteButton("plus");
		SupplierManagement.newbutton();
		SupplierManagement.popup_query();
		SupplierManagement.singleClickOnSuppilerMasterExistingRow("Number", val, "findSupplierQueryResult");
		SupplierManagement.ClickonOK_btn();
		SupplierManagement.singleClickOnSuppilerMasterExistingRow("Number", val, "smAssociatedSubtiersGridContainer");
		SupplierManagement.Minus_and_OK();
		SupplierManagement.VerifydataIntable("smAssociatedSubtiersGridContainer", "Number", val);
		

		
//logout();
		
		if ( accessControl.testFailure || SupplierManagement.testFailure) {
			this.testFailure = true;
		}


}
	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if(login_logout.testFailure) {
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
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}
}
