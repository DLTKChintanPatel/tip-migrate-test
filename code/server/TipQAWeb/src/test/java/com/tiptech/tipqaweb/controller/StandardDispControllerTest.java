package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.StandardDispRequestDTO;
import com.tiptech.tipqaservices.dto.StandardDispResponseDTO;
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
public class StandardDispControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetStandardDisp = "testGetStandardDisp";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public StandardDispControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getStandardDisp method, of class StandardDispController.
     */
    //@Ignore
    @Test
    public void testGetStandardDisp_NullRequest() {
        try {
            //Arrange
            StandardDispRequestDTO request = null;
            StandardDispController instance = new StandardDispController();
            StandardDispResponseDTO expResult = null;

            //Act
            StandardDispResponseDTO result = instance.getStandardDisp(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetStandardDisp + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetStandardDisp + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getStandardDisp method, of class StandardDispController.
     */
    //@Ignore
    @Test
    public void testGetStandardDisp_EmptyRequest() {
        try {
            //Arrange
            StandardDispRequestDTO request = new StandardDispRequestDTO();
            StandardDispController instance = new StandardDispController();

            //Act
            StandardDispResponseDTO result = instance.getStandardDisp(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetStandardDisp + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetStandardDisp + emptyRequest + testFailed + e);
        }
    }

}
