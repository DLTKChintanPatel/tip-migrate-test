package scenarios.SupplierManagement;





import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.Setup;
import pages.SupplierManagementModule.SupplierMaster;

import pages.Login_Logout;

public class SM_REQ_506  extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierMaster supplierMaster;
	Nonconformance nonconformance;


	public SM_REQ_506(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void SM_REQ_506() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		supplierMaster =new SupplierMaster(obj);
		nonconformance = new Nonconformance(obj);
		
		 String siteCode = supplierMaster.getAlphaNumericString(5);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		String txt_internal = retrieve("Internal contact");
		String txt_internalValue = retrieve("Internal Value");
		
		String txt_secondary=retrieve("Secondary Contact");
		String txt_secondaryValue=retrieve("Secondary Value");
		

//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnConfigurationButton("Create", "pageContent");
		SupplierMaster.supplier = getConfigProperty("TestDataPrefix")+getRandomString(4);
		nonconformance.setValueInSpecificField("Supplier", SupplierMaster.supplier);
		nonconformance.setValueInSpecificField("Parent Supplier ID",getConfigProperty("TestDataPrefix")+getRandomString(4));
		nonconformance.selectDropDownValue("SR Category",null,true);
		clickOnConfigurationButton("Save", "pageContent");


		clickOnTab("Query");
		clickOnButton("Find");
		clickOnButton("Find");
		filterGridColumn("Supplier", SupplierMaster.supplier);
		clickOnGridRow("smListGridContainer", "1");
		clickOnTab("Address");
		supplierMaster.clickButton("New");
		waitTime(1);
		nonconformance.setValueInSpecificField("Site Code", SupplierMaster.siteCode);
		nonconformance.setValueInSpecificField("Primary Internal Contact", getConfigProperty("UserName"));
		nonconformance.setValueInSpecificField("Secondary Internal Contact", getConfigProperty("secondUsername"));
		clickOnTab("Address");
		clickOnConfigurationButton("Save", "pageContent");
		supplierMaster.verifyFieldisDisabled("Site Code");

		if (nonconformance.testFailure||supplierMaster.testFailure ) {
			this.testFailure = true;
		}
	}
}




