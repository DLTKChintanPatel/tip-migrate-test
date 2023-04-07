// LINT_TAG 9C39B9319A3198FCFAD994B0923EC6ED4785DD05F0AFFCC4E1C986343F392E38
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.WOStatusRequestDTO;
import com.tiptech.tipqaservices.dto.WOStatusResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderHasRepairRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderHasRepairResponseDTO;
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
public class WOStatusControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "expects a value for the following";

    private final String testGetWOStatus = "testGetWOStatus";
    private final String testGetWOHasRepairOrder = "testGetWOHasRepairOrder";

//    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public WOStatusControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getWOStatus method, of class WOStatusController.
     */
    //@Ignore
    @Test
    public void testGetWOStatus_NullRequest() {
        try {
            //Arrange
            WOStatusRequestDTO request = null;
            WOStatusController instance = new WOStatusController();
            WOStatusResponseDTO expResult = null;

            //Act
            WOStatusResponseDTO result = instance.getWOStatus(request);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetWOStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetWOStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getWOStatus method, of class WOStatusController.
     */
    //@Ignore
    @Test
    public void testGetWOStatus_EmptyRequest() {
        try {
            //Arrange
            WOStatusRequestDTO request = new WOStatusRequestDTO();
            WOStatusController instance = new WOStatusController();

            //Act
            WOStatusResponseDTO result = instance.getWOStatus(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetWOStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetWOStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getWOHasRepairOrder method, of class WOStatusController.
     */
    //@Ignore
    @Test
    public void testGetWOHasRepairOrder_NullRequest() {
        try {
            //Arrange
            WorkOrderHasRepairRequestDTO request = null;
            WOStatusController instance = new WOStatusController();
            WorkOrderHasRepairResponseDTO expResult = null;

            //Act
            WorkOrderHasRepairResponseDTO result = instance.getWOHasRepairOrder(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetWOHasRepairOrder + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetWOHasRepairOrder + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getWOHasRepairOrder method, of class WOStatusController.
     */
    //@Ignore
    @Test
    public void testGetWOHasRepairOrder_EmptyRequest() {
        try {
            //Arrange
            WorkOrderHasRepairRequestDTO request = new WorkOrderHasRepairRequestDTO();
            WOStatusController instance = new WOStatusController();

            //Act
            WorkOrderHasRepairResponseDTO result = instance.getWOHasRepairOrder(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetWOHasRepairOrder + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetWOHasRepairOrder + emptyRequest + testFailed + e);
        }
    }

}
