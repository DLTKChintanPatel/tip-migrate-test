// LINT_TAG 1062E8AD935BE12188BFBD8773757FD24AF64FFC783766B010E13A249E576584
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.TestInspectListRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectListResponseDTO;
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
public class TestInspectListControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testTestInspectList = "testTestInspectList";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public TestInspectListControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of testInspectList method, of class TestInspectListController.
     */
    //@Ignore
    @Test
    public void testTestInspectList() {
        try {
            //Arrange
            TestInspectListRequestDTO req = null;
            TestInspectListController instance = new TestInspectListController();
            TestInspectListResponseDTO expResult = null;

            //Act
            TestInspectListResponseDTO result = instance.testInspectList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testTestInspectList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testTestInspectList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of testInspectList method, of class TestInspectListController.
     */
    //@Ignore
    @Test
    public void testTestInspectList_EmptyRequest() {
        try {
            //Arrange
            TestInspectListRequestDTO req = new TestInspectListRequestDTO();
            TestInspectListController instance = new TestInspectListController();

            //Act
            TestInspectListResponseDTO result = instance.testInspectList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testTestInspectList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testTestInspectList + emptyRequest + testFailed + e);
        }
    }

}
