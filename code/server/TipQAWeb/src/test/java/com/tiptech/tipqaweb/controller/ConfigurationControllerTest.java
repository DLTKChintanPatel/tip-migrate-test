package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.CapabilityCodesListResponseDTO;
import com.tiptech.tipqaservices.dto.CodeCreateRequestDTO;
import com.tiptech.tipqaservices.dto.CodeRequestDTO;
import com.tiptech.tipqaservices.dto.CodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICCodeListingResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusCodesListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusCreateRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierTypeListingResponseDTO;
import com.tiptech.tipqaservices.dto.SurveyApprovalListingResponseDTO;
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
public class ConfigurationControllerTest {

    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetCapabilityCodeList = "testGetCapabilityCodeList";
    private final String testCreateCapabilityCode = "testCreateCapabilityCode";
    private final String testUpdateCapabilityCode = "testUpdateCapabilityCode";
    private final String testReactivateCapabilityCode = "testReactivateCapabilityCode";
    private final String testDeleteCapabilityCodeList = "testDeleteCapabilityCodeList";
    private final String testGetSupplierTypeList = "testGetSupplierTypeList";
    private final String testCreateSupplierType = "testCreateSupplierType";
    private final String testUpdateSupplierType = "testUpdateSupplierType";
    private final String testReactivateSupplierType = "testReactivateSupplierType";
    private final String testDeleteSupplierType = "testDeleteSupplierType";
    private final String testGetSurveyApprovalList = "testGetSurveyApprovalList";
    private final String testCreateSurveyApprovalClass = "testCreateSurveyApprovalClass";
    private final String testUpdateSurveyApproval = "testUpdateSurveyApproval";
    private final String testReactivateSurveyApproval = "testReactivateSurveyApproval";
    private final String testDeleteSurveyApproval = "testDeleteSurveyApproval";
    private final String testGetSupplierStatusCodeList = "testGetSupplierStatusCodeList";
    private final String testCreateSupplierStatusCode = "testCreateSupplierStatusCode";
    private final String testUpdateSupplierStatusCode = "testUpdateSupplierStatusCode";
    private final String testReactivateSupplierStatusCode = "testReactivateSupplierStatusCode";
    private final String testDeleteSupplierStatusCodeList = "testDeleteSupplierStatusCodeList";
    private final String testGetSrQICCodesList = "testGetSrQICCodesList";
    private final String testCreateSrQICCode = "testCreateSrQICCode";
    private final String testUpdateSrQICCode = "testUpdateSrQICCode";
    private final String testDeleteSrQICCode = "testDeleteSrQICCode";
    private final String testReactivateSrQICCode = "testReactivateSrQICCode";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";

