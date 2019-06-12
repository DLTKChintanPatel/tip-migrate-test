package scenarios.MasterData.Warehouse;

import java.util.Random;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.MasterData;
import pages.Setup;

public class TC014_01_QueryTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	MasterData masterData;
	Setup setup;
	public TC014_01_QueryTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void queryTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		masterData = new MasterData(obj);
		setup = new Setup(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String warehouse = retrieve("Warehouse");
		String locationCode = retrieve("LocationCode");
		String description = retrieve("Description");
		String country = retrieve("Country");
		String inactiveWarehouse = retrieve("InactiveWarehouse");
		String nonexistentPartNumber = retrieve("NonexistentPartNumber");
		String partialPartNumber = retrieve("PartialPartNumber");
		String partNumber1 = retrieve("PartNumber1");
		String massUpdate = "Mass Update Button#xpath=//button[normalize-space(text())='Mass Update']";
		/*	String partNumber2 = retrieve("PartNumber2");*/
		String partNumberGridId = "wareHousePartNumberRelationGridContainer";


		
		clickOnSideTab("Master Data");
		administration.verifyACTabMayPresent("Location Code");
		clickOnAccessControlTab("Location Code");
		administration.enterDatainInputBox("Location Code", locationCode);
		masterData.clickOnButton("Ok");
		boolean verifyLocationCodeisEmpty = masterData.veriftTableisNotEmpty("Location Code", locationCode);
		masterData.createNewLocationCode(verifyLocationCodeisEmpty,"Location Code", locationCode,"Description",description);
		clickOnConfigurationButton("Save", "pageContent");


		clickOnSideTab("Master Data");
		administration.verifyACTabMayPresent("Warehouse");
		clickOnAccessControlTab("Warehouse");

		//WR-35484-MK0020.07 --------------------------------------------------------------------------------------------
		testStepInfo("WR-35484-MK0020.07");
		administration.verifyTabMayPresentI1("Query");
		administration.validateInputFieldDisplayedI1("Warehouse");
		administration.validateInputFieldDisplayedI1("Location Code");
		administration.validateInputFieldDisplayedI1("Country");
		administration.validateDivCheckboxDisplayedI1("Automate Inspection for Certified and Source Inspected Receivers");
		administration.verifyDivCheckboxisIntermediate("Automate Inspection for Certified and Source Inspected Receivers");
		administration.validateDivCheckboxDisplayedI1("Automatically complete all receivers associated with this warehouse");
		administration.verifyDivCheckboxisIntermediate("Automatically complete all receivers associated with this warehouse");
		administration.validateDivCheckboxDisplayedI1("Active");
		administration.verifyDivCheckboxisActive("Active");
		masterData.verifyButtonisDisplayed("Ok");
		masterData.verifyButtonisDisplayed("Clear");
		//---------------------------------------------------------------------------------------------------------------

		//WR-35484-MK0020.08
		testStepInfo("WR-35484-MK0020.08");
		administration.verifyQueryTabByDefault("Query", "Location Code");

		//WR-35484-MK0020.04
		testStepInfo("WR-35484-MK0020.04");
		clickOnConfigurationButton("New", "pageContent");
		administration.verifyCurrentTab("Warehouse");
		administration.verifyInputFieldEnabledI1("Warehouse");
		//WR-35484-MK0020.38
		testStepInfo("WR-35484-MK0020.38");
		administration.verifycheckboxStateasFalse("Automate Inspection for Certified and Source Inspected Receivers");
		//administration.verifyDivCheckboxState("Automate Inspection for Certified and Source Inspected, and Skippable Receivers", "false");
		//WR-35484-MK0020.39
		testStepInfo("WR-35484-MK0020.39");
		administration.verifycheckboxStateasFalse("Automatically complete all receivers associated with this warehouse");
		//administration.verifyDivCheckboxState("Automatically Complete all Receivers associated with this Warehouse", "false");

		//WR-35484-MK0020.42
		testStepInfo("WR-35484-MK0020.42");
		String newWarehouse = "WAR_"+new Random().nextInt(9999);
		administration.enterDatainInputBox("Warehouse", newWarehouse);
		administration.enterDatainInputBox("Country", country);
		clickOnConfigurationButton("Save", "pageContent");
		administration.verifyDataisAlreadyCreated("Warehouse","A duplicate record exists. Please re-enter.","A duplicate inactive record already exists in the database. Please re-enter.", "Ok",newWarehouse);
		clickOnConfigurationButton("Save", "pageContent");

	
		if(accessControl.testFailure || administration.testFailure || setup.testFailure || masterData.testFailure) {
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
