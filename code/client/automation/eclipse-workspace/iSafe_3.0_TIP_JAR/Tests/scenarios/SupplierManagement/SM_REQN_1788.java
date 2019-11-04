package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1788 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;
	SupplierMaster supplierMaster;

	public SM_REQN_1788(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1788() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		supplierMaster = new SupplierMaster(obj);

		String loginId = retrieve("LoginId");
		String[] gridValues;
		String totalWeight;
		int totalGridWeight = 0;

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails("LogIn Id", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		nonconformance.selectQueryOption("Supplier Number");
		nonconformance.selectQueryConditionOption("Equals");
		nonconformance.insertDataInSearchField(supplierMaster.supplier.toUpperCase());
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "", true);
		clickOnTab("Qualitative Analysis");
		gridValues = getAllGridColumnValue("smQAContainer", "QIC Weight");
		for(String gridValue : gridValues){
			totalGridWeight = totalGridWeight + Integer.parseInt(gridValue);
		}
		totalWeight = nonconformance.getTextFromInputField("Total Weight");
		assertEquals(totalWeight, String.valueOf(totalGridWeight), "Sum of Qualitative Analysis grid QIC Weight column values and Total Weight field value should be equal");

		if (accessControl.testFailure || nonconformance.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}
}
