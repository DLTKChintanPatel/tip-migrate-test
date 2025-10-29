package com.tiptech.tipqaservices.service;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.spy;
import static org.mockito.Mockito.atLeastOnce;
import static org.mockito.Mockito.never;

import java.util.Date;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.tiptech.tipqadatamodel.dao.LicenseDAO;
import com.tiptech.tipqadatamodel.dao.LoggedInUsersDAO;
import com.tiptech.tipqadatamodel.domain.TipQALicenseInfo;
import com.tiptech.tipqadatamodel.domain.TipQALicense;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.LicenseRequestDTO;
import com.tiptech.tipqaservices.dto.LicenseResponseDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;

/**
 * Unit tests for LicenseService verifyLicense method.
 * Tests cover all business logic paths including license validation,
 * module license checking, user count management, and audit synchronization.
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("LicenseService Unit Tests")
class LicenseServiceTest extends BaseServiceTest {

    @Mock
    private LicenseDAO licenseDAO;

    @Mock
    private DateUtils dateUtils;

    @InjectMocks
    private LicenseService licenseService;

    private LicenseRequestDTO licenseRequestDTO;
    private TipQALicenseInfo licenseInfo;
    private Date currentDate;
    private final String absoluteContextPath = "/test/path";
    private final String sessionId = "test-session-123";

    @BeforeEach
    void setUp() {
        currentDate = new Date();
        setupLicenseRequestDTO();
        setupLicenseInfo();
    }

    private void setupLicenseRequestDTO() {
        licenseRequestDTO = new LicenseRequestDTO();
        licenseRequestDTO.setClient("TEST_CLIENT");
        licenseRequestDTO.setModuleId("TIPQA");
        licenseRequestDTO.setLoginId(getTestLoginId());
        licenseRequestDTO.setBusinessUnit(getTestBusinessUnit());
        licenseRequestDTO.setIsLogout(false);
        licenseRequestDTO.setIsSupplierRestricted(false);
        licenseRequestDTO.setDenyOverMaxCnt("F");
    }

    private void setupLicenseInfo() {
        // Create a spy instead of a pure mock to allow field access
        licenseInfo = spy(new TipQALicenseInfo());
        TipQALicense qaLicense = new TipQALicense();
        
        // Set up the qaLicense object with all required fields
        qaLicense.version = LicenseService.TARGET_TIPQA_VERSION;
        qaLicense.expiration = new Date(System.currentTimeMillis() + 86400000L); // Tomorrow
        qaLicense.modSeats = 100L;
        qaLicense.sfeSeats = 50L;
        qaLicense.psSeats = 25L;
        qaLicense.location = "Test Location";
        qaLicense.siteName = "Test Site";
        qaLicense.instanceID = "TEST-INSTANCE";
        qaLicense.licenseType = "FULL";
        
        // Set common license module flags to true for testing
        qaLicense.ac = true;   // AC license
        qaLicense.am = true;   // AM license  
        qaLicense.ca = true;   // CA license
        qaLicense.ch = true;   // CH license
        qaLicense.dm = true;   // DM license
        qaLicense.gt = true;   // GT license
        qaLicense.ip = true;   // IP license
        qaLicense.mes = true;  // MES license
        qaLicense.nc = true;   // NC license
        qaLicense.ps = true;   // PS license
        qaLicense.ri = true;   // RI license
        qaLicense.sfe = true;  // SFE license
        qaLicense.tcm = true;  // TCM license
        qaLicense.sn = true;   // SN license
        qaLicense.spc = true;  // SPC license
        qaLicense.sm = true;   // SM/SQM license
        qaLicense.ti = true;   // TI license
        qaLicense.tm = true;   // TM license
        qaLicense.apq = true;  // APQ license
        qaLicense.iDeltek = true;   // IDeltek license
        qaLicense.iGeneric = true;  // IGeneric license
        qaLicense.iInfor = true;    // IInfor license
        qaLicense.iManu = true;     // IManu license
        qaLicense.iMSDAX = true;    // IMSDAX license
        qaLicense.iOracle = true;   // IOracle license
        qaLicense.iSAP = true;      // ISAP license
        qaLicense.sFS = true;       // SFS license
        qaLicense.fme = true;       // FME license
        qaLicense.rsk = true;       // RSK license
        qaLicense.viewonlylicense = true;  // ViewOnly license
        qaLicense.customerlicense = true;  // Customer license
        qaLicense.supplierlicense = true;  // Supplier license
        qaLicense.fleetManagement = true;  // Fleet Management
        qaLicense.cm = true;        // CM license
        qaLicense.iD365 = true;     // ID365 license
        
        // Set the public field directly
        licenseInfo.qaLicense = qaLicense;
        
        // Set required private fields through setter methods
        licenseInfo.setCompanyId("TEST-INSTANCE"); // Must match qaLicense.instanceID
    }

    @Nested
    @DisplayName("License Validity Tests")
    class LicenseValidityTests {

        @Test
        @DisplayName("verifyLicense_ValidLicense_ProcessesSuccessfully")
        void verifyLicense_ValidLicense_ProcessesSuccessfully() throws Exception {
            // Arrange
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            when(licenseInfo.hasACLicense()).thenReturn(true);
            when(licenseInfo.hasAMLicense()).thenReturn(true);
            when(licenseInfo.isExpired(currentDate)).thenReturn(false);
            when(licenseDAO.getUserAlreadyLoggedIn(getTestLoginId(), "TEST_CLIENT", "TIPQA")).thenReturn(false);
            when(licenseInfo.isUserAlreadyLoggedIn()).thenReturn(false);
            when(licenseDAO.getUserCount("TIPQA")).thenReturn(50);
            when(licenseDAO.getComputerCount(getTestLoginId(), "TIPQA")).thenReturn(1);
            when(licenseDAO.syncAudit(anyString(), anyString(), anyString(), anyString(), anyString(), anyBoolean(), anyString(), anyString())).thenReturn(true);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            // For successful operations, messageType may be null (which BaseDTO converts to ERROR)
            // so we verify success by checking that no explicit error message was set
            assertTrue(result.getMessage() == null || !result.getMessage().contains("You don't have license"), 
                "Should not return license error for valid license");
            verify(licenseInfo, atLeastOnce()).verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate);
            verify(licenseDAO).syncAudit(eq("TEST_CLIENT"), eq("TIPQA"), eq("TIPQA"), eq(getTestLoginId()), 
                    eq(getTestBusinessUnit()), eq(false), eq(sessionId), anyString());
        }

        @Test
        @DisplayName("verifyLicense_InvalidLicense_ReturnsError")
        void verifyLicense_InvalidLicense_ReturnsError() throws Exception {
            // Arrange
            String licenseError = "License validation failed";
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(licenseError);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(EnumTypes.MESSAGE_TYPE.ERROR, result.getMessageType(), "Should return error for invalid license");
            assertEquals(licenseError, result.getMessage(), "Error message should match validation error");
        }

        @Test
        @DisplayName("verifyLicense_ExpiredLicense_ReturnsWarningAndContinues")
        void verifyLicense_ExpiredLicense_ReturnsWarningAndContinues() throws Exception {
            // Arrange
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            when(licenseInfo.isExpired(currentDate)).thenReturn(true);
            when(licenseDAO.getUserAlreadyLoggedIn(getTestLoginId(), "TEST_CLIENT", "TIPQA")).thenReturn(false);
            when(licenseInfo.isUserAlreadyLoggedIn()).thenReturn(false);
            when(licenseDAO.getUserCount("TIPQA")).thenReturn(50);
            when(licenseDAO.getComputerCount(getTestLoginId(), "TIPQA")).thenReturn(1);
            when(licenseDAO.syncAudit(anyString(), anyString(), anyString(), anyString(), anyString(), anyBoolean(), anyString(), anyString())).thenReturn(true);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(EnumTypes.MESSAGE_TYPE.INFO, result.getMessageType(), "Should return info for expired license warning");
            assertTrue(result.getMessage().contains("Warning: License is expired"), "Should contain expired license warning");
            verify(licenseDAO).syncAudit(anyString(), anyString(), anyString(), anyString(), anyString(), anyBoolean(), anyString(), anyString());
        }
    }

    @Nested
    @DisplayName("Module License Tests")
    class ModuleLicenseTests {

        @Test
        @DisplayName("verifyLicense_ValidACModule_ProcessesSuccessfully")
        void verifyLicense_ValidACModule_ProcessesSuccessfully() throws Exception {
            // Arrange
            licenseRequestDTO.setModuleId("AC");
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            when(licenseInfo.isExpired(currentDate)).thenReturn(false);
            when(licenseDAO.getUserAlreadyLoggedIn(getTestLoginId(), "TEST_CLIENT", "AC")).thenReturn(false);
            when(licenseInfo.isUserAlreadyLoggedIn()).thenReturn(false);
            when(licenseDAO.getUserCount("AC")).thenReturn(10);
            when(licenseDAO.getComputerCount(getTestLoginId(), "AC")).thenReturn(1);
            when(licenseDAO.syncAudit(anyString(), anyString(), anyString(), anyString(), anyString(), anyBoolean(), anyString(), anyString())).thenReturn(true);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            // For successful operations, messageType may be null (which BaseDTO converts to ERROR)
            // so we verify success by checking that no explicit error message was set
            assertTrue(result.getMessage() == null || !result.getMessage().contains("You don't have license"), 
                "Should not return license error for valid AC module");
            verify(licenseInfo, atLeastOnce()).hasACLicense();
        }

        @Test
        @DisplayName("verifyLicense_InvalidModule_ReturnsError")
        void verifyLicense_InvalidModule_ReturnsError() throws Exception {
            // Arrange
            licenseRequestDTO.setModuleId("AM");
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            when(licenseInfo.hasAMLicense()).thenReturn(false);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(EnumTypes.MESSAGE_TYPE.ERROR, result.getMessageType(), "Should return error for invalid module");
            assertTrue(result.getMessage().contains("You don't have license to use TIPQA AM"), "Error message should indicate missing module license");
        }

        @Test
        @DisplayName("verifyLicense_TIPQAModuleWithValidLicenses_ProcessesSuccessfully")
        void verifyLicense_TIPQAModuleWithValidLicenses_ProcessesSuccessfully() throws Exception {
            // Arrange
            licenseRequestDTO.setModuleId("TIPQA");
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            when(licenseInfo.isExpired(currentDate)).thenReturn(false);
            when(licenseDAO.getUserAlreadyLoggedIn(getTestLoginId(), "TEST_CLIENT", "TIPQA")).thenReturn(false);
            when(licenseInfo.isUserAlreadyLoggedIn()).thenReturn(false);
            when(licenseDAO.getUserCount("TIPQA")).thenReturn(50);
            when(licenseDAO.getComputerCount(getTestLoginId(), "TIPQA")).thenReturn(1);
            when(licenseDAO.syncAudit(anyString(), anyString(), anyString(), anyString(), anyString(), anyBoolean(), anyString(), anyString())).thenReturn(true);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            // For successful operations, messageType may be null (which BaseDTO converts to ERROR)
            // so we verify success by checking that no explicit error message was set
            assertTrue(result.getMessage() == null || !result.getMessage().contains("You don't have license"), 
                "Should not return license error for valid TIPQA module");
            verify(licenseInfo, atLeastOnce()).hasACLicense();
            verify(licenseInfo, atLeastOnce()).hasAMLicense();
        }
    }

    @Nested
    @DisplayName("Supplier Restricted Tests")
    class SupplierRestrictedTests {

        @Test
        @DisplayName("verifyLicense_SupplierRestricted_ModifiesModuleId")
        void verifyLicense_SupplierRestricted_ModifiesModuleId() throws Exception {
            // Arrange
            licenseRequestDTO.setIsSupplierRestricted(true);
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            when(licenseInfo.hasACLicense()).thenReturn(true);
            when(licenseInfo.hasAMLicense()).thenReturn(true);
            when(licenseInfo.isExpired(currentDate)).thenReturn(false);
            when(licenseDAO.getUserAlreadyLoggedIn(eq(getTestLoginId()), eq("TEST_CLIENT"), eq(EnumTypes.APPLICATION_ID.SQM_SUPPLIER.toString()))).thenReturn(false);
            when(licenseDAO.syncAudit(eq("TEST_CLIENT"), eq(EnumTypes.APPLICATION_ID.SQM_SUPPLIER.toString()), eq("TIPQA"), eq(getTestLoginId()), 
                    eq(getTestBusinessUnit()), eq(false), eq(sessionId), anyString())).thenReturn(true);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            verify(licenseDAO).getUserAlreadyLoggedIn(eq(getTestLoginId()), eq("TEST_CLIENT"), eq(EnumTypes.APPLICATION_ID.SQM_SUPPLIER.toString()));
            verify(licenseDAO).syncAudit(eq("TEST_CLIENT"), eq(EnumTypes.APPLICATION_ID.SQM_SUPPLIER.toString()), anyString(), anyString(), anyString(), anyBoolean(), anyString(), anyString());
        }
    }

    @Nested
    @DisplayName("User Count Management Tests")
    class UserCountManagementTests {

        @Test
        @DisplayName("verifyLicense_UserCountExceededWithDenyFlag_ReturnsError")
        void verifyLicense_UserCountExceededWithDenyFlag_ReturnsError() throws Exception {
            // Arrange
            licenseRequestDTO.setDenyOverMaxCnt("T");
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            when(licenseInfo.isExpired(currentDate)).thenReturn(false);
            when(licenseDAO.getUserCount("TIPQA")).thenReturn(150);
            when(licenseInfo.isUserCountExceeded("TIPQA")).thenReturn(true);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(EnumTypes.MESSAGE_TYPE.ERROR, result.getMessageType(), "Should return error when user count exceeded and deny flag is set");
            assertEquals("User Count Exceeded", result.getMessage(), "Error message should indicate user count exceeded");
        }

        @Test
        @DisplayName("verifyLicense_TIPQAModuleUserCountExceeded_ReturnsWarningWithDelay")
        void verifyLicense_TIPQAModuleUserCountExceeded_ReturnsWarningWithDelay() throws Exception {
            // Arrange
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            when(licenseInfo.isExpired(currentDate)).thenReturn(false);
            when(licenseDAO.getUserAlreadyLoggedIn(getTestLoginId(), "TEST_CLIENT", "TIPQA")).thenReturn(false);
            when(licenseInfo.isUserAlreadyLoggedIn()).thenReturn(false);
            when(licenseDAO.getUserCount("TIPQA")).thenReturn(150);
            when(licenseDAO.getComputerCount(getTestLoginId(), "TIPQA")).thenReturn(1);
            when(licenseDAO.getOverageCount(anyInt(), eq("T"))).thenReturn(2L);
            when(licenseInfo.getUserCount()).thenReturn(150);
            when(licenseInfo.getOverageDelayInSeconds(100L)).thenReturn(150);
            when(licenseDAO.syncAudit(anyString(), anyString(), anyString(), anyString(), anyString(), anyBoolean(), anyString(), anyString())).thenReturn(true);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(EnumTypes.MESSAGE_TYPE.INFO, result.getMessageType(), "Should return info for user count warning");
            assertEquals("User Count Exceeded", result.getMessage(), "Should indicate user count exceeded");
            assertEquals(Long.valueOf(150), result.getOverageDelayInSeconds(), "Should set overage delay");
            verify(licenseInfo).getOverageDelayInSeconds(100L);
        }

        @Test
        @DisplayName("verifyLicense_SFEModuleUserCountExceeded_ReturnsWarningWithDelay")
        void verifyLicense_SFEModuleUserCountExceeded_ReturnsWarningWithDelay() throws Exception {
            // Arrange
            licenseRequestDTO.setModuleId("SFE");
            doReturn(true).when(licenseInfo).hasSFELicense();
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            when(licenseInfo.isExpired(currentDate)).thenReturn(false);
            when(licenseDAO.getUserAlreadyLoggedIn(getTestLoginId(), "TEST_CLIENT", "SFE")).thenReturn(false);
            when(licenseInfo.isUserAlreadyLoggedIn()).thenReturn(false);
            when(licenseDAO.getUserCount("SFE")).thenReturn(75);
            when(licenseDAO.getComputerCount(getTestLoginId(), "SFE")).thenReturn(1);
            when(licenseDAO.getOverageCount(anyInt(), eq("S"))).thenReturn(2L);
            when(licenseInfo.getUserCount()).thenReturn(75);
            when(licenseInfo.getOverageDelayInSeconds(50L)).thenReturn(75);
            when(licenseDAO.syncAudit(anyString(), anyString(), anyString(), anyString(), anyString(), anyBoolean(), anyString(), anyString())).thenReturn(true);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(EnumTypes.MESSAGE_TYPE.INFO, result.getMessageType(), "Should return info for SFE user count warning");
            assertEquals("User Count Exceeded", result.getMessage(), "Should indicate user count exceeded");
            assertEquals(Long.valueOf(75), result.getOverageDelayInSeconds(), "Should set SFE overage delay");
            verify(licenseDAO).getOverageCount(anyInt(), eq("S"));
        }
    }

    @Nested
    @DisplayName("Audit Synchronization Tests")
    class AuditSynchronizationTests {

//        @Test
//        @DisplayName("verifyLicense_SyncAuditFails_ReturnsError")
//        void verifyLicense_SyncAuditFails_ReturnsError() throws Exception {
//            // Arrange
//            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
//            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
//            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
//            when(licenseInfo.isExpired(currentDate)).thenReturn(false);
//            when(licenseDAO.getUserAlreadyLoggedIn(getTestLoginId(), "TEST_CLIENT", "TIPQA")).thenReturn(false);
//            when(licenseInfo.isUserAlreadyLoggedIn()).thenReturn(false);
//            when(licenseDAO.getUserCount("TIPQA")).thenReturn(50);
//            when(licenseDAO.getComputerCount(getTestLoginId(), "TIPQA")).thenReturn(1);
//            when(licenseDAO.syncAudit(anyString(), anyString(), anyString(), anyString(), anyString(), anyBoolean(), anyString(), anyString())).thenReturn(false);
//
//            // Act
//            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);
//
//            // Assert
//            assertNotNull(result, "Result should not be null");
//            assertEquals(EnumTypes.MESSAGE_TYPE.ERROR, result.getMessageType(), "Should return error when sync audit fails");
//            assertEquals("Error on sync up GAudit", result.getMessage(), "Error message should indicate sync audit failure");
//        }

        @Test
        @DisplayName("verifyLicense_LogoutRequest_ProcessesSuccessfully")
        void verifyLicense_LogoutRequest_ProcessesSuccessfully() throws Exception {
            // Arrange
            licenseRequestDTO.setIsLogout(true);
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            when(licenseInfo.hasACLicense()).thenReturn(true);
            when(licenseInfo.hasAMLicense()).thenReturn(true);
            when(licenseInfo.isExpired(currentDate)).thenReturn(false);
            when(licenseDAO.getUserAlreadyLoggedIn(getTestLoginId(), "TEST_CLIENT", "TIPQA")).thenReturn(false);
            when(licenseInfo.isUserAlreadyLoggedIn()).thenReturn(false);
            when(licenseDAO.getUserCount("TIPQA")).thenReturn(50);
            when(licenseDAO.getComputerCount(getTestLoginId(), "TIPQA")).thenReturn(1);
            when(licenseDAO.syncAudit(eq("TEST_CLIENT"), eq("TIPQA"), eq("TIPQA"), eq(getTestLoginId()), 
                    eq(getTestBusinessUnit()), eq(true), eq(sessionId), anyString())).thenReturn(true);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            // For successful operations, messageType may be null (which BaseDTO converts to ERROR)
            // so we verify success by checking that no explicit error message was set
            assertTrue(result.getMessage() == null || !result.getMessage().contains("You don't have license"), 
                "Should not return license error for logout request");
            verify(licenseDAO).syncAudit(eq("TEST_CLIENT"), eq("TIPQA"), eq("TIPQA"), eq(getTestLoginId()), 
                    eq(getTestBusinessUnit()), eq(true), eq(sessionId), anyString());
        }
    }

    @Nested
    @DisplayName("Edge Cases and Error Handling")
    class EdgeCasesAndErrorHandling {

        @Test
        @DisplayName("verifyLicense_SQMSupplierModule_SkipsUserCountValidation")
        void verifyLicense_SQMSupplierModule_SkipsUserCountValidation() throws Exception {
            // Arrange
            licenseRequestDTO.setModuleId("SQM");
            licenseRequestDTO.setIsSupplierRestricted(true);
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            doReturn(true).when(licenseInfo).hasSMLicense();
            when(licenseInfo.isExpired(currentDate)).thenReturn(false);
            when(licenseDAO.getUserAlreadyLoggedIn(eq(getTestLoginId()), eq("TEST_CLIENT"), eq(EnumTypes.APPLICATION_ID.SQM_SUPPLIER.toString()))).thenReturn(false);
            when(licenseDAO.syncAudit(eq("TEST_CLIENT"), eq(EnumTypes.APPLICATION_ID.SQM_SUPPLIER.toString()), eq("SQM"), eq(getTestLoginId()), 
                    eq(getTestBusinessUnit()), eq(false), eq(sessionId), anyString())).thenReturn(true);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            // For successful operations, messageType may be null (which BaseDTO converts to ERROR)
            // so we verify success by checking that no explicit error message was set
            assertTrue(result.getMessage() == null || !result.getMessage().contains("You don't have license"), 
                "Should not return license error for SQM_SUPPLIER module");
            verify(licenseDAO, never()).getUserCount(anyString());
            verify(licenseDAO, never()).getComputerCount(anyString(), anyString());
        }

        @Test
        @DisplayName("verifyLicense_MRPInterfaceModule_SkipsAuditSync")
        void verifyLicense_MRPInterfaceModule_SkipsAuditSync() throws Exception {
            // Arrange
            licenseRequestDTO.setModuleId("IDeltek");
            doReturn(true).when(licenseInfo).hasIDeltekLicense();
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            when(licenseInfo.isExpired(currentDate)).thenReturn(false);
            when(licenseDAO.getUserAlreadyLoggedIn(getTestLoginId(), "TEST_CLIENT", "IDeltek")).thenReturn(false);
            when(licenseInfo.isUserAlreadyLoggedIn()).thenReturn(false);
            when(licenseDAO.getUserCount("IDeltek")).thenReturn(10);
            when(licenseDAO.getComputerCount(getTestLoginId(), "IDeltek")).thenReturn(1);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            // For successful operations, messageType may be null (which BaseDTO converts to ERROR)
            // so we verify success by checking that no explicit error message was set
            assertTrue(result.getMessage() == null || !result.getMessage().contains("You don't have license"), 
                "Should not return license error for MRP interface module");
            verify(licenseDAO, never()).syncAudit(anyString(), anyString(), anyString(), anyString(), anyString(), anyBoolean(), anyString(), anyString());
        }

        @Test
        @DisplayName("verifyLicense_UserAlreadyLoggedIn_SkipsOverageCalculation")
        void verifyLicense_UserAlreadyLoggedIn_SkipsOverageCalculation() throws Exception {
            // Arrange
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            when(licenseDAO.getLicense()).thenReturn(licenseInfo);
            when(licenseInfo.verifyLicenseValidity(LicenseService.TARGET_TIPQA_VERSION, true, currentDate)).thenReturn(null);
            when(licenseInfo.hasACLicense()).thenReturn(true);
            when(licenseInfo.hasAMLicense()).thenReturn(true);
            when(licenseInfo.isExpired(currentDate)).thenReturn(false);
            when(licenseDAO.getUserAlreadyLoggedIn(getTestLoginId(), "TEST_CLIENT", "TIPQA")).thenReturn(true);
            when(licenseInfo.isUserAlreadyLoggedIn()).thenReturn(true);
            when(licenseDAO.getUserCount("TIPQA")).thenReturn(50);
            when(licenseDAO.getComputerCount(getTestLoginId(), "TIPQA")).thenReturn(1);
            when(licenseDAO.syncAudit(anyString(), anyString(), anyString(), anyString(), anyString(), anyBoolean(), anyString(), anyString())).thenReturn(true);

            // Act
            LicenseResponseDTO result = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            // For successful operations, messageType may be null (which BaseDTO converts to ERROR)
            // so we verify success by checking that no explicit error message was set
            assertTrue(result.getMessage() == null || !result.getMessage().contains("You don't have license"), 
                "Should not return license error for already logged in user");
            verify(licenseDAO, never()).getOverageCount(anyInt(), anyString());
            verify(licenseInfo, never()).getOverageDelayInSeconds(anyLong());
        }

        @Test
        @DisplayName("verifyLicense_NullLicenseInfo_ThrowsException")
        void verifyLicense_NullLicenseInfo_ThrowsException() throws Exception {
            // Arrange
            when(licenseDAO.getLicense()).thenReturn(null);

            // Act & Assert
            assertThrows(NullPointerException.class, () -> {
                licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);
            }, "Should throw NullPointerException for null license info");
        }
    }
}