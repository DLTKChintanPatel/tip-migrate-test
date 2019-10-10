package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.GeneralTabPage;
import pages.SupplierManagementModule.CommodityStatusPage;

public class SM_REQ_485 extends ApplicationKeywords{
	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	QueryPage queryPage;
	GeneralTabPage generalTab;
	CommodityStatusPage commStatusPage;
	
	public SM_REQ_485(BaseClass obj) {
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_485()
	{
		
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		administration=new Administration(obj);
		generalTab=new GeneralTabPage(obj);
		commStatusPage=new CommodityStatusPage(obj);
		
		clickOnSideTab("Access Control");
		clickOnModalTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
		
		queryPage.clickOnDropdownBox("-3");
		queryPage.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
		waitLoadingSpinExist();
		queryPage.clickOnDropdownBox("-2");
		queryPage.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		
		clickOnButton("Find");
		waitLoadingSpinExist();
		queryPage.verifyValuesInTableExist();
		queryPage.clickFirstDataInGridTable();
		clickOnTab("Commodity Status");
		navigatedTabCheck("Commodity Status");
		
		commStatusPage.clickFirstDataInGridTable();
		
		generalTab.uploadAttachment("Insert File", "Ok", "Yes","Automation Test.txt");
		administration.verifyFileMayInsert("Automation Test.txt");	
		administration.clickOnFileInsertToDownload("Automation Test.txt");
		
		String filePath=windowsSaveDialogPopUpWindow("Automation Test.txt", true);
		deleteFile(filePath,true);
		
		generalTab.deleteAttachedFile("Remove Attachment", "Ok");
		administration.verifyFileInsertIsDelete("Automation Test.txt");
		
		if(accessControl.testFailure || queryPage.testFailure || administration.testFailure || generalTab.testFailure || commStatusPage.testFailure) {
			this.testFailure = true;
		}
	}
}
