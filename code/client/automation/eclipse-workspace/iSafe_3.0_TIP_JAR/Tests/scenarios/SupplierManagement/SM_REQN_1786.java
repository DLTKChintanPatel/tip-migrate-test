package scenarios.SupplierManagement;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.GeneralTabPage;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;
import pages.SupplierManagementModule.SurveyResultsPage;




public class SM_REQN_1786 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierMaster supplierMaster;
	SupplierManagement SupplierManagement;
	
	public SM_REQN_1786(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	public void sM_REQN_1786() {
		obj.driver = driver;	
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		supplierMaster =new SupplierMaster(obj);
		SupplierManagement = new SupplierManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdown1WireFrame = retrieve("dropdown1WireFrame");
		String dropdown2WireFrame = retrieve("dropdown2WireFrame");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails("Login ID", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
	}
	
	
	
	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if(login_logout.testFailure) {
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
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}	
	
	
	
	
	
	
	
	
	
	
	
	

}
