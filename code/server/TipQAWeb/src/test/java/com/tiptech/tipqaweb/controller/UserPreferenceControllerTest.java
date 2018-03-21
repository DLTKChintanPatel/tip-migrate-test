package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.UserPreferenceRequestDTO;
import com.tiptech.tipqaservices.dto.UserPreferenceResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;
import static org.junit.Assert.*;
import org.junit.Ignore;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
@Ignore
public class UserPreferenceControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";
    
    private final String testGetUserPreferences = "testGetUserPreferences";
    private final String testSetUserPreferences = "testSetUserPreferences";
    
    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";
    
    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>
    
    public UserPreferenceControllerTest() {
    }
    
    @BeforeClass
    public static void setUpClass() {
    }
    
    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getUserPreferences method, of class UserPreferenceController.
     */
    @Ignore
    @Test
    public void testGetUserPreferences_NullRequest() {
        try {
            //Arrange
            UserPreferenceRequestDTO req = null;
        UserPreferenceController instance = new UserPreferenceController();
        UserPreferenceResponseDTO expResult = null;

            //Act
            UserPreferenceResponseDTO result = instance.getUserPreferences(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetUserPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetUserPreferences + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getUserPreferences method, of class UserPreferenceController.
     */
    @Ignore
    @Test
    public void testGetUserPreferences_EmptyRequest() {
        try {
            //Arrange
            UserPreferenceRequestDTO req = new UserPreferenceRequestDTO();
        UserPreferenceController instance = new UserPreferenceController();

            //Act
            UserPreferenceResponseDTO result = instance.getUserPreferences(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetUserPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetUserPreferences + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of setUserPreferences method, of class UserPreferenceController.
     */
    @Ignore
    @Test
    public void testSetUserPreferences_NullRequest() {
        try {
            //Arrange
            UserPreferenceRequestDTO req = null;
        UserPreferenceController instance = new UserPreferenceController();
        UserPreferenceResponseDTO expResult = null;

            //Act
            UserPreferenceResponseDTO result = instance.setUserPreferences(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSetUserPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetUserPreferences + emptyRequest + testFailed + e);
        }
    }
    
    /**
     * Test of setUserPreferences method, of class UserPreferenceController.
     */
    @Ignore
    @Test
    public void testSetUserPreferences_EmptyRequest() {
        try {
            //Arrange
            UserPreferenceRequestDTO req = new UserPreferenceRequestDTO();
        UserPreferenceController instance = new UserPreferenceController();

            //Act
            UserPreferenceResponseDTO result = instance.setUserPreferences(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSetUserPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetUserPreferences + emptyRequest + testFailed + e);
        }
    }
    
}
