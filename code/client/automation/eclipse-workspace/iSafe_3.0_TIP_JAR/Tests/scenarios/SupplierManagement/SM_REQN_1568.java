package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.PartStatus;
import pages.Setup;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1568 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierManagement supplierManagement;
	PartStatus partstatus;
	SupplierMaster supplierMaster;

	public SM_REQN_1568(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQ_1568() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj);
		supplierManagement =new SupplierManagement(obj);
		partstatus = new PartStatus(obj);
		supplierMaster =new SupplierMaster(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String remove = retrieve("remove");
		String leftMenu = retrieve("leftMenu");
		String fieldLoginId = retrieve("fieldLoginId");
		String button = retrieve("button");	
		String leftMenu1 = retrieve("leftMenu1");
		String subMenu = retrieve("subMenu");
		String find = retrieve("find");
	    String tabName = retrieve("tabname");
	    
	    String newButton = retrieve("newButton");
	    String query =retrieve("query");
	    String tableHeader = retrieve("tableHeader");

		clickOnSideTab(leftMenu);
		clickOnAccessControlTab(fieldLoginId);	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton(button);
		clickOnSideTab(leftMenu1);
		clickOnAccessControlTab(subMenu);	
		waitTime(20);
		clickOnButton(find);
		clickOnTab(tabName);  //Part Status
		supplierManagement.navigatedTabCheck(tabName);
		
		
		supplierMaster.insertOrDeleteButton(newButton);
		clickOnButton(query);
		supplierManagement.multiselectPartyStatus(2);
		clickOnConfigurationButton(button, "partNumberQuery");
	

		supplierManagement.multiselectPartyStatus();
		supplierMaster.selectMassUpdate();
	//	supplierManagement.statusconfirmation(button); //Ok


		supplierManagement.massupdateDropDown();
		supplierManagement.statusconfirmation(button);

		supplierManagement.deleteDetailsinGrid();		
		
		clickOnTab("General");
		clickOnTab("Part Status");


		if (accessControl.testFailure || setup.testFailure || supplierManagement.testFailure||supplierMaster.testFailure) {
			this.testFailure = true;
		}

	}

	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}

