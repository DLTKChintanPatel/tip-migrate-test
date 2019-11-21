package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.NonconformanceModule.Nonconformance.SecurityGroup;

public class SM_REQN_1676 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;
	SecurityGroup securityGroup;
	 
	 public SM_REQN_1676(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;
		}
	 
	 public void sM_REQN_1676() {
		 try {
			 	obj.driver = driver;
				accessControl = new AccessControl(obj);
				nonconformance = new Nonconformance(obj);
				securityGroup = new SecurityGroup(obj);

				String values = retrieve("values");
				String headerName= retrieve("headerName");
				String expectedResult= retrieve("expectedResult");
				String id= retrieve("id");
				String btnName = retrieve("btnName");
				
//				clickOnSideTab("Access Control");
//				clickOnAccessControlTab("LogIn Id");
//				accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
//				clickOnButton("Ok");
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("Menu Item Access");
				accessControl.clickOnExistingGridColumn("Security Group", "PS_E", "tab_identification");
				accessControl.selectDropdownMenuItemAccessValue("NC");
				clickOnTab("Menu Item Access");
				clickOnButton("Module Setup");
				securityGroup.moduleSetUpSingleCheckBoxTasking(values);

				reLogin();
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab("Nonconformance");
				nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);
				nonconformance.identification();
				nonconformance.multipleLetterDiscrepency();
				nonconformance.ncActionButtons("Save");
				clickOnButton("Process");
				nonconformance.taskPlanningUnCheckBox();
				nonconformance.clickOnCreateNcSubButton(btnName);
				nonconformance.multipleLetterDiscrepency();
				nonconformance.ncActionButtons("Save");
				nonconformance.taskPlanningUnCheckBox();				
				
				if (obj.testFailure || accessControl.testFailure || nonconformance.testFailure || securityGroup.testFailure) {
					this.testFailure = true;
				}				
		} catch (Exception e) {
			testStepFailed("Detail Task Planning Required for this line item is selected");
		}
	 }
}



