package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.MRURequestDTO;
import com.tiptech.tipqadatamodel.dto.MRUResponseDTO;
import com.tiptech.tipqadatamodel.dto.SetMRURequestDTO;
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
public class MRUControllerTest {
    
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testSetMRUList = "testSetMRUList";
    private final String testGetMRUList = "testGetMRUList";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    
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
     */
    //@Ignore
    @Test
    public void testGetMRUList_NullRequest() {
        try {
            //Arrange
            MRURequestDTO req = null;
        MRUController instance = new MRUController();
        MRUResponseDTO expResult = null;
            
            //Act
            MRUResponseDTO result = instance.getMRUList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetMRUList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMRUList + emptyRequest + testFailed + e);
        }
    }
    
    /**
     * Test of getMRUList method, of class MRUController.
     */
    //@Ignore
    @Test
    public void testGetMRUList_EmptyRequest() {
        try {
            //Arrange
            MRURequestDTO req = new MRURequestDTO();
        MRUController instance = new MRUController();
            
            //Act
            MRUResponseDTO result = instance.getMRUList(req);
            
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
    @Ignore
    @Test
    public void testSetMRUList_NullRequest() {
        try {
            //Arrange
            SetMRURequestDTO req = null;
        MRUController instance = new MRUController();
        BaseDTO expResult = null;
            
            //Act
            BaseDTO result = instance.setMRUList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSetMRUList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetMRUList + emptyRequest + testFailed + e);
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
