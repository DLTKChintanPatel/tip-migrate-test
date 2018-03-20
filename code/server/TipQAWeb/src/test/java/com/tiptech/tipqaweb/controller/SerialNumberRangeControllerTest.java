/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.SerialNumberRangeRequestDTO;
import com.tiptech.tipqaservices.dto.SerialNumberRangeResponseDTO;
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
public class SerialNumberRangeControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetSerialNumberRange = "testGetSerialNumberRange";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public SerialNumberRangeControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getSerialNumberRange method, of class
     * SerialNumberRangeController.
     */
    //@Ignore
    @Test
    public void testGetSerialNumberRange_NullRequest() {
        try {
            //Arrange
            SerialNumberRangeRequestDTO req = null;
            SerialNumberRangeController instance = new SerialNumberRangeController();
            SerialNumberRangeResponseDTO expResult = null;

            //Act
            SerialNumberRangeResponseDTO result = instance.getSerialNumberRange(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSerialNumberRange + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSerialNumberRange + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSerialNumberRange method, of class
     * SerialNumberRangeController.
     */
    //@Ignore
    @Test
    public void testGetSerialNumberRange_EmptyRequest() {
        try {
            //Arrange
            SerialNumberRangeRequestDTO req = new SerialNumberRangeRequestDTO();
            SerialNumberRangeController instance = new SerialNumberRangeController();

            //Act
            SerialNumberRangeResponseDTO result = instance.getSerialNumberRange(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSerialNumberRange + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSerialNumberRange + emptyRequest + testFailed + e);
        }
    }

}
