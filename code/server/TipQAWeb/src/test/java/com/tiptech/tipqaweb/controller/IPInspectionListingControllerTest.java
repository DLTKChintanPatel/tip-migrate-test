/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionListingResponseDTO;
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
public class IPInspectionListingControllerTest {

    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testIpInspectionListing = "testIpInspectionListing";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";

    public IPInspectionListingControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of ipInspectionListing method, of class
     * IPInspectionListingController.
     */
    @Ignore
    @Test
    public void testIpInspectionListing_NullRequest() {
        try {
            //Arrange
            InspectionListingRequestDTO req = null;
            IPInspectionListingController instance = new IPInspectionListingController();
            InspectionListingResponseDTO expResult = null;

            //Act
            InspectionListingResponseDTO result = instance.ipInspectionListing(req);
            
            System.out.println("This is the result: " + result);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIpInspectionListing + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionListing + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionListing method, of class
     * IPInspectionListingController.
     */
    @Ignore
    @Test
    public void testIpInspectionListing_EmptyRequest() {
        try {
            //Arrange
            InspectionListingRequestDTO req = new InspectionListingRequestDTO();
            IPInspectionListingController instance = new IPInspectionListingController();

            //Act
            InspectionListingResponseDTO result = instance.ipInspectionListing(req);

            resultValue = result.getMessage();
            
            System.out.println("this is the result: " + result.getMessage());

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIpInspectionListing + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionListing + emptyRequest + testFailed + e);
        }
    }

}
