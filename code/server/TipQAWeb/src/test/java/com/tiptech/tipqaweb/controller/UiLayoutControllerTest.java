// LINT_TAG AF0EE7DFC8BF5381DBC06966DA175901F7879B74CC2D914B83C59EB40222DC1C
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.LoadLayoutRequestDTO;
import com.tiptech.tipqaservices.dto.LoadLayoutResponseDTO;
import com.tiptech.tipqaservices.dto.SaveLayoutRequestDTO;
import com.tiptech.tipqaservices.dto.SaveLayoutResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import org.junit.Ignore;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
@Ignore
public class UiLayoutControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testLoadLayout = "testLoadLayout";
    private final String testSaveLayout = "testSaveLayout";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public UiLayoutControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of loadLayout method, of class UiLayoutController.
     */
    //@Ignore
    @Test
    public void testLoadLayout() {
        try {
            //Arrange
            LoadLayoutRequestDTO request = null;
            UiLayoutController instance = new UiLayoutController();
            LoadLayoutResponseDTO expResult = null;

            //Act
            LoadLayoutResponseDTO result = instance.loadLayout(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testLoadLayout + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLoadLayout + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of loadLayout method, of class UiLayoutController.
     */
    @Ignore
    @Test
    public void testLoadLayout_EmptyRequest() {
        try {
            //Arrange
            LoadLayoutRequestDTO request = new LoadLayoutRequestDTO();
            UiLayoutController instance = new UiLayoutController();

            //Act
            LoadLayoutResponseDTO result = instance.loadLayout(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testLoadLayout + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLoadLayout + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveLayout method, of class UiLayoutController.
     */
    //@Ignore
    @Test
    public void testSaveLayout() {
        try {
            //Arrange
            SaveLayoutRequestDTO request = null;
            UiLayoutController instance = new UiLayoutController();
            SaveLayoutResponseDTO expResult = null;

            //Act
            SaveLayoutResponseDTO result = instance.saveLayout(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveLayout + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveLayout + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveLayout method, of class UiLayoutController.
     */
    //@Ignore
    @Test
    public void testSaveLayout_EmptyRequest() {
        try {
            //Arrange
            SaveLayoutRequestDTO request = new SaveLayoutRequestDTO();
            UiLayoutController instance = new UiLayoutController();

            //Act
            SaveLayoutResponseDTO result = instance.saveLayout(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveLayout + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveLayout + emptyRequest + testFailed + e);
        }
    }

}
