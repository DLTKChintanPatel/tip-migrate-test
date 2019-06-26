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


	public void businessSetupTab()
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
		String fileName=retrieve("fileName");
		String fileName1=retrieve("fileName1");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Business Unit");
		setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
		administration.clickOnTabs("Business Setup");
		
		//WR-V-35484-0490.01
		testStepInfo("WR-V-35484-0490.01");
		administration.verifyTabMayPresent("Business Setup");
		
		
		
		//WR-V-35484-0490.02
		testStepInfo("WR-V-35484-0490.02");
		administration.verifyCheckboxHeaderLabel("General");
		
		//WR-V-35484-0490.03
		testStepInfo("WR-V-35484-0490.03");
		setup.verifyTextBoxFieldValueisEmpty("Business Name", "ng-empty");
		
		
		//WR-V-35484-0490.04
		testStepInfo("WR-V-35484-0490.04");
		setup.verifyTextBoxFieldValueisEmpty("Address Line 1", "ng-empty");
		
		//WR-V-35484-0490.05
		testStepInfo("WR-V-35484-0490.05");
		setup.verifyTextBoxFieldValueisEmpty("Address Line 2", "ng-empty");
		
		//WR-V-35484-0490.06
		testStepInfo("WR-V-35484-0490.06");
		setup.verifyTextBoxFieldValueisEmpty("Address Line 3", "ng-empty");

		
		//WR-V-35484-0490.07
		testStepInfo("WR-V-35484-0490.07");
		administration.verifyCheckboxHeaderLabel("Graphic Image");
		
		//WR-V-35484-0490.08
		testStepInfo("WR-V-35484-0490.08");
		administration.verifyButtonisDisplayed("Get Image");
		
		//WR-V-35484-0490.11
		testStepInfo("WR-V-35484-0490.11");
		clickOnButton("Get Image");
		setup.uploadtextFileInsteadofImage();
		setup.verifyWarningPopupMayDisplayed("modal-content","warningMess");
		administration.clickOnpopupOkButton("Ok", "warningMess");
		
		testStepInfo("WR-V-35484-0490.12");
		clickOnButton("Get Image");
		setup.uploadImage(fileName);
		setup.verifySelectedFileDispalyed(fileName);
		
		testStepInfo("WR-V-35484-0490.14");
		clickOnButton("Get Image");
		setup.overWriteImage(fileName1);
		setup.verifySelectedFileDispalyed(fileName1);
		clickOnButton("Remove Image");
		
		//WR-V-35484-0490.15  william may say to put this case on hold because it's functionality is different that what we are refer in spreadsheet. updated on 21/12/2018 
		//testStepInfo("WR-V-35484-0490.15 william may say to put this case on hold because it's functionality is different that what we are refer in spreadsheet. updated on 21/12/2018");
		//setup.buttonIsDisabled("Remove Image");
		
		//WR-V-35484-0490.16
		testStepInfo("WR-V-35484-0490.16");
		setup.verifyBusinessSetupCheckboxDefaultingtoFalse("Include Image on Reports that have graphic capability");
		
		//WR-V-35484-0490.17
		testStepInfo("WR-V-35484-0490.17");
		setup.verifyBusinessSetupCheckboxDefaultingtoFalse("Include Image on Home Screen");

		//WR-V-35484-0490.18
		testStepInfo("WR-V-35484-0490.18");
		administration.verifyCheckboxHeaderLabel("Home Screen Comments");
		
		//WR-V-35484-0490.19
		testStepInfo("WR-V-35484-0490.19");
		setup.verifyTextboxMayEditable("homeScreenComments");
		
		//WR-V-35484-0490.20
		testStepInfo("WR-V-35484-0490.20");
		setup.enterRichTextinTextbox();

		//WR-V-35484-0490.21
		testStepInfo("WR-V-35484-0490.21");
		administration.uploadAttachment("Insert File", "Ok", "Yes");
		administration.verifyFileMayInsert("Automation_Test");
		
		//WR-V-35484-0490.10
				testStepInfo("WR-V-35484-0490.10");
				administration.uploadimage("Get Image");
				
				
				//WR-V-35484-0490.12
				testStepInfo("WR-V-35484-0490.12");
				administration.clickOnCheckboxToDisplayImage();
				administration.verifyImageUploaded();
				
				//WR-V-35484-0490.09
				testStepInfo("WR-V-35484-0490.09");
				administration.verifyNavigationPanel();
				
				//WR-V-35484-0490.14
				testStepInfo("WR-V-35484-0490.14");
				String imageName1 = administration.getTextImageName();
				administration.uploadimageI1("Get Image","indium_software.png");
				administration.clickOnCheckboxToDisplayImage();
				String imageName2 = administration.getTextImageName();
				administration.verifyOverwriteImage(imageName1, imageName2);
		
		
		//WR-V-35484-0490.22
		testStepInfo("WR-V-35484-0490.22");
		administration.verifyCheckboxHeaderLabel("Registration");

		//WR-V-35484-0490.23
		testStepInfo("WR-V-35484-0490.23");
		setup.verifyinputFieldMayDisplayed("License Registration");
		
		//WR-V-35484-0490.25
		testStepInfo("WR-V-35484-0490.25");
		setup.verifyinputFieldMayDisplayed("Number of Users");
		
		//WR-V-35484-0490.27
		testStepInfo("WR-V-35484-0490.27");
		setup.verifyinputFieldMayDisplayed("License Expiration Date");
		
		//WR-V-35484-0490.29
		testStepInfo("WR-V-35484-0490.29");
		setup.verifyinputFieldMayDisplayed("Shop Floor License");
		
		//WR-V-35484-0490.31
		testStepInfo("WR-V-35484-0490.31");
		setup.verifyinputFieldMayDisplayed("SQM License Suppliers");
		
		//WR-V-35484-0490.24
		testStepInfo("WR-V-35484-0490.24");
		setup.verifyRegistrationInputFindFormData(licenseRegistration, "License Registration");
		
		//WR-V-35484-0490.26
		testStepInfo("WR-V-35484-0490.26");
		setup.verifyRegistrationInputFindFormData(numberofUsers, "Number of Users");
		//WR-V-35484-0490.28
		testStepInfo("WR-V-35484-0490.28");
		setup.verifyRegistrationInputFindFormData(licenseExpirationDate, "License Expiration Date");
		//WR-V-35484-0490.30
		testStepInfo("WR-V-35484-0490.30");
		setup.verifyRegistrationInputFindFormData(shopFloorLicense, "Shop Floor License");
		//WR-V-35484-0490.32
		testStepInfo("WR-V-35484-0490.32");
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
