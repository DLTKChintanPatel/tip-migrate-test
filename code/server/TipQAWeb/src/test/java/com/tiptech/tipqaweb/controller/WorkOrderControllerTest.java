// LINT_TAG B8BE4FF773142E33F52C8EB068727BC673C267117210CD39952907B0FCF8C197
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsAndStatusRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsAndStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsResponseDTO;
import jakarta.servlet.http.HttpServletRequest;
import org.junit.AfterClass;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;
import org.junit.BeforeClass;
import org.junit.Test;
import org.junit.Ignore;
import org.springframework.mock.web.MockHttpServletRequest;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
@Ignore
public class WorkOrderControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetWorkOrderSerials_WorkOrderSerialsRequestDTO_HttpServletRequest = "testGetWorkOrderSerials_WorkOrderSerialsRequestDTO_HttpServletRequest";
    private final String testGetWorkOrderSerials_WorkOrderSerialsAndStatusRequestDTO_HttpServletRequest = "testGetWorkOrderSerials_WorkOrderSerialsAndStatusRequestDTO_HttpServletRequest";
    private final String testGetWorkOrderOperationsList = "testGetWorkOrderOperationsList";

    //private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public WorkOrderControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getWorkOrderSerials method, of class WorkOrderController.
     */
    @Ignore
    @Test
    public void testGetWorkOrderSerials_WorkOrderSerialsRequestDTO_HttpServletRequest_NullRequest() {
        try {
            //Arrange
            WorkOrderRequestDTO woSerialsReqDTO = null;
            HttpServletRequest request = null;
            WorkOrderController instance = new WorkOrderController();
            WorkOrderSerialsResponseDTO expResult = null;

            //Act
            WorkOrderSerialsResponseDTO result = instance.getWorkOrderSerials(woSerialsReqDTO, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetWorkOrderSerials_WorkOrderSerialsRequestDTO_HttpServletRequest + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetWorkOrderSerials_WorkOrderSerialsRequestDTO_HttpServletRequest + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getWorkOrderSerials method, of class WorkOrderController.
     */
    @Ignore
    @Test
    public void testGetWorkOrderSerials_WorkOrderSerialsRequestDTO_HttpServletRequest_EmptyRequest() {
        try {
            //Arrange
            WorkOrderRequestDTO woSerialsReqDTO = new WorkOrderRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            WorkOrderController instance = new WorkOrderController();

            //Act
            WorkOrderSerialsResponseDTO result = instance.getWorkOrderSerials(woSerialsReqDTO, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetWorkOrderSerials_WorkOrderSerialsRequestDTO_HttpServletRequest + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetWorkOrderSerials_WorkOrderSerialsRequestDTO_HttpServletRequest + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getWorkOrderSerials method, of class WorkOrderController.
     */
    @Ignore
    @Test
    public void testGetWorkOrderSerials_WorkOrderSerialsAndStatusRequestDTO_HttpServletRequest_NullRequest() {
        try {
            //Arrange
            WorkOrderSerialsAndStatusRequestDTO workOrderSerialsAndStatusRequestDTO = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            WorkOrderController instance = new WorkOrderController();
            WorkOrderSerialsAndStatusResponseDTO expResult = null;

            //Act
            WorkOrderSerialsAndStatusResponseDTO result = instance.getWorkOrderSerials(workOrderSerialsAndStatusRequestDTO, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetWorkOrderSerials_WorkOrderSerialsAndStatusRequestDTO_HttpServletRequest + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetWorkOrderSerials_WorkOrderSerialsAndStatusRequestDTO_HttpServletRequest + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getWorkOrderSerials method, of class WorkOrderController.
     */
    @Ignore
    @Test
    public void testGetWorkOrderSerials_WorkOrderSerialsAndStatusRequestDTO_HttpServletRequest_EmptyRequest() {
        try {
            //Arrange
            WorkOrderSerialsAndStatusRequestDTO workOrderSerialsAndStatusRequestDTO = new WorkOrderSerialsAndStatusRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            WorkOrderController instance = new WorkOrderController();

            //Act
            WorkOrderSerialsAndStatusResponseDTO result = instance.getWorkOrderSerials(workOrderSerialsAndStatusRequestDTO, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetWorkOrderSerials_WorkOrderSerialsAndStatusRequestDTO_HttpServletRequest + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetWorkOrderSerials_WorkOrderSerialsAndStatusRequestDTO_HttpServletRequest + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getWorkOrderOperationsList method, of class WorkOrderController.
     */
    @Ignore
    @Test
    public void testGetWorkOrderOperationsList_NullRequest() {
        try {
            //Arrange
            WorkOrderOperationRequestDTO request = null;
            WorkOrderController instance = new WorkOrderController();
            WorkOrderOperationsListResponseDTO expResult = null;

            //Act
            WorkOrderOperationsListResponseDTO result = instance.getWorkOrderOperationsList(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetWorkOrderOperationsList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetWorkOrderOperationsList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getWorkOrderOperationsList method, of class WorkOrderController.
     */
    @Ignore
    @Test
    public void testGetWorkOrderOperationsList_EmptyRequest() {
        try {
            //Arrange
            WorkOrderOperationRequestDTO request = new WorkOrderOperationRequestDTO();
            WorkOrderController instance = new WorkOrderController();

            //Act
            WorkOrderOperationsListResponseDTO result = instance.getWorkOrderOperationsList(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetWorkOrderOperationsList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetWorkOrderOperationsList + emptyRequest + testFailed + e);
        }
    }

}
