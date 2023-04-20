// LINT_TAG 89EBADDA6E3268695AB4F569619AE84AB3A7D831D11BBFFDFFCD386DDAA94A23
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.RecordLockingRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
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
public class RecordLockingControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testLockRecord = "testLockRecord";
    private final String testUnLockRecord = "testUnLockRecord";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public RecordLockingControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of lockRecord method, of class RecordLockingController.
     */
    //@Ignore
    @Test
    public void testLockRecord() {
        try {
            //Arrange
            RecordLockingRequestDTO req = null;
            RecordLockingController instance = new RecordLockingController();
            RecordLockingResponseDTO expResult = null;

            //Act
            RecordLockingResponseDTO result = instance.lockRecord(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testLockRecord + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLockRecord + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of lockRecord method, of class RecordLockingController.
     */
    //@Ignore
    @Test
    public void testLockRecord_EmptyRequest() {
        try {
            //Arrange
            RecordLockingRequestDTO req = new RecordLockingRequestDTO();
            RecordLockingController instance = new RecordLockingController();

            //Act
            RecordLockingResponseDTO result = instance.lockRecord(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testLockRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLockRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of unLockRecord method, of class RecordLockingController.
     */
    //@Ignore
    @Test
    public void testUnLockRecord() {
        try {
            //Arrange
            RecordLockingRequestDTO req = null;
            RecordLockingController instance = new RecordLockingController();
            RecordLockingResponseDTO expResult = null;

            //Act
            RecordLockingResponseDTO result = instance.unLockRecord(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUnLockRecord + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnLockRecord + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of unLockRecord method, of class RecordLockingController.
     */
    //@Ignore
    @Test
    public void testUnLockRecord_EmptyRequest() {
        try {
            //Arrange
            RecordLockingRequestDTO req = new RecordLockingRequestDTO();
            RecordLockingController instance = new RecordLockingController();

            //Act
            RecordLockingResponseDTO result = instance.unLockRecord(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUnLockRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnLockRecord + emptyRequest + testFailed + e);
        }
    }

}
