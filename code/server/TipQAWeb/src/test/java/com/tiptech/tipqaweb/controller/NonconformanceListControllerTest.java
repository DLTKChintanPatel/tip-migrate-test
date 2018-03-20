package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.NcSQMListResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceListRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceListResponseDTO;
import com.tiptech.tipqaservices.dto.QueryRequestDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;
import static org.junit.Assert.*;
import org.junit.Ignore;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
public class NonconformanceListControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetNonconformanceList = "testGetNonconformanceList";
    private final String testGetOpenNcData = "testGetOpenNcData";
    private final String testQueryListNc = "testQueryListNc";
    private final String testGetListNc = "testGetListNc";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public NonconformanceListControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getNonconformanceList method, of class
     * NonconformanceListController.
     */
    //@Ignore
    @Test
    public void testGetNonconformanceList_NullRequest() {
        try {
            //Arrange
            NonconformanceListRequestDTO request = null;
            NonconformanceListController instance = new NonconformanceListController();
            NonconformanceListResponseDTO expResult = null;

            //Act
            NonconformanceListResponseDTO result = instance.getNonconformanceList(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNonconformanceList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNonconformanceList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getNonconformanceList method, of class
     * NonconformanceListController.
     */
    //@Ignore
    @Test
    public void testGetNonconformanceList_EmptyRequest() {
        try {
            //Arrange
            NonconformanceListRequestDTO request = new NonconformanceListRequestDTO();
            NonconformanceListController instance = new NonconformanceListController();

            //Act
            NonconformanceListResponseDTO result = instance.getNonconformanceList(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNonconformanceList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNonconformanceList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getOpenNcData method, of class NonconformanceListController.
     */
    //@Ignore
    @Test
    public void testGetOpenNcData_NullRequest() {
        try {
            //Arrange
            NonconformanceListRequestDTO request = null;
            NonconformanceListController instance = new NonconformanceListController();
            NonconformanceListResponseDTO expResult = null;

            //Act
            NonconformanceListResponseDTO result = instance.getOpenNcData(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetOpenNcData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetOpenNcData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getOpenNcData method, of class NonconformanceListController.
     */
    //@Ignore
    @Test
    public void testGetOpenNcData_EmptyRequest() {
        try {
            //Arrange
            NonconformanceListRequestDTO request = new NonconformanceListRequestDTO();
            NonconformanceListController instance = new NonconformanceListController();

            //Act
            NonconformanceListResponseDTO result = instance.getOpenNcData(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetOpenNcData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetOpenNcData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of queryListNc method, of class NonconformanceListController.
     */
    //@Ignore
    @Test
    public void testQueryListNc_NullRequest() {
        try {
            //Arrange
            QueryRequestDTO request = null;
            NonconformanceListController instance = new NonconformanceListController();
            NcSQMListResponseDTO expResult = null;

            //Act
            NcSQMListResponseDTO result = instance.queryListNc(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testQueryListNc + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testQueryListNc + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of queryListNc method, of class NonconformanceListController.
     */
    //@Ignore
    @Test
    public void testQueryListNc_EmptyRequest() {
        try {
            //Arrange
            QueryRequestDTO request = new QueryRequestDTO();
            NonconformanceListController instance = new NonconformanceListController();

            //Act
            NcSQMListResponseDTO result = instance.queryListNc(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testQueryListNc + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testQueryListNc + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getListNc method, of class NonconformanceListController.
     */
    //@Ignore
    @Test
    public void testGetListNc() {
        try {
            //Arrange
            NonconformanceListController instance = new NonconformanceListController();

            //Act
            NcSQMListResponseDTO result = instance.getListNc();

            //Assert
            assertNotNull(result);
            System.out.println(testGetListNc + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetListNc + emptyRequest + testFailed + e);
        }
    }

}
