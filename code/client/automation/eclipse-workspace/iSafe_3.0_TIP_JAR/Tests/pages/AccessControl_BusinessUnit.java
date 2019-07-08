package pages;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class AccessControl_BusinessUnit extends ApplicationKeywords{
	
	private static final String chkBox_ActivateSupplierManagement="Select \"Activate Supplier Management By Site Code\" checkbox #xpath=//label[normalize-space(text())='Activate Supplier Management By Site Code']//input";
	private static final String glyphicon_Ok="Glyphicon OK #xpath=//i[contains(@class,'glyphicon-ok')]";
	
	public AccessControl_BusinessUnit(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
	}
	
	
	public void selectNavigationTab(String tabName) {
		try {
			String xpathTabName="\""+tabName+"\" tab #xpath=//a[normalize-space(text())='"+tabName+"']";
			if(isElementPresent(xpathTabName)) {
				clickOn(xpathTabName);
			}
			else {
				testStepFailed("\""+tabName+"\" tab fail to display in Business Unit page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void clickGlyphiconOk() {
		try {
			if(isElementPresent(glyphicon_Ok)) {
				clickOn(glyphicon_Ok);
			}
			else {
				testStepFailed("Glyphicon OK fail to display in Business Unit page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void clickActivateSupplierCheckBox() {
		try {
			if(isElementPresent(chkBox_ActivateSupplierManagement)) {
				clickOn(chkBox_ActivateSupplierManagement);
				waitTime(3);
			}
			else {
				testStepFailed("Checkbox for \"Activate Supplier Management By Site Code\" fail to display in Integration tab of Business unit page");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}
}
