
package scenarios.Nonconformance;



import org.openqa.selenium.By;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;

import com.google.common.base.Supplier;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1590  extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	


	public SM_REQN_1590(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	//private static final String doubleClick=" #xpath=//div[@id='ncListGridContainer']//tr[contains(@class,'dx-data-row')][1]//td[1]";
	
	public void sM_REQN_1590() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		nonConformance =new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		/*JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver.findElement(By.xpath("//td[text()='PS_E']"));
		js.executeScript("arguments[0].scrollIntoView()(true);", scrollBar);*/
		waitTime(10);
		accessControl.clickOnExistingGridColumn("Security Group","PS_E","tab_identification");
		
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		nonConformance.selectDropdownMenu("V");
		clickOnButton("Default All");
		logout();
		login();
		String loginIdFieldName1 = retrieve("LoginIdFieldName1");
		String loginId1 = retrieve("LoginId1");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName1, loginId1);
		clickOnButton("Ok");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance ");
		waitTime(5);
		clickOnButton("Find");
		waitTime(5);
		nonConformance.clickOnNonConformanceExistingRow("Status", "WA", "ncListGridContainer");
		
		nonConformance.isReadOnly("workOrder","Work Order");
		nonConformance.isReadOnly("PO Number","ncPo");
		/*nonConformance.isReadOnly("PO Line Number","ncLn");
		nonConformance.isReadOnly("","");
		nonConformance.isReadOnly("","");
		nonConformance.isReadOnly("","");
		nonConformance.isReadOnly("","");
		*/
		
		
		
		
		
		
		
		
		if (accessControl.testFailure || setup.testFailure|| nonConformance.testFailure ) {
			this.testFailure = true;
		}

	}

	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if (login_logout.testFailure) {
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
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}
