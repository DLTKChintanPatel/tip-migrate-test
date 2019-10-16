package scenarios.QueryTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;

public class TC002_03 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;

	public TC002_03(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void fillAndValidateQueryDetails() {
		accessControl = new AccessControl(obj);

		//WR-V-35484-0002.21
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
//	Following code has been committed out, as the require is no longer valid
//		testStepInfo("WR-V-35484-0002.21");
//		accessControl.QueryinLoginIdPage("Personnel Id");
//		accessControl.clickQueryInFindPage("findPersonnelQuery","Query");
//		accessControl.clickonDepartmentQueryCancel();

		//WR-V-35484-0002.22
		testStepInfo("WR-V-35484-0002.22");
		accessControl.QueryinLoginIdPage("Department Number");
		accessControl.clickQueryInFindPage("findDepartmentQuery","Query");
		accessControl.clickonDepartmentQueryCancel();
		//accessControl.fillAndValidateQueryForm("Department Number", dataRowNo);

		//WR-V-35484-0002.28
		testStepInfo("WR-V-35484-0002.28");
		accessControl.QueryinLoginIdPage("Supplier");
		accessControl.clickQuerySupplierInFindPage("Query");
		accessControl.clickonSupplierQueryCancel();

		//WR-V-35484-0002.23
		testStepInfo("WR-V-35484-0002.23");
		accessControl.QueryinLoginIdPage("Security Group");
		accessControl.clickQueryInFindPage("findSecurityGroupQuery","Query");
		accessControl.clickonSecurityQueryCancel();


		//WR-V-35484-0002.24
		testStepInfo("WR-V-35484-0002.24");
		accessControl.QueryinLoginIdPage("Country Code");
		accessControl.clickQueryInFindPage("findCountryCodeQuery", "Query");
		accessControl.clickonCountryQueryCancel();

		//WR-V-35484-0002.30
		testStepInfo("WR-V-35484-0002.30");
		accessControl.QueryinLoginIdPage("Project");
		accessControl.clickQueryInFindPage("findProjectQuery", "Query");
		accessControl.clickonProjectQueryCancel();

		//WR-V-35484-0002.29
		testStepInfo("WR-V-35484-0002.29");
		accessControl.QueryinLoginIdPage("Restrict Access to Customer");
		accessControl.clickQueryInFindPage("findCustomerQuery", "Query");
		accessControl.clickonCustomerQueryCancel();

		if (accessControl.testFailure) {
			this.testFailure = true;
		}
	}
}
