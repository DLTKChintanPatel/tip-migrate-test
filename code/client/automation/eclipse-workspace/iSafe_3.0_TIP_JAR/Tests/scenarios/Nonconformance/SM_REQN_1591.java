/***
 * [TQ-112][SM_REQN_1591] The Application shall not allow any portal user NC access if the PS module Menu Item access is set to "N"
 */
package scenarios.Nonconformance;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;

public class SM_REQN_1591  extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	Administration administration;
	


	public SM_REQN_1591(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify NonConformance tab is present or not after changing the menu item access value to 'N'
	 */
	
	public void sM_REQN_1591() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonConformance =new Nonconformance(obj);
		administration = new Administration(obj);
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.selectDropdownMenuItemAccessValue("NC");
		accessControl.filterGridColumn("Security Group","SUPERUSER");
		accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);

		clickOnTab("Menu Item Access");
		nonConformance.clickonAccessDropdownOption("N");
		clickOnButton("Default All");
		clickOnButton("Save");

		clickOnTab("Security Group List");
		accessControl.selectDropdownMenuItemAccessValue("NC");
		accessControl.filterGridColumn("Security Group","ENGINEER");
		accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);

		clickOnTab("Menu Item Access");
		nonConformance.clickonAccessDropdownOption("N");
		clickOnButton("Default All");
		clickOnButton("Save");
		logout();
		login();
		administration.verifySideTabNotPresent("Nonconformance");

		// Reverting back
		reLogin();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.selectDropdownMenuItemAccessValue("NC");
		filterGridColumn("Security Group","SUPERUSER");
		accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);

		clickOnTab("Menu Item Access");
		nonConformance.clickonAccessDropdownOption("E");
		clickOnButton("Default All");
		clickOnButton("Save");

		clickOnTab("Security Group List");
		accessControl.selectDropdownMenuItemAccessValue("NC");
		accessControl.filterGridColumn("Security Group","ENGINEER");
		accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);

		clickOnTab("Menu Item Access");
		nonConformance.clickonAccessDropdownOption("E");
		clickOnButton("Default All");
		clickOnButton("Save");

		if (accessControl.testFailure || administration.testFailure || nonConformance.testFailure ) {
			this.testFailure = true;
		}
	}
}
