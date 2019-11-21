package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.NonconformanceModule.Nonconformance.SecurityGroup;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQ_947 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;
	SecurityGroup securityGroup;
	SupplierManagement supplierManagement;
	Administration administration;	 
	 
	 public SM_REQ_947(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;
		}
	 
	 public void sM_REQ_947() {
		 
		 try {			
				obj.driver = driver;
				accessControl = new AccessControl(obj);
				nonconformance = new Nonconformance(obj);
				
				String headerName = retrieve("headerName");
				String expectedResult = retrieve("expectedResult");
				String id = retrieve("id");
				String btnName= retrieve("btnName");
				String title = retrieve("title");
				String title1= retrieve("title1");
				String option = retrieve("option");
				
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab("Nonconformance");
				nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);
				nonconformance.identification();
				nonconformance.multipleLetterDiscrepency();
				nonconformance.ncActionButtons("Save");
				nonconformance.clickOnCreateNcSubButton(btnName);
				nonconformance.multipleLetterDiscrepency();
				nonconformance.taskPlanningUnCheckBox();
				nonconformance.ncActionButtons("Save");
				clickOnButton("Process");
				
				//SPR status
				nonconformance.getTextNc(title);
				clickOnTab("Cause/Corrective Action");
				nonconformance.readOnlySpr(option, "Ok");
				clickOnTab("Discrepancy");
				clickOnButton("Process");
				
				// Status WCA
				nonconformance.getTextNc(title1);
				clickOnTab("Cause/Corrective Action");
				nonconformance.selectDropdownValueinNonconformance("corrCode", "CRT - Corrected");
				nonconformance.readOnlySpr(option, "Ok");
				nonconformance.ncActionButtons("Save");
				
				if (obj.testFailure || accessControl.testFailure||nonconformance.testFailure) {
	    			this.testFailure = true;
	    		}   	
		} catch (Exception e) {
			e.printStackTrace();
		}
	 }
}
