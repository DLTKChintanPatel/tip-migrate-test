package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.*;

public class SM_REQN_1562  extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierManagement	supplierManagement;
	PartCertificationPage partCertificationPage;
	SupplierMaster supplierMaster;

	public SM_REQN_1562(BaseClass obj)
	{
		super(obj);
		this.obj=obj;
	}

	public void sM_REQN_1562() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement = new SupplierManagement(obj);
		supplierMaster = new SupplierMaster(obj);
		partCertificationPage = new PartCertificationPage(obj);

		String Comments = retrieve("Comments");
		String Value2= retrieve("Rowdata");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "5");
		clickOnTab("Part Certification");
		partCertificationPage.clickAdditionButtonAboveGrid();
		clickOnConfigurationButton("Query", "findPartQuery");
		clickOnGridRow("findPartQueryResult", "1");
        clickOnConfigurationButton("Ok", "partNumberFindForm");
        selectDropDownValue("Certified", "T", true, true);
        selectDropDownValue("Host Organization", "", true, true);
        clickOnConfigurationButton("Ok", "massUpdate");
		if(waitForElementToBeVisible(supplierMaster.warningMessageOkButtonXpath, 10)) {
			clickOnConfigurationButton("Ok", "warningMess");
		}
		supplierManagement.addpart(Comments);
		supplierMaster.insertOrDeleteButton("minus");

		if ( accessControl.testFailure || supplierManagement.testFailure || partCertificationPage.testFailure || supplierMaster.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}