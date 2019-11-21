package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import iSAFE.GOR;

public class SM_REQN_1658 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;
	
	 public SM_REQN_1658(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;

		}
	 
		public void sM_REQN_1658() {
			
			try {				
				obj.driver = driver;
				accessControl = new AccessControl(obj);
				nonconformance = new Nonconformance(obj);	

				String headerName = retrieve("headerName");
				String expectedResult = retrieve("expectedResult");
				String id = retrieve("id");				
				String values = retrieve("values");
				
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("LogIn Id");	
				accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
				clickOnButton("Ok");
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab(GOR.ncTypeSubMenu);
				nonconformance.clickOnNonConformanceExistingRow(headerName, expectedResult, id);
				clickOnTab("Code Usage");
				nonconformance.codeUsageCheck();
				nonconformance.ncType_ForcecodeUsageMenuOptions(values);

				reLogin();
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab("Nonconformance");
				nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);
				nonconformance.identification();
				nonconformance.createNcTypeIn("defectQty", "1");
				nonconformance.createNcTypeIn("lineQty", "2");
				nonconformance.clickOnDropdownBox("disposition");
				nonconformance.selectDropdownValueinNonconformance("disposition", "ENO - enosis test code disposition");
				nonconformance.selectDropdownValueinNonconformance("processCode", "1234 - Testing");
				nonconformance.selectDropdownValueinNonconformance("causeCode", "HAN - Handling");
				nonconformance.ncActionButtons("Save");
				clickOnButton("Process");
				clickOnButton("Process");
				clickOnButton("Process");
				nonconformance.popUpCheck();
				
				reLogin();
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("LogIn Id");	
				accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
				clickOnButton("Ok");
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab(GOR.ncTypeSubMenu);
				nonconformance.clickOnNonConformanceExistingRow(headerName, expectedResult, id);
				clickOnTab("Code Usage");
				nonconformance.codeUsageUnCheck();
				nonconformance.ncActionButtons("Save");

				if(obj.testFailure || accessControl.testFailure || nonconformance.testFailure ) {
					this.testFailure = true;
				}				
			} catch (Exception e) {
				e.printStackTrace();
			}	
		}	
}
