package scenarios.SupplierManagement;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;
import pages.SupplierManagementModule.SurveyResultsPage;
import pages.SupplierManagementModule.GeneralTabPage;

public class SM_REQN_2017 extends ApplicationKeywords{
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierMaster supplierMaster;
	SupplierManagement SupplierManagement;
	Nonconformance nonconformance;
	GeneralTabPage gentab;
	SurveyResultsPage surveyPage;

	
	public SM_REQN_2017(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	public void sM_REQN_2017() {
		obj.driver = driver;
		surveyPage=new SurveyResultsPage(obj);
		gentab=new GeneralTabPage(obj);
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		supplierMaster =new SupplierMaster(obj);
		SupplierManagement = new SupplierManagement(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdown1WireFrame = retrieve("dropdown1WireFrame");
		String dropdown2WireFrame = retrieve("dropdown2WireFrame");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails("Login ID", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		SupplierManagement.clickOnDropdownBox("-3");
		SupplierManagement.selectDropdownValueinSuppilerManagement("-3",dropdown1WireFrame);
		SupplierManagement.clickOnDropdownBox("-2");
		SupplierManagement.selectDropdownValueinSuppilerManagement("-2",dropdown2WireFrame);
	    //supplierManagement.clickOnSuppilerMasterExistingRow("Supplier Name", "Norris Precision Manufacturing", "smListGridContainer");
		waitTime(5);
		clickOnButton("Find");	
		supplierMaster.clickOnSuppilerMasterExistingRow("Supplier", "NEW", "smListGridContainer");
		clickOnTab("General");
		supplierMaster.insertOrDeleteButton("plus");
		gentab.supplierNumber("TEST");		
		SupplierManagement.selectDropdownValueinSuppilerManagement("subtierType","Primary");
		supplierMaster.clickButton("Save");
		clickOnTab("Address");
		surveyPage.enterDateinInputBox("Site Code","101");
		surveyPage.clickOnButton("Save");
		clickOnTab("General");
		supplierMaster.insertOrDeleteButton("plus");
		gentab.supplierNumber("TEST");	
		SupplierManagement.selectDropdownValueinSuppilerManagement("subtierType","Both");
		supplierMaster.clickButton("Save");
		String val1=gentab.getSupplierNumber_value();
		clickOnTab("Address");
		surveyPage.enterDateinInputBox("Site Code","101");
		surveyPage.clickOnButton("Save");
		clickOnTab("General");
		supplierMaster.insertOrDeleteButton("plus");
		gentab.supplierNumber("TEST");	
		SupplierManagement.entersDatainTextField("supplierName","SAMPLE-QW");
		SupplierManagement.selectDropdownValueinSuppilerManagement("subtierType","Sub-tier");
		supplierMaster.clickButton("Save");
		String val=gentab.getSupplierNumber_value();
		clickOnTab("Address");
		surveyPage.enterDateinInputBox("Site Code","101");
		surveyPage.clickOnButton("Save");		
		clickOnTab("Associated Sub-tiers");
		supplierMaster.Subtierplusordelete("plus");
	//	SupplierManagement.popup_query();
		SupplierManagement.Suplier(val);
		//SupplierManagement.singleClickOnSuppilerMasterExistingRows("Number", val, "findSupplierQueryResult");
		SupplierManagement.singleClickOnSuppilerMasterExistingRow("Number", val, "findSupplierQueryResult");
	//clickOnSupplyMasterExistingRowV2("Number",val , "findSupplierQueryResult");
		SupplierManagement.clickok();
		SupplierManagement.singleClickOnSuppilerMasterExistingRow("Supplier Number", val, "smAssociatedSubtiersGridContainer");
		//SupplierManagement.verifytierdata("1", "SUP-1", "Tier", "SMListParentId");
		SupplierManagement.singleClickOnSuppilerMasterExistingRow("Supplier Name", "SAMPLE-QW", "smAssociatedSubtiersGridContainer");
		SupplierManagement.singleClickOnSuppilerMasterExistingRow("Tier", "1", "smAssociatedSubtiersGridContainer");
		SupplierManagement.movetotab("Next Supplier");
	//	supplierMaster.Subtierplusordelete("plus");	
	//	SupplierManagement.Suplier(val);
	//	SupplierManagement.singleClickOnSuppilerMasterExistingRow("Number", val1, "findSupplierQueryResult");
	//	SupplierManagement.clickok();
	//	SupplierManagement.singleClickOnSuppilerMasterExistingRow("Supplier Number", val1, "smAssociatedSubtiersGridContainer");
	//    SupplierManagement.movetotab();
		clickOnTab("General");
		clickOnTab("Associated Sub-tiers");
		SupplierManagement.singleClickOnSuppilerMasterExistingRow("Supplier Number", val, "smAssociatedSubtiersGridContainer");
		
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
