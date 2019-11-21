package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.*;
import pages.Administration;

public class SM_REQN_1549 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Administration administration;

	public SM_REQN_1549(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1549() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		administration = new Administration(obj);
		
		String businessUnit;

		testStepInfo("The Application shall present MBU records only when the user is logged into a MBU for all tabs");
//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
//		clickOnButton("Ok");
		selectFromSettingsDropDown("Change Business Unit");
		filterGridColumn("selectBU","Default BU ?","Yes");
		businessUnit = getGridColumnValue("selectBU","Business Unit");
		clickOnGridRow("selectBU",businessUnit,false);
		administration.popupOkAndCancelButton("Select data to change the Business Unit", "Submit");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		assertEquals(getGridColumnValue("smListGridContainer","Business Unit"),businessUnit,"Business Unit column value shoult be "+businessUnit);

		if (obj.testFailure || accessControl.testFailure || supplierMaster.testFailure || administration.testFailure) {
			this.testFailure = true;
		}

	}
}
