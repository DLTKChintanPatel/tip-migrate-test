// LINT_TAG F2913D5BBB9E10C9E46797B1962208868D9728E04131B4261174CEDD017E2592
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.OperationCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeResponseDTO;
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
//@Ignore
@Ignore
public class OperationCodeControllerTest {
    
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetOperationCode = "testGetOperationCode";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    
    public OperationCodeControllerTest() {
    }
    
    @BeforeClass
    public static void setUpClass() {
    }
    
    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getOperationCode method, of class OperationCodeController.
     */
    //@Ignore
    @Test
    public void testGetOperationCode() {
        try {
            //Arrange
            OperationCodeRequestDTO request = null;
            OperationCodeController instance = new OperationCodeController();
            OperationCodeResponseDTO expResult = null;

            //Act
            OperationCodeResponseDTO result = instance.getOperationCode(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetOperationCode + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetOperationCode + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getOperationCode method, of class OperationCodeController.
     */
    //@Ignore
    @Test
    public void testGetOperationCode_EmptyRequest() {
        try {
            //Arrange
            OperationCodeRequestDTO request = new OperationCodeRequestDTO();
            OperationCodeController instance = new OperationCodeController();

            //Act
            OperationCodeResponseDTO result = instance.getOperationCode(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetOperationCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetOperationCode + emptyRequest + testFailed + e);
        }
    }
    
}
