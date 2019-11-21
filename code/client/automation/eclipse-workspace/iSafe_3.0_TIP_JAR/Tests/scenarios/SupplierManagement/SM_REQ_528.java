package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.PartCertificationPage;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_528 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	SupplierManagement	supplierManagement;
	PartCertificationPage partCertificationPage;
	Nonconformance nonConformance;
	SupplierMaster supplierMaster;

	public SM_REQ_528(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_528() {
		accessControl = new AccessControl(obj);
		supplierManagement = new SupplierManagement(obj);
		partCertificationPage = new PartCertificationPage(obj);
		nonConformance = new Nonconformance(obj);
		supplierMaster = new SupplierMaster(obj);

		String button= retrieve("button");

		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "1");
		clickOnTab("Part Certification");
		partCertificationPage.clickAdditionButtonAboveGrid();
		clickOnConfigurationButton("Query", "findPartQuery");
		String partNumber = getGridColumnValue("findPartQueryResult", "Part Number");
		clickOnGridRow("findPartQueryResult", "1");
        clickOnConfigurationButton("Ok", "partNumberFindForm");
        selectDropDownValue("Certified", "T", true, true);
        selectDropDownValue("Host Organization", "", true, true);
        clickOnConfigurationButton("Ok", "massUpdate");
		if(waitForElementToBeVisible(supplierMaster.warningMessageOkButtonXpath, 10)) {
			clickOnConfigurationButton("Ok", "warningMess");
		}

        clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		supplierManagement.clickOnDropdownBox("-3");
		supplierManagement.selectDropdownValueinSuppilerManagement("-3", "Part Number Certified");
		supplierManagement.clickOnDropdownBox("-2");
		supplierManagement.selectDropdownValueinSuppilerManagement("-2", "Equals");
		supplierManagement.thirddropdown("True");
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "1");
		clickOnTab("Part Certification");
		supplierManagement.verifyDataIsAlreadyExist("Part Number", partNumber, "smPartCertificationGridContainer", button, "Delete Record?", "Yes");
	
		if(accessControl.testFailure || supplierManagement.testFailure || partCertificationPage.testFailure || nonConformance.testFailure) {
			this.testFailure = true;
		}
	}	
}


