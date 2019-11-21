package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import iSAFE.GOR;

public class SM_REQ_857 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
    Nonconformance nonconformance;

    
    public SM_REQ_857(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}
    
    public void sM_REQ_857(){
    	try {
    		

    		obj.driver = driver;
    		
    		accessControl = new AccessControl(obj);
    		nonconformance = new Nonconformance(obj);
    		String loginIdFieldName = retrieve("loginIdFieldName");
    		String loginId= retrieve("loginId");
    		String ncName = retrieve("ncName");
    		String value1 = retrieve("value1");
    		String value2 = retrieve("value2");
    		String value = retrieve("value");
    		String headerName = retrieve("headerName");
    		String expectedResult = retrieve("expectedResult");
    		String id= retrieve("id");
    		String username = retrieve("username");
    		String password= retrieve("password");
    		String value5 = retrieve("value5");
    		String ncName1 = retrieve("ncName1");
    		String expectedResult2 = retrieve("expectedResult2");
    	
    		clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
    		clickOnSideTab("Nonconformance");
    		clickOnAccessControlTab(GOR.ncTypeSubMenu);
    		nonconformance.ncTypesDataCheck(ncName, value1, ncName1, value5, value2, value);
    		nonconformance.clickOnNonConformanceExistingRow(headerName, expectedResult, id);
    		nonconformance.textvalues();
    		logout();
    		login(username, password);
    		clickOnSideTab("Nonconformance");
    		clickOnAccessControlTab(GOR.ncTypeSubMenu);
    		nonconformance.clickOnNonConformanceExistingRow(headerName, expectedResult, id);
    		nonconformance.textvalues();
    		nonconformance.clickOnNonConformanceExistingRow(headerName, expectedResult2, id);
    		nonconformance.textvalues();

    		if (obj.testFailure || accessControl.testFailure||nonconformance.testFailure || login_logout.testFailure || administration.testFailure || accessControl.testFailure) {
    			this.testFailure = true;
    		}
    		
    		
			
		} catch (Exception e) {
			e.printStackTrace();
    		
		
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
