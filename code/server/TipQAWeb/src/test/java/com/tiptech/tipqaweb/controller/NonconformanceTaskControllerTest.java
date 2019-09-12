// LINT_TAG 78F2BBE96177FE8005ACAE979AEB557E8AFF0F35C1FB90336EF907142D56A69C
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanTemplatesDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskLoadRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskLoadResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskSaveResponseDTO;
import org.junit.AfterClass;
import org.junit.Assert;
import org.junit.BeforeClass;
import org.junit.Test;
import org.springframework.mock.web.MockHttpServletRequest;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
public class NonconformanceTaskControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testLoadNonconformanceTask = "testLoadNonconformanceTask";
    private final String testSaveNonconformanceTask = "testSaveNonconformanceTask";
    private final String testNonconformanceTaskCleanup = "testNonconformanceTaskCleanup";
    private final String testSaveNcTaskPlans = "testSaveNcTaskPlans";
    private final String testGetCaTaskPlanTemplate = "testGetCaTaskPlanTemplate";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public NonconformanceTaskControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of loadNonconformanceTask method, of class
     * NonconformanceTaskController.
     */
    //@Ignore
    @Test
    public void testLoadNonconformanceTask() {
        try {
            //Arrange
            NonconformanceTaskLoadRequestDTO request = null;
            NonconformanceTaskController instance = new NonconformanceTaskController();
            NonconformanceTaskLoadResponseDTO expResult = null;

            //Act
            NonconformanceTaskLoadResponseDTO result = instance.loadNonconformanceTask(request);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testLoadNonconformanceTask + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testLoadNonconformanceTask + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of loadNonconformanceTask method, of class
     * NonconformanceTaskController.
     */
    //@Ignore
    @Test
    public void testLoadNonconformanceTask_EmptyRequest() {
        try {
            //Arrange
            NonconformanceTaskLoadRequestDTO request = new NonconformanceTaskLoadRequestDTO();
            NonconformanceTaskController instance = new NonconformanceTaskController();

            //Act
            NonconformanceTaskLoadResponseDTO result = instance.loadNonconformanceTask(request);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testLoadNonconformanceTask + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testLoadNonconformanceTask + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNonconformanceTask method, of class
     * NonconformanceTaskController.
     */
    //@Ignore
    @Test
    public void testSaveNonconformanceTask() {
        try {
            //Arrange
            NonconformanceTaskSaveRequestDTO request = null;
            NonconformanceTaskController instance = new NonconformanceTaskController();
            NonconformanceTaskSaveResponseDTO expResult = null;

            //Act
            NonconformanceTaskSaveResponseDTO result = instance.saveNonconformanceTask(request);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testSaveNonconformanceTask + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSaveNonconformanceTask + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNonconformanceTask method, of class
     * NonconformanceTaskController.
     */
    //@Ignore
    @Test
    public void testSaveNonconformanceTask_EmptyRequest() {
        try {
            //Arrange
            NonconformanceTaskSaveRequestDTO request = new NonconformanceTaskSaveRequestDTO();
            NonconformanceTaskController instance = new NonconformanceTaskController();

            //Act
            NonconformanceTaskSaveResponseDTO result = instance.saveNonconformanceTask(request);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveNonconformanceTask + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSaveNonconformanceTask + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of nonconformanceTaskCleanup method, of class
     * NonconformanceTaskController.
     */
    //@Ignore
    @Test
    public void testNonconformanceTaskCleanup() {
        try {
            //Arrange
            NonconformanceTaskSaveRequestDTO aRequest = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            NonconformanceTaskController instance = new NonconformanceTaskController();
            NonconformanceTaskSaveResponseDTO expResult = null;

            //Act
            NonconformanceTaskSaveResponseDTO result = instance.nonconformanceTaskCleanup(aRequest, request);
            
            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testNonconformanceTaskCleanup + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testNonconformanceTaskCleanup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of nonconformanceTaskCleanup method, of class
     * NonconformanceTaskController.
     */
    //@Ignore
    @Test
    public void testNonconformanceTaskCleanup_EmptyRequest() {
        try {
            //Arrange
            NonconformanceTaskSaveRequestDTO aRequest = new NonconformanceTaskSaveRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            NonconformanceTaskController instance = new NonconformanceTaskController();

            //Act
            NonconformanceTaskSaveResponseDTO result = instance.nonconformanceTaskCleanup(aRequest, request);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testNonconformanceTaskCleanup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testNonconformanceTaskCleanup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNcTaskPlans method, of class NonconformanceTaskController.
     */
    //@Ignore
    @Test
    public void testSaveNcTaskPlans() {
        try {
            //Arrange
            NcTaskPlanUpdateDTO request = null;
            NonconformanceTaskController instance = new NonconformanceTaskController();
            NcTaskPlanListDTO expResult = null;

            //Act
            NcTaskPlanListDTO result = instance.saveNcTaskPlans(request);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testSaveNcTaskPlans + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSaveNcTaskPlans + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNcTaskPlans method, of class NonconformanceTaskController.
     */
    //@Ignore
    @Test
    public void testSaveNcTaskPlans_EmptyRequest() {
        try {
            //Arrange
            NcTaskPlanUpdateDTO request = new NcTaskPlanUpdateDTO();
            NonconformanceTaskController instance = new NonconformanceTaskController();

            //Act
            NcTaskPlanListDTO result = instance.saveNcTaskPlans(request);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveNcTaskPlans + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSaveNcTaskPlans + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCaTaskPlanTemplate method, of class
     * NonconformanceTaskController.
     */
    //@Ignore
    @Test
    public void testGetCaTaskPlanTemplate() {
        try {
            //Arrange
            NcBaseDTO req = null;
            NonconformanceTaskController instance = new NonconformanceTaskController();
            NcTaskPlanTemplatesDTO expResult = null;

            //Act
            NcTaskPlanTemplatesDTO result = instance.getNcTaskPlanTemplate(req);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testGetCaTaskPlanTemplate + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testGetCaTaskPlanTemplate + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getCaTaskPlanTemplate method, of class
     * NonconformanceTaskController.
     */
    //@Ignore
    @Test
    public void testGetCaTaskPlanTemplate_EmptyRequest() {
        try {
            //Arrange
            NcBaseDTO req = new NcBaseDTO();
            NonconformanceTaskController instance = new NonconformanceTaskController();

            //Act
            NcTaskPlanTemplatesDTO result = instance.getNcTaskPlanTemplate(req);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCaTaskPlanTemplate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testGetCaTaskPlanTemplate + emptyRequest + testFailed + e);
        }
    }

}
