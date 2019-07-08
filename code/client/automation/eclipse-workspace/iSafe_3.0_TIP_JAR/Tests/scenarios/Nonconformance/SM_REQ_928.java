package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

//import com.sun.glass.ui.Application;

public class SM_REQ_928 extends ApplicationKeywords{

	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	//Setup setup;
	Nonconformance nonConformance;
	


	public SM_REQ_928(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	
	public void sM_REQ_928() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		//setup = new Setup(obj); 
		nonConformance =new Nonconformance(obj);
		
		
		login("presup1","presup1");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance ");
		
		String  NCtype = retrieve("NCtype");
		String  NCsummary = retrieve("NCsummary");
		String  Ponumber = retrieve("Ponumber");
		String  lotqty = retrieve("lotqty");
		String  DrawingNumber = retrieve("DrawingNumber");
		//String  PoLinenumber = retrieve("PoLinenumber");
		nonConformance. CreateNC_MandatoryFieldsInIdentificationTab1(NCtype, NCsummary, Ponumber, lotqty, DrawingNumber);
		String defectcode= retrieve("defectcode");
		String predispositioncode= retrieve("predispositioncode");
		String processcode= retrieve("processcode");
		String Cautioncode= retrieve("Cautioncode");
		
		String quantity= retrieve("quantity");
		String NonconfDescription= retrieve("NonconfDescription");
		
		nonConformance.LetterGroupVerificationIn_DiscrepancyBeforePlus();
		nonConformance.selectDropdownValueinNonconformance("defectCode",defectcode.trim());
		nonConformance.selectDropdownValueinNonconformance("disposition",predispositioncode.trim());
		nonConformance.selectDropdownValueinNonconformance("processCode",processcode.trim());
		nonConformance.selectDropdownValueinNonconformance("causeCode",Cautioncode.trim());
		//nonConformance.selectDropdownValueinNonconformance("defectCode",defectcode);
		nonConformance.Enterquantity(quantity);
		 nonConformance.enterDatainTextFields("ncDesc",NonconfDescription);
		//nonConformance.SaveIcon();
		nonConformance.LetterGroupVerificationIn_DiscrepancyAfterPlus();
		
		//nonConformance.LetterGroupVerificationIn_DiscrepancyBeforePlus();
		nonConformance.selectDropdownValueinNonconformance("defectCode",defectcode.trim());
		nonConformance.selectDropdownValueinNonconformance("disposition",predispositioncode.trim());
		nonConformance.selectDropdownValueinNonconformance("processCode",processcode.trim());
		nonConformance.selectDropdownValueinNonconformance("causeCode",Cautioncode.trim());
		//nonConformance.selectDropdownValueinNonconformance("defectCode",defectcode);
		nonConformance.Enterquantity(quantity.trim());
		 nonConformance.enterDatainTextFields("ncDesc",NonconfDescription.trim());
		nonConformance.SaveIcon();
		
		
		//write a code to get status value
		String text = retrieve("StatusText");
		nonConformance.validate_Status(text);
		
		String referencevalue= retrieve("referencevalue");
		nonConformance.entervalueInReference_designatr_txt(referencevalue);
		
		//write a code click on backward button   backward
		String Backwardbtnclass= retrieve("Backwardbtnclass");
		nonConformance.clickonForward_backwardbutton1(Backwardbtnclass);
		
		//write a code to get status value
		//String text1 = retrieve("StatusText1");
		nonConformance.validate_Status(text);
		
		
		//String referencevalue1= retrieve("referencevalue1");
		nonConformance.entervalueInReference_designatr_txt(referencevalue);		
	    nonConformance.SaveIcon();
		
	
		//write a code to clickon process button
	    nonConformance.ChangeStatus();
	  //****************NEW status ends	
	    
		//write a code to get status value
	
	  		String text2 = retrieve("StatusText2");
	  		nonConformance.validate_Status(text2);
	  		
	   //write a code to uncheck the checkbox @spr status
	  		nonConformance.taskplancheckbox();
	  		
	   // String referencevalue2= retrieve("referencevalue2");
		nonConformance.entervalueInReference_designatr_txt(referencevalue);
		//write a code click on backward/farward button  forward
		String forwardbtnclass= retrieve("forwardbtnclass");
		nonConformance.clickonForward_backwardbutton1(forwardbtnclass);
		//write a code to get status value
		//String referencevalue1= retrieve("referencevalue1");
	    nonConformance.entervalueInReference_designatr_txt(referencevalue);
	     nonConformance.SaveIcon();
	   
	    //write a code to clickon process button
	     nonConformance.ChangeStatus();
	     
	     //******************* spr status ends
	     
	     
	     
	     String text3 = retrieve("StatusText3");
	  		nonConformance.validate_Status(text3);
	   
	   //write a code to clickon process button
	     nonConformance.ChangeStatus();
	     
	     //******************WCA status ends
	     
	     
		//write a code to get status value
	     String text4 = retrieve("StatusText4");
	  		nonConformance.validate_Status(text4);  
	     
	 //   String referencevalue4= retrieve("referencevalue4");
		nonConformance.entervalueInReference_designatr_txt(referencevalue);
		//write a code click on backward/farward button
		nonConformance.clickonForward_backwardbutton1(forwardbtnclass);
		//write a code to get status value
		nonConformance.validate_Status(text4);  
		//String referencevalue5= retrieve("referencevalue5");
	    nonConformance.entervalueInReference_designatr_txt(referencevalue);
	  
	  
	  
	  
	  
	  logout();
	   
	   
		
		
		
		
		
		
		
		
		
		
		
		
		
		if (accessControl.testFailure /*|| login_logout.testFailure*/|| nonConformance.testFailure ) {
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
