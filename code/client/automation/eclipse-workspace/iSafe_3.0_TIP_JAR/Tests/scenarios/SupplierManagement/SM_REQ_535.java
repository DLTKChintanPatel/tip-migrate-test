package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.Administration;
import pages.SupplierManagementModule.SupplierMaster;
import pages.SupplierManagementModule.PartCertificationPage;

public class SM_REQ_535 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Administration administration;
	PartCertificationPage partCertification;
	
	public SM_REQ_535(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	public void sM_REQ_535() {
		
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		administration = new Administration(obj);
		partCertification= new PartCertificationPage(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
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
	    String findForm = retrieve("findForm");
	    String host = retrieve("host");
	    String drpValue = retrieve("drpValue");
	    String remove = retrieve("remove");
	    String newPartValue = retrieve("New Part Value");
	    String insert = retrieve("Insert");
	    String gridId = retrieve("Grid Id");
	    String certfiedDrpValue = retrieve("Certified Drp Value");
	    
	    
		clickOnSideTab(leftMenu);
		clickOnAccessControlTab(fieldLoginId);	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton(button);
		clickOnSideTab(leftMenu1);
		clickOnAccessControlTab(subMenu);	
		clickOnButton(find);
		clickOnTab(tabName);
		supplierMaster.insertOrDeleteButton(newButton);
		clickOnButton(query);
		String txt_Value = supplierMaster.getValueFromQueryList();
		clickOnFindFormQuery();
		accessControl.enterQueryDetailsofProjectAccess(tableHeader, txt_Value);
		clickOnButton(query);
		accessControl.selectProjectClickOK(findForm,button,txt_Value);
		supplierMaster.clickOnDropdownBox(host);
		supplierMaster.selectDropdownValueinSuppilerManagement(host,drpValue);
		waitTime(5);
		clickOnFindFormOK();
		
		supplierMaster.insertOrDeleteButton(insert);
		accessControl.enterQueryDetailsofProjectAccess(tableHeader, newPartValue);
		partCertification.clickOnButton(button);
		supplierMaster.clickOnDropdownBox(host);
		supplierMaster.selectDropdownValueinSuppilerManagement(host,drpValue);
		clickOnFindFormOK();
		
		supplierMaster.selectMultipleSelectionCheckbox();
		supplierMaster.verifySelectAllColumnIsAdded();
		supplierMaster.selectMultipleCheckBox();
		
		supplierMaster.selectMassUpdate();
		supplierMaster.selectCertifiedDrpDown(certfiedDrpValue); //t
		
		supplierMaster.verifyMultipleCertifiedColumnCheckbox();
		
		
		supplierMaster.singleClickOnSuppilerMasterExistingRow(tableHeader, txt_Value,gridId);
		supplierMaster.singleClickOnSuppilerMasterExistingRow(tableHeader, newPartValue, gridId);

		supplierMaster.insertOrDeleteButton(remove);
		
	

	
	
	if (login_logout.testFailure || accessControl.testFailure || supplierMaster.testFailure || partCertification.testFailure) {
		this.testFailure = true;
	}

}

public void login() {
	try {
		login_logout = new Login_Logout(obj);
		login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
	} catch (Exception e) {
		testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
		e.printStackTrace();
	}

}

public void logout() {
	try {
		login_logout = new Login_Logout(obj);
		login_logout.logout();
	} catch (Exception e) {
		testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
		e.printStackTrace();
	}

}

}
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
