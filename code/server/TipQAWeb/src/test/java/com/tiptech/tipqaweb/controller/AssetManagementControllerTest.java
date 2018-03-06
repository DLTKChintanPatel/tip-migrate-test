package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.AssetRequestDTO;
import com.tiptech.tipqaservices.dto.AssetResponseDTO;
import com.tiptech.tipqaservices.dto.AssetSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.AssetSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnRequestDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnResponseListDTO;
import com.tiptech.tipqaservices.dto.AssetUsageSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.GtStatusRequestDTO;
import com.tiptech.tipqaservices.dto.GtStatusResponseListDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityRequestDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityResponseListDTO;
import com.tiptech.tipqaservices.dto.LocationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.LocationCodeResponseListDTO;
import com.tiptech.tipqaservices.dto.StockRoomLocationRequestDTO;
import com.tiptech.tipqaservices.dto.StockRoomLocationResponseListDTO;
import com.tiptech.tipqaservices.dto.WorkOrderOperationRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderOperationResponseListDTO;
import org.hamcrest.CoreMatchers;
import org.junit.AfterClass;
import org.junit.Assert;
import org.junit.BeforeClass;
import org.junit.Test;


import static org.junit.Assert.*;
import static org.junit.Assert.assertThat;
import static org.hamcrest.CoreMatchers.containsString;
import org.junit.Rule;
import org.junit.matchers.JUnitMatchers;
import org.junit.rules.ExpectedException;


/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
public class AssetManagementControllerTest {
    
    @Rule
    public ExpectedException thrown = ExpectedException.none();
    
    @BeforeClass
    public static void setUpClass() {
    }
    
    @AfterClass
    public static void tearDownClass() {
    }

    @Test
    public void testGetLocationCodes_NullRequest() {
        System.out.println("testGetLocationCodes_NullRequest");
        
        LocationCodeRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        LocationCodeResponseListDTO expResult = null;
        LocationCodeResponseListDTO result = instance.getLocationCodes(req);

        try {
            assertEquals(expResult, result);
            System.out.println("testGetLocationCodes_NullRequest Test Passed");
        } catch (AssertionError e) {
            fail("testGetLocationCodes_NullRequest Test failed: " + e);
        }
    }
//    
//    @Test
//    public void testGetLocationCodes_EmptyRequest() {
//        System.out.println("testGetLocationCodes_EmptyRequest");
//        String expResult = "LocationCode request expects a value for the following";
//        
//        LocationCodeRequestDTO req = new LocationCodeRequestDTO();
//            AssetManagementController instance = new AssetManagementController();
//            //LocationCodeResponseListDTO expResult = new LocationCodeResponseListDTO();
//            LocationCodeResponseListDTO result = instance.getLocationCodes(req);
//            
//            String resultString = result.toString();
//            
//            System.out.println("This is what Result String contains: " + resultString);
//            //Assert.assertTrue(resultString.contains(expResult));
//        
////        try {
////            LocationCodeRequestDTO req = new LocationCodeRequestDTO();
////            AssetManagementController instance = new AssetManagementController();
////            //LocationCodeResponseListDTO expResult = new LocationCodeResponseListDTO();
////            LocationCodeResponseListDTO result = instance.getLocationCodes(req);
////            
////            String resultString = result.toString();
////            
////            Assert.assertTrue(resultString.contains(expResult));
//////            Assert.assertThat(result, CoreMatchers.containsString(expResult));
////            
////            //Assert.assertThat(result, JUnitMatchers.containsString(expResult));
////
////            System.out.println("testGetLocationCodes_EmptyRequest Test Passed");
////        } catch (AssertionError e) {
////            fail("testGetLocationCodes_EmptyRequest Test failed, exception not handled: " + e);
////        }
//    }
    

    /**
     * Test of updateLocations method, of class AssetManagementController.
     */
    @Test
    public void testUpdateLocations_NullRequest() {
        System.out.println("testUpdateLocations_NullRequest");
        AssetSaveRequestListDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO expResult = null;
        AssetSaveResponseDTO result = instance.updateLocations(req);
        
        try {
            assertEquals(expResult, result);
            System.out.println("testUpdateLocations_NullRequest Test Passed");
        } catch (AssertionError e) {
            fail("testUpdateLocations_NullRequest Test failed: " + e);
        }

    }
    
//    /**
//     * Test of updateLocations method, of class AssetManagementController.
//     */
//    @Test
//    public void testUpdateLocations_EmptyRequest() {
//        System.out.println("testUpdateLocations_EmptyRequest");
//
//        AssetSaveRequestListDTO req = new AssetSaveRequestListDTO();
//        AssetManagementController instance = new AssetManagementController();
//        AssetSaveResponseDTO expResult = null;
//        AssetSaveResponseDTO result = instance.updateLocations(req);
//        thrown.expect(NullPointerException.class);
//        thrown.expectMessage(containsString("ERROR AssetManagementController"));
//        
//        try {
//            assertEquals(expResult, result);
//            System.out.println("Update Location Codes Empty Request Test Passed");
//        } catch (AssertionError e) {
//            System.out.println("Update Location Codes Empty Request Test failed: " + e);
//        }
//
//    }

    /**
     * Test of getAsset method, of class AssetManagementController.
     */
    @Test
    public void testGetAsset_NullRequest() {
        System.out.println("testGetAsset_NullRequest");
        AssetRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetResponseDTO expResult = null;
        AssetResponseDTO result = instance.getAsset(req);
        
        try {
            assertEquals(expResult, result);
            System.out.println("testGetAsset_NullRequest Test Passed");
        } catch (AssertionError e) {
            fail("testGetAsset_NullRequest Test failed: " + e);
        }
    }

