// LINT_TAG FE498DD9F380E9F45752B4806C4E9189B14C43DC8BD465A4B947EC68C43404F1
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.GetLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.GetLanguagePreferanceResponseDTO;
import com.tiptech.tipqaservices.dto.LanguageResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePreferanceRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateLanguagePreferanceResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
public class LanguageControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetLanguages = "testGetLanguages";
    private final String testUpdateLanguage = "testUpdateLanguage";
    private final String testGetLanguagePreferance = "testGetLanguagePreferance";
    private final String testSetAvailableLanguages = "testSetAvailableLanguages";
    private final String testGetAvailableLanguages = "testGetAvailableLanguages";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public LanguageControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getLanguages method, of class LanguageController.
     */
    //@Ignore
    @Test
    public void testGetLanguages() {
        try {
            //Arrange
            LanguageController instance = new LanguageController();

            //Act
            LanguageResponseDTO result = instance.getLanguages();

            //Assert
            assertNotNull(result);
            System.out.println(testGetLanguages + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLanguages + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateLanguage method, of class LanguageController.
     */
    //@Ignore
    @Test
    public void testUpdateLanguage() {
        try {
            //Arrange
            UpdateLanguagePreferanceRequestDTO req = null;
            LanguageController instance = new LanguageController();
            UpdateLanguagePreferanceResponseDTO expResult = null;

            //Act
            UpdateLanguagePreferanceResponseDTO result = instance.updateLanguage(req);

            //Assert
            assertNotNull(result);
            System.out.println(testUpdateLanguage + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateLanguage + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateLanguage method, of class LanguageController.
     */
    //@Ignore
    @Test
    public void testUpdateLanguage_EmptyRequest() {
        try {
            //Arrange
            UpdateLanguagePreferanceRequestDTO req = new UpdateLanguagePreferanceRequestDTO();
            LanguageController instance = new LanguageController();

            //Act
            UpdateLanguagePreferanceResponseDTO result = instance.updateLanguage(req);

            //Assert
            assertNotNull(result);
            System.out.println(testUpdateLanguage + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateLanguage + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getLanguagePreferance method, of class LanguageController.
     */
    //@Ignore
    @Test
    public void testGetLanguagePreferance() {
        try {
            //Arrange
            GetLanguagePreferanceRequestDTO req = null;
            LanguageController instance = new LanguageController();
            LanguageResponseDTO expResult = null;

            //Act
            LanguageResponseDTO result = instance.getLanguagePreferance(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetLanguagePreferance + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLanguagePreferance + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getLanguagePreferance method, of class LanguageController.
     */
    //@Ignore
    @Test
    public void testGetLanguagePreferance_EmptyRequest() {
        try {
            //Arrange
            GetLanguagePreferanceRequestDTO req = new GetLanguagePreferanceRequestDTO();
            LanguageController instance = new LanguageController();

            //Act
            LanguageResponseDTO result = instance.getLanguagePreferance(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetLanguagePreferance + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLanguagePreferance + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of setAvailableLanguages method, of class LanguageController.
     */
    //@Ignore
    @Test
    public void testSetAvailableLanguages() {
        try {
            //Arrange
            UpdateLanguagePreferanceRequestDTO req = null;
            LanguageController instance = new LanguageController();
            UpdateLanguagePreferanceResponseDTO expResult = null;

            //Act
            UpdateLanguagePreferanceResponseDTO result = instance.setAvailableLanguages(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSetAvailableLanguages + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetAvailableLanguages + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of setAvailableLanguages method, of class LanguageController.
     */
    //@Ignore
    @Test
    public void testSetAvailableLanguages_EmptyRequest() {
        try {
            //Arrange
            UpdateLanguagePreferanceRequestDTO req = new UpdateLanguagePreferanceRequestDTO();
            LanguageController instance = new LanguageController();

            //Act
            UpdateLanguagePreferanceResponseDTO result = instance.setAvailableLanguages(req);
            resultValue = result.getMessageUpdate();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSetAvailableLanguages + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetAvailableLanguages + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getAvailableLanguages method, of class LanguageController.
     */
    //@Ignore
    @Test
    public void testGetAvailableLanguages() {
        try {
            //Arrange
            LanguageController instance = new LanguageController();

            //Act
            GetLanguagePreferanceResponseDTO result = instance.getAvailableLanguages();

            //Assert
            assertNotNull(result);
            System.out.println(testGetAvailableLanguages + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAvailableLanguages + emptyRequest + testFailed + e);
        }
    }

}
