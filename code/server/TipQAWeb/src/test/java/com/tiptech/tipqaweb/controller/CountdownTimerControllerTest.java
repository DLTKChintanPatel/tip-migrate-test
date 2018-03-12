/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaservices.dto.CountDownTimerResponseDTO;
import com.tiptech.tipqaservices.dto.CountdownRequestDTO;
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
public class CountdownTimerControllerTest {
        
    private String resultValue;
    private final String expValue = "request expects a value for the following";
    
    private final String testGetCountdownInfo = "testGetCountdownInfo";
    
    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    
    public CountdownTimerControllerTest() {
    }
    
    @BeforeClass
    public static void setUpClass() {
    }
    
    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getCountdownInfo method, of class CountdownTimerController.
     */
    //@Ignore
    @Test
    public void testGetCountdownInfo_NullRequest() {
        try {
            //Arrange
            CountdownRequestDTO req = null;
            CountdownTimerController instance = new CountdownTimerController();
            CountDownTimerResponseDTO expResult = null;
            //Act
            CountDownTimerResponseDTO result = instance.getCountdownInfo(req);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCountdownInfo + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCountdownInfo + nullRequest + testFailed + e);
        }
    }
    
    /**
     * Test of getCountdownInfo method, of class CountdownTimerController.
     */
    @Ignore
    @Test
    public void testGetCountdownInfo_EmptyRequest() {
        try {
            //Arrange
            CountdownRequestDTO req = new CountdownRequestDTO();
            CountdownTimerController instance = new CountdownTimerController();

            //Act
            CountDownTimerResponseDTO result = instance.getCountdownInfo(req);
            
            System.out.println("This is the result: " + result.getMessage());

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCountdownInfo + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCountdownInfo + emptyRequest + testFailed + e);
        }
    }
    
}
