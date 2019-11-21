package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_1602 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;
	NC_Type_Setup nc_Type_Setup;

	public SM_REQN_1602(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void sM_REQN_1602() {

		try {
			obj.driver = driver;
			accessControl = new AccessControl(obj);
			nonconformance = new Nonconformance(obj);
			nc_Type_Setup = new NC_Type_Setup(obj);

			String ncType = retrieve("expectedResult");
			String id2 = retrieve("id2");
			String id3 = retrieve("id3");
			String id4 = retrieve("id4");
			String id5 = retrieve("id5");
			String id6 = retrieve("id6");
			String id7 = retrieve("id7");
			String id8 = retrieve("id8");
			String id9= retrieve("id9");			
			String labelName = retrieve("labelName");
			String uisortableValue = retrieve("uisortableValue");
			String inputValue= retrieve("inputValue");
			String ncNumber;
			
//			clickOnSideTab("Access Control");
//			clickOnAccessControlTab("LogIn Id");
//			accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
//			clickOnButton("Ok");
			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab("Nonconformance");
			nonconformance.createNewNC("NC Type", ncType, "NcTypeSelect");
			nc_Type_Setup.typeInputLabel(labelName, uisortableValue, inputValue);
			nc_Type_Setup.typeInputLabel("Lot","QuantityView", "1");
			clickOnConfigurationButton("Save","ncPageContainer");
			nonconformance.clickOnPopupSave();
			selectDropDownValue("Predisposition", "", true);
			nonconformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", false);
			clickOnConfigurationButton("Save","ncPageContainer");
			ncNumber = nonconformance.GetStatus("NC Number");
			clickOnButton("Process");
			clickOnButton("Process");
			clickOnButton("Process");
			clickOnButton("Process");
			
			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab("Nonconformance");
			nonconformance.selectQueryOption("NC Number");
			nonconformance.selectQueryConditionOption("Equals");
			nonconformance.insertDataInSearchField(ncNumber);
			clickOnButton("Find");
			nonconformance.verifyFieldsDisabled(id2);
			nonconformance.verifyFieldsDisabled(id3);
			nonconformance.verifyFieldsDisabled(id4);
			nonconformance.verifyFieldsDisabled(id5);
			nonconformance.verifyFieldsDisabled(id6);
			nonconformance.verifyFieldsDisabled(id7);
			nonconformance.verifyFieldsDisabled(id8);
			nonconformance.verifyFieldsDisabled(id9);			
			
			if(obj.testFailure || accessControl.testFailure || nonconformance.testFailure ) {
				this.testFailure = true;
			}		

		} catch (Exception e) {
			e.printStackTrace();
		}
	}
}