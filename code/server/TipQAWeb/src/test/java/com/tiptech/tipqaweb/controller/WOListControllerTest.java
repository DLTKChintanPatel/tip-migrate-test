// LINT_TAG 3BAA7C2185E67C01B341351DE0D8A02872AFEFA3BEE0B2ACCAE4FEC696111AD3
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.SFSWorkListQueryRequestDTO;
import com.tiptech.tipqaservices.dto.SFSWorkListQueryResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.fail;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
public class WOListControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testWorklistquery = "testWorklistquery";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public WOListControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of worklistquery method, of class WOListController.
     */
    //@Ignore
    @Test
    public void testWorklistquery_NullRequest() {
        try {
            //Arrange
            SFSWorkListQueryRequestDTO request = null;
            WOListController instance = new WOListController();
            SFSWorkListQueryResponseDTO expResult = null;

            //Act
            SFSWorkListQueryResponseDTO result = instance.worklistquery(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testWorklistquery + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testWorklistquery + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of worklistquery method, of class WOListController.
     */
    //@Ignore
    @Test
    public void testWorklistquery_EmptyRequest() {
        try {
            //Arrange
            SFSWorkListQueryRequestDTO request = new SFSWorkListQueryRequestDTO();
            WOListController instance = new WOListController();

            //Act
            SFSWorkListQueryResponseDTO result = instance.worklistquery(request);
            //resultValue = result.getMessage();

            //Assert
            assertNotNull(result);
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testWorklistquery + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testWorklistquery + emptyRequest + testFailed + e);
        }
    }
}