    /**
     * Test of checkOutAssets method, of class AssetManagementController.
     */
    @Test
    public void testCheckOutAssets_NullRequest() {
        System.out.println("testCheckOutAssets_NullRequest");
        AssetSaveRequestListDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO expResult = null;
        AssetSaveResponseDTO result = instance.checkOutAssets(req);
        
        try {
            assertEquals(expResult, result);
            System.out.println("testCheckOutAssets_NullRequest Test Passed");
        } catch (AssertionError e) {
            fail("testCheckOutAssets_NullRequest Test failed: " + e);
        }
    }

    /**
     * Test of checkInAssets method, of class AssetManagementController.
     */
    @Test
    public void testCheckInAssets_NullRequest() {
        System.out.println("testCheckInAssets_NullRequest");
        AssetSaveRequestListDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO expResult = null;
        AssetSaveResponseDTO result = instance.checkInAssets(req);
        
        try {
            assertEquals(expResult, result);
            System.out.println("testCheckInAssets_NullRequest Test Passed");
        } catch (AssertionError e) {
            fail("testCheckInAssets_NullRequest Test failed: " + e);
        }
    }

    /**
     * Test of getGtStatuses method, of class AssetManagementController.
     */
    @Test
    public void testGetGtStatuses_NullRequest() {
        System.out.println("testGetGtStatuses_NullRequest");
        GtStatusRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        GtStatusResponseListDTO expResult = null;
        GtStatusResponseListDTO result = instance.getGtStatuses(req);
        
        try {
            assertEquals(expResult, result);
            System.out.println("testGetGtStatuses_NullRequest Test Passed");
        } catch (AssertionError e) {
            fail("testGetGtStatuses_NullRequest Test failed: " + e);
        }
    }

    /**
     * Test of getGtToolCriticalities method, of class AssetManagementController.
     */
    @Test
    public void testGetGtToolCriticalities_NullRequest() {
        System.out.println("testGetGtToolCriticalities_NullRequest");
        GtToolCriticalityRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        GtToolCriticalityResponseListDTO expResult = null;
        GtToolCriticalityResponseListDTO result = instance.getGtToolCriticalities(req);
        
        try {
            assertEquals(expResult, result);
            System.out.println("testGetGtToolCriticalities_NullRequest Test Passed");
        } catch (AssertionError e) {
            fail("testGetGtToolCriticalities_NullRequest Test failed: " + e);
        }        
    }

    /**
     * Test of getStockRoomLocations method, of class AssetManagementController.
     */
    @Test
    public void testGetStockRoomLocations_NullRequest() {
        System.out.println("testGetStockRoomLocations_NullRequest");
        StockRoomLocationRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        StockRoomLocationResponseListDTO expResult = null;
        StockRoomLocationResponseListDTO result = instance.getStockRoomLocations(req);
        
        try {
            assertEquals(expResult, result);
            System.out.println("testGetStockRoomLocations_NullRequest Test Passed");
        } catch (AssertionError e) {
            fail("testGetStockRoomLocations_NullRequest Test failed: " + e);
        } 
    }

    /**
     * Test of getWorkOrderOperations method, of class AssetManagementController.
     */
    @Test
    public void testGetWorkOrderOperations_NullRequest() {
        System.out.println("testGetWorkOrderOperations_NullRequest");
        WorkOrderOperationRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        WorkOrderOperationResponseListDTO expResult = null;
        WorkOrderOperationResponseListDTO result = instance.getWorkOrderOperations(req);
        
        try {
            assertEquals(expResult, result);
            System.out.println("testGetWorkOrderOperations_NullRequest Test Passed");
        } catch (AssertionError e) {
            fail("testGetWorkOrderOperations_NullRequest Test failed: " + e);
        } 
    }

    /**
     * Test of updateAssetsUsageWO method, of class AssetManagementController.
     */
    @Test
    public void testUpdateAssetsUsageWO_NullRequest() {
        System.out.println("testUpdateAssetsUsageWO_NullRequest");
        AssetUsageSaveRequestListDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO expResult = null;
        AssetSaveResponseDTO result = instance.updateAssetsUsageWO(req);
        
        try {
            assertEquals(expResult, result);
            System.out.println("testUpdateAssetsUsageWO_NullRequest Test Passed");
        } catch (AssertionError e) {
            fail("testUpdateAssetsUsageWO_NullRequest Test failed: " + e);
        } 
    }

    /**
     * Test of getAssetUsageIpSns method, of class AssetManagementController.
     */
    @Test
    public void testGetAssetUsageIpSns_NullRequest() {
        System.out.println("testGetAssetUsageIpSns_NullRequest");
        AssetUsageIpSnRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetUsageIpSnResponseListDTO expResult = null;
        AssetUsageIpSnResponseListDTO result = instance.getAssetUsageIpSns(req);
        
        try {
            assertEquals(expResult, result);
            System.out.println("testGetAssetUsageIpSns_NullRequest Test Passed");
        } catch (AssertionError e) {
            fail("testGetAssetUsageIpSns_NullRequest Test failed: " + e);
        } 
    }

    /**
     * Test of updateAssetsUsageIP method, of class AssetManagementController.
     */
    @Test
    public void testUpdateAssetsUsageIP_NullRequest() {
        System.out.println("testUpdateAssetsUsageIP_NullRequest");
        AssetUsageSaveRequestListDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO expResult = null;
        AssetSaveResponseDTO result = instance.updateAssetsUsageIP(req);
        
        try {
            assertEquals(expResult, result);
            System.out.println("testUpdateAssetsUsageIP_NullRequest Test Passed");
        } catch (AssertionError e) {
            fail("testUpdateAssetsUsageIP_NullRequest Test failed: " + e);
        }
    }
    
}
