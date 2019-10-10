package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.PartCertificationPage;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQ_528 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	SupplierManagement	supplierManagement;
	PartCertificationPage partCertificationPage;
	Nonconformance nonConformance;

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
		
		String partNumber = "SKG001";
		String button= retrieve("button");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		waitForLoadingSpinner();
		
		clickOnGridRow("smListGridContainer", "4");
		clickOnTab("Part Certification");
		partCertificationPage.clickAdditionButtonAboveGrid();
		nonConformance.setValueInSpecificField("Part Number", partNumber, true);
		clickOnConfigurationButton("Query", "findPartQuery");
		clickOnGridRow("findPartQueryResult", "1");
        clickOnConfigurationButton("Ok", "partNumberFindForm");
        selectDropDownValue("Certified", "T", true, true);
        clickOnConfigurationButton("Ok", "massUpdate");
		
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
		supplierManagement.verifyDataIsAlreadyExist("Part Number", "SKG001", "smPartCertificationGridContainer", button, "Delete Record?", "Yes");
	
		if(accessControl.testFailure || supplierManagement.testFailure || partCertificationPage.testFailure || nonConformance.testFailure) {
			this.testFailure = true;
		}
	}	
}


