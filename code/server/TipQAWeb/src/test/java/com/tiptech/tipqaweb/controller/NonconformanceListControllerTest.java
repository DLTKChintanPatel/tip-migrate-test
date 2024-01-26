// LINT_TAG AE133ECD281B12D82A8AAF1E64FF6B62E06DBAAC4E868CF4C09A231CF82EA164
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.NcSQMListResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceListRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceListResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import org.junit.AfterClass;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;
import org.junit.BeforeClass;
import org.junit.Ignore;
import org.junit.Test;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
@Ignore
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
    public void testGetNonconformanceList() {
        try {
            //Arrange
            NonconformanceListRequestDTO request = null;
            NonconformanceListController instance = new NonconformanceListController();
            NonconformanceListResponseDTO expResult = null;

            //Act
            NonconformanceListResponseDTO result = instance.getNonconformanceList(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNonconformanceList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNonconformanceList + nullRequest + testFailed + e);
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
    public void testGetOpenNcData() {
        try {
            //Arrange
            NonconformanceListRequestDTO request = null;
            NonconformanceListController instance = new NonconformanceListController();
            NonconformanceListResponseDTO expResult = null;

            //Act
            NonconformanceListResponseDTO result = instance.getOpenNcData(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetOpenNcData + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetOpenNcData + nullRequest + testFailed + e);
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
    public void testQueryListNc() {
        try {
            //Arrange
            QueryRequestDTO request = null;
            NonconformanceListController instance = new NonconformanceListController();
            NcSQMListResponseDTO expResult = null;

            //Act
            NcSQMListResponseDTO result = instance.queryListNc(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testQueryListNc + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testQueryListNc + nullRequest + testFailed + e);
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
            assertTrue(resultValue.contains("Query Type :"));
            assertTrue(resultValue.contains("Conditions :"));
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
            System.out.println(testGetListNc + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetListNc + nullRequest + testFailed + e);
        }
    }

}
