package scenarios.SupplierManagement;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQ_522 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierMaster supplierMaster;

	public SM_REQ_522(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void sM_REQ_522()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =  new SupplierMaster(obj);
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
		clickOnButton("Find");
		waitForLoadingSpinner();
		
		clickOnGridRow("smListGridContainer", "4");
		clickOnTab("Rating History");
		supplierMaster.clickOnSuppilerMasterExistingRow("Year", "2019", "SMRatingHistoryParentId");
		clickOnTab("Receiving Delivery");
		supplierMaster.verifyFieldisDisabled("Allowable days late");		
		
		if(accessControl.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}
}
