package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.UserSettingsRequestDTO;
import com.tiptech.tipqaservices.dto.UserSettingsResponseDTO;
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
public class UserSettingsControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetUserPreferences = "testGetUserPreferences";
    private final String testSetUserPreferences = "testSetUserPreferences";
    private final String testGetSessionVars = "testGetSessionVars";
    private final String testSetSessionVars = "testSetSessionVars";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public UserSettingsControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getUserPreferences method, of class UserSettingsController.
     */
    //@Ignore
    @Test
    public void testGetUserPreferences_NullRequest() {
        try {
            //Arrange
            UserSettingsRequestDTO req = null;
            UserSettingsController instance = new UserSettingsController();
            UserSettingsResponseDTO expResult = null;

            //Act
            UserSettingsResponseDTO result = instance.getUserPreferences(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetUserPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetUserPreferences + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getUserPreferences method, of class UserSettingsController.
     */
    //@Ignore
    @Test
    public void testGetUserPreferences_EmptyRequest() {
        try {
            //Arrange
            UserSettingsRequestDTO req = new UserSettingsRequestDTO();
            UserSettingsController instance = new UserSettingsController();

            //Act
            UserSettingsResponseDTO result = instance.getUserPreferences(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetUserPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetUserPreferences + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of setUserPreferences method, of class UserSettingsController.
     */
    //@Ignore
    @Test
    public void testSetUserPreferences_NullRequest() {
        try {
            //Arrange
            UserSettingsRequestDTO req = null;
            UserSettingsController instance = new UserSettingsController();
            UserSettingsResponseDTO expResult = null;

            //Act
            UserSettingsResponseDTO result = instance.setUserPreferences(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSetUserPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetUserPreferences + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of setUserPreferences method, of class UserSettingsController.
     */
    //@Ignore
    @Test
    public void testSetUserPreferences_EmptyRequest() {
        try {
            //Arrange
            UserSettingsRequestDTO req = new UserSettingsRequestDTO();
            UserSettingsController instance = new UserSettingsController();

            //Act
            UserSettingsResponseDTO result = instance.setUserPreferences(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSetUserPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetUserPreferences + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSessionVars method, of class UserSettingsController.
     */
    //@Ignore
    @Test
    public void testGetSessionVars_NullRequest() {
        try {
            //Arrange
            UserSettingsRequestDTO req = null;
            UserSettingsController instance = new UserSettingsController();
            UserSettingsResponseDTO expResult = null;

            //Act
            UserSettingsResponseDTO result = instance.getSessionVars(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSessionVars + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSessionVars + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSessionVars method, of class UserSettingsController.
     */
    //@Ignore
    @Test
    public void testGetSessionVars_EmptyRequest() {
        try {
            //Arrange
            UserSettingsRequestDTO req = new UserSettingsRequestDTO();
            UserSettingsController instance = new UserSettingsController();

            //Act
            UserSettingsResponseDTO result = instance.getSessionVars(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSessionVars + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSessionVars + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of setSessionVars method, of class UserSettingsController.
     */
    //@Ignore
    @Test
    public void testSetSessionVars_NullRequest() {
        try {
            //Arrange
            UserSettingsRequestDTO req = null;
            UserSettingsController instance = new UserSettingsController();
            UserSettingsResponseDTO expResult = null;

            //Act
            UserSettingsResponseDTO result = instance.setSessionVars(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSetSessionVars + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetSessionVars + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of setSessionVars method, of class UserSettingsController.
     */
    //@Ignore
    @Test
    public void testSetSessionVars_EmptyRequest() {
        try {
            //Arrange
            UserSettingsRequestDTO req = new UserSettingsRequestDTO();
            UserSettingsController instance = new UserSettingsController();

            //Act
            UserSettingsResponseDTO result = instance.setSessionVars(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSetSessionVars + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetSessionVars + emptyRequest + testFailed + e);
        }
    }

}
