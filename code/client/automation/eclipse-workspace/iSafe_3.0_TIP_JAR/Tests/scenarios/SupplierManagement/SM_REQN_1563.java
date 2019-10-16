package scenarios.SupplierManagement;

import iSAFE.ApplicationKeywords;
import baseClass.BaseClass;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.*;
import pages.SupplierManagementModule.GeneralTabPage;

public class SM_REQN_1563 extends ApplicationKeywords{

	BaseClass obj;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	Nonconformance nonconformance;
	Administration administration;
	GeneralTabPage generalTab;

	public SM_REQN_1563(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}

	public void sM_REQN_1563()
	{

		obj.driver = driver;
		supplierMaster = new SupplierMaster(obj);
		nonconformance = new Nonconformance(obj);
		supplierManagement = new SupplierManagement(obj);
		administration=new Administration(obj);
		generalTab=new GeneralTabPage(obj);


		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnConfigurationButton("Create", "pageContent");
		String supplierNameValue = getConfigProperty("TestDataPrefix")+getRandomString(4).toUpperCase();
		nonconformance.setValueInSpecificField("Supplier", supplierNameValue);
		selectDropDownValue("SR Category", "", true, false);
		clickOnConfigurationButton("Save", "pageContent");
		clickOnTab("Query", false);
		supplierManagement.selectSupplierFindType("Supplier Number", false);
		supplierManagement.selectSupplierFilterType("Equals", false);
		supplierMaster.enterTextData("vm.element.dataSource[vm.element.bindValue]", supplierNameValue);
		clickOnButton("Find", false);
		clickOnGridRow(supplierMaster.divIDsmListGridContainer, supplierNameValue, false);
		clickOnTab("Address", false);
		clickOnButton("New", false);
		nonconformance.setValueInSpecificField("Site Code", "100");
		clickOnConfigurationButton("Save", "pageContent");
		clickOnTab("Part Certification");
		supplierManagement.insertOrDeleteButton("plus", "SMListParentId");
		clickOnButton("Query");
		String txt_Value = supplierMaster.getValueFromQueryList();
		clickOnGridRow(supplierMaster.divIDpartListGridContainer, txt_Value, false);
		clickOnConfigurationButton("Ok", "partNumberFindForm");
		selectDropDownValue("Host Organization", "", true, true);
		clickOnFindFormOK();

		clickOnGridRow(supplierMaster.divIDsmPartCertificationGridContainer, txt_Value, false);
		generalTab.uploadAttachment("Insert File", "Ok", "Yes","Automation Test.txt");
		administration.verifyFileMayInsert("Automation Test.txt");	
		administration.clickOnFileInsertToDownload("Automation Test.txt");
		
		String filePath=windowsSaveDialogPopUpWindow("Automation Test.txt", true);
		deleteFile(filePath,true);
		
		generalTab.deleteAttachedFile("Remove Attachment", "Ok");
		administration.verifyFileInsertIsDelete("Automation Test.txt");
		
		if(administration.testFailure || supplierManagement.testFailure || generalTab.testFailure || nonconformance.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}

}
