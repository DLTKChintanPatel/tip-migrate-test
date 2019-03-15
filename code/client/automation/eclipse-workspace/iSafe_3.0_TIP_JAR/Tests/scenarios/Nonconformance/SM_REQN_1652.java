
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

public class SM_REQN_1652  extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup nc_Type_Setup;


	public SM_REQN_1652(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	//private static final String doubleClick=" #xpath=//div[@id='ncListGridContainer']//tr[contains(@class,'dx-data-row')][1]//td[1]";

	public void sM_REQN_1652() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		nonConformance =new Nonconformance(obj);
		nc_Type_Setup =new NC_Type_Setup(obj);
		
		String txt_Lot=retrieve("Lot ");
		String txt_LotValue=retrieve("Lot_Value");
		
		String txt_Nonconform=retrieve("Nonconforming");
		String txt_NonconformValue=retrieve("Nonconform_value");
		
		String txt_Quantity=retrieve("Quantity");
		String txt_QuantityValue=retrieve("Quantity_value");
		
		
		String txt_DescriptionValue=retrieve("Des_value");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		/*JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver.findElement(By.xpath("//td[text()='PS_E']"));
		js.executeScript("arguments[0].scrollIntoView()(true);", scrollBar);*/
		waitTime(10);
		accessControl.clickOnExistingGridColumn("Security Group","PS_E","tab_identification");
		
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		nonConformance.selectDropdownMenu("E");
		clickOnButton("Default All");
		clickOnButton("Save");
		logout();
	login("presup1", "presup1");
		
		
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance ");
		
		clickOnConfigurationButton("New", "pageContent");
		waitTime(5);
		nonConformance.clickOnExistingGridColumn("NC Type", "VR","ncTypeListGridContainer");
		nc_Type_Setup.clickOnNcTypeOkButton("Ok");
		nonConformance.enterText(txt_Lot, txt_LotValue);
		nonConformance.enterText(txt_Nonconform, txt_NonconformValue);
		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(5);
		nonConformance.clickOnSaveButton("Save");
		nonConformance.enterText(txt_Quantity, txt_QuantityValue);
		nonConformance.clickOnDispositiomDrop("A - accept");
		nonConformance.clickOnCauseCodeDrop("ARL - air leak");
		nonConformance.clickOnProcessCodeDrop("A - B");
		nonConformance.typeInSummaryBox("ncDesc", txt_DescriptionValue);
		
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPlusInNc();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance ");
		
		clickOnConfigurationButton("New", "pageContent");
		waitTime(5);
		nonConformance.clickOnExistingGridColumn("NC Type", "VR","ncTypeListGridContainer");
		nc_Type_Setup.clickOnNcTypeOkButton("Ok");
		nonConformance.enterText(txt_Lot, txt_LotValue);
		nonConformance.enterText(txt_Nonconform, txt_NonconformValue);
		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(5);
		nonConformance.clickOnSaveButton("Save");
		nonConformance.enterText(txt_Quantity, txt_QuantityValue);
		nonConformance.clickOnDispositiomDrop("A - accept");
		nonConformance.clickOnCauseCodeDrop("ARL - air leak");
		nonConformance.clickOnProcessCodeDrop("A - B");
		nonConformance.typeInSummaryBox("ncDesc", txt_DescriptionValue);
		
		clickOnConfigurationButton("Save","ncPageContainer");
		
		
		
		
		
		
		
		
		
		
		
		
		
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
