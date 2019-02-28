package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.RatingHistoryPage;

public class SM_REQ_523 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	QueryPage queryPage;
	RatingHistoryPage ratingHistoryPage;
	
	public SM_REQ_523(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQ_523()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		ratingHistoryPage= new RatingHistoryPage(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		
		String loginId = retrieve("LoginId");
		
		clickOnSideTab("Access Control");
		clickOnModalTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
		
		queryPage.clickOnDropdownBox("-3");
		queryPage.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
		waitLoadingSpinExist();
		queryPage.clickOnDropdownBox("-2");
		queryPage.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		
		clickOnButton("Find");
		waitLoadingSpinExist();
		
		int clmPosiOverOneMon = queryPage.retrieveColumnPositionInSupplierTable("Overall 1 Month");
		int rowValue = queryPage.retrieveNonZeroValueInSupplierTable("Overall 1 Month", clmPosiOverOneMon);
		queryPage.clickSpecificRowDataInGridTable(rowValue);
		
		String rowValueOverOneMon=queryPage.retrieveValueInSupplierTable("Overall 1 Month", clmPosiOverOneMon);
		
		int clmPosiOverThreeMon=queryPage.retrieveColumnPositionInSupplierTable("Overall 3 Month");
		String rowValueOverThreeMon=queryPage.retrieveValueInSupplierTable("Overall 3 Month", clmPosiOverThreeMon);
		
		int clmPosiOverSixMon=queryPage.retrieveColumnPositionInSupplierTable("Overall 6 Month");
		String rowValueOverSixMon=queryPage.retrieveValueInSupplierTable("Overall 6 Month", clmPosiOverSixMon);
		
		int clmPosiOverTwelveMon=queryPage.retrieveColumnPositionInSupplierTable("Overall 12 Month");
		String rowValueOverTwelveMon=queryPage.retrieveValueInSupplierTable("Overall 12 Month", clmPosiOverTwelveMon);
		
		int clmPosiQuaOneMon=queryPage.retrieveColumnPositionInSupplierTable("Quality 1 Month");
		String rowValueQuaOneMon=queryPage.retrieveValueInSupplierTable("Quality 1 Month", clmPosiQuaOneMon);
		
		int clmPosiQuaThreeMon=queryPage.retrieveColumnPositionInSupplierTable("Quality 3 Month");
		String rowValueQuaThreeMon=queryPage.retrieveValueInSupplierTable("Quality 3 Month", clmPosiQuaThreeMon);
		
		int clmPosiQuaSixMon=queryPage.retrieveColumnPositionInSupplierTable("Quality 6 Month");
		String rowValueQuaSixMon=queryPage.retrieveValueInSupplierTable("Quality 6 Month", clmPosiQuaSixMon);
		
		int clmPosiQuaTwelveMon=queryPage.retrieveColumnPositionInSupplierTable("Quality 12 Month");
		String rowValueQuaTwelveMon=queryPage.retrieveValueInSupplierTable("Quality 12 Month", clmPosiQuaTwelveMon);
		
		clickOnTab("Rating History");
		navigatedTabCheck("Rating History");
		
		int clmPosiOverOneMonthRatHist=ratingHistoryPage.retrieveColumnPositionInRatingHistory("Overall 1 Month");
		String rowValueOverOneMonthRatHist=ratingHistoryPage.retrieveValueInRatingTable("Overall 1 Month", clmPosiOverOneMonthRatHist);
		
		obj.validateActualWithExpected(rowValueOverOneMon, rowValueOverOneMonthRatHist);
		
		int clmPosiOverThreeMonRatHist=ratingHistoryPage.retrieveColumnPositionInRatingHistory("Overall 3 Month Avg");
		String rowValueOverThreeMonRatHist=ratingHistoryPage.retrieveValueInRatingTable("Overall 3 Month Avg", clmPosiOverThreeMonRatHist);
		
		obj.validateActualWithExpected(rowValueOverThreeMon, rowValueOverThreeMonRatHist);
		
		int clmPosiOverSixMonRatHist=ratingHistoryPage.retrieveColumnPositionInRatingHistory("Overall 6 Month Avg");
		String rowValueOverSixMonRatHist=ratingHistoryPage.retrieveValueInRatingTable("Overall 6 Month Avg", clmPosiOverSixMonRatHist);
		
		obj.validateActualWithExpected(rowValueOverSixMon, rowValueOverSixMonRatHist);
		
		int clmPosiOverTwelveMonRatHist=ratingHistoryPage.retrieveColumnPositionInRatingHistory("Overall 12 Month Avg");
		String rowValueOverTwelveMonRatHist=ratingHistoryPage.retrieveValueInRatingTable("Overall 12 Month Avg", clmPosiOverTwelveMonRatHist);
		
		obj.validateActualWithExpected(rowValueOverTwelveMon, rowValueOverTwelveMonRatHist);
		
		int clmPosiQuaOneMonRatHist=ratingHistoryPage.retrieveColumnPositionInRatingHistory("Quality 1 Month");
		String rowValueQuaOneMonRatHist=ratingHistoryPage.retrieveValueInRatingTable("Quality 1 Month", clmPosiQuaOneMonRatHist);
		
		obj.validateActualWithExpected(rowValueQuaOneMon, rowValueQuaOneMonRatHist);
		
		int clmPosiQuaThreeMonRatHist=ratingHistoryPage.retrieveColumnPositionInRatingHistory("Quality 3 Month Avg");
		String rowValueQuaThreeMonRatHist=ratingHistoryPage.retrieveValueInRatingTable("Quality 3 Month Avg", clmPosiQuaThreeMonRatHist);
		
		obj.validateActualWithExpected(rowValueQuaThreeMon, rowValueQuaThreeMonRatHist);
		
		int clmPosiQuaSixMonRatHist=ratingHistoryPage.retrieveColumnPositionInRatingHistory("Quality 6 Month Avg");
		String rowValueQuaSixMonRatHist=ratingHistoryPage.retrieveValueInRatingTable("Quality 6 Month Avg", clmPosiQuaSixMonRatHist);
		
		obj.validateActualWithExpected(rowValueQuaSixMon, rowValueQuaSixMonRatHist);
		
		int clmPosiQuaTwelveMonRatHist=ratingHistoryPage.retrieveColumnPositionInRatingHistory("Quality 12 Month Avg");
		String rowValueQuaTwelveMonRatHist=ratingHistoryPage.retrieveValueInRatingTable("Quality 12 Month Avg", clmPosiQuaTwelveMonRatHist);
		
		obj.validateActualWithExpected(rowValueQuaTwelveMon, rowValueQuaTwelveMonRatHist);
		
		ratingHistoryPage.clickFirstDataInGridTable();
		ratingHistoryPage.verifyProcessMonthlyResultPage();
				
		ratingHistoryPage.clickTabInProcessMonthly("Receiving Delivery");
		ratingHistoryPage.verifyActiveTabInProcessMonthly("Receiving Delivery");
		
		ratingHistoryPage.getPieces("Received");
		ratingHistoryPage.getLots("Received");
		
		ratingHistoryPage.getPieces("% On Time");
		ratingHistoryPage.getLots("% On Time");
		
		ratingHistoryPage.getPieces("Early");
		ratingHistoryPage.getLots("Early");
		
		ratingHistoryPage.getPieces("% Early");
		ratingHistoryPage.getLots("% Early");
		
		ratingHistoryPage.getPieces("Late");
		ratingHistoryPage.getLots("Late");
		
		ratingHistoryPage.getPieces("% Late");
		ratingHistoryPage.getLots("% Late");
		
		ratingHistoryPage.getDeliveryRating();
		
		ratingHistoryPage.clickTabInProcessMonthly("Receiving Quality");
		ratingHistoryPage.verifyActiveTabInProcessMonthly("Receiving Quality");
		
		ratingHistoryPage.getPieces("Accepted");
		ratingHistoryPage.getLots("Accepted");
		
		ratingHistoryPage.getPieces("Rejected");
		ratingHistoryPage.getLots("Rejected");
		
		ratingHistoryPage.getPieces("% Accepted");
		ratingHistoryPage.getLots("% Accepted");
		
		ratingHistoryPage.getQualityRating();
		
		if(accessControl.testFailure || queryPage.testFailure || obj.testFailure || ratingHistoryPage.testFailure) {
			this.testFailure = true;
		}
	}
	
	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if(login_logout.testFailure) {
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
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}


}
