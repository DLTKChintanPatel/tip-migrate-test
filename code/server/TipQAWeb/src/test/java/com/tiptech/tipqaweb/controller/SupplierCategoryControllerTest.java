// LINT_TAG F38FB583793DD9FC78DD11900EF5AA89266BADF5C5100D6469CD8236A7038688
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.DuplicateSrCategoryResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryUpdateResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
public class SupplierCategoryControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetSupplierCategoryList_SrCategoryListRequestDTO = "testGetSupplierCategoryList_SrCategoryListRequestDTO";
    private final String testGetSupplierCategoryList_SrCategoryRequestDTO = "testGetSupplierCategoryList_SrCategoryRequestDTO";
    private final String testGetSupplierCategory = "testGetSupplierCategory";
    private final String testCheckForDuplicateSrCategory = "testCheckForDuplicateSrCategory";
    private final String testUpdateSupplierCategory = "testUpdateSupplierCategory";
    private final String testDeleteSupplierCategory = "testDeleteSupplierCategory";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public SupplierCategoryControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getSupplierCategoryList method, of class
     * SupplierCategoryController.
     */
    //@Ignore
    @Test
    public void testGetSupplierCategoryList_SrCategoryListRequestDTO() {
        try {
            //Arrange
            SrCategoryListRequestDTO request = null;
            SupplierCategoryController instance = new SupplierCategoryController();
            SrCategoryListResponseDTO expResult = null;

            //Act
            SrCategoryListResponseDTO result = instance.getSupplierCategoryList(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierCategoryList_SrCategoryListRequestDTO + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierCategoryList_SrCategoryListRequestDTO + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierCategoryList method, of class
     * SupplierCategoryController.
     */
    //@Ignore
    @Test
    public void testGetSupplierCategoryList_SrCategoryListRequestDTO_EmptyRequest() {
        try {
            //Arrange
            SrCategoryListRequestDTO request = new SrCategoryListRequestDTO();
            SupplierCategoryController instance = new SupplierCategoryController();
            SrCategoryListResponseDTO expResult = null;

            //Act
            SrCategoryListResponseDTO result = instance.getSupplierCategoryList(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierCategoryList_SrCategoryListRequestDTO + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierCategoryList_SrCategoryListRequestDTO + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierCategoryList method, of class
     * SupplierCategoryController.
     */
    //@Ignore
    @Test
    public void testGetSupplierCategoryList_SrCategoryRequestDTO() {
        try {
            //Arrange
            SrCategoryRequestDTO request = null;
            SupplierCategoryController instance = new SupplierCategoryController();
            SrCategoryResponseDTO expResult = null;

            //Act
            SrCategoryResponseDTO result = instance.getSupplierCategoryList(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierCategoryList_SrCategoryRequestDTO + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierCategoryList_SrCategoryRequestDTO + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierCategoryList method, of class
     * SupplierCategoryController.
     */
    //@Ignore
    @Test
    public void testGetSupplierCategoryList_SrCategoryRequestDTO_EmptyRequest() {
        try {
            //Arrange
            SrCategoryRequestDTO request = new SrCategoryRequestDTO();
            SupplierCategoryController instance = new SupplierCategoryController();

            //Act
            SrCategoryResponseDTO result = instance.getSupplierCategoryList(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierCategoryList_SrCategoryRequestDTO + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierCategoryList_SrCategoryRequestDTO + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierCategory method, of class SupplierCategoryController.
     */
    //@Ignore
    @Test
    public void testGetSupplierCategory() {
        try {
            //Arrange
            SrCategoryRequestDTO request = null;
            SupplierCategoryController instance = new SupplierCategoryController();
            SrCategoryResponseDTO expResult = null;

            //Act
            SrCategoryResponseDTO result = instance.getSupplierCategory(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierCategory + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierCategory + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierCategory method, of class SupplierCategoryController.
     */
    //@Ignore
    @Test
    public void testGetSupplierCategory_EmptyRequest() {
        try {
            //Arrange
            SrCategoryRequestDTO request = new SrCategoryRequestDTO();
            SupplierCategoryController instance = new SupplierCategoryController();

            //Act
            SrCategoryResponseDTO result = instance.getSupplierCategory(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierCategory + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierCategory + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of checkForDuplicateSrCategory method, of class
     * SupplierCategoryController.
     */
    //@Ignore
    @Test
    public void testCheckForDuplicateSrCategory() {
        try {
            //Arrange
            SrCategoryRequestDTO request = null;
            SupplierCategoryController instance = new SupplierCategoryController();
            DuplicateSrCategoryResponseDTO expResult = null;

            //Act
            DuplicateSrCategoryResponseDTO result = instance.checkForDuplicateSrCategory(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCheckForDuplicateSrCategory + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCheckForDuplicateSrCategory + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of checkForDuplicateSrCategory method, of class
     * SupplierCategoryController.
     */
    //@Ignore
    @Test
    public void testCheckForDuplicateSrCategory_EmptyRequest() {
        try {
            //Arrange
            SrCategoryRequestDTO request = new SrCategoryRequestDTO();
            SupplierCategoryController instance = new SupplierCategoryController();

            //Act
            DuplicateSrCategoryResponseDTO result = instance.checkForDuplicateSrCategory(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCheckForDuplicateSrCategory + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCheckForDuplicateSrCategory + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSupplierCategory method, of class
     * SupplierCategoryController.
     */
    //@Ignore
    @Test
    public void testUpdateSupplierCategory() {
        try {
            //Arrange
            SrCategoryUpdateRequestDTO request = null;
            SupplierCategoryController instance = new SupplierCategoryController();
            SrCategoryUpdateResponseDTO expResult = null;

            //Act
            SrCategoryUpdateResponseDTO result = instance.updateSupplierCategory(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateSupplierCategory + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSupplierCategory + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSupplierCategory method, of class
     * SupplierCategoryController.
     */
    //@Ignore
    @Test
    public void testUpdateSupplierCategory_EmptyRequest() {
        try {
            //Arrange
            SrCategoryUpdateRequestDTO request = new SrCategoryUpdateRequestDTO();
            SupplierCategoryController instance = new SupplierCategoryController();

            //Act
            SrCategoryUpdateResponseDTO result = instance.updateSupplierCategory(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateSupplierCategory + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSupplierCategory + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteSupplierCategory method, of class
     * SupplierCategoryController.
     */
    //@Ignore
    @Test
    public void testDeleteSupplierCategory() {
        try {
            //Arrange
            SrCategoryUpdateRequestDTO request = null;
            SupplierCategoryController instance = new SupplierCategoryController();
            SrCategoryUpdateResponseDTO expResult = null;

            //Act
            SrCategoryUpdateResponseDTO result = instance.deleteSupplierCategory(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteSupplierCategory + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteSupplierCategory + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteSupplierCategory method, of class
     * SupplierCategoryController.
     */
    //@Ignore
    @Test
    public void testDeleteSupplierCategory_EmptyRequest() {
        try {
            //Arrange
            SrCategoryUpdateRequestDTO request = new SrCategoryUpdateRequestDTO();
            SupplierCategoryController instance = new SupplierCategoryController();

            //Act
            SrCategoryUpdateResponseDTO result = instance.deleteSupplierCategory(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteSupplierCategory + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteSupplierCategory + emptyRequest + testFailed + e);
        }
    }

}
