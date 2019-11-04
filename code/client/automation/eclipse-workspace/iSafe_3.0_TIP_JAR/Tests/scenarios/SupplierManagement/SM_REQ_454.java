package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.*;

public class SM_REQ_454 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	QueryPage queryPage;
	
	public SM_REQ_454(BaseClass obj) {
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_454()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
				
		clickOnSideTab("Access Control");
		clickOnModalTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok"); 
		
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
		
		queryPage.clickOnDropdownBox("-3");
		queryPage.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
		queryPage.clickOnDropdownBox("-2");
		queryPage.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		
		clickOnButton("Find");
		waitForLoadingSpinner();
		queryPage.verifyValuesInTableExist();
		
		queryPage.clickExportButton();
		queryPage.clickExportAllDataButton();
		
		String filePath=windowsSaveDialogPopUpWindow("DataFile.xlsx", true);
		int rowCount=getRowCountInFileLocation(filePath, "DataFile.xlsx");
		System.out.println(rowCount);
		deleteFile(filePath,true);
		
		
		if(accessControl.testFailure || queryPage.testFailure) {
			this.testFailure = true;
		}
	}	
}