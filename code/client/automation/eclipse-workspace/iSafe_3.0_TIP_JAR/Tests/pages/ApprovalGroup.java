package pages;

import iSAFE.ApplicationKeywords;
import baseClass.*;

public class ApprovalGroup extends ApplicationKeywords{
	
	BaseClass obj;
	 public ApprovalGroup(BaseClass obj) {
		// TODO Auto-generated constructor stub
		 super(obj);
		 this.obj = obj;
	}
	 
	 public void ApprovalGroupMassDeletion()
	 {
		 String firstGridElement = "";
		 String btn_delete = "";
		 String btn_Yes = "";
		 boolean gridStatus = false;
		 gridStatus = isElementPresent(firstGridElement);
		
			 while(gridStatus = true)
			 {
				 
			 }
		 
	 }

}
