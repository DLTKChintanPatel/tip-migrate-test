package scenarios.SupplierManagement;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQN_2020 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierMaster supplierMaster;

	public SM_REQN_2020(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	


	public void sM_REQN_2020()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =  new SupplierMaster(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
		clickOnButton("Find");
		waitTime(5);
		supplierMaster.clickOnSuppilerMasterExistingRow("Supplier Name", "Electromax Inc.", "smListGridContainer");
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//a[@title='Rating History']"));
		js.executeScript("arguments[0].scrollIntoView(false);", scrollBar);
		clickOnTab("Associated Sub-tiers");
		clickOnTab("Associated Document");
		clickOnTab("Associated Sub-tiers");
		supplierMaster.deleteExistingRow();
		

		
		if(accessControl.testFailure || supplierMaster.testFailure) {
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
