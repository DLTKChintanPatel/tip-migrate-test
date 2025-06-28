// LINT_TAG 68EAA78B07EE1ED417E128A5E9513F7EB300CEA17062E84218CE777D84B6910D
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.DateRequestDTO;
import com.tiptech.tipqaservices.dto.DateResponseDTO;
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
public class WorkDayControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetNextDateInRange = "testGetNextDateInRange";

//    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public WorkDayControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getNextDateInRange method, of class WorkDayController.
     */
    //@Ignore
    @Test
    public void testGetNextDateInRange() {
        try {
            //Arrange
            DateRequestDTO request = null;
            WorkDayController instance = new WorkDayController();
            DateResponseDTO expResult = null;

            //Act
            DateResponseDTO result = instance.getNextDateInRange(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNextDateInRange + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNextDateInRange + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getNextDateInRange method, of class WorkDayController.
     */
    //@Ignore
    @Test
    public void testGetNextDateInRange_EmptyRequest() {
        try {
            //Arrange
            DateRequestDTO request = new DateRequestDTO();
            WorkDayController instance = new WorkDayController();

            //Act
            DateResponseDTO result = instance.getNextDateInRange(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNextDateInRange + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNextDateInRange + emptyRequest + testFailed + e);
        }
    }

}
