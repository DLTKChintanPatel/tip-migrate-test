package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.GeneralTabPage;
import pages.SupplierManagementModule.CommodityStatusPage;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQ_485 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	QueryPage queryPage;
	GeneralTabPage generalTab;
	CommodityStatusPage commStatusPage;
	SupplierManagement supplierManagement;
	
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
		supplierManagement = new SupplierManagement(obj);

		String CommodityHeaderName= retrieve("CommodityHeaderName");
		String Approvalstatus= retrieve("Approvalstatus");
		String Approvalheader=retrieve("Approvalheader");
		String commoditydrpdown = retrieve("commoditydrpdown");

		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		waitLoadingSpinExist();
		queryPage.verifyValuesInTableExist();
		queryPage.clickFirstDataInGridTable();
		clickOnTab("Commodity Status");
		navigatedTabCheck("Commodity Status");
		supplierManagement.Addcomoditydropdownandsupplierstatus(commoditydrpdown, CommodityHeaderName, Approvalstatus, Approvalheader);
		commStatusPage.clickFirstDataInGridTable();
		clickOnTab("General");
		generalTab.uploadAttachment("Insert File", "Ok", "Yes","Automation_Test.txt");
		administration.verifyFileMayInsert("Automation_Test.txt");	
		administration.clickOnFileInsertToDownload("Automation_Test.txt");
		String filePath=windowsSaveDialogPopUpWindow("Automation_Test.txt", true);
		deleteFile(filePath,true);
		generalTab.deleteAttachedFile("Remove Attachment", "Ok");
		administration.verifyFileInsertIsDelete("Automation_Test.txt");
		
		if(accessControl.testFailure || queryPage.testFailure || administration.testFailure || generalTab.testFailure || commStatusPage.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}
