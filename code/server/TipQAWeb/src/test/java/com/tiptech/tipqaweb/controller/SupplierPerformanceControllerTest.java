// LINT_TAG 284A9E7F299C4655C0F3227999CEBA76D1D156984DA61E3FBAB00F6A190131E3
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierLetterDistributionRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierNameRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierNameResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.ValidateCommodityRequestDTO;
import com.tiptech.tipqadatamodel.dto.ValidatePNReqestDTO;
import com.tiptech.tipqaservices.dto.BaseSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingListDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import org.junit.Ignore;
import org.springframework.http.ResponseEntity;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
@Ignore
public class SupplierPerformanceControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testCalculateSupplierRating = "testCalculateSupplierRating";
    private final String testCalculateSupplierRatingExecutor = "testCalculateSupplierRatingExecutor";
    private final String testCalculateSupplierRatingScheduled = "testCalculateSupplierRatingScheduled";
    private final String testCalculateSupplierRatingCron = "testCalculateSupplierRatingCron";
    private final String testValidateSupplier = "testValidateSupplier";
    private final String testValidatePartNumber = "testValidatePartNumber";
    private final String testValidateCommodity = "testValidateCommodity";
    private final String testGetCurrentRating = "testGetCurrentRating";
    private final String testGetRatingHistory = "testGetRatingHistory";
    private final String testViewResult = "testViewResult";
    private final String testViewResultByCalcType = "testViewResultByCalcType";
    private final String testDownloadReport = "testDownloadReport";
    private final String testSendReport = "testSendReport";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public SupplierPerformanceControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of calculateSupplierRating method, of class
     * SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testCalculateSupplierRating() {
        try {
            //Arrange
            SupplierPerformanceRequestDTO req = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            SupplierPerformanceResponseDTO expResult = null;

            //Act
            SupplierPerformanceResponseDTO result = instance.calculateSupplierRating(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCalculateSupplierRating + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCalculateSupplierRating + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of calculateSupplierRating method, of class
     * SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testCalculateSupplierRating_EmptyRequest() {
        try {
            //Arrange
            SupplierPerformanceRequestDTO req = new SupplierPerformanceRequestDTO();
            SupplierPerformanceController instance = new SupplierPerformanceController();

            //Act
            SupplierPerformanceResponseDTO result = instance.calculateSupplierRating(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCalculateSupplierRating + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCalculateSupplierRating + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of calculateSupplierRatingExecutor method, of class
     * SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testCalculateSupplierRatingExecutor() {
        try {
            //Arrange
            SupplierPerformanceRequestDTO req = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            SupplierPerformanceResponseDTO expResult = null;

            //Act
            SupplierPerformanceResponseDTO result = instance.calculateSupplierRatingExecutor(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCalculateSupplierRatingExecutor + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCalculateSupplierRatingExecutor + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of calculateSupplierRatingExecutor method, of class
     * SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testCalculateSupplierRatingExecutor_EmptyRequest() {
        try {
            //Arrange
            SupplierPerformanceRequestDTO req = new SupplierPerformanceRequestDTO();
            SupplierPerformanceController instance = new SupplierPerformanceController();

            //Act
            SupplierPerformanceResponseDTO result = instance.calculateSupplierRatingExecutor(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCalculateSupplierRatingExecutor + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCalculateSupplierRatingExecutor + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of calculateSupplierRatingScheduled method, of class
     * SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testCalculateSupplierRatingScheduled() {
        try {
            //Arrange
            SupplierPerformanceRequestDTO req = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            SupplierPerformanceResponseDTO expResult = null;

            //Act
            SupplierPerformanceResponseDTO result = instance.calculateSupplierRatingScheduled(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCalculateSupplierRatingScheduled + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCalculateSupplierRatingScheduled + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of calculateSupplierRatingScheduled method, of class
     * SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testCalculateSupplierRatingScheduled_EmptyRequest() {
        try {
            //Arrange
            SupplierPerformanceRequestDTO req = new SupplierPerformanceRequestDTO();
            SupplierPerformanceController instance = new SupplierPerformanceController();

            //Act
            SupplierPerformanceResponseDTO result = instance.calculateSupplierRatingScheduled(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCalculateSupplierRatingScheduled + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCalculateSupplierRatingScheduled + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of calculateSupplierRatingCron method, of class
     * SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testCalculateSupplierRatingCron() {
        try {
            //Arrange
            SupplierPerformanceRequestDTO req = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            SupplierPerformanceResponseDTO expResult = null;

            //Act
            SupplierPerformanceResponseDTO result = instance.calculateSupplierRatingCron(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCalculateSupplierRatingCron + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCalculateSupplierRatingCron + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of calculateSupplierRatingCron method, of class
     * SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testCalculateSupplierRatingCron_EmptyRequest() {
        try {
            //Arrange
            SupplierPerformanceRequestDTO req = new SupplierPerformanceRequestDTO();
            SupplierPerformanceController instance = new SupplierPerformanceController();

            //Act
            SupplierPerformanceResponseDTO result = instance.calculateSupplierRatingCron(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCalculateSupplierRatingCron + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCalculateSupplierRatingCron + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validateSupplier method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testValidateSupplier() {
        try {
            //Arrange
            SupplierNameRequestDTO req = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            SupplierNameResponseDTO expResult = null;

            //Act
            SupplierNameResponseDTO result = instance.validateSupplier(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidateSupplier + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateSupplier + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validateSupplier method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testValidateSupplier_EmptyRequest() {
        try {
            //Arrange
            SupplierNameRequestDTO req = new SupplierNameRequestDTO();
            SupplierPerformanceController instance = new SupplierPerformanceController();

            //Act
            SupplierNameResponseDTO result = instance.validateSupplier(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidateSupplier + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateSupplier + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validatePartNumber method, of class
     * SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testValidatePartNumber() {
        try {
            //Arrange
            ValidatePNReqestDTO req = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.validatePartNumber(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidatePartNumber + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidatePartNumber + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validatePartNumber method, of class
     * SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testValidatePartNumber_EmptyRequest() {
        try {
            //Arrange
            ValidatePNReqestDTO req = new ValidatePNReqestDTO();
            SupplierPerformanceController instance = new SupplierPerformanceController();

            //Act
            BaseDTO result = instance.validatePartNumber(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidatePartNumber + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidatePartNumber + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validateCommodity method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testValidateCommodity() {
        try {
            //Arrange
            ValidateCommodityRequestDTO req = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.validateCommodity(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidateCommodity + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateCommodity + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validateCommodity method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testValidateCommodity_EmptyRequest() {
        try {
            //Arrange
            ValidateCommodityRequestDTO req = new ValidateCommodityRequestDTO();
            SupplierPerformanceController instance = new SupplierPerformanceController();

            //Act
            BaseDTO result = instance.validateCommodity(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidateCommodity + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateCommodity + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCurrentRating method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testGetCurrentRating() {
        try {
            //Arrange
            BaseSupplierRequestDTO req = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            SupplierRatingDTO expResult = null;

            //Act
            SupplierRatingDTO result = instance.getCurrentRating(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCurrentRating + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCurrentRating + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getCurrentRating method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testGetCurrentRating_EmptyRequest() {
        try {
            //Arrange
            BaseSupplierRequestDTO req = new BaseSupplierRequestDTO();
            SupplierPerformanceController instance = new SupplierPerformanceController();

            //Act
            SupplierRatingDTO result = instance.getCurrentRating(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCurrentRating + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCurrentRating + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getRatingHistory method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testGetRatingHistory() {
        try {
            //Arrange
            SupplierRatingHistoryRequestDTO req = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            SupplierRatingListDTO expResult = null;

            //Act
            SupplierRatingListDTO result = instance.getRatingHistory(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetRatingHistory + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetRatingHistory + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getRatingHistory method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testGetRatingHistory_EmptyRequest() {
        try {
            //Arrange
            SupplierRatingHistoryRequestDTO req = new SupplierRatingHistoryRequestDTO();
            SupplierPerformanceController instance = new SupplierPerformanceController();

            //Act
            SupplierRatingListDTO result = instance.getRatingHistory(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetRatingHistory + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetRatingHistory + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of viewResult method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testViewResult() {
        try {
            //Arrange
            SupplierMonthlyResultRequestDTO request = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            SupplierMonthlyResultResponseDTO expResult = null;

            //Act
            SupplierMonthlyResultResponseDTO result = instance.viewResult(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testViewResult + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testViewResult + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of viewResult method, of class SupplierPerformanceController.
     */
    @Ignore
    @Test
    public void testViewResult_EmptyRequest() {
        try {
            //Arrange
            SupplierMonthlyResultRequestDTO request = new SupplierMonthlyResultRequestDTO();
            SupplierPerformanceController instance = new SupplierPerformanceController();

            //Act
            SupplierMonthlyResultResponseDTO result = instance.viewResult(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testViewResult + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testViewResult + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of viewResultByCalcType method, of class
     * SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testViewResultByCalcType() {
        try {
            //Arrange
            SupplierMonthlyResultRequestDTO request = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            SupplierMonthlyResultResponseDTO expResult = null;

            //Act
            SupplierMonthlyResultResponseDTO result = instance.viewResultByCalcType(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testViewResultByCalcType + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testViewResultByCalcType + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of viewResultByCalcType method, of class
     * SupplierPerformanceController.
     */
    @Ignore
    @Test
    public void testViewResultByCalcType_EmptyRequest() {
        try {
            //Arrange
            SupplierMonthlyResultRequestDTO request = new SupplierMonthlyResultRequestDTO();
            SupplierPerformanceController instance = new SupplierPerformanceController();

            //Act
            SupplierMonthlyResultResponseDTO result = instance.viewResultByCalcType(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testViewResultByCalcType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testViewResultByCalcType + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadReport method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testDownloadReport() {
        try {
            //Arrange
            SupplierLetterDistributionRequestDTO req = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            ResponseEntity expResult = null;

            //Act
            ResponseEntity result = instance.downloadReport(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDownloadReport + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadReport + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadReport method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testDownloadReport_EmptyRequest() {
        try {
            //Arrange
            SupplierLetterDistributionRequestDTO req = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            ResponseEntity expResult = null;

            //Act
            ResponseEntity result = instance.downloadReport(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDownloadReport + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadReport + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sendReport method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testSendReport() {
        try {
            //Arrange
            SupplierLetterDistributionRequestDTO req = null;
            SupplierPerformanceController instance = new SupplierPerformanceController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.sendReport(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSendReport + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSendReport + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of sendReport method, of class SupplierPerformanceController.
     */
    //@Ignore
    @Test
    public void testSendReport_EmptyRequest() {
        try {
            //Arrange
            SupplierLetterDistributionRequestDTO req = new SupplierLetterDistributionRequestDTO();
            SupplierPerformanceController instance = new SupplierPerformanceController();

            //Act
            BaseDTO result = instance.sendReport(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSendReport + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSendReport + emptyRequest + testFailed + e);
        }
    }

}
