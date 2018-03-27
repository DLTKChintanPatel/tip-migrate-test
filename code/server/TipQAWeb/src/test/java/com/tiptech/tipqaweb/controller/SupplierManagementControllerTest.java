package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.BidCalculatorRequestDTO;
import com.tiptech.tipqadatamodel.dto.BidCalculatorResponseDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.GRouteCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseCreateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseCreateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseDeleteResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailMassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailUpdateResponseDTO;
import java.util.List;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;
import static org.junit.Assert.*;
import org.junit.Ignore;
import org.springframework.http.ResponseEntity;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
public class SupplierManagementControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "expects a value for";

    private final String testGetPurchasingDetailList = "testGetPurchasingDetailList";
    private final String testGetPurchasingDetail = "testGetPurchasingDetail";
    private final String testGetPurchasingDetailClause = "testGetPurchasingDetailClause";
    private final String testCreatePurchasingDetailClause = "testCreatePurchasingDetailClause";
    private final String testDeletePurchasingDetailClause = "testDeletePurchasingDetailClause";
    private final String testGetSupplierData = "testGetSupplierData";
    private final String testGetPartInfo = "testGetPartInfo";
    private final String testPurchasingDetailUpdate = "testPurchasingDetailUpdate";
    private final String testPurchasingDetailMassUpdate = "testPurchasingDetailMassUpdate";
    private final String testGetRouteCodeList = "testGetRouteCodeList";
    private final String testGetRatingHistoryList = "testGetRatingHistoryList";
    private final String testDownloadReport = "testDownloadReport";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public SupplierManagementControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getPurchasingDetailList method, of class
     * SupplierManagementController.
     */
    //Ignore
    @Test
    public void testGetPurchasingDetailList_NullRequest() {
        try {
            //Arrange
            PurchasingDetailListRequestDTO req = null;
            SupplierManagementController instance = new SupplierManagementController();
            List<PurchasingDetailListResponseDTO> expResult = null;

            //Act
            List<PurchasingDetailListResponseDTO> result = instance.getPurchasingDetailList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPurchasingDetailList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPurchasingDetailList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPurchasingDetailList method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetPurchasingDetailList_EmptyRequest() {
        try {
            //Arrange
            PurchasingDetailListRequestDTO req = new PurchasingDetailListRequestDTO();
            SupplierManagementController instance = new SupplierManagementController();

            //Act
            List<PurchasingDetailListResponseDTO> result = instance.getPurchasingDetailList(req);
            resultValue = result.get(0).getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPurchasingDetailList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPurchasingDetailList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPurchasingDetail method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetPurchasingDetail_NullRequest() {
        try {
            //Arrange
            PurchasingDetailRequestDTO req = null;
            SupplierManagementController instance = new SupplierManagementController();
            PurchasingDetailResponseDTO expResult = null;

            //Act
            PurchasingDetailResponseDTO result = instance.getPurchasingDetail(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPurchasingDetail + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPurchasingDetail + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPurchasingDetail method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetPurchasingDetail_EmptyRequest() {
        try {
            //Arrange
            PurchasingDetailRequestDTO req = new PurchasingDetailRequestDTO();
            SupplierManagementController instance = new SupplierManagementController();

            //Act
            PurchasingDetailResponseDTO result = instance.getPurchasingDetail(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPurchasingDetail + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPurchasingDetail + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPurchasingDetailClause method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetPurchasingDetailClause_NullRequest() {
        try {
            //Arrange
            PurchasingDetailClauseListRequestDTO req = null;
            SupplierManagementController instance = new SupplierManagementController();
            List<PurchasingDetailClauseListResponseDTO> expResult = null;

            //Act
            List<PurchasingDetailClauseListResponseDTO> result = instance.getPurchasingDetailClause(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPurchasingDetailClause + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPurchasingDetailClause + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPurchasingDetailClause method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetPurchasingDetailClause_EmptyRequest() {
        try {
            //Arrange
            PurchasingDetailClauseListRequestDTO req = new PurchasingDetailClauseListRequestDTO();
            SupplierManagementController instance = new SupplierManagementController();

            //Act
            List<PurchasingDetailClauseListResponseDTO> result = instance.getPurchasingDetailClause(req);
            resultValue = result.get(0).getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPurchasingDetailClause + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPurchasingDetailClause + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createPurchasingDetailClause method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testCreatePurchasingDetailClause_NullRequest() {
        try {
            //Arrange
            PurchasingDetailClauseCreateRequestDTO req = null;
            SupplierManagementController instance = new SupplierManagementController();
            PurchasingDetailClauseCreateResponseDTO expResult = null;

            //Act
            PurchasingDetailClauseCreateResponseDTO result = instance.createPurchasingDetailClause(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreatePurchasingDetailClause + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreatePurchasingDetailClause + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createPurchasingDetailClause method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testCreatePurchasingDetailClause_EmptyRequest() {
        try {
            //Arrange
            PurchasingDetailClauseCreateRequestDTO req = new PurchasingDetailClauseCreateRequestDTO();
            SupplierManagementController instance = new SupplierManagementController();

            //Act
            PurchasingDetailClauseCreateResponseDTO result = instance.createPurchasingDetailClause(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreatePurchasingDetailClause + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreatePurchasingDetailClause + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deletePurchasingDetailClause method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testDeletePurchasingDetailClause_NullRequest() {
        try {
            //Arrange
            PurchasingDetailClauseDeleteRequestDTO req = null;
            SupplierManagementController instance = new SupplierManagementController();
            PurchasingDetailClauseDeleteResponseDTO expResult = null;

            //Act
            PurchasingDetailClauseDeleteResponseDTO result = instance.deletePurchasingDetailClause(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeletePurchasingDetailClause + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeletePurchasingDetailClause + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deletePurchasingDetailClause method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testDeletePurchasingDetailClause_EmptyRequest() {
        try {
            //Arrange
            PurchasingDetailClauseDeleteRequestDTO req = new PurchasingDetailClauseDeleteRequestDTO();
            SupplierManagementController instance = new SupplierManagementController();

            //Act
            PurchasingDetailClauseDeleteResponseDTO result = instance.deletePurchasingDetailClause(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeletePurchasingDetailClause + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeletePurchasingDetailClause + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierData method, of class SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetSupplierData_NullRequest() {
        try {
            //Arrange
            BidCalculatorRequestDTO req = null;
            SupplierManagementController instance = new SupplierManagementController();
            BidCalculatorResponseDTO expResult = null;

            //Act
            BidCalculatorResponseDTO result = instance.getSupplierData(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierData method, of class SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetSupplierData_EmptyRequest() {
        try {
            //Arrange
            BidCalculatorRequestDTO req = new BidCalculatorRequestDTO();
            SupplierManagementController instance = new SupplierManagementController();

            //Act
            BidCalculatorResponseDTO result = instance.getSupplierData(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPartInfo method, of class SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetPartInfo_NullRequest() {
        try {
            //Arrange
            GItemMasterPartInfoRequestDTO req = null;
            SupplierManagementController instance = new SupplierManagementController();
            GItemMasterPartInfoResponseDTO expResult = null;

            //Act
            GItemMasterPartInfoResponseDTO result = instance.getPartInfo(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPartInfo + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPartInfo + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPartInfo method, of class SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetPartInfo_EmptyRequest() {
        try {
            //Arrange
            GItemMasterPartInfoRequestDTO req = new GItemMasterPartInfoRequestDTO();
            SupplierManagementController instance = new SupplierManagementController();

            //Act
            GItemMasterPartInfoResponseDTO result = instance.getPartInfo(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPartInfo + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPartInfo + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of purchasingDetailUpdate method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testPurchasingDetailUpdate_NullRequest() {
        try {
            //Arrange
            PurchasingDetailUpdateRequestDTO req = null;
            SupplierManagementController instance = new SupplierManagementController();
            PurchasingDetailUpdateResponseDTO expResult = null;

            //Act
            PurchasingDetailUpdateResponseDTO result = instance.purchasingDetailUpdate(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testPurchasingDetailUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testPurchasingDetailUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of purchasingDetailUpdate method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testPurchasingDetailUpdate_EmptyRequest() {
        try {
            //Arrange
            PurchasingDetailUpdateRequestDTO req = new PurchasingDetailUpdateRequestDTO();
            SupplierManagementController instance = new SupplierManagementController();

            //Act
            PurchasingDetailUpdateResponseDTO result = instance.purchasingDetailUpdate(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testPurchasingDetailUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testPurchasingDetailUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of purchasingDetailMassUpdate method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testPurchasingDetailMassUpdate_NullRequest() {
        try {
            //Arrange
            PurchasingDetailMassUpdateRequestDTO req = null;
            SupplierManagementController instance = new SupplierManagementController();
            PurchasingDetailMassUpdateResponseDTO expResult = null;

            //Act
            PurchasingDetailMassUpdateResponseDTO result = instance.purchasingDetailMassUpdate(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testPurchasingDetailMassUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testPurchasingDetailMassUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of purchasingDetailMassUpdate method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testPurchasingDetailMassUpdate_EmptyRequest() {
        try {
            //Arrange
            PurchasingDetailMassUpdateRequestDTO req = new PurchasingDetailMassUpdateRequestDTO();
            SupplierManagementController instance = new SupplierManagementController();

            //Act
            PurchasingDetailMassUpdateResponseDTO result = instance.purchasingDetailMassUpdate(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testPurchasingDetailMassUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testPurchasingDetailMassUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getRouteCodeList method, of class SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetRouteCodeList_NullRequest() {
        try {
            //Arrange
            BaseRequestDTO req = null;
            SupplierManagementController instance = new SupplierManagementController();
            List<GRouteCodeResponseDTO> expResult = null;

            //Act
            List<GRouteCodeResponseDTO> result = instance.getRouteCodeList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetRouteCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetRouteCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getRouteCodeList method, of class SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetRouteCodeList_EmptyRequest() {
        try {
            //Arrange
            BaseRequestDTO req = new BaseRequestDTO();
            SupplierManagementController instance = new SupplierManagementController();

            //Act
            List<GRouteCodeResponseDTO> result = instance.getRouteCodeList(req);
            resultValue = result.get(0).getMessage();
            System.out.println("Search This " + resultValue);

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetRouteCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetRouteCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getRatingHistoryList method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetRatingHistoryList_NullRequest() {
        try {
            //Arrange
            BaseRequestDTO req = null;
            SupplierManagementController instance = new SupplierManagementController();
            List<GRouteCodeResponseDTO> expResult = null;

            //Act
            List<GRouteCodeResponseDTO> result = instance.getRatingHistoryList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetRatingHistoryList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetRatingHistoryList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getRatingHistoryList method, of class
     * SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testGetRatingHistoryList_EmptyRequest() {
        try {
            //Arrange
            BaseRequestDTO req = new BaseRequestDTO();
            SupplierManagementController instance = new SupplierManagementController();

            //Act
            List<GRouteCodeResponseDTO> result = instance.getRatingHistoryList(req);
            resultValue = result.get(0).getMessage();
            System.out.println("Search This " + resultValue);

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetRatingHistoryList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetRatingHistoryList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadReport method, of class SupplierManagementController.
     */
    //@Ignore
    @Test
    public void testDownloadReport_EmptyRequest() {
        try {
            //Arrange
            SupplierManagementController instance = new SupplierManagementController();

            //Act
            ResponseEntity result = instance.downloadReport();
            //resultValue = result.getMessage();

            //Assert
            assertNotNull(result);
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testDownloadReport + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadReport + emptyRequest + testFailed + e);
        }
    }

}
