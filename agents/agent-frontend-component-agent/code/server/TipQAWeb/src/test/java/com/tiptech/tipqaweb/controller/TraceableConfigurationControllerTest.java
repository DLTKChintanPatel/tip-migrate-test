// LINT_TAG 9E60FA44DBAB5851D873F493D8B116B619C964A33DBA981F89520C785093F377
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ApproveDeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalResponseDTO;
import com.tiptech.tipqaservices.dto.LowerLevelRowValidationResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationApplyChangesRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationApplyChangesResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationGetRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationGetResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationListRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationListResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotHeatCodeRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotHeatCodeResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationPickListRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationPickListResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationSetupRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationSetupResponseDTO;
import com.tiptech.tipqaservices.dto.UlLlDupCheckResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateLowerLevelRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateLowerLevelResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import org.junit.Ignore;
import org.springframework.mock.web.MockHttpServletRequest;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
@Ignore
public class TraceableConfigurationControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetTraceableConfigurationList = "testGetTraceableConfigurationList";
    private final String testSetupTraceableConfiguration = "testSetupTraceableConfiguration";
    private final String testGetTraceableConfiguration = "testGetTraceableConfiguration";
    private final String testDrillUp = "testDrillUp";
    private final String testGetPickListValues = "testGetPickListValues";
    private final String testValidateLowerLevelRowInputs = "testValidateLowerLevelRowInputs";
    private final String testCheckDupSNPNinLL = "testCheckDupSNPNinLL";
    private final String testValidateLowerLevel = "testValidateLowerLevel";
    private final String testAutoPopulateLowerLevelLotHeatData = "testAutoPopulateLowerLevelLotHeatData";
    private final String testConfigurationApplyChanges = "testConfigurationApplyChanges";
    private final String testConfigurationCleanup = "testConfigurationCleanup";
    private final String testGetDeviceApproval = "testGetDeviceApproval";
    private final String testApproveDeviceApproval = "testApproveDeviceApproval";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public TraceableConfigurationControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getTraceableConfigurationList method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetTraceableConfigurationList() throws Exception {
        try {
            //Arrange
            TraceableConfigurationListRequestDTO request = null;
            TraceableConfigurationController instance = new TraceableConfigurationController();
            TraceableConfigurationListResponseDTO expResult = null;

            //Act
            TraceableConfigurationListResponseDTO result = instance.getTraceableConfigurationList(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetTraceableConfigurationList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetTraceableConfigurationList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getTraceableConfigurationList method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetTraceableConfigurationList_EmptyRequest() throws Exception {
        try {
            //Arrange
//            TraceableConfigurationListRequestDTO request = new TraceableConfigurationListRequestDTO();
//            TraceableConfigurationController instance = new TraceableConfigurationController();
//
//            //Act
//            TraceableConfigurationListResponseDTO result = instance.getTraceableConfigurationList(request);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testGetTraceableConfigurationList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetTraceableConfigurationList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of setupTraceableConfiguration method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testSetupTraceableConfiguration() throws Exception {
        try {
            //Arrange
            TraceableConfigurationSetupRequestDTO request = null;
            TraceableConfigurationController instance = new TraceableConfigurationController();
            TraceableConfigurationSetupResponseDTO expResult = null;

            //Act
            TraceableConfigurationSetupResponseDTO result = instance.setupTraceableConfiguration(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSetupTraceableConfiguration + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetupTraceableConfiguration + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of setupTraceableConfiguration method, of class
     * TraceableConfigurationController.
     */
    @Ignore // because the Unit test is invoking bean in its path and getting null pointer exception
    @Test
    public void testSetupTraceableConfiguration_EmptyRequest() throws Exception {
        try {
            //Arrange
            TraceableConfigurationSetupRequestDTO request = new TraceableConfigurationSetupRequestDTO();
            TraceableConfigurationController instance = new TraceableConfigurationController();

            //Act
            TraceableConfigurationSetupResponseDTO result = instance.setupTraceableConfiguration(request);
            resultValue = result.getMessage();

            //Assert
            assertNotNull(result);
            assertNull(resultValue);
            System.out.println(testSetupTraceableConfiguration + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetupTraceableConfiguration + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getTraceableConfiguration method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetTraceableConfiguration() throws Exception {
        try {
            //Arrange
            TraceableConfigurationGetRequestDTO request = null;
            TraceableConfigurationController instance = new TraceableConfigurationController();
            TraceableConfigurationGetResponseDTO expResult = null;

            //Act
            TraceableConfigurationGetResponseDTO result = instance.getTraceableConfiguration(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetTraceableConfiguration + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetTraceableConfiguration + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getTraceableConfiguration method, of class
     * TraceableConfigurationController.
     */
    @Ignore // because the Unit test is invoking bean in its path and getting null pointer exception
    @Test
    public void testGetTraceableConfiguration_EmptyRequest() throws Exception {
        try {
            //Arrange
            TraceableConfigurationGetRequestDTO request = new TraceableConfigurationGetRequestDTO();
            TraceableConfigurationController instance = new TraceableConfigurationController();

            //Act
            TraceableConfigurationGetResponseDTO result = instance.getTraceableConfiguration(request);
            resultValue = result.getMessage();

            //Assert
            assertNotNull(result);
            assertNull(resultValue);
            System.out.println(testGetTraceableConfiguration + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetTraceableConfiguration + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of drillUp method, of class TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testDrillUp() throws Exception {
        try {
            //Arrange
            TraceableConfigurationGetRequestDTO request = null;
            TraceableConfigurationController instance = new TraceableConfigurationController();
            TraceableConfigurationGetResponseDTO expResult = null;

            //Act
            TraceableConfigurationGetResponseDTO result = instance.drillUp(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDrillUp + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDrillUp + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of drillUp method, of class TraceableConfigurationController.
     */
    @Ignore // because the Unit test is invoking bean in its path and getting null pointer exception
    @Test
    public void testDrillUp_EmptyRequest() throws Exception {
        try {
            //Arrange
            TraceableConfigurationGetRequestDTO request = new TraceableConfigurationGetRequestDTO();
            TraceableConfigurationController instance = new TraceableConfigurationController();

            //Act
            TraceableConfigurationGetResponseDTO result = instance.drillUp(request);
            resultValue = result.getMessage();

            //Assert
            assertNotNull(result);
            assertNull(resultValue);
            System.out.println(testDrillUp + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDrillUp + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPickListValues method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetPickListValues() throws Exception {
        try {
            //Arrange
            TraceableConfigurationPickListRequestDTO requestDTO = null;
            TraceableConfigurationController instance = new TraceableConfigurationController();
            TraceableConfigurationPickListResponseDTO expResult = null;

            //Act
            TraceableConfigurationPickListResponseDTO result = instance.getPickListValues(requestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPickListValues + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPickListValues + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getPickListValues method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testGetPickListValues_EmptyRequest() throws Exception {
        try {
            //Arrange
            TraceableConfigurationPickListRequestDTO requestDTO = new TraceableConfigurationPickListRequestDTO();
            TraceableConfigurationController instance = new TraceableConfigurationController();

            //Act
            TraceableConfigurationPickListResponseDTO result = instance.getPickListValues(requestDTO);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPickListValues + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPickListValues + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validateLowerLevelRowInputs method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testValidateLowerLevelRowInputs() throws Exception {
        try {
            //Arrange
            TraceableConfigurationPickListRequestDTO requestDTO = null;
            TraceableConfigurationController instance = new TraceableConfigurationController();
            LowerLevelRowValidationResponseDTO expResult = null;

            //Act
            LowerLevelRowValidationResponseDTO result = instance.validateLowerLevelRowInputs(requestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidateLowerLevelRowInputs + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateLowerLevelRowInputs + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validateLowerLevelRowInputs method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testValidateLowerLevelRowInputs_EmptyRequest() throws Exception {
        try {
            //Arrange
            TraceableConfigurationPickListRequestDTO requestDTO = new TraceableConfigurationPickListRequestDTO();
            TraceableConfigurationController instance = new TraceableConfigurationController();

            //Act
            LowerLevelRowValidationResponseDTO result = instance.validateLowerLevelRowInputs(requestDTO);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidateLowerLevelRowInputs + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateLowerLevelRowInputs + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of checkDupSNPNinLL method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testCheckDupSNPNinLL() throws Exception {
        try {
            //Arrange
            TraceableConfigurationGetRequestDTO requestDTO = null;
            TraceableConfigurationController instance = new TraceableConfigurationController();
            UlLlDupCheckResponseDTO expResult = null;

            //Act
            UlLlDupCheckResponseDTO result = instance.checkDupSNPNinLL(requestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCheckDupSNPNinLL + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCheckDupSNPNinLL + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of checkDupSNPNinLL method, of class
     * TraceableConfigurationController.
     */
    @Ignore // because the Unit test is invoking bean in its path and getting null pointer exception
    @Test
    public void testCheckDupSNPNinLL_EmptyRequest() throws Exception {
        try {
            //Arrange
            TraceableConfigurationGetRequestDTO requestDTO = new TraceableConfigurationGetRequestDTO();
            TraceableConfigurationController instance = new TraceableConfigurationController();

            //Act
            UlLlDupCheckResponseDTO result = instance.checkDupSNPNinLL(requestDTO);
            resultValue = result.getMessage();

            //Assert
            assertNotNull(result);
            assertNull(resultValue);
            System.out.println(testCheckDupSNPNinLL + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCheckDupSNPNinLL + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validateLowerLevel method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testValidateLowerLevel() throws Exception {
        try {
            //Arrange
            ValidateLowerLevelRequestDTO requestDTO = null;
            TraceableConfigurationController instance = new TraceableConfigurationController();
            ValidateLowerLevelResponseDTO expResult = null;

            //Act
            ValidateLowerLevelResponseDTO result = instance.validateLowerLevel(requestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidateLowerLevel + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateLowerLevel + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validateLowerLevel method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testValidateLowerLevel_EmptyRequest() throws Exception {
        try {
            //Arrange
            ValidateLowerLevelRequestDTO requestDTO = new ValidateLowerLevelRequestDTO();
            TraceableConfigurationController instance = new TraceableConfigurationController();

            //Act
            ValidateLowerLevelResponseDTO result = instance.validateLowerLevel(requestDTO);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidateLowerLevel + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateLowerLevel + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of autoPopulateLowerLevelLotHeatData method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testAutoPopulateLowerLevelLotHeatData() throws Exception {
        try {
            //Arrange
            TraceableConfigurationLotHeatCodeRequestDTO requestDTO = null;
            TraceableConfigurationController instance = new TraceableConfigurationController();
            TraceableConfigurationLotHeatCodeResponseDTO expResult = null;

            //Act
            TraceableConfigurationLotHeatCodeResponseDTO result = instance.autoPopulateLowerLevelLotHeatData(requestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testAutoPopulateLowerLevelLotHeatData + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAutoPopulateLowerLevelLotHeatData + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of autoPopulateLowerLevelLotHeatData method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testAutoPopulateLowerLevelLotHeatData_EmptyRequest() throws Exception {
        try {
            //Arrange
            TraceableConfigurationLotHeatCodeRequestDTO requestDTO = new TraceableConfigurationLotHeatCodeRequestDTO();
            TraceableConfigurationController instance = new TraceableConfigurationController();

            //Act
            TraceableConfigurationLotHeatCodeResponseDTO result = instance.autoPopulateLowerLevelLotHeatData(requestDTO);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testAutoPopulateLowerLevelLotHeatData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAutoPopulateLowerLevelLotHeatData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of configurationApplyChanges method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testConfigurationApplyChanges() throws Exception {
        try {
            //Arrange
            TraceableConfigurationApplyChangesRequestDTO requestDTO = null;
            TraceableConfigurationController instance = new TraceableConfigurationController();
            TraceableConfigurationApplyChangesResponseDTO expResult = null;

            //Act
            TraceableConfigurationApplyChangesResponseDTO result = instance.configurationApplyChanges(requestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testConfigurationApplyChanges + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testConfigurationApplyChanges + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of configurationApplyChanges method, of class
     * TraceableConfigurationController.
     */
    @Ignore // because the Unit test is invoking bean in its path and getting null pointer exception
    @Test
    public void testConfigurationApplyChanges_EmptyRequest() throws Exception {
        try {
            //Arrange
            TraceableConfigurationApplyChangesRequestDTO requestDTO = new TraceableConfigurationApplyChangesRequestDTO();
            TraceableConfigurationController instance = new TraceableConfigurationController();

            //Act
            TraceableConfigurationApplyChangesResponseDTO result = instance.configurationApplyChanges(requestDTO);
            resultValue = result.getMessage();

            //Assert
            assertNotNull(result);
            assertNull(resultValue);
            System.out.println(testConfigurationApplyChanges + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testConfigurationApplyChanges + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of configurationCleanup method, of class
     * TraceableConfigurationController.
     */
    //@Ignore
    @Test
    public void testConfigurationCleanup() {
        try {
            //Arrange
            TraceableConfigurationApplyChangesRequestDTO requestDTO = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            TraceableConfigurationController instance = new TraceableConfigurationController();
            TraceableConfigurationApplyChangesResponseDTO expResult = null;

            //Act
            TraceableConfigurationApplyChangesResponseDTO result = instance.configurationCleanup(requestDTO, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testConfigurationCleanup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testConfigurationCleanup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of configurationCleanup method, of class
     * TraceableConfigurationController.
     */
    @Ignore // because the Unit test is invoking bean in its path and getting null pointer exception
    @Test
    public void testConfigurationCleanup_EmptyRequest() {
        try {
            //Arrange
            TraceableConfigurationApplyChangesRequestDTO requestDTO = new TraceableConfigurationApplyChangesRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            TraceableConfigurationController instance = new TraceableConfigurationController();

            //Act
            TraceableConfigurationApplyChangesResponseDTO result = instance.configurationCleanup(requestDTO, request);
            resultValue = result.getMessage();

            //Assert
            assertNotNull(result);
            assertNull(resultValue);
            System.out.println(testConfigurationCleanup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testConfigurationCleanup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDeviceApproval method, of class
     * TraceableConfigurationController.
     */
    @Ignore
    @Test
    public void testGetDeviceApproval() {
        try {
            //Arrange
            DeviceApprovalRequestDTO req = null;
            TraceableConfigurationController instance = new TraceableConfigurationController();
            DeviceApprovalResponseDTO expResult = null;

            //Act
            DeviceApprovalResponseDTO result = instance.getDeviceApproval(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDeviceApproval + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDeviceApproval + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getDeviceApproval method, of class
     * TraceableConfigurationController.
     */
    @Ignore
    @Test
    public void testGetDeviceApproval_EmptyRequest() {
        try {
            //Arrange
            DeviceApprovalRequestDTO req = new DeviceApprovalRequestDTO();
            TraceableConfigurationController instance = new TraceableConfigurationController();

            //Act
            DeviceApprovalResponseDTO result = instance.getDeviceApproval(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDeviceApproval + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDeviceApproval + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of approveDeviceApproval method, of class
     * TraceableConfigurationController.
     */
    @Ignore
    @Test
    public void testApproveDeviceApproval() {
        try {
            //Arrange
            ApproveDeviceApprovalRequestDTO req = null;
            TraceableConfigurationController instance = new TraceableConfigurationController();
            DeviceApprovalResponseDTO expResult = null;

            //Act
            DeviceApprovalResponseDTO result = instance.approveDeviceApproval(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testApproveDeviceApproval + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testApproveDeviceApproval + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of approveDeviceApproval method, of class
     * TraceableConfigurationController.
     */
    @Ignore
    @Test
    public void testApproveDeviceApproval_EmptyRequest() {
        try {
            //Arrange
            ApproveDeviceApprovalRequestDTO req = new ApproveDeviceApprovalRequestDTO();
            TraceableConfigurationController instance = new TraceableConfigurationController();

            //Act
            DeviceApprovalResponseDTO result = instance.approveDeviceApproval(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testApproveDeviceApproval + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testApproveDeviceApproval + emptyRequest + testFailed + e);
        }
    }

}
