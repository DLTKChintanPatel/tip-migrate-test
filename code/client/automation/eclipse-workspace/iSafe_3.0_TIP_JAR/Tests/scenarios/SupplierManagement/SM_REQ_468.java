package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.GeneralTabPage;
import pages.SupplierManagementModule.ProcessCapabilityPage;

public class SM_REQ_468 extends ApplicationKeywords{
	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	QueryPage queryPage;
	GeneralTabPage generalTab;
	ProcessCapabilityPage processCapability;
	
	public SM_REQ_468(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_468()
	{
		
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		administration = new Administration(obj);
		generalTab = new GeneralTabPage(obj);
		processCapability = new ProcessCapabilityPage(obj);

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
		queryPage.clickFirstDataInGridTable();
		clickOnTab("Process Capability");
		navigatedTabCheck("Process Capability");
		
		processCapability.clickFirstDataInGridTable();
		
		generalTab.uploadAttachment("Insert File", "Ok", "Yes","Automation Test.txt");
		administration.verifyFileMayInsert("Automation Test.txt");	
		administration.clickOnFileInsertToDownload("Automation Test.txt");
		
		String filePath=windowsSaveDialogPopUpWindow("Automation Test.txt", true);
		deleteFile(filePath,true);
		
		generalTab.deleteAttachedFile("Remove Attachment", "Ok");
		administration.verifyFileInsertIsDelete("Automation Test.txt");
		
		if(accessControl.testFailure || queryPage.testFailure || administration.testFailure || generalTab.testFailure || processCapability.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}
