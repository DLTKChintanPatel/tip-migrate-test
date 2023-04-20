// LINT_TAG 8A073B47C74E5FD7C9B05640ED6D74C781702E1C5605FAD2722A35B723AFAD1B
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.AssetSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.AssetSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnResponseListDTO;
import com.tiptech.tipqaservices.dto.HandHeldCheckInToolGetBURequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldCheckInToolGetBUResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldLogOutRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldLogOutResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageGetOperationRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageGetOperationResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageUpdateIPRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageUpdateWORequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageUpdateWOResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldUpdateLocationAndCheckOutRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldUpdateLocationAndCheckOutResponseDTO;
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
public class HandHeldAssetManagementControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testUpdateLocations = "testUpdateLocations";
    private final String testCheckOutTools = "testCheckOutTools";
    private final String testGetHandHeldToolUsageOperation = "testGetHandHeldToolUsageOperation";
    private final String testUpdateAssetsUsageWO = "testUpdateAssetsUsageWO";
    private final String testGetBusinessUnitForCheckIn = "testGetBusinessUnitForCheckIn";
    private final String testCheckInAssets = "testCheckInAssets";
    private final String testGetHandHeldToolUsageOperationAndIpSn = "testGetHandHeldToolUsageOperationAndIpSn";
    private final String testUpdateAssetsUsageIP = "testUpdateAssetsUsageIP";
    private final String testLogOut = "testLogOut";
    

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>
    
    
    public HandHeldAssetManagementControllerTest() {
    }
    
    @BeforeClass
    public static void setUpClass() {
    }
    
    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of updateLocations method, of class
     * HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testUpdateLocations() {
        try {
            //Arrange
            HandHeldUpdateLocationAndCheckOutRequestDTO req = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();
            HandHeldUpdateLocationAndCheckOutResponseDTO expResult = null;

            //Act
            HandHeldUpdateLocationAndCheckOutResponseDTO result = instance.updateLocations(req, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateLocations + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateLocations + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateLocations method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testUpdateLocations_EmptyRequest() {
        try {
            //Arrange
            HandHeldUpdateLocationAndCheckOutRequestDTO req = new HandHeldUpdateLocationAndCheckOutRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();

            //Act
            HandHeldUpdateLocationAndCheckOutResponseDTO result = instance.updateLocations(req, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateLocations + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateLocations + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of checkOutTools method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testCheckOutTools() {
        try {
            //Arrange
            HandHeldUpdateLocationAndCheckOutRequestDTO req = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();
            HandHeldUpdateLocationAndCheckOutResponseDTO expResult = null;

            //Act
            HandHeldUpdateLocationAndCheckOutResponseDTO result = instance.checkOutTools(req, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCheckOutTools + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCheckOutTools + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of checkOutTools method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testCheckOutTools_EmptyRequest() {
        try {
            //Arrange
            HandHeldUpdateLocationAndCheckOutRequestDTO req = new HandHeldUpdateLocationAndCheckOutRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();

            //Act
            HandHeldUpdateLocationAndCheckOutResponseDTO result = instance.checkOutTools(req, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCheckOutTools + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCheckOutTools + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getHandHeldToolUsageOperation method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetHandHeldToolUsageOperation() {
        try {
            //Arrange
            HandHeldToolUsageGetOperationRequestDTO req = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();
            HandHeldToolUsageGetOperationResponseDTO expResult = null;

            //Act
            HandHeldToolUsageGetOperationResponseDTO result = instance.getHandHeldToolUsageOperation(req, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetHandHeldToolUsageOperation + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetHandHeldToolUsageOperation + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getHandHeldToolUsageOperation method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetHandHeldToolUsageOperation_EmptyRequest() {
        try {
            //Arrange
            HandHeldToolUsageGetOperationRequestDTO req = new HandHeldToolUsageGetOperationRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();

            //Act
            HandHeldToolUsageGetOperationResponseDTO result = instance.getHandHeldToolUsageOperation(req, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetHandHeldToolUsageOperation + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetHandHeldToolUsageOperation + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateAssetsUsageWO method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testUpdateAssetsUsageWO() {
        try {
            //Arrange
            HandHeldToolUsageUpdateWORequestDTO req = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();
            HandHeldToolUsageUpdateWOResponseDTO expResult = null;

            //Act
            HandHeldToolUsageUpdateWOResponseDTO result = instance.updateAssetsUsageWO(req, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateAssetsUsageWO + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateAssetsUsageWO + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateAssetsUsageWO method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testUpdateAssetsUsageWO_EmptyRequest() {
        try {
            //Arrange
            HandHeldToolUsageUpdateWORequestDTO req = new HandHeldToolUsageUpdateWORequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();

            //Act
            HandHeldToolUsageUpdateWOResponseDTO result = instance.updateAssetsUsageWO(req, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateAssetsUsageWO + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateAssetsUsageWO + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getBusinessUnitForCheckIn method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetBusinessUnitForCheckIn() {
        try {
            //Arrange
            HandHeldCheckInToolGetBURequestDTO req = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();
            HandHeldCheckInToolGetBUResponseDTO expResult = null;

            //Act
            HandHeldCheckInToolGetBUResponseDTO result = instance.getBusinessUnitForCheckIn(req, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetBusinessUnitForCheckIn + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetBusinessUnitForCheckIn + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getBusinessUnitForCheckIn method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetBusinessUnitForCheckIn_EmptyRequest() {
        try {
            //Arrange
            HandHeldCheckInToolGetBURequestDTO req = new HandHeldCheckInToolGetBURequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();

            //Act
            HandHeldCheckInToolGetBUResponseDTO result = instance.getBusinessUnitForCheckIn(req, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetBusinessUnitForCheckIn + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetBusinessUnitForCheckIn + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of checkInAssets method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testCheckInAssets() {
        try {
            //Arrange
            AssetSaveRequestListDTO req = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();
            AssetSaveResponseDTO expResult = null;

            //Act
            AssetSaveResponseDTO result = instance.checkInAssets(req, request);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testCheckInAssets + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCheckInAssets + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of checkInAssets method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testCheckInAssets_EmptyRequest() {
        try {
            //Arrange
            AssetSaveRequestListDTO req = new AssetSaveRequestListDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();

            //Act
            AssetSaveResponseDTO result = instance.checkInAssets(req, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCheckInAssets + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCheckInAssets + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getHandHeldToolUsageOperationAndIpSn method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetHandHeldToolUsageOperationAndIpSn() {
        try {
            //Arrange
            HandHeldToolUsageGetOperationRequestDTO req = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();
            AssetUsageIpSnResponseListDTO expResult = null;

            //Act
            AssetUsageIpSnResponseListDTO result = instance.getHandHeldToolUsageOperationAndIpSn(req, request);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetHandHeldToolUsageOperationAndIpSn + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetHandHeldToolUsageOperationAndIpSn + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getHandHeldToolUsageOperationAndIpSn method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetHandHeldToolUsageOperationAndIpSn_EmptyRequest() {
        try {
            //Arrange
            HandHeldToolUsageGetOperationRequestDTO req = new HandHeldToolUsageGetOperationRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();

            //Act
            AssetUsageIpSnResponseListDTO result = instance.getHandHeldToolUsageOperationAndIpSn(req, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetHandHeldToolUsageOperationAndIpSn + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetHandHeldToolUsageOperationAndIpSn + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateAssetsUsageIP method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testUpdateAssetsUsageIP() {
        try {
            //Arrange
            HandHeldToolUsageUpdateIPRequestDTO req = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();
            AssetSaveResponseDTO expResult = null;

            //Act
            AssetSaveResponseDTO result = instance.updateAssetsUsageIP(req, request);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateAssetsUsageIP + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateAssetsUsageIP + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateAssetsUsageIP method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testUpdateAssetsUsageIP_EmptyRequest() {
        try {
            //Arrange
            HandHeldToolUsageUpdateIPRequestDTO req = new HandHeldToolUsageUpdateIPRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();

            //Act
            AssetSaveResponseDTO result = instance.updateAssetsUsageIP(req, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateAssetsUsageIP + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateAssetsUsageIP + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of logOut method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testLogOut() {
        try {
            //Arrange
            HandHeldLogOutRequestDTO req = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();
            HandHeldLogOutResponseDTO expResult = null;

            //Act
            HandHeldLogOutResponseDTO result = instance.logOut(req, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testLogOut + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLogOut + nullRequest + testFailed + e);
        }
    }
    
    /**
     * Test of logOut method, of class HandHeldAssetManagementController.
     */
    //@Ignore
    @Test
    public void testLogOut_EmptyRequest() {
        try {
            //Arrange
            HandHeldLogOutRequestDTO req = new HandHeldLogOutRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            HandHeldAssetManagementController instance = new HandHeldAssetManagementController();

            //Act
            HandHeldLogOutResponseDTO result = instance.logOut(req, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testLogOut + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLogOut + emptyRequest + testFailed + e);
        }
    }
    
}
