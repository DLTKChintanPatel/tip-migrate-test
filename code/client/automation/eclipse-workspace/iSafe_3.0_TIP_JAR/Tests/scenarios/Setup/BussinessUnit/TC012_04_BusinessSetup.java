package scenarios.Setup.BussinessUnit;


import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC012_04_BusinessSetup extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC012_04_BusinessSetup(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void BusinessSetupTab()
	{	obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String masterBusinessUnit = retrieve("MasterBusinessUnit");
		String loginId = retrieve("LoginId");
		String licenseRegistration = retrieve("LicenseRegistration");
		String numberofUsers = retrieve("NumberofUsers");
		String licenseExpirationDate = retrieve("LicenseExpirationDate");
		String shopFloorLicense = retrieve("ShopFloorLicense");
		String sqmLicenseSuppliers = retrieve("SQMLicenseSuppliers");

		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Business Unit");
		setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
		administration.clickOnTabs("Business Setup");
		
		//WR-V-35484-0490.01
		administration.verifyTabMayPresent("Business Setup");
		
		
		
		//WR-V-35484-0490.02
		administration.verifyCheckboxHeaderLabel("General");
		
		//WR-V-35484-0490.03
		setup.verifyTextBoxFieldValueisEmpty("Business Name", "ng-empty");
		
		//WR-V-35484-0490.04
		setup.verifyTextBoxFieldValueisEmpty("Address Line 1", "ng-empty");
		
		//WR-V-35484-0490.05
		setup.verifyTextBoxFieldValueisEmpty("Address Line 2", "ng-empty");
		
		//WR-V-35484-0490.06
		setup.verifyTextBoxFieldValueisEmpty("Address Line 3", "ng-empty");

		
		//WR-V-35484-0490.07
		administration.verifyCheckboxHeaderLabel("Graphic Image");
		
		//WR-V-35484-0490.08
		administration.verifyButtonisDisplayed("Get Image");
		
		//WR-V-35484-0490.16
		setup.verifyBusinessSetupCheckboxDefaultingtoFalse("Include Image on Reports that have graphic capability");
		
		//WR-V-35484-0490.17
		setup.verifyBusinessSetupCheckboxDefaultingtoFalse("Include Image on Home Screen");

		//WR-V-35484-0490.18
		administration.verifyCheckboxHeaderLabel("Home Screen Comments");
		
		//WR-V-35484-0490.19
		setup.verifyTextboxMayEditable("homeScreenComments");
		

		//WR-V-35484-0490.21
		administration.uploadAttachment("Insert File", "Ok", "Yes");
		administration.verifyFileMayInsert("Automation Test");
		
		//WR-V-35484-0490.22
		administration.verifyCheckboxHeaderLabel("Registration");

		//WR-V-35484-0490.23
		setup.verifyinputFieldMayDisplayed("License Registration");
		
		//WR-V-35484-0490.25
		setup.verifyinputFieldMayDisplayed("Number of Users");
		
		//WR-V-35484-0490.27
		setup.verifyinputFieldMayDisplayed("License Expiration Date");
		
		//WR-V-35484-0490.29
		setup.verifyinputFieldMayDisplayed("Shop Floor License");
		
		//WR-V-35484-0490.31
		setup.verifyinputFieldMayDisplayed("SQM License Suppliers");
		
		//WR-V-35484-0490.24
		setup.verifyRegistrationInputFindFormData(licenseRegistration, "License Registration");
		
		//WR-V-35484-0490.26
		setup.verifyRegistrationInputFindFormData(numberofUsers, "Number of Users");
		//WR-V-35484-0490.28
		setup.verifyRegistrationInputFindFormData(licenseExpirationDate, "License Expiration Date");
		//WR-V-35484-0490.30
		setup.verifyRegistrationInputFindFormData(shopFloorLicense, "Shop Floor License");
		//WR-V-35484-0490.32
		setup.verifyRegistrationInputFindFormData(sqmLicenseSuppliers, "SQM License Suppliers");


		if(accessControl.testFailure || administration.testFailure || setup.testFailure) {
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
