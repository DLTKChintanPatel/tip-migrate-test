

package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_2103 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;
	
	 
	 public SM_REQN_2103(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;

		}
	 
	public void sM_REQN_2103() {
		try {
			
			obj.driver = driver;
			accessControl = new AccessControl(obj);
			nonconformance = new Nonconformance(obj);	
			
			String headerName = retrieve("headerName");
			String expectedResult = retrieve("expectedResult");
			String id = retrieve("id");
			String headerNameNC = retrieve("headerNameNC");
			String expectedResultNC = retrieve("expectedResultNC");
			String idNC = retrieve("idNC");

			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab("Nonconformance");
			nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);
			nonconformance.queryPoNumber(headerNameNC, expectedResultNC, idNC);
			nonconformance.relaseNumber();			
			
			if(obj.testFailure || accessControl.testFailure || nonconformance.testFailure ) {
				this.testFailure = true;
			}			
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
}
