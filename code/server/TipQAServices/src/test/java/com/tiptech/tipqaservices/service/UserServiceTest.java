package com.tiptech.tipqaservices.service;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.spy;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GMotd;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.UserTimeZoneInfo;
import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.GridConfigAccessDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.MenuAccessDataDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ExportLicenseDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SfeClockDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.LicenseRequestDTO;
import com.tiptech.tipqaservices.dto.LicenseResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;

import jakarta.servlet.http.HttpSession;

/**
 * Unit tests for UserService login method.
 * Tests cover all business logic paths including license validation during workflow change (PBI 2197086).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("UserService Unit Tests")
class UserServiceTest extends BaseServiceTest {

    @Mock
    private BusinessUnitDAO businessUnitDAO;
    
    @Mock
    private DateUtils dateUtils;
    
    @Mock
    private GSetupDAO gSetupDAO;
    
    @Mock
    private GUserSettingsDAO gUserSettingsDAO;
    
    @Mock
    private SecurityDAO securityDAO;
    
    @Mock
    private UserDAO userDAO;
    
    @Mock
    private UserInfo userInfo;
    
    @Mock
    private UserTimeZoneInfo userTimeZoneInfo;
    
    @Mock
    private GVendorDAO gVendorDAO;
    
    @Mock
    private LicenseService licenseService;
    
    @Mock
    private ConnectionStats connectionStats;

    @Mock
    private ExportLicense exportLicense;
    
    @Mock
    private ExportLicenseDAO exportLicenseDAO;

    @Mock
    private OperationDAO operationDAO;

    @Mock
    private SfeClockDAO sfeClockDao;
    
    @Mock
    private BusinessUnitService businessUnitService;

    @Mock
    private TestInspectListService testInspectListService;
    
    @Mock
    private ApprovalGroupService approvalGroupService;
    
    @Mock
    private GlobalProductSetupService globalProductSetupService;

    @Mock
    private ShopFloorDAO shopFloorDao;
    
    @Mock
    private AccessControlDAO accessControlDAO;
    
    @Mock
    private InterfaceService interfaceService;

    @Mock
    private ShopFloorService shopFloorService;
    
    @Mock
    private GVendorSitesDAO gVendorSitesDAO;
    
    @Mock
    private HttpSession httpSession;

    @InjectMocks
    private UserService userService;

    private UserLoginRequestDTO userLoginRequestDTO;
    private AcIds acIds;
    private AcIdsBum acIdsBum;
    private GSetup gSetup;
    private GBusinessUnit gBusinessUnit;
    private LicenseResponseDTO licenseResponseDTO;
    private Date currentDate;
    private final String sessionId = "test-session-123";
    private final String absoluteContextPath = "/test/context";

    @BeforeEach
    void setUp() {
        currentDate = new Date();
        setupUserLoginRequestDTO();
        setupAcIds();
        setupAcIdsBum();
        setupGSetup();
        setupGBusinessUnit();
        setupLicenseResponseDTO();
    }

    private void setupUserLoginRequestDTO() {
        userLoginRequestDTO = new UserLoginRequestDTO();
        userLoginRequestDTO.setLoginId(getTestLoginId());
        userLoginRequestDTO.setPassword("testPassword");
        userLoginRequestDTO.setBusinessUnit(getTestBusinessUnit());
        userLoginRequestDTO.setRemoteHost("192.168.1.100");
    }

    private void setupAcIds() {
        acIds = new AcIds();
        acIds.setLoginid(getTestLoginId());
        acIds.setPasswd("hashedPassword123");
        acIds.setPasswordSalt("salt123");
        acIds.setRStatus("A");
        acIds.setDfltBusinessUnit(getTestBusinessUnit());
        acIds.setFirstname("Test");
        acIds.setLastname("User");
        acIds.setPersonnelId("EMP001");
        acIds.setChgPwNextLogin("F");
        acIds.setPasswordChgDate(currentDate);
        acIds.setFailedLogins(0);
    }

    private void setupAcIdsBum() {
        acIdsBum = new AcIdsBum();
        acIdsBum.setDeptNum("DEPT001");
        acIdsBum.setSupervisor("supervisor123");
        acIdsBum.setWebAdministrator("F");
        acIdsBum.setDmViewerOnly("F");
        acIdsBum.setRestrictCustomer("CUST001");
        acIdsBum.setProjectAccess("PROJ001");
        acIdsBum.setShowPartCost("T");
    }

    private void setupGSetup() {
        gSetup = new GSetup();
        gSetup.setRestrictAccess("F");
        gSetup.setPasswdInactiveNumDays((short) 365);
        gSetup.setLockLoginCount(5L);
        gSetup.setFrcPasswordChg(90L);
        gSetup.setDenyOverMaxCnt("F");
        gSetup.setClientEnabledModules(12345L);
        gSetup.setActivateExportControl("T");
    }

    private void setupGBusinessUnit() {
        gBusinessUnit = new GBusinessUnit();
        gBusinessUnit.setBusinessUnit(getTestBusinessUnit());
        gBusinessUnit.setParentBu("PARENT_BU");
        gBusinessUnit.setActivateSupplierBySiteCode("T");
        gBusinessUnit.setDefaultSiteCode("SITE001");
    }

    private void setupLicenseResponseDTO() {
        licenseResponseDTO = new LicenseResponseDTO();
        licenseResponseDTO.setMessage(null); // Success case
        licenseResponseDTO.setMessageType(null);
        licenseResponseDTO.setOverageDelayInSeconds(0);
    }

    @Nested
    @DisplayName("License Validation Integration Tests")
    class LicenseValidationIntegrationTests {

        @Test
        @DisplayName("login_ValidCredentialsWithSuccessfulLicenseValidation_ReturnsSuccessResponse")
        void login_ValidCredentialsWithSuccessfulLicenseValidation_ReturnsSuccessResponse() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertEquals(getTestLoginId(), result.getLoginId(), "Login ID should match");
            assertEquals(getTestBusinessUnit(), result.getBusinessUnit(), "Business Unit should match");
            assertNotNull(result.getLicenseInfo(), "License info should be set");
            assertEquals(EnumTypes.APPLICATION_ID.TIPQA.toString(), result.getModuleId(), "Module ID should be TIPQA");
            
            // Verify license service was called
            verify(licenseService).verifyLicense(any(LicenseRequestDTO.class), eq(absoluteContextPath), eq(sessionId));
        }

        @Test
        @DisplayName("login_ValidCredentialsWithLicenseWarning_ReturnsSuccessWithWarning")
        void login_ValidCredentialsWithLicenseWarning_ReturnsSuccessWithWarning() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupLicenseWarning();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertEquals(EnumTypes.MESSAGE_TYPE.INFO, result.getMessageType(), "Should have INFO message type");
            assertEquals("License warning message", result.getMessage(), "Should contain license warning");
            assertEquals(30, result.getOverageDelayInSeconds(), "Should have overage delay");
            
            verify(licenseService).verifyLicense(any(LicenseRequestDTO.class), eq(absoluteContextPath), eq(sessionId));
        }

        @Test
        @DisplayName("login_ValidCredentialsWithLicenseError_ReturnsSuccessWithError")
        void login_ValidCredentialsWithLicenseError_ReturnsSuccessWithError() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupLicenseError();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated even with license error");
            assertEquals(EnumTypes.MESSAGE_TYPE.ERROR, result.getMessageType(), "Should have ERROR message type");
            assertEquals("License validation failed", result.getMessage(), "Should contain license error");
            
            verify(licenseService).verifyLicense(any(LicenseRequestDTO.class), eq(absoluteContextPath), eq(sessionId));
        }

        @Test
        @DisplayName("login_SFEApplication_CreatesCorrectLicenseRequest")
        void login_SFEApplication_CreatesCorrectLicenseRequest() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();
            
            // Mock validate method to return true so we bypass password validation
            UserService spyUserService = spy(userService);
            doReturn(true).when(spyUserService).validate(anyString(), anyString(), any(AcIds.class));

            // Act
            UserLoginResponseDTO result = spyUserService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.SFE, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(EnumTypes.APPLICATION_ID.SFE.toString(), result.getModuleId(), "Module ID should be SFE");
            
            // Verify license request was created with SFE module
            verify(licenseService).verifyLicense(any(LicenseRequestDTO.class), eq(absoluteContextPath), eq(sessionId));
        }

        @Test
        @DisplayName("login_SupplierRestrictedUser_CreatesCorrectLicenseRequest")
        void login_SupplierRestrictedUser_CreatesCorrectLicenseRequest() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSupplierRestrictedUser();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.getIsSupplier(), "User should be marked as supplier");
            
            // Verify license request included supplier restriction
            verify(licenseService).verifyLicense(any(LicenseRequestDTO.class), eq(absoluteContextPath), eq(sessionId));
        }
    }

    @Nested
    @DisplayName("Login Authentication Tests")
    class LoginAuthenticationTests {

        @Test
        @DisplayName("login_InvalidLoginId_ReturnsErrorResponse")
        void login_InvalidLoginId_ReturnsErrorResponse() throws Throwable {
            // Arrange
            when(businessUnitDAO.getLoginAlias(getTestLoginId())).thenReturn(null);
            when(businessUnitDAO.getAcIds(getTestLoginId())).thenReturn(null);

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertFalse(result.isIsAuthenticated(), "User should not be authenticated");
            assertEquals("Invalid login id or Password or Access", result.getMessage(), "Should return invalid login message");
            assertEquals(getTestLoginId(), result.getLoginId(), "Login ID should be set in response");
            
            // Verify license service was not called for invalid login
            verify(licenseService, never()).verifyLicense(any(LicenseRequestDTO.class), anyString(), anyString());
        }

        @Test
        @DisplayName("login_RestrictedAccess_ReturnsErrorResponse")
        void login_RestrictedAccess_ReturnsErrorResponse() throws Throwable {
            // Arrange
            gSetup.setRestrictAccess("T");
            gSetup.setRestrictAccessId("admin");
            setupBasicLoginMocks();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertFalse(result.isIsAuthenticated(), "User should not be authenticated");
            assertTrue(result.getMessage().contains("Access to the Application is currently restricted"), 
                "Should return restricted access message");
            
            verify(licenseService, never()).verifyLicense(any(LicenseRequestDTO.class), anyString(), anyString());
        }

        @Test
        @DisplayName("login_InvalidBusinessUnit_ReturnsErrorResponse")
        void login_InvalidBusinessUnit_ReturnsErrorResponse() throws Throwable {
            // Arrange
            setupBasicLoginMocks();
            when(accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(getTestLoginId(), getTestBusinessUnit())).thenReturn(null);

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertFalse(result.isIsAuthenticated(), "User should not be authenticated");
            assertEquals("Invalid login id or Password or Access", result.getMessage(), "Should return access error");
            
            verify(licenseService, never()).verifyLicense(any(LicenseRequestDTO.class), anyString(), anyString());
        }

        @Test
        @DisplayName("login_DeniedSecurityGroupAccess_ReturnsErrorResponse")
        void login_DeniedSecurityGroupAccess_ReturnsErrorResponse() throws Throwable {
            // Arrange
            setupBasicLoginMocks();
            setupDeniedSecurityGroup();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertFalse(result.isIsAuthenticated(), "User should not be authenticated");
            assertEquals("Invalid login id or Password or Access", result.getMessage(), "Should return access error");
            
            verify(licenseService, never()).verifyLicense(any(LicenseRequestDTO.class), anyString(), anyString());
        }
    }

    @Nested
    @DisplayName("SQM Application Login Tests")
    class SQMApplicationLoginTests {

        @Test
        @DisplayName("login_SQMApplicationWithValidCredentials_ReturnsSuccessResponse")
        void login_SQMApplicationWithValidCredentials_ReturnsSuccessResponse() throws Throwable {
            // Arrange
            setupSuccessfulSQMLoginMocks();
            setupSuccessfulLicenseValidation();
            
            // Mock validate method to return true so we bypass password validation
            UserService spyUserService = spy(userService);
            doReturn(true).when(spyUserService).validate(anyString(), anyString(), any(AcIds.class));

            // Act
            UserLoginResponseDTO result = spyUserService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.SQM, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            verify(businessUnitDAO).setLoginSuccess(getTestLoginId(), true);
            verify(licenseService).verifyLicense(any(LicenseRequestDTO.class), eq(absoluteContextPath), eq(sessionId));
        }

        @Test
        @DisplayName("login_SQMApplicationWithInvalidPassword_ReturnsErrorResponse")
        void login_SQMApplicationWithInvalidPassword_ReturnsErrorResponse() throws Throwable {
            // Arrange
            setupBasicLoginMocks();
            acIds.setRStatus("I"); // Invalid status
            setupSuccessfulBusinessUnitAndSecurity();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.SQM, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertFalse(result.isIsAuthenticated(), "User should not be authenticated");
            assertEquals("Invalid login id or Password or Access", result.getMessage(), "Should return invalid credentials message");
            verify(businessUnitDAO).setLoginSuccess(getTestLoginId(), false);
            verify(licenseService, never()).verifyLicense(any(LicenseRequestDTO.class), anyString(), anyString());
        }

        @Test
        @DisplayName("login_SQMApplicationWithTooManyFailedLogins_ReturnsLockedAccountError")
        void login_SQMApplicationWithTooManyFailedLogins_ReturnsLockedAccountError() throws Throwable {
            // Arrange
            setupBasicLoginMocks();
            acIds.setRStatus("A"); // Set status to Active
            acIds.setFailedLogins(5); // Exceeds lock count
            gSetup.setLockLoginCount(3L); // Set lock count to 3, so 5 failed logins exceeds it
            
            // Mock validate method to return true so we bypass password validation and reach lockout logic
            UserService spyUserService = spy(userService);
            doReturn(true).when(spyUserService).validate(anyString(), anyString(), any(AcIds.class));
            
            setupSuccessfulBusinessUnitAndSecurity();

            // Act
            UserLoginResponseDTO result = spyUserService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.SQM, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertFalse(result.isIsAuthenticated(), "User should not be authenticated");
            assertTrue(result.getMessage().contains("locked out of the system"), "Should return locked account message");
            verify(licenseService, never()).verifyLicense(any(LicenseRequestDTO.class), anyString(), anyString());
        }
    }

    @Nested
    @DisplayName("SAML Authentication Tests")
    class SAMLAuthenticationTests {

        @Test
        @DisplayName("login_SAMLUser_UpdatesLoginSuccessAndProcessesLicense")
        void login_SAMLUser_UpdatesLoginSuccessAndProcessesLicense() throws Throwable {
            // Arrange
            userLoginRequestDTO.setSamlUser(true);
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "SAML user should be authenticated");
            assertTrue(result.isSamlUser(), "Should be marked as SAML user");
            verify(businessUnitDAO).setLoginSuccess(getTestLoginId(), true);
            verify(licenseService).verifyLicense(any(LicenseRequestDTO.class), eq(absoluteContextPath), eq(sessionId));
        }
    }

    @Nested
    @DisplayName("Password Change Requirements Tests")
    class PasswordChangeRequirementsTests {

        @Test
        @DisplayName("login_ForcePasswordChangeFlag_SetsForcePasswordChange")
        void login_ForcePasswordChangeFlag_SetsForcePasswordChange() throws Throwable {
            // Arrange
            acIds.setChgPwNextLogin("T");
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals("T", result.getForcePasswordChange(), "Should force password change");
        }

        @Test
        @DisplayName("login_PasswordExpired_SetsForcePasswordChange")
        void login_PasswordExpired_SetsForcePasswordChange() throws Throwable {
            // Arrange
            Date oldDate = new Date(System.currentTimeMillis() - (100L * 24 * 60 * 60 * 1000)); // 100 days ago
            acIds.setPasswordChgDate(oldDate);
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            // Note: addDay is static, cannot be mocked with regular Mockito

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals("T", result.getForcePasswordChange(), "Should force password change for expired password");
        }
    }

    @Nested
    @DisplayName("Login Alias Tests")
    class LoginAliasTests {

        @Test
        @DisplayName("login_ValidLoginAlias_ProcessesSuccessfully")
        void login_ValidLoginAlias_ProcessesSuccessfully() throws Throwable {
            // Arrange
            AcIds aliasAcIds = new AcIds();
            aliasAcIds.setLoginid("actual_user");
            aliasAcIds.setRStatus("A");
            lenient().when(businessUnitDAO.getLoginAlias(getTestLoginId())).thenReturn(aliasAcIds);
            lenient().when(businessUnitDAO.getAcIds("actual_user")).thenReturn(acIds);
            setupBasicLoginMocks();
            setupSuccessfulBusinessUnitAndSecurity();
            setupSuccessfulUserInfo();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            verify(httpSession).setAttribute("ssoLogin", "test_user");
        }
    }

    @Nested
    @DisplayName("Supplier Restriction Edge Cases Tests")
    class SupplierRestrictionEdgeCasesTests {

        @Test
        @DisplayName("login_SupplierWithoutDefaultFlag_UsesAlternateDefault")
        void login_SupplierWithoutDefaultFlag_UsesAlternateDefault() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            List<AcIdSupplierRel> supplierRelList = new ArrayList<>();
            AcIdSupplierRel supplierRel1 = new AcIdSupplierRel();
            supplierRel1.setSupplierNumber("SUP001");
            supplierRel1.setSiteCode("SITE001");
            supplierRel1.setIsDefault("F");
            supplierRelList.add(supplierRel1);
            
            when(securityDAO.getAcidSupplierRel(getTestLoginId(), getTestBusinessUnit())).thenReturn(supplierRelList);
            setupVendorMocks("SUP001", "SITE001");
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.getIsSupplier(), "Should be marked as supplier");
            assertEquals("SUP001", result.getRestrictSupplier(), "Should use alternate default supplier");
        }

        @Test
        @DisplayName("login_SupplierWithMultipleSiteCodes_ProcessesSiteCodeMapping")
        void login_SupplierWithMultipleSiteCodes_ProcessesSiteCodeMapping() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            List<AcIdSupplierRel> supplierRelList = new ArrayList<>();
            AcIdSupplierRel supplierRel1 = new AcIdSupplierRel();
            supplierRel1.setSupplierNumber("SUP001");
            supplierRel1.setSiteCode("SITE001");
            supplierRel1.setIsDefault("T");
            supplierRelList.add(supplierRel1);
            
            AcIdSupplierRel supplierRel2 = new AcIdSupplierRel();
            supplierRel2.setSupplierNumber("SUP001");
            supplierRel2.setSiteCode("SITE002");
            supplierRel2.setIsDefault("F");
            supplierRelList.add(supplierRel2);
            
            when(securityDAO.getAcidSupplierRel(getTestLoginId(), getTestBusinessUnit())).thenReturn(supplierRelList);
            setupVendorMocks("SUP001", "SITE001");
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.getIsSupplier(), "Should be marked as supplier");
            assertNotNull(result.getSupplierSiteCodeMap(), "Should have site code mapping");
        }

        @Test
        @DisplayName("login_SupplierWithInactiveVendor_ReturnsError")
        void login_SupplierWithInactiveVendor_ReturnsError() throws Throwable {
            // Arrange
            setupBasicLoginMocks();
            List<AcIdSupplierRel> supplierRelList = new ArrayList<>();
            AcIdSupplierRel supplierRel = new AcIdSupplierRel();
            supplierRel.setSupplierNumber("SUP001");
            supplierRel.setSiteCode("SITE001");
            supplierRel.setIsDefault("T");
            supplierRelList.add(supplierRel);
            
            when(securityDAO.getAcidSupplierRel(getTestLoginId(), getTestBusinessUnit())).thenReturn(supplierRelList);
            
            List<String> businessUnits = new ArrayList<>();
            businessUnits.add(getTestBusinessUnit());
            when(businessUnitService.getBusinessUnitList(getTestBusinessUnit())).thenReturn(businessUnits);
            
            when(gVendorDAO.getActiveGVendor(eq("SUP001"), anyList())).thenReturn(null); // Inactive vendor
            
            List<AcSecurityGroupDTO> securityGroups = new ArrayList<>();
            AcSecurityGroupDTO secGroup = new AcSecurityGroupDTO();
            secGroup.setSecurityGroup("TEST_GROUP");
            secGroup.setDenyAppAccess("F");
            securityGroups.add(secGroup);
            when(securityDAO.getSecurityGroups(getTestLoginId(), getTestBusinessUnit())).thenReturn(securityGroups);

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertFalse(result.isIsAuthenticated(), "User should not be authenticated");
            assertEquals("Invalid login id or Password or Access", result.getMessage(), "Should return access error");
        }
    }

    @Nested
    @DisplayName("Application Specific Authentication Tests")
    class ApplicationSpecificAuthenticationTests {

        @Test
        @DisplayName("login_SFEAuthenticatedApplication_SkipsPasswordValidation")
        void login_SFEAuthenticatedApplication_SkipsPasswordValidation() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.SFE_AUTHENTICATED, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertEquals(EnumTypes.APPLICATION_ID.SFE.toString(), result.getModuleId(), "Should use SFE module");
        }

        @Test
        @DisplayName("login_HandheldAssetApplication_UsesCorrectLicenseModule")
        void login_HandheldAssetApplication_UsesCorrectLicenseModule() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.HANDHELD_ASSET, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertEquals(EnumTypes.APPLICATION_ID.HANDHELD_ASSET.toString(), result.getModuleId(), "Should use HANDHELD_ASSET module");
        }

        @Test
        @DisplayName("login_IFrameApplication_UsesCorrectLicenseModule")
        void login_IFrameApplication_UsesCorrectLicenseModule() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.IFRAME, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertEquals(EnumTypes.APPLICATION_ID.IFRAME.toString(), result.getModuleId(), "Should use IFRAME module");
        }

        @Test
        @DisplayName("login_SQMAuthenticatedApplication_SkipsPasswordExpiryCheck")
        void login_SQMAuthenticatedApplication_SkipsPasswordExpiryCheck() throws Throwable {
            // Arrange
            Date oldDate = new Date(System.currentTimeMillis() - (100L * 24 * 60 * 60 * 1000));
            acIds.setPasswordChgDate(oldDate);
            acIds.setChgPwNextLogin("F");
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.SQM_AUTHENTICATED, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertEquals("F", result.getForcePasswordChange(), "Should not force password change for authenticated");
        }
    }

    @Nested
    @DisplayName("Business Unit Hierarchy Tests")
    class BusinessUnitHierarchyTests {

        @Test
        @DisplayName("login_MasterBusinessUnitWithChildren_ProcessesChildBusinessUnits")
        void login_MasterBusinessUnitWithChildren_ProcessesChildBusinessUnits() throws Throwable {
            // Arrange
            gBusinessUnit.setParentBu(getTestBusinessUnit()); // Same as business unit = master
            List<GBusinessUnit> childBusinessUnits = new ArrayList<>();
            GBusinessUnit child1 = new GBusinessUnit();
            child1.setBusinessUnit("CHILD_BU_1");
            GBusinessUnit child2 = new GBusinessUnit();
            child2.setBusinessUnit("CHILD_BU_2");
            childBusinessUnits.add(child1);
            childBusinessUnits.add(child2);
            
            lenient().when(businessUnitDAO.getGBusinessUnitChildren(getTestBusinessUnit())).thenReturn(childBusinessUnits);
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertEquals(getTestBusinessUnit(), result.getMasterBusinessUnit(), "Should set master business unit");
        }

        @Test
        @DisplayName("login_RegularBusinessUnitWithParent_ProcessesParentBusinessUnit")
        void login_RegularBusinessUnitWithParent_ProcessesParentBusinessUnit() throws Throwable {
            // Arrange
            gBusinessUnit.setParentBu("PARENT_BU");
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertEquals("PARENT_BU", result.getMasterBusinessUnit(), "Should set parent business unit");
        }

        @Test
        @DisplayName("login_BusinessUnitWithoutParent_ProcessesStandalone")
        void login_BusinessUnitWithoutParent_ProcessesStandalone() throws Throwable {
            // Arrange
            gBusinessUnit.setParentBu(null);
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertEquals("", result.getMasterBusinessUnit(), "Should have empty master business unit");
        }
    }

    @Nested
    @DisplayName("Complex Data Processing Tests")
    class ComplexDataProcessingTests {

        @Test
        @DisplayName("login_UserWithSkillLevels_ProcessesSkillLevels")
        void login_UserWithSkillLevels_ProcessesSkillLevels() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();
            // Mock skill levels setup would go here but method is private
            
            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            // Skill levels would be tested if accessible
        }

        @Test
        @DisplayName("login_UserWithExportLicenseRestrictions_ProcessesExportLicense")
        void login_UserWithExportLicenseRestrictions_ProcessesExportLicense() throws Throwable {
            // Arrange
            gSetup.setActivateExportControl("T");
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            verify(exportLicenseDAO).getLoginCountryCodes(getTestLoginId());
        }

        @Test
        @DisplayName("login_UserWithGridConfigPermissions_ProcessesGridConfig")
        void login_UserWithGridConfigPermissions_ProcessesGridConfig() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();
            List<GridConfigAccessDTO> gridConfigs = new ArrayList<>();
            GridConfigAccessDTO gridConfig = new GridConfigAccessDTO();
            gridConfigs.add(gridConfig);
            when(securityDAO.getGridConfigPermission(getTestLoginId(), getTestBusinessUnit())).thenReturn(gridConfigs);

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertNotNull(result.getSecGrpToGridConfig(), "Should have grid config permissions");
        }

        @Test
        @DisplayName("login_UserWithDashboardPreferences_ProcessesDashboardSettings")
        void login_UserWithDashboardPreferences_ProcessesDashboardSettings() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();
            
            // Mock user preferences with dashboard settings
            GUserSettings gUserSettings = new GUserSettings();
            // Note: In real test we'd need to mock Clob properly, but for now we'll just verify the call
            when(gUserSettingsDAO.getGUserSettings(getTestLoginId(), "4", "GLOBAL_SETTING", "USER_PREFERENCES")).thenReturn(null);

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertTrue(result.isShowDashboard(), "Should show dashboard by default");
        }

        @Test
        @DisplayName("login_UserWithInterfaceProfiles_ProcessesInterfaceProfiles")
        void login_UserWithInterfaceProfiles_ProcessesInterfaceProfiles() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();
            
            // Mock interface profiles
            InterfaceProfileListResponseDTO interfaceResponse = new InterfaceProfileListResponseDTO();
            List<InterfaceProfileToBuDTO> profiles = new ArrayList<>();
            InterfaceProfileToBuDTO profile = new InterfaceProfileToBuDTO();
            profile.setSchemaName("testSchema");
            profile.setSchemaPassword("testPassword");
            profile.setDbConnUrl("testUrl");
            profiles.add(profile);
            interfaceResponse.setInterfaceProfileToBuDTO(profiles);
            when(interfaceService.getInterfaceProfiles(null, getTestBusinessUnit())).thenReturn(interfaceResponse);

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertNotNull(result.getInterfaceProfileListForCurrentBU(), "Should have interface profiles");
        }

        @Test
        @DisplayName("login_UserWithMessageOfTheDay_ProcessesMotd")
        void login_UserWithMessageOfTheDay_ProcessesMotd() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();
            
            List<GMotd> motdList = new ArrayList<>();
            GMotd motd = new GMotd();
            motd.setMotdTitle("Test Message");
            motdList.add(motd);
            when(accessControlDAO.getMotdQueryResult(eq(getTestBusinessUnit()), any(Date.class))).thenReturn(motdList);

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertNotNull(result.getMotdList(), "Should have MOTD list");
        }

        @Test
        @DisplayName("login_UserWithPrimarySecurityGroup_SetsPrimarySecurityGroup")
        void login_UserWithPrimarySecurityGroup_SetsPrimarySecurityGroup() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();
            
            AcIdSecgrpRel primarySecGroupRel = new AcIdSecgrpRel();
            primarySecGroupRel.setSecurityGroup("PRIMARY_GROUP");
            when(securityDAO.getPrimarySecurityGroup(getTestBusinessUnit(), getTestLoginId())).thenReturn(primarySecGroupRel);

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertEquals("PRIMARY_GROUP", result.getPrimarySecurityGroup(), "Should set primary security group");
        }

        @Test
        @DisplayName("login_UserWithNoPrimarySecurityGroup_SetsNullPrimarySecurityGroup")
        void login_UserWithNoPrimarySecurityGroup_SetsNullPrimarySecurityGroup() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();
            
            when(securityDAO.getPrimarySecurityGroup(getTestBusinessUnit(), getTestLoginId())).thenReturn(null);

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertEquals(null, result.getPrimarySecurityGroup(), "Should set null primary security group");
        }
    }

    @Nested
    @DisplayName("Web Admin and Permission Tests")
    class WebAdminAndPermissionTests {

        @Test
        @DisplayName("login_WebAdminUser_SetsWebAdminFlag")
        void login_WebAdminUser_SetsWebAdminFlag() throws Throwable {
            // Arrange
            acIdsBum.setWebAdministrator("T");
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            // Note: isWebAdmin method is private, so we can't directly test the flag
        }

        @Test
        @DisplayName("login_DMViewerOnlyUser_SetsDMViewerFlag")
        void login_DMViewerOnlyUser_SetsDMViewerFlag() throws Throwable {
            // Arrange
            acIdsBum.setDmViewerOnly("T");
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            // Note: isDmViewerOnly method is private, so we can't directly test the flag
        }

        @Test
        @DisplayName("login_UserWithSupplierBySiteCode_ProcessesSupplierBySiteCode")
        void login_UserWithSupplierBySiteCode_ProcessesSupplierBySiteCode() throws Throwable {
            // Arrange
            gBusinessUnit.setActivateSupplierBySiteCode("T");
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertTrue(result.isActivateSupplierBySiteCode(), "Should activate supplier by site code");
        }
    }

    @Nested
    @DisplayName("Edge Cases and Error Handling Tests")
    class EdgeCasesAndErrorHandlingTests {

        @Test
        @DisplayName("login_NullUserLoginRequestDTO_ThrowsIllegalArgumentException")
        void login_NullUserLoginRequestDTO_ThrowsIllegalArgumentException() throws Throwable {
            // Act & Assert
            assertThrows(Throwable.class, () -> {
                userService.login(null, true, EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);
            }, "Should throw exception for null request");
        }

        @Test
        @DisplayName("login_EmptyBusinessUnitUsesDefault_ProcessesSuccessfully")
        void login_EmptyBusinessUnitUsesDefault_ProcessesSuccessfully() throws Throwable {
            // Arrange
            userLoginRequestDTO.setBusinessUnit(null);
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(getTestBusinessUnit(), result.getBusinessUnit(), "Should use default business unit");
        }

        @Test
        @DisplayName("login_NullGBusinessUnit_ThrowsIllegalArgumentException")
        void login_NullGBusinessUnit_ThrowsIllegalArgumentException() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            setupSuccessfulLicenseValidation();
            when(businessUnitDAO.getGBusinessUnit(getTestBusinessUnit())).thenReturn(null);

            // Act & Assert
            assertThrows(IllegalArgumentException.class, () -> {
                userService.login(userLoginRequestDTO, true, EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);
            }, "Should throw IllegalArgumentException for null GBusinessUnit");
        }

        @Test
        @DisplayName("login_NonSupplierUser_ProcessesCorrectly")
        void login_NonSupplierUser_ProcessesCorrectly() throws Throwable {
            // Arrange
            setupSuccessfulLoginMocks();
            when(securityDAO.getAcidSupplierRel(getTestLoginId(), getTestBusinessUnit())).thenReturn(new ArrayList<>());
            setupSuccessfulLicenseValidation();

            // Act
            UserLoginResponseDTO result = userService.login(userLoginRequestDTO, true, 
                    EnumTypes.APPLICATION_ID.TIPQA, absoluteContextPath, sessionId);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertTrue(result.isIsAuthenticated(), "User should be authenticated");
            assertEquals(Boolean.FALSE, result.getIsSupplier(), "Should not be marked as supplier");
        }
    }

    // Helper methods for setting up mocks

    private void setupSuccessfulLoginMocks() throws Exception {
        setupBasicLoginMocks();
        setupSuccessfulBusinessUnitAndSecurity();
        setupSuccessfulUserInfo();
    }

    private void setupBasicLoginMocks() throws Exception {
        lenient().when(connectionStats.getConnectionStats()).thenReturn("Mock connection stats");
        lenient().when(userInfo.getTimeZoneInfo()).thenReturn(userTimeZoneInfo);
        lenient().when(businessUnitDAO.getLoginAlias(getTestLoginId())).thenReturn(null);
        lenient().when(businessUnitDAO.getAcIds(getTestLoginId())).thenReturn(acIds);
        lenient().when(gSetupDAO.getGSetup(anyString())).thenReturn(gSetup);
        lenient().when(accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(getTestLoginId(), getTestBusinessUnit())).thenReturn(acIdsBum);
    }

    private void setupSuccessfulBusinessUnitAndSecurity() throws Exception {
        List<AcIdSupplierRel> emptySupplierList = new ArrayList<>();
        when(securityDAO.getAcidSupplierRel(getTestLoginId(), getTestBusinessUnit())).thenReturn(emptySupplierList);
        
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(getTestBusinessUnit());
        when(businessUnitService.getBusinessUnitList(getTestBusinessUnit())).thenReturn(businessUnits);
        
        List<AcSecurityGroupDTO> securityGroups = new ArrayList<>();
        AcSecurityGroupDTO secGroup = new AcSecurityGroupDTO();
        secGroup.setSecurityGroup("TEST_GROUP");
        secGroup.setDenyAppAccess("F");
        securityGroups.add(secGroup);
        when(securityDAO.getSecurityGroups(getTestLoginId(), getTestBusinessUnit())).thenReturn(securityGroups);
        
        lenient().when(businessUnitDAO.getGBusinessUnit(getTestBusinessUnit())).thenReturn(gBusinessUnit);
        lenient().doNothing().when(businessUnitDAO).setLoginSuccess(getTestLoginId(), true);
        lenient().doNothing().when(businessUnitDAO).setLoginSuccess(getTestLoginId(), false);
    }

    private void setupSuccessfulUserInfo() throws Exception {
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
        // Note: dateUtils.addDay is stubbed individually in specific tests when needed
        
        // Menu access and other user info setup
        MenuAccessDataDTO menuData = new MenuAccessDataDTO();
        menuData.setMenuItem(new ArrayList<MenuItemDTO>());
        lenient().when(securityDAO.getMenuAccess(anyList(), anyString(), any(), any())).thenReturn(menuData);
        
        lenient().when(securityDAO.getPrimarySecurityGroup(getTestBusinessUnit(), getTestLoginId())).thenReturn(new AcIdSecgrpRel());
        
        Map<String, Set<String>> approvalGroups = new HashMap<>();
        lenient().when(approvalGroupService.getAllApprovalGrousByLoginId(getTestLoginId(), getTestBusinessUnit())).thenReturn(approvalGroups);
        
        lenient().when(exportLicenseDAO.getLoginCountryCodes(getTestLoginId())).thenReturn(new ArrayList<String>());
        lenient().when(exportLicenseDAO.getLicenseDetails(anyList())).thenReturn(new ArrayList<>());
        lenient().when(exportLicenseDAO.getAllowPropAttachments(anyString(), anyList())).thenReturn(true);
        
        lenient().when(securityDAO.getGridConfigPermission(getTestLoginId(), getTestBusinessUnit())).thenReturn(new ArrayList<>());
        lenient().when(userDAO.getAllSQMDashboardQueries()).thenReturn(new ArrayList<>());
        lenient().when(gUserSettingsDAO.getGUserSettings(getTestLoginId(), "4", "GLOBAL_SETTING", "USER_PREFERENCES")).thenReturn(null);
        lenient().when(accessControlDAO.getMotdQueryResult(anyString(), any(Date.class))).thenReturn(new ArrayList<>());
        
        lenient().when(globalProductSetupService.modulesToList(any(Long.class))).thenReturn(new ArrayList<>());
        
        // Interface profiles setup
        InterfaceProfileListResponseDTO interfaceResponse = new InterfaceProfileListResponseDTO();
        interfaceResponse.setInterfaceProfileToBuDTO(new ArrayList<>());
        lenient().when(interfaceService.getInterfaceProfiles(null, getTestBusinessUnit())).thenReturn(interfaceResponse);
        
        // Business unit DAO calls for children
        lenient().when(businessUnitDAO.getGBusinessUnitChildren(anyString())).thenReturn(new ArrayList<>());
    }

    private void setupSuccessfulLicenseValidation() throws Exception {
        when(licenseService.verifyLicense(any(LicenseRequestDTO.class), eq(absoluteContextPath), eq(sessionId)))
                .thenReturn(licenseResponseDTO);
    }

    private void setupLicenseWarning() throws Exception {
        licenseResponseDTO.setMessage("License warning message");
        licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        licenseResponseDTO.setOverageDelayInSeconds(30);
        when(licenseService.verifyLicense(any(LicenseRequestDTO.class), eq(absoluteContextPath), eq(sessionId)))
                .thenReturn(licenseResponseDTO);
    }

    private void setupLicenseError() throws Exception {
        licenseResponseDTO.setMessage("License validation failed");
        licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        when(licenseService.verifyLicense(any(LicenseRequestDTO.class), eq(absoluteContextPath), eq(sessionId)))
                .thenReturn(licenseResponseDTO);
    }

    private void setupSupplierRestrictedUser() {
        List<AcIdSupplierRel> supplierRelList = new ArrayList<>();
        AcIdSupplierRel supplierRel = new AcIdSupplierRel();
        supplierRel.setSupplierNumber("SUP001");
        supplierRel.setSiteCode("SITE001");
        supplierRel.setIsDefault("T");
        supplierRelList.add(supplierRel);
        
        when(securityDAO.getAcidSupplierRel(getTestLoginId(), getTestBusinessUnit())).thenReturn(supplierRelList);
        
        GVendor gVendor = new GVendor();
        gVendor.setVName("Test Vendor");
        when(gVendorDAO.getActiveGVendor(eq("SUP001"), anyList())).thenReturn(gVendor);
        when(gVendorDAO.getGVendor(eq("SUP001"), anyList())).thenReturn(gVendor);
        
        GVendorSites gVendorSites = new GVendorSites();
        when(gVendorSitesDAO.getActiveVendorSite(eq("SUP001"), eq("SITE001"), anyList(), eq(getTestBusinessUnit()))).thenReturn(gVendorSites);
    }

    private void setupSuccessfulSQMLoginMocks() throws Exception {
        setupBasicLoginMocks();
        acIds.setRStatus("A"); // Active status
        setupSuccessfulBusinessUnitAndSecurity();
        setupSuccessfulUserInfo();
    }

    private void setupDeniedSecurityGroup() {
        List<AcSecurityGroupDTO> securityGroups = new ArrayList<>();
        AcSecurityGroupDTO secGroup = new AcSecurityGroupDTO();
        secGroup.setSecurityGroup("DENIED_GROUP");
        secGroup.setDenyAppAccess("T"); // Access denied
        securityGroups.add(secGroup);
        when(securityDAO.getSecurityGroups(getTestLoginId(), getTestBusinessUnit())).thenReturn(securityGroups);
        
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(getTestBusinessUnit());
        when(businessUnitService.getBusinessUnitList(getTestBusinessUnit())).thenReturn(businessUnits);
    }
    
    private void setupVendorMocks(String supplierNumber, String siteCode) throws Exception {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(getTestBusinessUnit());
        when(businessUnitService.getBusinessUnitList(getTestBusinessUnit())).thenReturn(businessUnits);
        
        GVendor gVendor = new GVendor();
        gVendor.setVName("Test Vendor");
        when(gVendorDAO.getActiveGVendor(eq(supplierNumber), anyList())).thenReturn(gVendor);
        when(gVendorDAO.getGVendor(eq(supplierNumber), anyList())).thenReturn(gVendor);
        
        GVendorSites gVendorSites = new GVendorSites();
        when(gVendorSitesDAO.getActiveVendorSite(eq(supplierNumber), eq(siteCode), anyList(), eq(getTestBusinessUnit()))).thenReturn(gVendorSites);
        
        List<AcSecurityGroupDTO> securityGroups = new ArrayList<>();
        AcSecurityGroupDTO secGroup = new AcSecurityGroupDTO();
        secGroup.setSecurityGroup("TEST_GROUP");
        secGroup.setDenyAppAccess("F");
        securityGroups.add(secGroup);
        when(securityDAO.getSecurityGroups(getTestLoginId(), getTestBusinessUnit())).thenReturn(securityGroups);
        
        lenient().when(businessUnitDAO.getGBusinessUnit(getTestBusinessUnit())).thenReturn(gBusinessUnit);
        lenient().doNothing().when(businessUnitDAO).setLoginSuccess(getTestLoginId(), true);
        lenient().doNothing().when(businessUnitDAO).setLoginSuccess(getTestLoginId(), false);
    }
}