    public ConfigurationControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getCapabilityCodeList method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetCapabilityCodeList_NullRequest() {
        try {
            //Arrange
            CodeRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CapabilityCodesListResponseDTO expResult = null;

            //Act
            CapabilityCodesListResponseDTO result = instance.getCapabilityCodeList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCapabilityCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCapabilityCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCapabilityCodeList method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetCapabilityCodeList_EmptyRequest() {
        try {
            //Arrange
            CodeRequestDTO req = new CodeRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CapabilityCodesListResponseDTO result = instance.getCapabilityCodeList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCapabilityCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCapabilityCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createCapabilityCode method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testCreateCapabilityCode_NullRequest() {
        try {
            //Arrange
            CodeCreateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.createCapabilityCode(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateCapabilityCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateCapabilityCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createCapabilityCode method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testCreateCapabilityCode_EmptyRequest() {
        try {
            //Arrange
            CodeCreateRequestDTO req = new CodeCreateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.createCapabilityCode(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateCapabilityCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateCapabilityCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateCapabilityCode method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testUpdateCapabilityCode_NullRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.updateCapabilityCode(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateCapabilityCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateCapabilityCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateCapabilityCode method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testUpdateCapabilityCode_EmptyRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = new CodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.updateCapabilityCode(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateCapabilityCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateCapabilityCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ReactivateCapabilityCode method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testReactivateCapabilityCode_NullRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.ReactivateCapabilityCode(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testReactivateCapabilityCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReactivateCapabilityCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ReactivateCapabilityCode method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testReactivateCapabilityCode_EmptyRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = new CodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.ReactivateCapabilityCode(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReactivateCapabilityCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReactivateCapabilityCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteCapabilityCodeList method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testDeleteCapabilityCodeList_NullRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.deleteCapabilityCodeList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteCapabilityCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteCapabilityCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteCapabilityCodeList method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testDeleteCapabilityCodeList_EmptyRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = new CodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.deleteCapabilityCodeList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteCapabilityCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteCapabilityCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierTypeList method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetSupplierTypeList_NullRequest() {
        try {
            //Arrange
            CodeRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            SupplierTypeListingResponseDTO expResult = null;

            //Act
            SupplierTypeListingResponseDTO result = instance.getSupplierTypeList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierTypeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierTypeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierTypeList method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetSupplierTypeList_EmptyRequest() {
        try {
            //Arrange
            CodeRequestDTO req = new CodeRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            SupplierTypeListingResponseDTO result = instance.getSupplierTypeList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierTypeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierTypeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createSupplierType method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testCreateSupplierType_NullRequest() {
        try {
            //Arrange
            CodeCreateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.createSupplierType(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateSupplierType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateSupplierType + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createSupplierType method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testCreateSupplierType_EmptyRequest() {
        try {
            //Arrange
            CodeCreateRequestDTO req = new CodeCreateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.createSupplierType(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateSupplierType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateSupplierType + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSupplierType method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testUpdateSupplierType_NullRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.updateSupplierType(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateSupplierType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSupplierType + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSupplierType method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testUpdateSupplierType_EmptyRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = new CodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.updateSupplierType(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateSupplierType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSupplierType + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reactivateSupplierType method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testReactivateSupplierType_NullRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.reactivateSupplierType(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testReactivateSupplierType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReactivateSupplierType + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reactivateSupplierType method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testReactivateSupplierType_EmptyRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = new CodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.reactivateSupplierType(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReactivateSupplierType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReactivateSupplierType + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteSupplierType method, of class ConfigurationController.
     */
    //Ignore
    @Test
    public void testDeleteSupplierType_NullRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.deleteSupplierType(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteSupplierType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteSupplierType + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteSupplierType method, of class ConfigurationController.
     */
    //Ignore
    @Test
    public void testDeleteSupplierType_EmptyRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = new CodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.deleteSupplierType(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteSupplierType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteSupplierType + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSurveyApprovalList method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetSurveyApprovalList_NullRequest() {
        try {
            //Arrange
            CodeRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            SurveyApprovalListingResponseDTO expResult = null;

            //Act
            SurveyApprovalListingResponseDTO result = instance.getSurveyApprovalList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSurveyApprovalList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSurveyApprovalList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSurveyApprovalList method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetSurveyApprovalList_EmptyRequest() {
        try {
            //Arrange
            CodeRequestDTO req = new CodeRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            SurveyApprovalListingResponseDTO result = instance.getSurveyApprovalList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSurveyApprovalList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSurveyApprovalList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createSurveyApprovalClass method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testCreateSurveyApprovalClass_NullRequest() {
        try {
            //Arrange
            CodeCreateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.createSurveyApprovalClass(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateSurveyApprovalClass + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateSurveyApprovalClass + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createSurveyApprovalClass method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testCreateSurveyApprovalClass_EmptyRequest() {
        try {
            //Arrange
            CodeCreateRequestDTO req = new CodeCreateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.createSurveyApprovalClass(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateSurveyApprovalClass + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateSurveyApprovalClass + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSurveyApproval method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testUpdateSurveyApproval_NullRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.updateSurveyApproval(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateSurveyApproval + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSurveyApproval + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSurveyApproval method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testUpdateSurveyApproval_EmptyRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = new CodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.updateSurveyApproval(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateSurveyApproval + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSurveyApproval + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reactivateSurveyApproval method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testReactivateSurveyApproval_NullRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.reactivateSurveyApproval(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testReactivateSurveyApproval + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReactivateSurveyApproval + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reactivateSurveyApproval method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testReactivateSurveyApproval_EmptyRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = new CodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.reactivateSurveyApproval(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReactivateSurveyApproval + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReactivateSurveyApproval + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteSurveyApproval method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testDeleteSurveyApproval_NullRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.deleteSurveyApproval(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteSurveyApproval + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteSurveyApproval + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteSurveyApproval method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testDeleteSurveyApproval_EmptyRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = new CodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.deleteSurveyApproval(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteSurveyApproval + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteSurveyApproval + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierStatusCodeList method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetSupplierStatusCodeList_NullRequest() {
        try {
            //Arrange
            CodeRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            SupplierStatusCodesListResponseDTO expResult = null;

            //Act
            SupplierStatusCodesListResponseDTO result = instance.getSupplierStatusCodeList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierStatusCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierStatusCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierStatusCodeList method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetSupplierStatusCodeList_EmptyRequest() {
        try {
            //Arrange
            CodeRequestDTO req = new CodeRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            SupplierStatusCodesListResponseDTO result = instance.getSupplierStatusCodeList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierStatusCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierStatusCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createSupplierStatusCode method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testCreateSupplierStatusCode_NullRequest() {
        try {
            //Arrange
            SupplierStatusCreateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.createSupplierStatusCode(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateSupplierStatusCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateSupplierStatusCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createSupplierStatusCode method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testCreateSupplierStatusCode_EmptyRequest() {
        try {
            //Arrange
            SupplierStatusCreateRequestDTO req = new SupplierStatusCreateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.createSupplierStatusCode(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateSupplierStatusCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateSupplierStatusCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSupplierStatusCode method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testUpdateSupplierStatusCode_NullRequest() {
        try {
            //Arrange
            SupplierStatusCodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.updateSupplierStatusCode(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateSupplierStatusCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSupplierStatusCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSupplierStatusCode method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testUpdateSupplierStatusCode_EmptyRequest() {
        try {
            //Arrange
            SupplierStatusCodeUpdateRequestDTO req = new SupplierStatusCodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.updateSupplierStatusCode(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateSupplierStatusCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSupplierStatusCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reactivateSupplierStatusCode method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testReactivateSupplierStatusCode_NullRequest() {
        try {
            //Arrange
            SupplierStatusCodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.reactivateSupplierStatusCode(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testReactivateSupplierStatusCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReactivateSupplierStatusCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reactivateSupplierStatusCode method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testReactivateSupplierStatusCode_EmptyRequest() {
        try {
            //Arrange
            SupplierStatusCodeUpdateRequestDTO req = new SupplierStatusCodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.reactivateSupplierStatusCode(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReactivateSupplierStatusCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReactivateSupplierStatusCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteSupplierStatusCodeList method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testDeleteSupplierStatusCodeList_NullRequest() {
        try {
            //Arrange
            SupplierStatusCodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.deleteSupplierStatusCodeList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteSupplierStatusCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteSupplierStatusCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteSupplierStatusCodeList method, of class
     * ConfigurationController.
     */
    //@Ignore
    @Test
    public void testDeleteSupplierStatusCodeList_EmptyRequest() {
        try {
            //Arrange
            SupplierStatusCodeUpdateRequestDTO req = new SupplierStatusCodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.deleteSupplierStatusCodeList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteSupplierStatusCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteSupplierStatusCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSrQICCodesList method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetSrQICCodesList_NullRequest() {
        try {
            //Arrange
            CodeRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            SrQICCodeListingResponseDTO expResult = null;

            //Act
            SrQICCodeListingResponseDTO result = instance.getSrQICCodesList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSrQICCodesList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSrQICCodesList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSrQICCodesList method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetSrQICCodesList_EmptyRequest() {
        try {
            //Arrange
            CodeRequestDTO req = new CodeRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            SrQICCodeListingResponseDTO result = instance.getSrQICCodesList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSrQICCodesList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSrQICCodesList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createSrQICCode method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testCreateSrQICCode_NullRequest() {
        try {
            //Arrange
            CodeCreateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.createSrQICCode(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateSrQICCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateSrQICCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createSrQICCode method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testCreateSrQICCode_EmptyRequest() {
        try {
            //Arrange
            CodeCreateRequestDTO req = new CodeCreateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.createSrQICCode(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateSrQICCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateSrQICCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSrQICCode method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testUpdateSrQICCode_NullRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.updateSrQICCode(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateSrQICCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSrQICCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSrQICCode method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testUpdateSrQICCode() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = new CodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.updateSrQICCode(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateSrQICCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSrQICCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteSrQICCode method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testDeleteSrQICCode() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.deleteSrQICCode(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteSrQICCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteSrQICCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteSrQICCode method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testDeleteSrQICCode_EmptyRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = new CodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.deleteSrQICCode(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteSrQICCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteSrQICCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reactivateSrQICCode method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testReactivateSrQICCode() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = null;
            ConfigurationController instance = new ConfigurationController();
            CodeUpdateResponseDTO expResult = null;

            //Act
            CodeUpdateResponseDTO result = instance.reactivateSrQICCode(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testReactivateSrQICCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReactivateSrQICCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reactivateSrQICCode method, of class ConfigurationController.
     */
    //@Ignore
    @Test
    public void testReactivateSrQICCode_EmptyRequest() {
        try {
            //Arrange
            CodeUpdateRequestDTO req = new CodeUpdateRequestDTO();
            ConfigurationController instance = new ConfigurationController();

            //Act
            CodeUpdateResponseDTO result = instance.reactivateSrQICCode(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReactivateSrQICCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReactivateSrQICCode + emptyRequest + testFailed + e);
        }
    }

}
