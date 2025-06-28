// LINT_TAG 9BB38A83EFAA5F47FC19DAFF877951AAC13E111340BD472C020A4D47D8279E45
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.LicenseRequestDTO;
import com.tiptech.tipqaservices.dto.LicenseResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Ignore;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import org.springframework.mock.web.MockHttpServletRequest;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
@Ignore
public class LicenseControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetLicenseRequirement = "testGetLicenseRequirement";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public LicenseControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getLicenseRequirement method, of class LicenseController.
     */
    //@Ignore
    @Test
    public void testGetLicenseRequirement() {
        try {
            //Arrange
            LicenseRequestDTO licenseRequestDTO = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            request.setRemoteAddr("test");
            request.setRemoteUser("test");
            request.setRequestedSessionId("test");
            request.setRequestURI("test");
            request.setProtocol("test");
            LicenseController instance = new LicenseController();
            LicenseResponseDTO expResult = null;

            //Act
            LicenseResponseDTO result = instance.getLicenseRequirement(licenseRequestDTO, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetLicenseRequirement + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLicenseRequirement + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getLicenseRequirement method, of class LicenseController.
     */
    //@Ignore
    @Test
    public void testGetLicenseRequirement_EmptyRequest() {
        try {
            //Arrange
            LicenseRequestDTO licenseRequestDTO = new LicenseRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            request.setRemoteAddr("test");
            request.setRemoteUser("test");
            request.setRequestedSessionId("test");
            request.setRequestURI("test");
            request.setProtocol("test");
            LicenseController instance = new LicenseController();

            //Act
            LicenseResponseDTO result = instance.getLicenseRequirement(licenseRequestDTO, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetLicenseRequirement + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLicenseRequirement + emptyRequest + testFailed + e);
        }
    }

}
