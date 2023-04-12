// LINT_TAG 8C8045353BF56031D1923144A8FE67552DCFF402B4AA0AF1060E7A4EBFF303A0
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.FindPersonOrApprGrpRequestDTO;
import com.tiptech.tipqaservices.dto.FindPersonOrApprGrpResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Ignore;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
@Ignore
public class FindPersonOrApprGrpControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testFindPersonOrApprGrp = "testFindPersonOrApprGrp";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public FindPersonOrApprGrpControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of findPersonOrApprGrp method, of class
     * FindPersonOrApprGrpController.
     */
    //@Ignore
    @Test
    public void testFindPersonOrApprGrp() {
        try {
            //Arrange
            FindPersonOrApprGrpRequestDTO request = null;
            FindPersonOrApprGrpController instance = new FindPersonOrApprGrpController();
            FindPersonOrApprGrpResponseDTO expResult = null;

            //Act
            FindPersonOrApprGrpResponseDTO result = instance.findPersonOrApprGrp(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testFindPersonOrApprGrp + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindPersonOrApprGrp + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of findPersonOrApprGrp method, of class
     * FindPersonOrApprGrpController.
     */
    //@Ignore
    @Test
    public void testFindPersonOrApprGrp_EmptyRequest() {
        try {
            //Arrange
            FindPersonOrApprGrpRequestDTO request = new FindPersonOrApprGrpRequestDTO();
            FindPersonOrApprGrpController instance = new FindPersonOrApprGrpController();

            //Act
            FindPersonOrApprGrpResponseDTO result = instance.findPersonOrApprGrp(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testFindPersonOrApprGrp + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindPersonOrApprGrp + emptyRequest + testFailed + e);
        }
    }

}
