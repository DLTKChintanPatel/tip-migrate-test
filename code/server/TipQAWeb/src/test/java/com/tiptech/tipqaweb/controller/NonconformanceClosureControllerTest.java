// LINT_TAG 6FBA45DE78CDADCE6F2E4D75A2016239CA2B7D0B1E8F6DD771A9DCB5B54F7F9D
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.NonconformCloseRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformCloseResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformCloseSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformCloseSaveResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformProcessToCloseRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformProcessToCloseResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Ignore;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import org.springframework.mock.web.MockHttpServletRequest;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
@Ignore
public class NonconformanceClosureControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetNonconformanceClosureInfo = "testGetNonconformanceClosureInfo";
    private final String testNonconformanceClosureSave = "testNonconformanceClosureSave";
    private final String testNonconformanceClosureCleanup = "testNonconformanceClosureCleanup";
    private final String testProcessToClose = "testProcessToClose";
    private final String testNonconformanceCheckTaskIsComplete = "testNonconformanceCheckTaskIsComplete";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    

    public NonconformanceClosureControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getNonconformanceClosureInfo method, of class
     * NonconformanceClosureController.
     */
    //@Ignore
    @Test
    public void testGetNonconformanceClosureInfo() {
        try {
            //Arrange
            NonconformCloseRequestDTO request = null;
            NonconformanceClosureController instance = new NonconformanceClosureController();
            NonconformCloseResponseDTO expResult = null;

            //Act
            NonconformCloseResponseDTO result = instance.getNonconformanceClosureInfo(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNonconformanceClosureInfo + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNonconformanceClosureInfo + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getNonconformanceClosureInfo method, of class
     * NonconformanceClosureController.
     */
    //@Ignore
    @Test
    public void testGetNonconformanceClosureInfo_EmptyRequest() {
        try {
            //Arrange
            NonconformCloseRequestDTO request = new NonconformCloseRequestDTO();
            NonconformanceClosureController instance = new NonconformanceClosureController();

            //Act
            NonconformCloseResponseDTO result = instance.getNonconformanceClosureInfo(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNonconformanceClosureInfo + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNonconformanceClosureInfo + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of nonconformanceClosureSave method, of class
     * NonconformanceClosureController.
     */
    //@Ignore
    @Test
    public void testNonconformanceClosureSave() {
        try {
            //Arrange
            NonconformCloseSaveRequestDTO request = null;
            NonconformanceClosureController instance = new NonconformanceClosureController();
            NonconformCloseSaveResponseDTO expResult = null;

            //Act
            NonconformCloseSaveResponseDTO result = instance.nonconformanceClosureSave(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testNonconformanceClosureSave + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testNonconformanceClosureSave + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of nonconformanceClosureSave method, of class
     * NonconformanceClosureController.
     */
    //@Ignore
    @Test
    public void testNonconformanceClosureSave_EmptyRequest() {
        try {
            //Arrange
            NonconformCloseSaveRequestDTO request = new NonconformCloseSaveRequestDTO();
            NonconformanceClosureController instance = new NonconformanceClosureController();

            //Act
            NonconformCloseSaveResponseDTO result = instance.nonconformanceClosureSave(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testNonconformanceClosureSave + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testNonconformanceClosureSave + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of nonconformanceClosureCleanup method, of class
     * NonconformanceClosureController.
     */
    //@Ignore
    @Test
    public void testNonconformanceClosureCleanup() {
        try {
            //Arrange
            NonconformCloseSaveRequestDTO aRequest = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            NonconformanceClosureController instance = new NonconformanceClosureController();
            NonconformCloseSaveResponseDTO expResult = null;

            //Act
            NonconformCloseSaveResponseDTO result = instance.nonconformanceClosureCleanup(aRequest, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testNonconformanceClosureCleanup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testNonconformanceClosureCleanup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of nonconformanceClosureCleanup method, of class
     * NonconformanceClosureController.
     */
    //@Ignore
    @Test
    public void testNonconformanceClosureCleanup_EmptyRequest() {
        try {
            //Arrange
            NonconformCloseSaveRequestDTO aRequest = new NonconformCloseSaveRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            NonconformanceClosureController instance = new NonconformanceClosureController();

            //Act
            NonconformCloseSaveResponseDTO result = instance.nonconformanceClosureCleanup(aRequest, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testNonconformanceClosureCleanup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testNonconformanceClosureCleanup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of processToClose method, of class NonconformanceClosureController.
     */
    //@Ignore
    @Test
    public void testProcessToClose() {
        try {
            //Arrange
            NonconformProcessToCloseRequestDTO request = null;
            NonconformanceClosureController instance = new NonconformanceClosureController();
            NonconformProcessToCloseResponseDTO expResult = null;

            //Act
            NonconformProcessToCloseResponseDTO result = instance.processToClose(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testProcessToClose + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testProcessToClose + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of processToClose method, of class NonconformanceClosureController.
     */
    //@Ignore
    @Test
    public void testProcessToClose_EmptyRequest() {
        try {
            //Arrange
            NonconformProcessToCloseRequestDTO request = new NonconformProcessToCloseRequestDTO();
            NonconformanceClosureController instance = new NonconformanceClosureController();

            //Act
            NonconformProcessToCloseResponseDTO result = instance.processToClose(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testProcessToClose + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testProcessToClose + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of nonconformanceCheckTaskIsComplete method, of class
     * NonconformanceClosureController.
     */
    //@Ignore
    @Test
    public void testNonconformanceCheckTaskIsComplete() {
        try {
            //Arrange
            NonconformProcessToCloseRequestDTO params = null;
            NonconformanceClosureController instance = new NonconformanceClosureController();
            boolean expResult = false;

            //Act
            boolean result = instance.nonconformanceCheckTaskIsComplete(params);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testNonconformanceCheckTaskIsComplete + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testNonconformanceCheckTaskIsComplete + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of nonconformanceCheckTaskIsComplete method, of class
     * NonconformanceClosureController.
     */
    //@Ignore
    @Test
    public void testNonconformanceCheckTaskIsComplete_EmptyRequest() {
        try {
            //Arrange
            NonconformProcessToCloseRequestDTO params = new NonconformProcessToCloseRequestDTO();
            NonconformanceClosureController instance = new NonconformanceClosureController();
            boolean expResult = false;

            //Act
            boolean result = instance.nonconformanceCheckTaskIsComplete(params);
            //resultValue = result.getMessage();

            //Assert
            assertEquals(expResult, result);
            System.out.println(testNonconformanceCheckTaskIsComplete + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testNonconformanceCheckTaskIsComplete + emptyRequest + testFailed + e);
        }
    }

}
