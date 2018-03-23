package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.TestInspectValidationRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectValidationResponseDTO;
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
public class TestInspectionValidateControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testTestInspectList = "testTestInspectList";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public TestInspectionValidateControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of testInspectList method, of class
     * TestInspectionValidateController.
     */
    //@Ignore
    @Test
    public void testTestInspectList_NullRequest() {
        try {
            //Arrange
            TestInspectValidationRequestDTO request = null;
            TestInspectionValidateController instance = new TestInspectionValidateController();
            TestInspectValidationResponseDTO expResult = null;

            //Act
            TestInspectValidationResponseDTO result = instance.testInspectList(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testTestInspectList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testTestInspectList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of testInspectList method, of class
     * TestInspectionValidateController.
     */
    //@Ignore
    @Test
    public void testTestInspectList_EmptyRequest() {
        try {
            //Arrange
            TestInspectValidationRequestDTO request = new TestInspectValidationRequestDTO();
            TestInspectionValidateController instance = new TestInspectionValidateController();

            //Act
            TestInspectValidationResponseDTO result = instance.testInspectList(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testTestInspectList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testTestInspectList + emptyRequest + testFailed + e);
        }
    }
}
