package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.RatingHistoryPage;

public class SM_REQN_1555 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	QueryPage queryPage;
	RatingHistoryPage ratingHistoryPage;
	
	public SM_REQN_1555(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQN_1555()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		ratingHistoryPage= new RatingHistoryPage(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		int resultColumn,qualitySetting,qualityRating,deliverySetting,deliveryRating,overallSetting,overallRating,
		weightColumn,rankColumn,scoreColumn;
		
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
		
		ratingHistoryPage.clickTabInProcessMonthly("PO Delivery");
		ratingHistoryPage.verifyActiveTabInProcessMonthly("PO Delivery");
		
		ratingHistoryPage.getLabelValueDisplayInProcessMonthly("Allowable days early");
		ratingHistoryPage.getLabelValueDisplayInProcessMonthly("Allowable days late");
		ratingHistoryPage.getLabelValueDisplayInProcessMonthly("Purchasing Activity");
		
		ratingHistoryPage.getPieces("Ordered");
		ratingHistoryPage.getPieces("On Time");
		ratingHistoryPage.getPieces("Outstanding");
		ratingHistoryPage.getPieces("Early");
		ratingHistoryPage.getPieces("Late");
		ratingHistoryPage.getPieces("% On Time");
		ratingHistoryPage.getPieces("% Outstanding");
		ratingHistoryPage.getPieces("% Early");
		ratingHistoryPage.getPieces("% Late");
		ratingHistoryPage.getPieces("PO Line Rating");
		
		ratingHistoryPage.clickTabInProcessMonthly("Corrective Action");
		ratingHistoryPage.verifyActiveTabInProcessMonthly("Corrective Action");
		
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Corrective Actions");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Late Actions");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Late Responses");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Late Tasks");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Total CA Penalty");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("True CA Rating");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Final CA Rating");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Per Corrective Action");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Per Late Action");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Per Late Response");
		
		ratingHistoryPage.clickTabInProcessMonthly("Nonconformance");
		ratingHistoryPage.verifyActiveTabInProcessMonthly("Nonconformance");
		
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Nonconformance Activity");
		obj.printFieldHeading("Nonconformance");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Pieces Rated");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Lots Rated");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("True NC Rating");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Final NC Rating");
		obj.printFieldHeading("Weight");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Pieces");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Lots");
		
		ratingHistoryPage.clickTabInProcessMonthly("Qualitative");
		ratingHistoryPage.verifyActiveTabInProcessMonthly("Qualitative");
		
		weightColumn=ratingHistoryPage.getColumnHeaderValueInQualitativeTab("Weight");
		ratingHistoryPage.getRowValueInAllMonthsTab("A", "Weight", weightColumn);
		
		rankColumn=ratingHistoryPage.getColumnHeaderValueInQualitativeTab("Rank");
		ratingHistoryPage.getRowValueInAllMonthsTab("A", "Rank", rankColumn);
		
		scoreColumn=ratingHistoryPage.getColumnHeaderValueInQualitativeTab("Score");
		ratingHistoryPage.getRowValueInAllMonthsTab("A", "Score", scoreColumn);
		
		weightColumn=ratingHistoryPage.getColumnHeaderValueInQualitativeTab("Weight");
		ratingHistoryPage.getRowValueInAllMonthsTab("B", "Weight", weightColumn);
		
		rankColumn=ratingHistoryPage.getColumnHeaderValueInQualitativeTab("Rank");
		ratingHistoryPage.getRowValueInAllMonthsTab("B", "Rank", rankColumn);
		
		scoreColumn=ratingHistoryPage.getColumnHeaderValueInQualitativeTab("Score");
		ratingHistoryPage.getRowValueInAllMonthsTab("B", "Score", scoreColumn);
		
		weightColumn=ratingHistoryPage.getColumnHeaderValueInQualitativeTab("Weight");
		ratingHistoryPage.getRowValueInAllMonthsTab("C", "Weight", weightColumn);
		
		rankColumn=ratingHistoryPage.getColumnHeaderValueInQualitativeTab("Rank");
		ratingHistoryPage.getRowValueInAllMonthsTab("C", "Rank", rankColumn);
		
		scoreColumn=ratingHistoryPage.getColumnHeaderValueInQualitativeTab("Score");
		ratingHistoryPage.getRowValueInAllMonthsTab("C", "Score", scoreColumn);
		
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Qualitative Rating");
		
		ratingHistoryPage.clickTabInProcessMonthly("1 Month");
		ratingHistoryPage.verifyActiveTabInProcessMonthly("1 Month");
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Overall Rating", overallRating);
		
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Quality 1 Month");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Delivery 1 Month");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Overall 1 Month");
		
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Purchasing Activity");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Receiving Activity");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Nonconformance Activity");
		
		ratingHistoryPage.clickTabInProcessMonthly("3 Month");
		ratingHistoryPage.verifyActiveTabInProcessMonthly("3 Month");
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Overall Rating", overallRating);
		
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Quality 3 Month");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Delivery 3 Month");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Overall 3 Month");
		
		ratingHistoryPage.clickTabInProcessMonthly("6 Month");
		ratingHistoryPage.verifyActiveTabInProcessMonthly("6 Month");
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Overall Rating", overallRating);
		
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Quality 6 Month");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Delivery 6 Month");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Overall 6 Month");
		
		ratingHistoryPage.clickTabInProcessMonthly("12 Month");
		ratingHistoryPage.verifyActiveTabInProcessMonthly("12 Month");
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Quality Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("RI Delivery Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("PO Delivery", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final NC Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Final CA Rating", "Overall Rating", overallRating);
		
		resultColumn= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Result");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Result", resultColumn);
		
		qualitySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Quality Settings", qualitySetting);
		
		qualityRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Quality Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Quality Rating", qualityRating);
		
		deliverySetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Delivery Settings", deliverySetting);
		
		deliveryRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Delivery Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Delivery Rating", deliveryRating);
		
		overallSetting= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Settings");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Overall Settings", overallSetting);
		
		overallRating= ratingHistoryPage.getColumnHeaderValueInAllMonthsTab("Overall Rating");
		ratingHistoryPage.getRowValueInAllMonthsTab("Qualitative Analysis Rating", "Overall Rating", overallRating);
		
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Quality 12 Month");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Delivery 12 Month");
		ratingHistoryPage.getGridValueInProcessMonthlyTab("Overall 12 Month");
		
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

