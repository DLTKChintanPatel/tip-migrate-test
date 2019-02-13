package pages.SupplierManagementModule;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class PartStatus extends ApplicationKeywords {
	public static final String  Addbutton="Add button in commodity status#xpath=//span[@class='glyphicon glyphicon-plus']";

	public PartStatus(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
	}
	
	

	public void manipulation() {
		
		clickOn(Addbutton);
	
		
		}
	
	public void dataAdd() {
		
		
		
	}
}
