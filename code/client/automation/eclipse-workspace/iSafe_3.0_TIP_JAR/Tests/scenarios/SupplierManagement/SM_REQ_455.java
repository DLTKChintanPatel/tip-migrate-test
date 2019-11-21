package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.*;

public class SM_REQ_455 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	QueryPage queryPage;
	SupplierManagement supplierManagement;
	
	public SM_REQ_455(BaseClass obj) {
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_455()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		supplierManagement = new SupplierManagement(obj);
				
		clickOnSideTab("Access Control");
		clickOnModalTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");

		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");

		supplierManagement.selectSupplierFindType("Supplier Number", false);
		supplierManagement.selectSupplierFilterType("Which is not blank", false);
		
		clickOnButton("Find");
		clickOnButton("Find");
		queryPage.verifyValuesInTableExist();
		
		queryPage.clickExportButton();
		queryPage.clickExportSelectedDataButton();
		
		String filePath=windowsSaveDialogPopUpWindow("DataFile.xlsx", true);
		int rowCount=getRowCountInFileLocation(filePath, "DataFile.xlsx");
		System.out.println(rowCount);
//		TODO: "windowsSaveDialogPopUpWindow" method is not working properly, need to update.
//		deleteFile(filePath,true);
		
		if(accessControl.testFailure || queryPage.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}