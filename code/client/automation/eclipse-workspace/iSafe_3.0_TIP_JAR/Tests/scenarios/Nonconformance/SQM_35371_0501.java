package scenarios.Nonconformance;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;

public class SQM_35371_0501 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;
	
	public SQM_35371_0501(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void sQM_35371_0501()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");	
		clickOnButton("Find");
		waitTime(5);
		nonconformance.clickOnNonconformanceExistingRow("NC Number", "WW00001761", "ncListGridContainer");
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//a[@title='Approvals']"));
		js.executeScript("arguments[0].scrollIntoView(false);", scrollBar);
		clickOnTab("Approvals");
		clickOnButton("Add Requirement");
		nonconformance.addQueryDetails();
		nonconformance.verifyDataAddedInGrid("Responsible for APPROVAL", "MENG", "ncApprovalsView");
		nonconformance.clickOnNonconformanceExistingRow("Responsible for APPROVAL", "MENG", "ncApprovalsView");
		clickOnButton("Mark As Approved");
		nonconformance.verifyMarkAsApprovePrompt();
		
		
		
		
		
		
		if(accessControl.testFailure || nonconformance.testFailure) {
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
