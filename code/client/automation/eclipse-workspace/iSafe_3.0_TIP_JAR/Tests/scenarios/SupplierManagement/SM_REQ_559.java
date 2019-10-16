package scenarios.SupplierManagement;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.*;

public class SM_REQ_559 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	QueryPage queryPage;

	public SM_REQ_559(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_559() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =  new SupplierMaster(obj);
		queryPage = new QueryPage(obj);

		obj.clickOnSideTab("Access Control");
		obj.clickOnAccessControlTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		obj.clickOnButton("Ok");
		obj.clickOnSideTab("Supplier Management");
		obj.clickOnAccessControlTab("Supplier Master");	
		waitForLoadingSpinner();
		obj.clickOnButton("Find");
		queryPage.clickFirstDataInGridTable();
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
}
