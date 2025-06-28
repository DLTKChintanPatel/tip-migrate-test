// LINT_TAG 9C4B8D3FC95ACCE6B31F41A16F62C8F0527FD145EBD04046950E8BC58C0B253B
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationDetailResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationDuplicateCheckRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationSaveResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import org.junit.Ignore;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
@Ignore
public class SupplierCommunicationControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "expects a value for";

    private final String testGetLetterSetupList = "testGetLetterSetupList";
    private final String testSaveLetterSetup = "testSaveLetterSetup";
    private final String testDeleteLetterSetup = "testDeleteLetterSetup";
    private final String testGetLetterSetupDetails = "testGetLetterSetupDetails";
    private final String testCheckForDuplicateLetterType = "testCheckForDuplicateLetterType";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public SupplierCommunicationControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getLetterSetupList method, of class
     * SupplierCommunicationController.
     */
    //@Ignore
    @Test
    public void testGetLetterSetupList() {
        try {
            //Arrange
            BaseRequestDTO request = null;
            SupplierCommunicationController instance = new SupplierCommunicationController();
            SupplierCommunicationResponseDTO expResult = null;

            //Act
            SupplierCommunicationResponseDTO result = instance.getLetterSetupList(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetLetterSetupList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLetterSetupList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getLetterSetupList method, of class
     * SupplierCommunicationController.
     */
    //@Ignore
    @Test
    public void testGetLetterSetupList_EmptyRequest() {
        try {
            //Arrange
            BaseRequestDTO request = new BaseRequestDTO();
            SupplierCommunicationController instance = new SupplierCommunicationController();

            //Act
            SupplierCommunicationResponseDTO result = instance.getLetterSetupList(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetLetterSetupList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLetterSetupList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveLetterSetup method, of class SupplierCommunicationController.
     */
    //@Ignore
    @Test
    public void testSaveLetterSetup() {
        try {
            //Arrange
            SupplierCommunicationSaveRequestDTO request = null;
            SupplierCommunicationController instance = new SupplierCommunicationController();
            SupplierCommunicationSaveResponseDTO expResult = null;

            //Act
            SupplierCommunicationSaveResponseDTO result = instance.saveLetterSetup(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveLetterSetup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveLetterSetup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveLetterSetup method, of class SupplierCommunicationController.
     */
    @Ignore
    @Test
    public void testSaveLetterSetup_EmptyRequest() {
        try {
            //Arrange
            SupplierCommunicationSaveRequestDTO request = new SupplierCommunicationSaveRequestDTO();
            SupplierCommunicationController instance = new SupplierCommunicationController();

            //Act
            SupplierCommunicationSaveResponseDTO result = instance.saveLetterSetup(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveLetterSetup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveLetterSetup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteLetterSetup method, of class
     * SupplierCommunicationController.
     */
    //@Ignore
    @Test
    public void testDeleteLetterSetup() {
        try {
            //Arrange
            SupplierCommunicationSaveRequestDTO request = null;
            SupplierCommunicationController instance = new SupplierCommunicationController();
            SupplierCommunicationSaveResponseDTO expResult = null;

            //Act
            SupplierCommunicationSaveResponseDTO result = instance.deleteLetterSetup(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteLetterSetup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteLetterSetup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteLetterSetup method, of class
     * SupplierCommunicationController.
     */
    @Ignore
    @Test
    public void testDeleteLetterSetup_EmptyRequest() {
        try {
            //Arrange
            SupplierCommunicationSaveRequestDTO request = new SupplierCommunicationSaveRequestDTO();
            SupplierCommunicationController instance = new SupplierCommunicationController();

            //Act
            SupplierCommunicationSaveResponseDTO result = instance.deleteLetterSetup(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteLetterSetup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteLetterSetup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getLetterSetupDetails method, of class
     * SupplierCommunicationController.
     */
    //@Ignore
    @Test
    public void testGetLetterSetupDetails() {
        try {
            //Arrange
            SupplierCommunicationDetailRequestDTO request = null;
            SupplierCommunicationController instance = new SupplierCommunicationController();
            SupplierCommunicationDetailResponseDTO expResult = null;

            //Act
            SupplierCommunicationDetailResponseDTO result = instance.getLetterSetupDetails(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetLetterSetupDetails + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLetterSetupDetails + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getLetterSetupDetails method, of class
     * SupplierCommunicationController.
     */
    //@Ignore
    @Test
    public void testGetLetterSetupDetails_EmptyRequest() {
        try {
            //Arrange
            SupplierCommunicationDetailRequestDTO request = new SupplierCommunicationDetailRequestDTO();
            SupplierCommunicationController instance = new SupplierCommunicationController();

            //Act
            SupplierCommunicationDetailResponseDTO result = instance.getLetterSetupDetails(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetLetterSetupDetails + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLetterSetupDetails + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of checkForDuplicateLetterType method, of class
     * SupplierCommunicationController.
     */
    //@Ignore
    @Test
    public void testCheckForDuplicateLetterType() {
        try {
            //Arrange
            SupplierCommunicationDuplicateCheckRequestDTO request = null;
            SupplierCommunicationController instance = new SupplierCommunicationController();
            SupplierCommunicationSaveResponseDTO expResult = null;

            //Act
            SupplierCommunicationSaveResponseDTO result = instance.checkForDuplicateLetterType(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCheckForDuplicateLetterType + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCheckForDuplicateLetterType + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of checkForDuplicateLetterType method, of class
     * SupplierCommunicationController.
     */
    //@Ignore
    @Test
    public void testCheckForDuplicateLetterType_EmptyRequest() {
        try {
            //Arrange
            SupplierCommunicationDuplicateCheckRequestDTO request = new SupplierCommunicationDuplicateCheckRequestDTO();
            SupplierCommunicationController instance = new SupplierCommunicationController();

            //Act
            SupplierCommunicationSaveResponseDTO result = instance.checkForDuplicateLetterType(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCheckForDuplicateLetterType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCheckForDuplicateLetterType + emptyRequest + testFailed + e);
        }
    }

}
