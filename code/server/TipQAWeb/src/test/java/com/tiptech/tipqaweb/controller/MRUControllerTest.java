// LINT_TAG 72602D896ED69C1A146C8978C904BF1B54CA1A4BB7FF3736C3EB9A07DF802A57
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.MRUResponseDTO;
import com.tiptech.tipqadatamodel.dto.SetMRURequestDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import org.junit.Ignore;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
@Ignore
public class MRUControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testSetMRUList = "testSetMRUList";
    private final String testGetMRUList = "testGetMRUList";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public MRUControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getMRUList method, of class MRUController.
     * 
     *  changed the getMRUList signature to empty, no DTO sent.
     */
    //@Ignore
    @Test
    public void testGetMRUList() {
        try {
            //Arrange
            MRUController instance = new MRUController();
            MRUResponseDTO expResult = null;

            //Act
            MRUResponseDTO result = instance.getMRUList();

            //Assert
            assertNotEquals(expResult, result);
            System.out.println(testGetMRUList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMRUList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getMRUList method, of class MRUController.
     */
    @Ignore
    @Test
    public void testGetMRUList_EmptyRequest() {
        try {
            //Arrange
            MRUController instance = new MRUController();

            //Act
            MRUResponseDTO result = instance.getMRUList();

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetMRUList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMRUList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of setMRUList method, of class MRUController.
     */
    //@Ignore
    @Test
    public void testSetMRUList() {
        try {
            //Arrange
            SetMRURequestDTO req = null;
            MRUController instance = new MRUController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.setMRUList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSetMRUList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetMRUList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of setMRUList method, of class MRUController.
     */
    //@Ignore
    @Test
    public void testSetMRUList_EmptyRequest() {
        try {
            //Arrange
            SetMRURequestDTO req = new SetMRURequestDTO();
            MRUController instance = new MRUController();

            //Act
            BaseDTO result = instance.setMRUList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSetMRUList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetMRUList + emptyRequest + testFailed + e);
        }
    }

}
