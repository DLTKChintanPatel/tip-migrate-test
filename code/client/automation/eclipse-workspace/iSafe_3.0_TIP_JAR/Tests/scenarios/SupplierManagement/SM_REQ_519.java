package scenarios.SupplierManagement;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.*;

public class SM_REQ_519 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierMaster supplierMaster;
	Nonconformance nonConformance;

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
		nonConformance = new Nonconformance(obj);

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
		assertEquals(nonConformance.getTextFromLabel("Blended Rating"), "Blended Rating", "Title doesn't match as expected.");
		supplierMaster.clickOnTab("3 Month");
		supplierMaster.TabCheck("3 Month");
		assertEquals(nonConformance.getTextFromLabel("Blended Rating"), "Blended Rating", "Title doesn't match as expected.");
		supplierMaster.clickOnTab("6 Month");
		supplierMaster.TabCheck("6 Month");
		assertEquals(nonConformance.getTextFromLabel("Blended Rating"), "Blended Rating", "Title doesn't match as expected.");
		supplierMaster.clickOnTab("12 Month");
		supplierMaster.TabCheck("12 Month");
		assertEquals(nonConformance.getTextFromLabel("Blended Rating"), "Blended Rating", "Title doesn't match as expected.");
		
		if(accessControl.testFailure || supplierMaster.testFailure || nonConformance.testFailure) {
			this.testFailure = true;
		}

	}

}
