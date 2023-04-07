// LINT_TAG EB790E2AC131654BABFB0130814E0B7C1D9453C5C5467681DD80F7BA09740F
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.PartChangeRequestDTO;
import com.tiptech.tipqaservices.dto.PartChangeResponseDTO;
import com.tiptech.tipqaservices.dto.PartReplacementPartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.PartReplacementPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.PartReplacementSnParameterRequestDTO;
import com.tiptech.tipqaservices.dto.PartReplacementSnParameterResponseDTO;
import com.tiptech.tipqaservices.dto.UpdatePartChangeRequestDTO;
import com.tiptech.tipqaservices.dto.UpdatePartChangeResponseDTO;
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
public class PartReplacementControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testValidateSnPrameter = "testValidateSnPrameter";
    private final String testValidateUlSn = "testValidateUlSn";
    private final String testValidateLlSn = "testValidateLlSn";
    private final String testGetRecord = "testGetRecord";
    private final String testUpdateRecord = "testUpdateRecord";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public PartReplacementControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of validateSnPrameter method, of class PartReplacementController.
     */
    //@Ignore
    @Test
    public void testValidateSnPrameter() throws Exception {
        try {
            //Arrange
            PartReplacementSnParameterRequestDTO requestDTO = null;
            PartReplacementController instance = new PartReplacementController();
            PartReplacementSnParameterResponseDTO expResult = null;

            //Act
            PartReplacementSnParameterResponseDTO result = instance.validateSnPrameter(requestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidateSnPrameter + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateSnPrameter + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validateSnPrameter method, of class PartReplacementController.
     */
    //@Ignore
    @Test
    public void testValidateSnPrameter_EmptyRequest() throws Exception {
        try {
            //Arrange
            PartReplacementSnParameterRequestDTO requestDTO = new PartReplacementSnParameterRequestDTO();
            PartReplacementController instance = new PartReplacementController();

            //Act
            PartReplacementSnParameterResponseDTO result = instance.validateSnPrameter(requestDTO);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidateSnPrameter + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateSnPrameter + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validateUlSn method, of class PartReplacementController.
     */
    //@Ignore
    @Test
    public void testValidateUlSn() throws Exception {
        try {
            //Arrange
            PartReplacementPartNumberRequestDTO requestDTO = null;
            PartReplacementController instance = new PartReplacementController();
            PartReplacementPartNumberResponseDTO expResult = null;

            //Act
            PartReplacementPartNumberResponseDTO result = instance.validateUlSn(requestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidateUlSn + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateUlSn + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validateUlSn method, of class PartReplacementController.
     */
    //@Ignore
    @Test
    public void testValidateUlSn_EmptyRequest() throws Exception {
        try {
            //Arrange
            PartReplacementPartNumberRequestDTO requestDTO = new PartReplacementPartNumberRequestDTO();
            PartReplacementController instance = new PartReplacementController();

            //Act
            PartReplacementPartNumberResponseDTO result = instance.validateUlSn(requestDTO);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidateUlSn + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateUlSn + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validateLlSn method, of class PartReplacementController.
     */
    //@Ignore
    @Test
    public void testValidateLlSn() throws Exception {
        try {
            //Arrange
            PartReplacementPartNumberRequestDTO requestDTO = null;
            PartReplacementController instance = new PartReplacementController();
            PartReplacementPartNumberResponseDTO expResult = null;

            //Act
            PartReplacementPartNumberResponseDTO result = instance.validateLlSn(requestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidateLlSn + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateLlSn + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validateLlSn method, of class PartReplacementController.
     */
    //@Ignore
    @Test
    public void testValidateLlSn_EmptyRequest() throws Exception {
        try {
            //Arrange
            PartReplacementPartNumberRequestDTO requestDTO = new PartReplacementPartNumberRequestDTO();
            PartReplacementController instance = new PartReplacementController();

            //Act
            PartReplacementPartNumberResponseDTO result = instance.validateLlSn(requestDTO);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidateLlSn + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateLlSn + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getRecord method, of class PartReplacementController.
     */
    //@Ignore
    @Test
    public void testGetRecord() throws Exception {
        try {
            //Arrange
            PartChangeRequestDTO requestDTO = null;
            PartReplacementController instance = new PartReplacementController();
            PartChangeResponseDTO expResult = null;

            //Act
            PartChangeResponseDTO result = instance.getRecord(requestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetRecord + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetRecord + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getRecord method, of class PartReplacementController.
     */
    //@Ignore
    @Test
    public void testGetRecord_EmptyRequest() throws Exception {
        try {
            //Arrange
            PartChangeRequestDTO requestDTO = new PartChangeRequestDTO();
            PartReplacementController instance = new PartReplacementController();

            //Act
            PartChangeResponseDTO result = instance.getRecord(requestDTO);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateRecord method, of class PartReplacementController.
     */
    //@Ignore
    @Test
    public void testUpdateRecord() throws Exception {
        try {
            //Arrange
            UpdatePartChangeRequestDTO requestDTO = null;
            PartReplacementController instance = new PartReplacementController();
            UpdatePartChangeResponseDTO expResult = null;

            //Act
            UpdatePartChangeResponseDTO result = instance.updateRecord(requestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateRecord + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateRecord + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateRecord method, of class PartReplacementController.
     */
    //@Ignore
    @Test
    public void testUpdateRecord_EmptyRequest() throws Exception {
        try {
            //Arrange
            UpdatePartChangeRequestDTO requestDTO = new UpdatePartChangeRequestDTO();
            PartReplacementController instance = new PartReplacementController();

            //Act
            UpdatePartChangeResponseDTO result = instance.updateRecord(requestDTO);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateRecord + emptyRequest + testFailed + e);
        }
    }

}
