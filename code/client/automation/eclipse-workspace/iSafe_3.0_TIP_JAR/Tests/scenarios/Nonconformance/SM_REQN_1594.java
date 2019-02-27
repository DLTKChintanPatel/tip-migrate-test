package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.NonconformanceModule.Nonconformance.SecurityGroup;
import pages.Administration;
public class SM_REQN_1594  extends ApplicationKeywords{
    
	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonconformance;
	SecurityGroup securitygroup;
	Administration administration;
	public SM_REQN_1594(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	public void sM_REQN_1594() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		administration = new Administration(obj);
		securitygroup= new SecurityGroup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab(" Security Group ");	
		
		String Securitygroup = retrieve("SecurityGroup");
		
		securitygroup.TypeInSecurityGroup(Securitygroup);
		securitygroup.CreateNC_TypeRelation();
	    
		String ncDescription = retrieve("ncDescription");
		
	     administration.verifyDataIsAlreadyExist("Description", ncDescription, "tab_secGrpToNcType", "Delete", "Delete Record","Yes");
	 	clickOnConfigurationButton("New","tab_secGrpToNcType" );
	 	administration.verifyNewRowMayInserted("NC Type");

	 	//WR-V-35484-0180.12
	 //	testStepInfo("WR-V-35484-0180.12");
	 	administration.clickonColumn("NC Type");
	 	administration.clickonDropdownIcon("NC Type");
		
	 	String ncType = retrieve("ncType");
	 	
	 	administration.clickonDropdownOption("NC Type", ncType);
	 	
	 	String RowIndex = retrieve("RowIndex");
	 	String ColIndex = retrieve("ColIndex");
	 	
	 	securitygroup.CheckboxInNCTypeRelation(RowIndex,ColIndex);
	 	
	 	clickOnConfigurationButton("Save","tab_secGrpToNcType");
	 	
	 	verifyRecordIsInserted("NC Type", ncType, "tab_secGrpToNcType");
	 	
	 	logout();
	 	login("presup1", "presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		
		String ExpectedNCType = retrieve("ExpectedNCType");
		nonconformance.CreateNewNC_VerifyNCType(ExpectedNCType);
	 	
	 	
	 	if (login_logout.testFailure || accessControl.testFailure || nonconformance.testFailure) {
			this.testFailure = true;
		}

	     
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
