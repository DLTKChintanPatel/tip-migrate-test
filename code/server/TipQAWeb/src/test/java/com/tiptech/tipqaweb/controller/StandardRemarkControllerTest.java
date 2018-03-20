package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.StandardRemarkRequestDTO;
import com.tiptech.tipqaservices.dto.StandardRemarkResponseDTO;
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
public class StandardRemarkControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testFindPersonOrApprGrp = "testFindPersonOrApprGrp";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public StandardRemarkControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of findPersonOrApprGrp method, of class StandardRemarkController.
     */
    //@Ignore
    @Test
    public void testFindPersonOrApprGrp_NullRequest() {
        try {
            //Arrange
            StandardRemarkRequestDTO request = null;
            StandardRemarkController instance = new StandardRemarkController();
            StandardRemarkResponseDTO expResult = null;

            //Act
            StandardRemarkResponseDTO result = instance.findPersonOrApprGrp(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testFindPersonOrApprGrp + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindPersonOrApprGrp + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of findPersonOrApprGrp method, of class StandardRemarkController.
     */
    //@Ignore
    @Test
    public void testFindPersonOrApprGrp_EmptyRequest() {
        try {
            //Arrange
            StandardRemarkRequestDTO request = new StandardRemarkRequestDTO();
            StandardRemarkController instance = new StandardRemarkController();

            //Act
            StandardRemarkResponseDTO result = instance.findPersonOrApprGrp(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testFindPersonOrApprGrp + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindPersonOrApprGrp + emptyRequest + testFailed + e);
        }
    }

}
