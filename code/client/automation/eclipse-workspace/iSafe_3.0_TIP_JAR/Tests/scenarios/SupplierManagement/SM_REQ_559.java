package scenarios.SupplierManagement;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQ_559 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierMaster supplierMaster;

	public SM_REQ_559(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	


	public void sM_REQ_559() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =  new SupplierMaster(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		//String expected = retrieve("Expected");
		obj.clickOnSideTab("Access Control");
		obj.clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		obj.clickOnButton("Ok");
		obj.clickOnSideTab("Supplier Management");
		obj.clickOnAccessControlTab("Supplier Master");	
		obj.clickOnButton("Find");
		obj.waitTime(5);
		supplierMaster.clickOnSuppilerMasterExistingRow("Supplier Name", "Norris Precision Manufacturing", "smListGridContainer");
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//a[@title='Rating History']"));
		js.executeScript("arguments[0].scrollIntoView(false);", scrollBar);
		obj.clickOnTab("Status Update");
		supplierMaster.tableListCheckStatusUpdate("//div[contains(text(),'Supplier Status')]","Supplier Status");
		supplierMaster.tableListCheckStatusUpdate("//div[contains(text(),'MRP Status')]","MRP Status");
		supplierMaster.tableListCheckStatusUpdate("//div[contains(text(),'MRP Description')]","MRP Description");
		
		
		
		if(accessControl.testFailure || supplierMaster.testFailure || obj.testFailure) {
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
