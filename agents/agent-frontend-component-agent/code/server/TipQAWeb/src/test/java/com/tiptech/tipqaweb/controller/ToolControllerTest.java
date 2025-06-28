// LINT_TAG 513EE58D627ABB2C2A62EE7D911930ECAD6D5C2D25B58A6027C8348A24699B8F
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateRequestDTO;
import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateResponseDTO;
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
public class ToolControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testValidateToolNumberEntered = "testValidateToolNumberEntered";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public ToolControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of validateToolNumberEntered method, of class ToolController.
     */
    //@Ignore
    @Test
    public void testValidateToolNumberEntered() throws Exception {
        try {
            //Arrange
            ToolNumberEnteredValidateRequestDTO requestDTO = null;
            ToolController instance = new ToolController();
            ToolNumberEnteredValidateResponseDTO expResult = null;

            //Act
            ToolNumberEnteredValidateResponseDTO result = instance.validateToolNumberEntered(requestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidateToolNumberEntered + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateToolNumberEntered + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validateToolNumberEntered method, of class ToolController.
     */
    //@Ignore
    @Test
    public void testValidateToolNumberEntered_EmptyRequest() throws Exception {
        try {
            //Arrange
            ToolNumberEnteredValidateRequestDTO requestDTO = new ToolNumberEnteredValidateRequestDTO();
            ToolController instance = new ToolController();

            //Act
            ToolNumberEnteredValidateResponseDTO result = instance.validateToolNumberEntered(requestDTO);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidateToolNumberEntered + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateToolNumberEntered + emptyRequest + testFailed + e);
        }
    }
}
