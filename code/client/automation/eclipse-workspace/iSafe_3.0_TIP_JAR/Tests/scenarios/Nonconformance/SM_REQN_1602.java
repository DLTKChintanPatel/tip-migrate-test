package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_1602 extends ApplicationKeywords{
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	  Nonconformance nonconformance;
	  
	  public SM_REQN_1602(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;

		}
	  
	  public void sM_REQN_1602() {
		  
		  try {
				obj.driver = driver;

				accessControl = new AccessControl(obj);
				nonconformance = new Nonconformance(obj);
				
				String loginIdFieldName = retrieve("LoginIdFieldName");
				String loginId = retrieve("LoginId");
				String headerName = retrieve("headerName");
				String expectedResult = retrieve("expectedResult");
				String id= retrieve("id");
				String value= retrieve("value");
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("LogIn Id");	
				accessControl.enterQueryDetails(loginIdFieldName, loginId);
				clickOnButton("Ok");
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab(" Nonconformance ");
				nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);
				
				nonconformance.enterTab();
				nonconformance.readbleAutoPopulate(value);
				
				
				
	  }catch (Exception e) {
		e.printStackTrace();
	}
}
}