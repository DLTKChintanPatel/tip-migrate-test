package scenarios.SupplierManagement;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQ_519 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierMaster supplierMaster;

	public SM_REQ_519(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	


	public void sM_REQ_519()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =  new SupplierMaster(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String expected = retrieve("Expected");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
		clickOnButton("Find");
		waitTime(5);
		supplierMaster.clickOnSuppilerMasterExistingRow("Supplier Name", "Norris Precision Manufacturing", "smListGridContainer");
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//a[@title='Rating History']"));
		js.executeScript("arguments[0].scrollIntoView(false);", scrollBar);
		clickOnTab("Rating History");
		supplierMaster.clickOnSuppilerMasterExistingRow("Year", "2018", "SMRatingHistoryParentId");
		supplierMaster.clickOnTab("Receiving Delivery");
		supplierMaster.TabCheck("Receiving Delivery");
		supplierMaster.clickOnTab("Receiving Quality");
		supplierMaster.TabCheck("Receiving Quality");
		supplierMaster.clickOnTab("PO Delivery");
		supplierMaster.TabCheck("PO Delivery");
		supplierMaster.clickOnTab("Corrective Action");
		supplierMaster.TabCheck("Corrective Action");
		supplierMaster.clickOnTab("Nonconformance");
		supplierMaster.TabCheck("Nonconformance");
		supplierMaster.clickOnTab("Qualitative");
		supplierMaster.TabCheck("Qualitative");
		supplierMaster.clickOnTab("1 Month");
		supplierMaster.TabCheck("1 Month");
		String actual = getText("#xpath=//div//label[contains(text(),'Blended Rating')]");
		supplierMaster.getTextVerification(actual, expected);
		supplierMaster.clickOnTab("3 Month");
		supplierMaster.TabCheck("3 Month");
		supplierMaster.getTextVerification(actual, expected);
		supplierMaster.clickOnTab("6 Month");
		supplierMaster.TabCheck("6 Month");
		supplierMaster.getTextVerification(actual, expected);
		supplierMaster.clickOnTab("12 Month");
		supplierMaster.TabCheck("12 Month");
		supplierMaster.getTextVerification(actual, expected);
		
		
		
		
		
		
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
