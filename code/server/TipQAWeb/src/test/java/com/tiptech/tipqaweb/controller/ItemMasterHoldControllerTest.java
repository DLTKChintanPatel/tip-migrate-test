// LINT_TAG 9F9C7523914116036D1B5116BBDCFE6569357FC2095DBB12002AC714AF89D871
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldResponseDTO;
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
public class ItemMasterHoldControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetItemMasterOnHold = "testGetItemMasterOnHold";

    //private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>
    
    
    
    public ItemMasterHoldControllerTest() {
    }
    
    @BeforeClass
    public static void setUpClass() {
    }
    
    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getItemMasterOnHold method, of class ItemMasterHoldController.
     */
    //@Ignore
    @Test
    public void testGetItemMasterOnHold() {
        try {
            //Arrange
            ItemMasterHoldRequestDTO req = null;
            ItemMasterHoldController instance = new ItemMasterHoldController();
            ItemMasterHoldResponseDTO expResult = null;

            //Act
            ItemMasterHoldResponseDTO result = instance.getItemMasterOnHold(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetItemMasterOnHold + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetItemMasterOnHold + emptyRequest + testFailed + e);
        }
    }
    
    /**
     * Test of getItemMasterOnHold method, of class ItemMasterHoldController.
     */
    //@Ignore
    @Test
    public void testGetItemMasterOnHold_EmptyRequest() {
        try {
            //Arrange
            ItemMasterHoldRequestDTO req = new ItemMasterHoldRequestDTO();
            ItemMasterHoldController instance = new ItemMasterHoldController();

            //Act
            ItemMasterHoldResponseDTO result = instance.getItemMasterOnHold(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetItemMasterOnHold + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetItemMasterOnHold + emptyRequest + testFailed + e);
        }
    }
    
}
