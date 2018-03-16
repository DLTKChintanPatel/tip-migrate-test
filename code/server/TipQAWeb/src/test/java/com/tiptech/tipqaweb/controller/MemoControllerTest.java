package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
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
public class MemoControllerTest {
    
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testReceivingCorrectiveAction = "testReceivingCorrectiveAction";
    private final String testGetMemoAudit = "testGetMemoAudit";
    private final String testGetMemoText = "testGetMemoText";
    private final String testGetMemoHistText = "testGetMemoHistText";
    
    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    
    public MemoControllerTest() {
    }
    
    @BeforeClass
    public static void setUpClass() {
    }
    
    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of receivingCorrectiveAction method, of class MemoController.
     */
    //@Ignore
    @Test
    public void testReceivingCorrectiveAction_NullRequest() {
        try {
            //Arrange
            MemoRequestDTO req = null;
            MemoController instance = new MemoController();
            MemoResponseDTO expResult = null;

            //Act
            MemoResponseDTO result = instance.receivingCorrectiveAction(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testReceivingCorrectiveAction + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReceivingCorrectiveAction + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of receivingCorrectiveAction method, of class MemoController.
     */
    //@Ignore
    @Test
    public void testReceivingCorrectiveAction_EmptyRequest() {
        try {
            //Arrange
            MemoRequestDTO req = new MemoRequestDTO();
        MemoController instance = new MemoController();
            
            //Act
            MemoResponseDTO result = instance.receivingCorrectiveAction(req);
            resultValue = result.getMessage();
            
            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReceivingCorrectiveAction + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReceivingCorrectiveAction + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getMemoAudit method, of class MemoController.
     */
    //@Ignore
    @Test
    public void testGetMemoAudit_NullRequest() {
        try {
            //Arrange
            MemoRequestDTO req = null;
        MemoController instance = new MemoController();
        MemoResponseDTO expResult = null;
            
            //Act
            MemoResponseDTO result = instance.getMemoAudit(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetMemoAudit + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMemoAudit + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getMemoAudit method, of class MemoController.
     */
    //@Ignore
    @Test
    public void testGetMemoAudit_EmptyRequest() {
        try {
            //Arrange
            MemoRequestDTO req = new MemoRequestDTO();
        MemoController instance = new MemoController();
            
            //Act
            MemoResponseDTO result = instance.getMemoAudit(req);
            resultValue = result.getMessage();
            
            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetMemoAudit + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMemoAudit + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getMemoText method, of class MemoController.
     */
    //@Ignore
    @Test
    public void testGetMemoText_NullRequest() {
        try {
            //Arrange
            MemoRequestDTO req = null;
            MemoController instance = new MemoController();
            MemoResponseDTO expResult = null;

            //Act
            MemoResponseDTO result = instance.getMemoText(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetMemoText + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMemoText + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getMemoText method, of class MemoController.
     */
    //@Ignore
    @Test
    public void testGetMemoText_EmptyRequest() {
        try {
            //Arrange
            MemoRequestDTO req = new MemoRequestDTO();
        MemoController instance = new MemoController();
            
            //Act
            MemoResponseDTO result = instance.getMemoText(req);
            resultValue = result.getMessage();
            
            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetMemoText + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMemoText + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getMemoHistText method, of class MemoController.
     */
    //@Ignore
    @Test
    public void testGetMemoHistText_NullRequest() {
        try {
            //Arrange
            MemoRequestDTO request = null;
        MemoController instance = new MemoController();
        MemoResponseDTO expResult = null;
            
            //Act
            MemoResponseDTO result = instance.getMemoHistText(request);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetMemoHistText + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMemoHistText + emptyRequest + testFailed + e);
        }
    }
    
    /**
     * Test of getMemoHistText method, of class MemoController.
     */
    //@Ignore
    @Test
    public void testGetMemoHistText_EmptyRequest() {
        try {
            //Arrange
            MemoRequestDTO request = new MemoRequestDTO();
        MemoController instance = new MemoController();
            
            //Act
            MemoResponseDTO result = instance.getMemoHistText(request);
            resultValue = result.getMessage();
            
            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetMemoHistText + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMemoHistText + emptyRequest + testFailed + e);
        }
    }
    
}
