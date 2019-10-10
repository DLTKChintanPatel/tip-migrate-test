package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1789 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;
	SupplierMaster supplierMaster;

	public SM_REQN_1789(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1789() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		supplierMaster = new SupplierMaster(obj);

		String loginId = retrieve("LoginId");
		String[] gridValues;
		int totalGridScore = 0;
		String totalScore;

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
		gridValues = getAllGridColumnValue("smQAContainer", "Score");
		for(String gridValue : gridValues){
			totalGridScore = totalGridScore + Integer.parseInt(gridValue);
		}
		totalScore = nonconformance.getTextFromInputField("Total Score");
		assertEquals(totalScore, String.valueOf(totalGridScore), "Sum of Qualitative Analysis grid Score column values and Total Score field value should be equal");
		
		if (accessControl.testFailure || nonconformance.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}
}
