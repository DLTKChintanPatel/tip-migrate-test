// LINT_TAG 8E0433B0F8EC093289C14240BCC695F7F7068893FFC20BA615B959D3CE308C01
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
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderOperationResponseListDTO;
import org.junit.AfterClass;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;
import org.junit.BeforeClass;
import org.junit.Test;

import org.junit.Rule;
import org.junit.rules.ExpectedException;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
public class AssetManagementControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "expects a value for";

    private final String testGetLocationCodes = "testGetLocationCodes";
    private final String testUpdateLocations = "testUpdateLocations";
    private final String testGetAsset = "testGetAsset";
    private final String testCheckOutAssets = "testCheckOutAssets";
    private final String testCheckInAssets = "testCheckInAssets";
    private final String testGetGtStatuses = "testGetGtStatuses";
    private final String testGetGtToolCriticalities = "testGetGtToolCriticalities";
    private final String testGetStockRoomLocations = "testGetStockRoomLocations";
    private final String testGetWorkOrderOperations = "testGetWorkOrderOperations";
    private final String testUpdateAssetsUsageWO = "testUpdateAssetsUsageWO";
    private final String testGetAssetUsageIpSns = "testGetAssetUsageIpSns";
    private final String testUpdateAssetsUsageIP = "testUpdateAssetsUsageIP";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    @Rule
    public ExpectedException thrown = ExpectedException.none();

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getLocationCodes method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetLocationCodes() {

        LocationCodeRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        LocationCodeResponseListDTO expResult = null;
        LocationCodeResponseListDTO result = instance.getLocationCodes(req);

        try {
            assertEquals(expResult, result);
            System.out.println(testGetLocationCodes + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLocationCodes + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateLocations method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testUpdateLocations() {

        AssetSaveRequestListDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO expResult = null;
        AssetSaveResponseDTO result = instance.updateLocations(req);

        try {
            assertEquals(expResult, result);
            System.out.println(testUpdateLocations + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateLocations + nullRequest + testFailed + e);
        }

    }

    /**
     * Test of getAsset method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetAsset() {

        AssetRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetResponseDTO expResult = null;
        AssetResponseDTO result = instance.getAsset(req);

        try {
            assertEquals(expResult, result);
            System.out.println(testGetAsset + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAsset + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of checkOutAssets method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testCheckOutAssets() {

        AssetSaveRequestListDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO expResult = null;
        AssetSaveResponseDTO result = instance.checkOutAssets(req);

        try {
            assertEquals(expResult, result);
            System.out.println(testCheckOutAssets + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCheckOutAssets + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of checkInAssets method, of class AssetManagementController.
     */
    //@Ignore
//    @Test
//    public void testCheckInAssets() {
//
//        AssetSaveRequestListDTO req = null;
//        AssetManagementController instance = new AssetManagementController();
//        AssetSaveResponseDTO expResult = null;
//        AssetSaveResponseDTO result = instance.checkInAssets(req);
//
//        try {
//            assertEquals(expResult, result);
//            System.out.println(testCheckInAssets + nullRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testCheckInAssets + nullRequest + testFailed + e);
//        }
//    }

    /**
     * Test of getGtStatuses method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetGtStatuses() {

        GtStatusRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        GtStatusResponseListDTO expResult = null;
        GtStatusResponseListDTO result = instance.getGtStatuses(req);

        try {
            assertEquals(expResult, result);
            System.out.println(testGetGtStatuses + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetGtStatuses + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getGtToolCriticalities method, of class
     * AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetGtToolCriticalities() {

        GtToolCriticalityRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        GtToolCriticalityResponseListDTO expResult = null;
        GtToolCriticalityResponseListDTO result = instance.getGtToolCriticalities(req);

        try {
            assertEquals(expResult, result);
            System.out.println(testGetGtToolCriticalities + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetGtToolCriticalities + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getStockRoomLocations method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetStockRoomLocations() {

        StockRoomLocationRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        StockRoomLocationResponseListDTO expResult = null;
        StockRoomLocationResponseListDTO result = instance.getStockRoomLocations(req);

        try {
            assertEquals(expResult, result);
            System.out.println(testGetStockRoomLocations + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetStockRoomLocations + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getWorkOrderOperations method, of class
     * AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetWorkOrderOperations() {

        WorkOrderOperationRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        WorkOrderOperationResponseListDTO expResult = null;
        WorkOrderOperationResponseListDTO result = instance.getWorkOrderOperations(req);

        try {
            assertEquals(expResult, result);
            System.out.println(testGetWorkOrderOperations + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetWorkOrderOperations + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateAssetsUsageWO method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testUpdateAssetsUsageWO() {

        AssetUsageSaveRequestListDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO expResult = null;
        AssetSaveResponseDTO result = instance.updateAssetsUsageWO(req);

        try {
            assertEquals(expResult, result);
            System.out.println(testUpdateAssetsUsageWO + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateAssetsUsageWO + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getAssetUsageIpSns method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetAssetUsageIpSns() {

        AssetUsageIpSnRequestDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetUsageIpSnResponseListDTO expResult = null;
        AssetUsageIpSnResponseListDTO result = instance.getAssetUsageIpSns(req);

        try {
            assertEquals(expResult, result);
            System.out.println(testGetAssetUsageIpSns + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAssetUsageIpSns + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateAssetsUsageIP method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testUpdateAssetsUsageIP() {

        AssetUsageSaveRequestListDTO req = null;
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO expResult = null;
        AssetSaveResponseDTO result = instance.updateAssetsUsageIP(req);

        try {
            assertEquals(expResult, result);
            System.out.println(testUpdateAssetsUsageIP + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateAssetsUsageIP + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getLocationCodes method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetLocationCodes_EmptyRequest() {
        try {
            //Arrange
            LocationCodeRequestDTO req = new LocationCodeRequestDTO();
            AssetManagementController instance = new AssetManagementController();

            //Act
            LocationCodeResponseListDTO result = instance.getLocationCodes(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetLocationCodes + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLocationCodes + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateLocations method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testUpdateLocations_EmptyRequest() {

        AssetSaveRequestListDTO req = new AssetSaveRequestListDTO();
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO result = instance.updateLocations(req);

        resultValue = result.getMessage();

        try {
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateLocations + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateLocations + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getAsset method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetAsset_EmptyRequest() {
        try {
            //Arrange
            AssetRequestDTO req = new AssetRequestDTO();
            AssetManagementController instance = new AssetManagementController();

            //Act
            AssetResponseDTO result = instance.getAsset(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetAsset + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAsset + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of checkOutAssets method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testCheckOutAssets_EmptyRequest() {

        AssetSaveRequestListDTO req = new AssetSaveRequestListDTO();
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO result = instance.checkOutAssets(req);

        resultValue = result.getMessage();

        try {
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCheckOutAssets + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCheckOutAssets + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of checkInAssets method, of class AssetManagementController.
     */
    //@Ignore
//    @Test
//    public void testCheckInAssets_EmptyRequest() {
//
//        AssetSaveRequestListDTO req = new AssetSaveRequestListDTO();
//        AssetManagementController instance = new AssetManagementController();
//        AssetSaveResponseDTO result = instance.checkInAssets(req);
//
//        resultValue = result.getMessage();
//
//        try {
//            assertTrue(resultValue.contains(expValue));
//            System.out.println(testCheckInAssets + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testCheckInAssets + emptyRequest + testFailed + e);
//        }
//    }

    /**
     * Test of getGtStatuses method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetGtStatuses_EmptyRequest() {
        try {
            //Arrange
            GtStatusRequestDTO req = new GtStatusRequestDTO();
            AssetManagementController instance = new AssetManagementController();

            //Act
            GtStatusResponseListDTO result = instance.getGtStatuses(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetGtStatuses + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetGtStatuses + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getGtToolCriticalities method, of class
     * AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetGtToolCriticalities_EmptyRequest() {
        try {
            //Arrange
            GtToolCriticalityRequestDTO req = new GtToolCriticalityRequestDTO();
            AssetManagementController instance = new AssetManagementController();

            //Act
            GtToolCriticalityResponseListDTO result = instance.getGtToolCriticalities(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetGtToolCriticalities + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetGtToolCriticalities + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getStockRoomLocations method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetStockRoomLocations_EmptyRequest() {
        try {
            //Arrange
            StockRoomLocationRequestDTO req = new StockRoomLocationRequestDTO();
            AssetManagementController instance = new AssetManagementController();

            //Act
            StockRoomLocationResponseListDTO result = instance.getStockRoomLocations(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetStockRoomLocations + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetStockRoomLocations + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getWorkOrderOperations method, of class
     * AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetWorkOrderOperations_EmptyRequest() {
        try {
            //Arrange
            WorkOrderOperationRequestDTO req = new WorkOrderOperationRequestDTO();
            AssetManagementController instance = new AssetManagementController();

            //Act
            WorkOrderOperationResponseListDTO result = instance.getWorkOrderOperations(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetWorkOrderOperations + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetWorkOrderOperations + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateAssetsUsageWO method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testUpdateAssetsUsageWO_EmptyRequest() {

        AssetUsageSaveRequestListDTO req = new AssetUsageSaveRequestListDTO();
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO result = instance.updateAssetsUsageWO(req);

        resultValue = result.getMessage();

        try {
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateAssetsUsageWO + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateAssetsUsageWO + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getAssetUsageIpSns method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testGetAssetUsageIpSns_EmptyRequest() {

        AssetUsageIpSnRequestDTO req = new AssetUsageIpSnRequestDTO();
        AssetManagementController instance = new AssetManagementController();
        AssetUsageIpSnResponseListDTO result = instance.getAssetUsageIpSns(req);

        resultValue = result.getMessage();

        try {
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetAssetUsageIpSns + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAssetUsageIpSns + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateAssetsUsageIP method, of class AssetManagementController.
     */
    //@Ignore
    @Test
    public void testUpdateAssetsUsageIP_EmptyRequest() {

        AssetUsageSaveRequestListDTO req = new AssetUsageSaveRequestListDTO();
        AssetManagementController instance = new AssetManagementController();
        AssetSaveResponseDTO result = instance.updateAssetsUsageIP(req);

        resultValue = result.getMessage();

        try {
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateAssetsUsageIP + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateAssetsUsageIP + emptyRequest + testFailed + e);
        }
    }
}
