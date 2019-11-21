package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.GeneralTabPage;
import pages.SupplierManagementModule.AssociatedDocumentsPage;

public class SM_REQ_553 extends ApplicationKeywords{
	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	QueryPage queryPage;
	GeneralTabPage generalTab;
	AssociatedDocumentsPage associaDoc;
	
	public SM_REQ_553(BaseClass obj) {
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_553()
	{		
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		administration=new Administration(obj);
		generalTab=new GeneralTabPage(obj);
		associaDoc=new AssociatedDocumentsPage(obj);

		clickOnSideTab("Access Control");
		clickOnModalTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");		
		waitForLoadingSpinner();
		clickOnButton("Find");
		queryPage.verifyValuesInTableExist();
		queryPage.clickFirstDataInGridTable();
		clickOnTab("Associated Documents");
		navigatedTabCheck("Associated Documents");
		waitForLoadingSpinner();
		associaDoc.clickFirstDataInGridTable();
		
		queryPage.clickExportButton();
		queryPage.clickExportAllDataButton();
				
		String filePath=windowsSaveDialogPopUpWindow("DataFile.xlsx", true);
		int rowCount=getRowCountInFileLocation(filePath, "DataFile.xlsx");
		System.out.println(rowCount);
		deleteFile(filePath,true);
				
		if(accessControl.testFailure || queryPage.testFailure || administration.testFailure || generalTab.testFailure || associaDoc.testFailure) {
			this.testFailure = true;
		}
	}
}
