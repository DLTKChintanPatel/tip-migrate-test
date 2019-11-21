package scenarios.SupplierManagement;

import iSAFE.ApplicationKeywords;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_BusinessUnit;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.GeneralTabPage;

public class SM_REQN_1579 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	QueryPage queryPage;
	GeneralTabPage generalTab;
	
	public SM_REQN_1579(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQN_1579()
	{
		
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		administration=new Administration(obj);
		generalTab=new GeneralTabPage(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
//		clickOnSideTab("Access Control");
//		clickOnModalTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		queryPage.verifyValuesInTableExist();
		queryPage.clickFirstDataInGridTable();
		clickOnTab("General");
		navigatedTabCheck("General");
		
		generalTab.uploadAttachment("Insert File", "Ok", "Yes","Automation_Test.txt");
		administration.verifyFileMayInsert("Automation_Test.txt");	
//		administration.clickOnFileInsertToDownload("Automation_Test.txt");
		
//		String filePath=windowsSaveDialogPopUpWindow("Automation_Test.txt", true);
//		deleteFile(filePath,true);
		
		generalTab.deleteAttachedFile("Remove Attachment", "Ok");
		waitTime(1);
		administration.verifyFileInsertIsDelete("Automation_Test.txt");
		
		if(obj.testFailure || administration.testFailure || generalTab.testFailure) {
			this.testFailure = true;
		}
	}
}
