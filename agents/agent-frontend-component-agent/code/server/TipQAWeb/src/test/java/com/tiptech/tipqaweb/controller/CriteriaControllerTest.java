// LINT_TAG 2CAE10AE5FA718AB51271A002ACA1C0E52F2C52F7E5457A5B7B9CDC5858C0D37
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.CommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.CommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupResponseDTO;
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
@Ignore
public class CriteriaControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";
   
    private final String testCommonCriteriaLookup = "testCommonCriteriaLookup";
    private final String testSingleCommonCriteriaLookup = "testSingleCommonCriteriaLookup";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>
    

    public CriteriaControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of commonCriteriaLookup method, of class CriteriaController.
     */
    //@Ignore
    @Test
    public void testCommonCriteriaLookup() {
        try {
            //Arrange
            CommonCriteriaLookupRequestDTO request = null;
            CriteriaController instance = new CriteriaController();
            CommonCriteriaLookupResponseDTO expResult = null;

            //Act
            CommonCriteriaLookupResponseDTO result = instance.commonCriteriaLookup(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCommonCriteriaLookup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCommonCriteriaLookup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of commonCriteriaLookup method, of class CriteriaController.
     */
    //@Ignore
    @Test
    public void testCommonCriteriaLookup_EmptyRequest() {
        try {
            //Arrange
            CommonCriteriaLookupRequestDTO request = new CommonCriteriaLookupRequestDTO();
            CriteriaController instance = new CriteriaController();

            //Act
            CommonCriteriaLookupResponseDTO result = instance.commonCriteriaLookup(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCommonCriteriaLookup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCommonCriteriaLookup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of singleCommonCriteriaLookup method, of class CriteriaController.
     */
    //@Ignore
    @Test
    public void testSingleCommonCriteriaLookup() {
        try {
            //Arrange
            SingleCommonCriteriaLookupRequestDTO request = null;
            CriteriaController instance = new CriteriaController();
            SingleCommonCriteriaLookupResponseDTO expResult = null;

            //Act
            SingleCommonCriteriaLookupResponseDTO result = instance.singleCommonCriteriaLookup(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSingleCommonCriteriaLookup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSingleCommonCriteriaLookup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of singleCommonCriteriaLookup method, of class CriteriaController.
     */
    //@Ignore
    @Test
    public void testSingleCommonCriteriaLookup_EmptyRequest() {
        try {
            //Arrange
            SingleCommonCriteriaLookupRequestDTO request = new SingleCommonCriteriaLookupRequestDTO();
            CriteriaController instance = new CriteriaController();

            //Act
            SingleCommonCriteriaLookupResponseDTO result = instance.singleCommonCriteriaLookup(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSingleCommonCriteriaLookup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSingleCommonCriteriaLookup + emptyRequest + testFailed + e);
        }
    }

}
