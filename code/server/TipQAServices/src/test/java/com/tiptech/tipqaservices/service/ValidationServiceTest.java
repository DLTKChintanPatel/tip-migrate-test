package com.tiptech.tipqaservices.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import org.hibernate.Session;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.EnumSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.FracasIdentifierDAO;
import com.tiptech.tipqadatamodel.dao.GBinLocationCodesDAO;
import com.tiptech.tipqadatamodel.dao.GManufacturerDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.dao.LocationDAO;
import com.tiptech.tipqadatamodel.dao.PartCriticalityDAO;
import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.dao.WorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.FindFormLocationCodeRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import com.tiptech.tipqaservices.util.ResultAndMessage;

@ExtendWith(MockitoExtension.class)
@DisplayName("ValidationService Tests - Ticket 1979912 Changes")
class ValidationServiceTest extends BaseServiceTest {

    @Mock
    private BusinessUnitService businessUnitService;
    
    @Mock
    private FactoryDAO factoryDAO;
    
    @Mock
    private LocationDAO locationDAO;
    
    @Mock
    private PartCriticalityDAO partCriticalityDAO;
    
    @Mock
    private WorkCenterDAO workCenterDAO;
    
    @Mock
    private WorkOrderDAO workOrderDAO;
    
    @Mock
    private ToolDAO toolDAO;
    
    @Mock
    private ReceivingDAO receivingDAO;
    
    @Mock
    private GManufacturerDAO gManufacturerDAO;
    
    @Mock
    private FracasIdentifierDAO fracasIdentifierDAO;
    
    @Mock
    private BusinessUnitDAO businessUnitDAO;
    
    @Mock
    private GProcessCodesDAO gProcessCodesDAO;
    
    @Mock
    private GBinLocationCodesDAO gBinLocationCodesDAO;
    
    @Mock
    private Session mockSession;

    @InjectMocks
    private ValidationService validationService;

    private List<String> testBusinessUnits;
    private static final String TEST_BUSINESS_UNIT = "TEST_BU";
    private static final String TEST_VALUE = "TEST123";

    @BeforeEach
    void setUp() {
        testBusinessUnits = Arrays.asList(TEST_BUSINESS_UNIT);
        lenient().when(businessUnitService.getBusinessUnitList(anyString()))
                .thenReturn(testBusinessUnits);
        lenient().when(businessUnitService.getBusinessUnitList(any(Session.class), anyString()))
                .thenReturn(testBusinessUnits);
    }

    @Nested
    @DisplayName("ValidateFactory Method Tests")
    class ValidateFactoryTests {

        @Test
        @DisplayName("Should return successful when ValidationType is Off")
        void validateFactory_ValidationType_Off_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateFactory(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Off, EnumTypes.MODULE_NAME.NC);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when ValidationType is Disabled")
        void validateFactory_ValidationType_Disabled_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateFactory(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Disabled, EnumTypes.MODULE_NAME.NC);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when ValidationType is NullAllow and factory is null")
        void validateFactory_ValidationType_NullAllow_NullFactory_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateFactory(mockSession, null, 
                    TEST_BUSINESS_UNIT, ValidationType.NullAllow, EnumTypes.MODULE_NAME.NC);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when ValidationType is NullAllow and factory is empty")
        void validateFactory_ValidationType_NullAllow_EmptyFactory_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateFactory(mockSession, "", 
                    TEST_BUSINESS_UNIT, ValidationType.NullAllow, EnumTypes.MODULE_NAME.NC);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when factory exists and status is Active for NC module")
        void validateFactory_ValidFactory_NC_Module_ReturnsSuccessful() {
            // Arrange
            GFactoryCode mockFactory = mock(GFactoryCode.class);
            when(mockFactory.getFactoryCode()).thenReturn(TEST_VALUE);
            when(mockFactory.getRStatus()).thenReturn("A");
            when(mockFactory.getAppliesToNc()).thenReturn("T");
            
            when(factoryDAO.getFactory(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockFactory);

            // Act
            ResultAndMessage result = validationService.validateFactory(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, EnumTypes.MODULE_NAME.NC);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(businessUnitService).getBusinessUnitList(mockSession, TEST_BUSINESS_UNIT);
            verify(factoryDAO).getFactory(mockSession, TEST_VALUE, testBusinessUnits);
        }

        @ParameterizedTest
        @EnumSource(value = EnumTypes.MODULE_NAME.class, names = {"CA", "IP", "RI", "DM", "AM"})
        @DisplayName("Should validate factory for different modules")
        void validateFactory_DifferentModules_ValidatesCorrectly(EnumTypes.MODULE_NAME moduleName) {
            // Arrange
            GFactoryCode mockFactory = mock(GFactoryCode.class);
            when(mockFactory.getFactoryCode()).thenReturn(TEST_VALUE);
            when(mockFactory.getRStatus()).thenReturn("A");
            
            // Set the appropriate applies to flag based on module
            switch (moduleName) {
                case CA -> when(mockFactory.getAppliesToCa()).thenReturn("T");
                case IP -> when(mockFactory.getAppliesToIp()).thenReturn("T");
                case RI -> when(mockFactory.getAppliesToRi()).thenReturn("T");
                case DM -> when(mockFactory.getAppliesToDm()).thenReturn("T");
                case AM -> when(mockFactory.getAppliesToAm()).thenReturn("T");
            }
            
            when(factoryDAO.getFactory(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockFactory);

            // Act
            ResultAndMessage result = validationService.validateFactory(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, moduleName);

            // Assert
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return failure when factory does not apply to module")
        void validateFactory_FactoryNotApplicableToModule_ReturnsFailure() {
            // Arrange
            GFactoryCode mockFactory = mock(GFactoryCode.class);
            when(mockFactory.getFactoryCode()).thenReturn(TEST_VALUE);
            when(mockFactory.getRStatus()).thenReturn("A");
            when(mockFactory.getAppliesToNc()).thenReturn("F"); // Factory doesn't apply to NC
            
            when(factoryDAO.getFactory(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockFactory);

            // Act
            ResultAndMessage result = validationService.validateFactory(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, EnumTypes.MODULE_NAME.NC);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when factory is not found")
        void validateFactory_FactoryNotFound_ReturnsFailure() {
            // Arrange
            when(factoryDAO.getFactory(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(null);

            // Act
            ResultAndMessage result = validationService.validateFactory(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, EnumTypes.MODULE_NAME.NC);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when factory status is not Active")
        void validateFactory_InactiveFactory_ReturnsFailure() {
            // Arrange
            GFactoryCode mockFactory = mock(GFactoryCode.class);
            when(mockFactory.getFactoryCode()).thenReturn(TEST_VALUE);
            when(mockFactory.getRStatus()).thenReturn("I"); // Inactive status
            
            when(factoryDAO.getFactory(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockFactory);

            // Act
            ResultAndMessage result = validationService.validateFactory(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, EnumTypes.MODULE_NAME.NC);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when factory code doesn't match")
        void validateFactory_FactoryCodeMismatch_ReturnsFailure() {
            // Arrange
            GFactoryCode mockFactory = mock(GFactoryCode.class);
            when(mockFactory.getFactoryCode()).thenReturn("DIFFERENT_CODE"); // Different from TEST_VALUE
            
            when(factoryDAO.getFactory(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockFactory);

            // Act
            ResultAndMessage result = validationService.validateFactory(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, EnumTypes.MODULE_NAME.NC);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when factory exists but module flag is false")
        void validateFactory_ModuleFlagFalse_ReturnsFailure() {
            // Arrange
            GFactoryCode mockFactory = mock(GFactoryCode.class);
            when(mockFactory.getFactoryCode()).thenReturn(TEST_VALUE);
            when(mockFactory.getRStatus()).thenReturn("A");
            when(mockFactory.getAppliesToNc()).thenReturn("F"); // Module flag is false
            
            when(factoryDAO.getFactory(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockFactory);

            // Act
            ResultAndMessage result = validationService.validateFactory(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, EnumTypes.MODULE_NAME.NC);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should handle ValidationType NullAllow with non-empty factory")
        void validateFactory_NullAllowWithNonEmptyValue_ValidatesNormally() {
            // Arrange - NullAllow with non-empty value should proceed to normal validation
            GFactoryCode mockFactory = mock(GFactoryCode.class);
            when(mockFactory.getFactoryCode()).thenReturn(TEST_VALUE);
            when(mockFactory.getRStatus()).thenReturn("A");
            when(mockFactory.getAppliesToNc()).thenReturn("T");
            
            when(factoryDAO.getFactory(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockFactory);

            // Act
            ResultAndMessage result = validationService.validateFactory(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.NullAllow, EnumTypes.MODULE_NAME.NC);

            // Assert
            assertTrue(result.isSuccessful);
            verify(factoryDAO).getFactory(mockSession, TEST_VALUE, testBusinessUnits);
        }
    }

    @Nested
    @DisplayName("ValidateLocation Method Tests")
    class ValidateLocationTests {

        @Test
        @DisplayName("Should return successful when ValidationType is Off")
        void validateLocation_ValidationType_Off_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateLocation(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Off, EnumTypes.MODULE_NAME.NC, "T", "CONTRACT123");

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return failure when location is empty string")
        void validateLocation_EmptyLocation_ReturnsFailure() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateLocation(mockSession, "", 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, EnumTypes.MODULE_NAME.NC, "T", "CONTRACT123");

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return successful when location exists")
        void validateLocation_ValidLocation_ReturnsSuccessful() {
            // Arrange
            List<GLocationCodes> mockLocationCodes = Arrays.asList(mock(GLocationCodes.class));
            when(locationDAO.getLocationCodesPerModule(eq(mockSession), eq(testBusinessUnits), any(FindFormLocationCodeRequestDTO.class)))
                    .thenReturn(mockLocationCodes);

            // Act
            ResultAndMessage result = validationService.validateLocation(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, EnumTypes.MODULE_NAME.NC, "T", "CONTRACT123");

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(locationDAO).getLocationCodesPerModule(eq(mockSession), eq(testBusinessUnits), any(FindFormLocationCodeRequestDTO.class));
        }

        @Test
        @DisplayName("Should return failure when no location codes found")
        void validateLocation_NoLocationCodesFound_ReturnsFailure() {
            // Arrange
            when(locationDAO.getLocationCodesPerModule(eq(mockSession), eq(testBusinessUnits), any(FindFormLocationCodeRequestDTO.class)))
                    .thenReturn(Collections.emptyList());

            // Act
            ResultAndMessage result = validationService.validateLocation(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, EnumTypes.MODULE_NAME.NC, "T", "CONTRACT123");

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should set correct request parameters")
        void validateLocation_SetsCorrectRequestParameters() {
            // Arrange
            String testContract = "CONTRACT123";
            String useContractToLocation = "T";
            List<GLocationCodes> mockLocationCodes = Arrays.asList(mock(GLocationCodes.class));
            when(locationDAO.getLocationCodesPerModule(eq(mockSession), eq(testBusinessUnits), any(FindFormLocationCodeRequestDTO.class)))
                    .thenReturn(mockLocationCodes);

            // Act
            validationService.validateLocation(mockSession, TEST_VALUE, TEST_BUSINESS_UNIT, 
                    ValidationType.Validation, EnumTypes.MODULE_NAME.NC, useContractToLocation, testContract);

            // Assert
            verify(locationDAO).getLocationCodesPerModule(eq(mockSession), eq(testBusinessUnits), any(FindFormLocationCodeRequestDTO.class));
        }

        @Test
        @DisplayName("Should handle null location")
        void validateLocation_NullLocation_ReturnsFailure() {
            // Arrange & Act - null location should be treated as empty by StringUtils.isEmpty
            ResultAndMessage result = validationService.validateLocation(mockSession, null, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, EnumTypes.MODULE_NAME.NC, "T", "CONTRACT123");

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }
    }

    @Nested
    @DisplayName("ValidatePartCriticality Method Tests") 
    class ValidatePartCriticalityTests {

        @Test
        @DisplayName("Should return successful when ValidationType is Off")
        void validatePartCriticality_ValidationType_Off_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validatePartCriticality(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Off);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when part criticality exists and is active")
        void validatePartCriticality_ValidPartCriticality_ReturnsSuccessful() {
            // Arrange
            GPartCriticality mockPartCriticality = mock(GPartCriticality.class);
            when(mockPartCriticality.getPartCriticalityCode()).thenReturn(TEST_VALUE);
            when(mockPartCriticality.getRStatus()).thenReturn("A");
            
            when(partCriticalityDAO.getPartCriticality(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockPartCriticality);

            // Act
            ResultAndMessage result = validationService.validatePartCriticality(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(partCriticalityDAO).getPartCriticality(TEST_VALUE, testBusinessUnits);
        }

        @Test
        @DisplayName("Should return failure when part criticality not found")
        void validatePartCriticality_NotFound_ReturnsFailure() {
            // Arrange
            when(partCriticalityDAO.getPartCriticality(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(null);

            // Act
            ResultAndMessage result = validationService.validatePartCriticality(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when part criticality is inactive")
        void validatePartCriticality_InactiveStatus_ReturnsFailure() {
            // Arrange
            GPartCriticality mockPartCriticality = mock(GPartCriticality.class);
            when(mockPartCriticality.getPartCriticalityCode()).thenReturn(TEST_VALUE);
            when(mockPartCriticality.getRStatus()).thenReturn("I");
            
            when(partCriticalityDAO.getPartCriticality(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockPartCriticality);

            // Act
            ResultAndMessage result = validationService.validatePartCriticality(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when part criticality code doesn't match")
        void validatePartCriticality_CodeMismatch_ReturnsFailure() {
            // Arrange
            GPartCriticality mockPartCriticality = mock(GPartCriticality.class);
            when(mockPartCriticality.getPartCriticalityCode()).thenReturn("DIFFERENT_CODE");
            
            when(partCriticalityDAO.getPartCriticality(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockPartCriticality);

            // Act
            ResultAndMessage result = validationService.validatePartCriticality(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }
    }

    @Nested
    @DisplayName("ValidateWorkCenter Method Tests")
    class ValidateWorkCenterTests {

        @Test
        @DisplayName("Should return successful when ValidationType is Off")
        void validateWorkCenter_ValidationType_Off_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateWorkCenter(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Off);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when work center exists and is active")
        void validateWorkCenter_ValidWorkCenter_ReturnsSuccessful() {
            // Arrange
            GWorkCenter mockWorkCenter = mock(GWorkCenter.class);
            when(mockWorkCenter.getWorkCenter()).thenReturn(TEST_VALUE);
            when(mockWorkCenter.getRStatus()).thenReturn("A");
            
            when(workCenterDAO.getWorkCenter(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockWorkCenter);

            // Act
            ResultAndMessage result = validationService.validateWorkCenter(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(workCenterDAO).getWorkCenter(TEST_VALUE, testBusinessUnits);
        }

        @Test
        @DisplayName("Should return failure when work center not found")
        void validateWorkCenter_NotFound_ReturnsFailure() {
            // Arrange
            when(workCenterDAO.getWorkCenter(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(null);

            // Act
            ResultAndMessage result = validationService.validateWorkCenter(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when work center is inactive")
        void validateWorkCenter_InactiveStatus_ReturnsFailure() {
            // Arrange
            GWorkCenter mockWorkCenter = mock(GWorkCenter.class);
            when(mockWorkCenter.getWorkCenter()).thenReturn(TEST_VALUE);
            when(mockWorkCenter.getRStatus()).thenReturn("I");
            
            when(workCenterDAO.getWorkCenter(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockWorkCenter);

            // Act
            ResultAndMessage result = validationService.validateWorkCenter(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when work center name doesn't match")
        void validateWorkCenter_NameMismatch_ReturnsFailure() {
            // Arrange
            GWorkCenter mockWorkCenter = mock(GWorkCenter.class);
            when(mockWorkCenter.getWorkCenter()).thenReturn("DIFFERENT_CENTER");
            
            when(workCenterDAO.getWorkCenter(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockWorkCenter);

            // Act
            ResultAndMessage result = validationService.validateWorkCenter(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }
    }

    @Nested
    @DisplayName("ValidateWorkOrder Method Tests")
    class ValidateWorkOrderTests {

        @Test
        @DisplayName("Should return successful when ValidationType is Off")
        void validateWorkOrder_ValidationType_Off_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateWorkOrder(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Off, "PART123");

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when work orders found")
        void validateWorkOrder_WorkOrdersFound_ReturnsSuccessful() {
            // Arrange
            String partNumber = "PART123";
            List<GWorkOrders> mockWorkOrders = Arrays.asList(mock(GWorkOrders.class));
            
            when(workOrderDAO.getWorkOrders(eq(testBusinessUnits), eq(TEST_VALUE), eq(partNumber), eq(null)))
                    .thenReturn(mockWorkOrders);

            // Act
            ResultAndMessage result = validationService.validateWorkOrder(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation, partNumber);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(workOrderDAO).getWorkOrders(testBusinessUnits, TEST_VALUE, partNumber, null);
        }

        @Test
        @DisplayName("Should return failure when no work orders found")
        void validateWorkOrder_NoWorkOrdersFound_ReturnsFailure() {
            // Arrange
            String partNumber = "PART123";
            when(workOrderDAO.getWorkOrders(eq(testBusinessUnits), eq(TEST_VALUE), eq(partNumber), eq(null)))
                    .thenReturn(Collections.emptyList());

            // Act
            ResultAndMessage result = validationService.validateWorkOrder(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation, partNumber);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should handle null part number")
        void validateWorkOrder_NullPartNumber_ValidatesCorrectly() {
            // Arrange
            List<GWorkOrders> mockWorkOrders = Arrays.asList(mock(GWorkOrders.class));
            
            when(workOrderDAO.getWorkOrders(eq(testBusinessUnits), eq(TEST_VALUE), eq(null), eq(null)))
                    .thenReturn(mockWorkOrders);

            // Act
            ResultAndMessage result = validationService.validateWorkOrder(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation, null);

            // Assert
            assertTrue(result.isSuccessful);
            verify(workOrderDAO).getWorkOrders(testBusinessUnits, TEST_VALUE, null, null);
        }
    }

    @Nested
    @DisplayName("ValidateToolNumber Method Tests")
    class ValidateToolNumberTests {

        @Test
        @DisplayName("Should return successful when ValidationType is Off")
        void validateToolNumber_ValidationType_Off_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateToolNumber(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Off, false);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when tool number exists")
        void validateToolNumber_ValidToolNumber_ReturnsSuccessful() {
            // Arrange
            GtMaster mockTool = mock(GtMaster.class);
            when(mockTool.getToolNum()).thenReturn(TEST_VALUE);
            
            lenient().when(toolDAO.getToolNumber(eq(TEST_VALUE), eq(TEST_BUSINESS_UNIT)))
                    .thenReturn(mockTool);

            // Act
            ResultAndMessage result = validationService.validateToolNumber(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, false);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(toolDAO).getToolNumber(TEST_VALUE, TEST_BUSINESS_UNIT);
        }

        @Test
        @DisplayName("Should return failure when preventInactiveRecords is true and tool is inactive")
        void validateToolNumber_PreventInactiveRecords_InactiveTool_ReturnsFailure() {
            // Arrange
            GtMaster mockTool = mock(GtMaster.class);
            when(mockTool.getToolNum()).thenReturn(TEST_VALUE);
            when(mockTool.getRStatus()).thenReturn("I"); // Inactive status
            
            lenient().when(toolDAO.getToolNumber(eq(TEST_VALUE), eq(TEST_BUSINESS_UNIT)))
                    .thenReturn(mockTool);

            // Act
            ResultAndMessage result = validationService.validateToolNumber(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, true);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return successful when preventInactiveRecords is false and tool is inactive")
        void validateToolNumber_AllowInactiveRecords_InactiveTool_ReturnsSuccessful() {
            // Arrange
            GtMaster mockTool = mock(GtMaster.class);
            when(mockTool.getToolNum()).thenReturn(TEST_VALUE);
            
            lenient().when(toolDAO.getToolNumber(eq(TEST_VALUE), eq(TEST_BUSINESS_UNIT)))
                    .thenReturn(mockTool);

            // Act
            ResultAndMessage result = validationService.validateToolNumber(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, false);

            // Assert
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return failure when tool not found")
        void validateToolNumber_ToolNotFound_ReturnsFailure() {
            // Arrange
            lenient().when(toolDAO.getToolNumber(eq(TEST_VALUE), eq(TEST_BUSINESS_UNIT)))
                    .thenReturn(null);

            // Act
            ResultAndMessage result = validationService.validateToolNumber(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, false);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when tool number doesn't match")
        void validateToolNumber_ToolNumberMismatch_ReturnsFailure() {
            // Arrange
            GtMaster mockTool = mock(GtMaster.class);
            when(mockTool.getToolNum()).thenReturn("DIFFERENT_TOOL"); // Different from TEST_VALUE
            
            lenient().when(toolDAO.getToolNumber(eq(TEST_VALUE), eq(TEST_BUSINESS_UNIT)))
                    .thenReturn(mockTool);

            // Act
            ResultAndMessage result = validationService.validateToolNumber(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, false);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should handle null preventInactiveRecords parameter")
        void validateToolNumber_NullPreventInactiveRecords_HandledCorrectly() {
            // Arrange
            GtMaster mockTool = mock(GtMaster.class);
            when(mockTool.getToolNum()).thenReturn(TEST_VALUE);
            
            lenient().when(toolDAO.getToolNumber(eq(TEST_VALUE), eq(TEST_BUSINESS_UNIT)))
                    .thenReturn(mockTool);

            // Act
            ResultAndMessage result = validationService.validateToolNumber(TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation, null);

            // Assert - Should be successful since preventInactiveRecords is null, not TRUE
            assertTrue(result.isSuccessful);
        }
    }

    @Nested
    @DisplayName("ValidateReceiver Method Tests")
    class ValidateReceiverTests {

        @Test
        @DisplayName("Should return successful when ValidationType is Off")
        void validateReceiver_ValidationType_Off_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateReceiver(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Off, "PART123");

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when receiver records found")
        void validateReceiver_ReceiverRecordsFound_ReturnsSuccessful() {
            // Arrange
            String partNumber = "PART123";
            List<RiRecord> mockRiRecords = Arrays.asList(mock(RiRecord.class));
            
            when(receivingDAO.getRiRecords(eq(testBusinessUnits), eq(TEST_VALUE), eq(partNumber)))
                    .thenReturn(mockRiRecords);

            // Act
            ResultAndMessage result = validationService.validateReceiver(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation, partNumber);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(receivingDAO).getRiRecords(testBusinessUnits, TEST_VALUE, partNumber);
        }

        @Test
        @DisplayName("Should return failure when no receiver records found")
        void validateReceiver_NoReceiverRecordsFound_ReturnsFailure() {
            // Arrange
            String partNumber = "PART123";
            when(receivingDAO.getRiRecords(eq(testBusinessUnits), eq(TEST_VALUE), eq(partNumber)))
                    .thenReturn(Collections.emptyList());

            // Act
            ResultAndMessage result = validationService.validateReceiver(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation, partNumber);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should handle null part number")
        void validateReceiver_NullPartNumber_ValidatesCorrectly() {
            // Arrange
            List<RiRecord> mockRiRecords = Arrays.asList(mock(RiRecord.class));
            
            when(receivingDAO.getRiRecords(eq(testBusinessUnits), eq(TEST_VALUE), eq(null)))
                    .thenReturn(mockRiRecords);

            // Act
            ResultAndMessage result = validationService.validateReceiver(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation, null);

            // Assert
            assertTrue(result.isSuccessful);
            verify(receivingDAO).getRiRecords(testBusinessUnits, TEST_VALUE, null);
        }
    }

    @Nested
    @DisplayName("ValidateManufacturer Method Tests")
    class ValidateManufacturerTests {

        @Test
        @DisplayName("Should return successful when ValidationType is Off")
        void validateManufacturer_ValidationType_Off_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateManufacturer(mockSession, TEST_VALUE, 
                    testBusinessUnits, ValidationType.Off);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when manufacturer exists and is active with session")
        void validateManufacturer_WithSession_ValidManufacturer_ReturnsSuccessful() {
            // Arrange
            GManufacturer mockManufacturer = mock(GManufacturer.class);
            when(mockManufacturer.getManufacturer()).thenReturn(TEST_VALUE);
            when(mockManufacturer.getRStatus()).thenReturn("A");
            
            when(gManufacturerDAO.getManufacturer(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockManufacturer);

            // Act
            ResultAndMessage result = validationService.validateManufacturer(mockSession, TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(gManufacturerDAO).getManufacturer(mockSession, TEST_VALUE, testBusinessUnits);
        }

        @Test
        @DisplayName("Should return successful when manufacturer exists and is active without session")
        void validateManufacturer_WithoutSession_ValidManufacturer_ReturnsSuccessful() {
            // Arrange
            GManufacturer mockManufacturer = mock(GManufacturer.class);
            when(mockManufacturer.getManufacturer()).thenReturn(TEST_VALUE);
            when(mockManufacturer.getRStatus()).thenReturn("A");
            
            when(gManufacturerDAO.getManufacturer(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockManufacturer);

            // Act
            ResultAndMessage result = validationService.validateManufacturer(null, TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(gManufacturerDAO).getManufacturer(TEST_VALUE, testBusinessUnits);
        }

        @Test
        @DisplayName("Should return failure when manufacturer not found")
        void validateManufacturer_ManufacturerNotFound_ReturnsFailure() {
            // Arrange
            when(gManufacturerDAO.getManufacturer(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(null);

            // Act
            ResultAndMessage result = validationService.validateManufacturer(mockSession, TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when manufacturer is inactive")
        void validateManufacturer_InactiveManufacturer_ReturnsFailure() {
            // Arrange
            GManufacturer mockManufacturer = mock(GManufacturer.class);
            when(mockManufacturer.getManufacturer()).thenReturn(TEST_VALUE);
            when(mockManufacturer.getRStatus()).thenReturn("I");
            
            when(gManufacturerDAO.getManufacturer(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockManufacturer);

            // Act
            ResultAndMessage result = validationService.validateManufacturer(mockSession, TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when manufacturer name doesn't match")
        void validateManufacturer_NameMismatch_ReturnsFailure() {
            // Arrange
            GManufacturer mockManufacturer = mock(GManufacturer.class);
            when(mockManufacturer.getManufacturer()).thenReturn("DIFFERENT_MANUFACTURER");
            
            when(gManufacturerDAO.getManufacturer(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockManufacturer);

            // Act
            ResultAndMessage result = validationService.validateManufacturer(mockSession, TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }
    }

    @Nested
    @DisplayName("ValidateFracasIdentifier Method Tests")
    class ValidateFracasIdentifierTests {

        @Test
        @DisplayName("Should return successful when ValidationType is Off")
        void validateFracasIdentifier_ValidationType_Off_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateFracasIdentifier(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Off);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when FRACAS identifier exists and is active")
        void validateFracasIdentifier_ValidFracasIdentifier_ReturnsSuccessful() {
            // Arrange
            GFracasIdentifier mockFracasIdentifier = mock(GFracasIdentifier.class);
            when(mockFracasIdentifier.getFracasIdentifier()).thenReturn(TEST_VALUE);
            when(mockFracasIdentifier.getRStatus()).thenReturn("A");
            
            when(fracasIdentifierDAO.getFracasIdentifier(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockFracasIdentifier);

            // Act
            ResultAndMessage result = validationService.validateFracasIdentifier(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(fracasIdentifierDAO).getFracasIdentifier(TEST_VALUE, testBusinessUnits);
        }

        @Test
        @DisplayName("Should return failure when FRACAS identifier not found")
        void validateFracasIdentifier_FracasIdentifierNotFound_ReturnsFailure() {
            // Arrange
            when(fracasIdentifierDAO.getFracasIdentifier(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(null);

            // Act
            ResultAndMessage result = validationService.validateFracasIdentifier(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when FRACAS identifier is inactive")
        void validateFracasIdentifier_InactiveFracasIdentifier_ReturnsFailure() {
            // Arrange
            GFracasIdentifier mockFracasIdentifier = mock(GFracasIdentifier.class);
            when(mockFracasIdentifier.getFracasIdentifier()).thenReturn(TEST_VALUE);
            when(mockFracasIdentifier.getRStatus()).thenReturn("I");
            
            when(fracasIdentifierDAO.getFracasIdentifier(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockFracasIdentifier);

            // Act
            ResultAndMessage result = validationService.validateFracasIdentifier(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should return failure when FRACAS identifier doesn't match")
        void validateFracasIdentifier_IdentifierMismatch_ReturnsFailure() {
            // Arrange
            GFracasIdentifier mockFracasIdentifier = mock(GFracasIdentifier.class);
            when(mockFracasIdentifier.getFracasIdentifier()).thenReturn("DIFFERENT_ID");
            
            when(fracasIdentifierDAO.getFracasIdentifier(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockFracasIdentifier);

            // Act
            ResultAndMessage result = validationService.validateFracasIdentifier(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }
    }

    @Nested
    @DisplayName("ValidateLoginidBum Method Tests")
    class ValidateLoginidBumTests {

        @Test
        @DisplayName("Should return successful when ValidationType is Off")
        void validateLoginidBum_ValidationType_Off_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateLoginidBum(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Off);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when login ID exists with session")
        void validateLoginidBum_WithSession_ValidLoginId_ReturnsSuccessful() {
            // Arrange
            AcIdsBum mockLoginId = mock(AcIdsBum.class);
            when(mockLoginId.getLoginid()).thenReturn(TEST_VALUE);
            
            when(businessUnitDAO.getAcIdsBum(eq(mockSession), eq(TEST_VALUE), eq(TEST_BUSINESS_UNIT)))
                    .thenReturn(mockLoginId);

            // Act
            ResultAndMessage result = validationService.validateLoginidBum(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(businessUnitDAO).getAcIdsBum(mockSession, TEST_VALUE, TEST_BUSINESS_UNIT);
        }

        @Test
        @DisplayName("Should return successful when login ID exists without session")
        void validateLoginidBum_WithoutSession_ValidLoginId_ReturnsSuccessful() {
            // Arrange
            AcIdsBum mockLoginId = mock(AcIdsBum.class);
            when(mockLoginId.getLoginid()).thenReturn(TEST_VALUE);
            
            when(businessUnitDAO.getAcIdsBum(eq(TEST_VALUE), eq(TEST_BUSINESS_UNIT)))
                    .thenReturn(mockLoginId);

            // Act
            ResultAndMessage result = validationService.validateLoginidBum(null, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(businessUnitDAO).getAcIdsBum(TEST_VALUE, TEST_BUSINESS_UNIT);
        }

        @Test
        @DisplayName("Should return failure when login ID not found")
        void validateLoginidBum_LoginIdNotFound_ReturnsFailure() {
            // Arrange
            when(businessUnitDAO.getAcIdsBum(eq(mockSession), eq(TEST_VALUE), eq(TEST_BUSINESS_UNIT)))
                    .thenReturn(null);

            // Act
            ResultAndMessage result = validationService.validateLoginidBum(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @ParameterizedTest
        @ValueSource(strings = {"", "  ", "null"})
        @DisplayName("Should handle edge case values")
        void validateLoginidBum_EdgeCaseValues_HandledCorrectly(String value) {
            // Arrange
            String actualValue = "null".equals(value) ? null : value;
            when(businessUnitDAO.getAcIdsBum(eq(mockSession), eq(actualValue), eq(TEST_BUSINESS_UNIT)))
                    .thenReturn(null);

            // Act
            ResultAndMessage result = validationService.validateLoginidBum(mockSession, actualValue, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return failure when loginId doesn't match")
        void validateLoginidBum_LoginIdMismatch_ReturnsFailure() {
            // Arrange
            AcIdsBum mockLoginId = mock(AcIdsBum.class);
            when(mockLoginId.getLoginid()).thenReturn("DIFFERENT_LOGIN");
            
            when(businessUnitDAO.getAcIdsBum(eq(mockSession), eq(TEST_VALUE), eq(TEST_BUSINESS_UNIT)))
                    .thenReturn(mockLoginId);

            // Act
            ResultAndMessage result = validationService.validateLoginidBum(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }
    }

    @Nested
    @DisplayName("ValidateProcessCode Method Tests")
    class ValidateProcessCodeTests {

        @Test
        @DisplayName("Should return successful when ValidationType is Off")
        void validateProcessCode_ValidationType_Off_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateProcessCode(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Off, EnumTypes.MODULE_NAME.NC, true);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when process code exists")
        void validateProcessCode_ValidProcessCode_ReturnsSuccessful() {
            // Arrange
            GProcessCodes mockProcessCode = mock(GProcessCodes.class);
            when(mockProcessCode.getProcessCode()).thenReturn(TEST_VALUE);
            
            when(gProcessCodesDAO.getProcessCode(eq(TEST_VALUE), eq(testBusinessUnits), 
                    eq(EnumTypes.MODULE_NAME.NC), eq(true)))
                    .thenReturn(mockProcessCode);

            // Act
            ResultAndMessage result = validationService.validateProcessCode(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation, EnumTypes.MODULE_NAME.NC, true);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(gProcessCodesDAO).getProcessCode(TEST_VALUE, testBusinessUnits, 
                    EnumTypes.MODULE_NAME.NC, true);
        }

        @Test
        @DisplayName("Should return failure when process code not found")
        void validateProcessCode_ProcessCodeNotFound_ReturnsFailure() {
            // Arrange
            when(gProcessCodesDAO.getProcessCode(eq(TEST_VALUE), eq(testBusinessUnits), 
                    eq(EnumTypes.MODULE_NAME.NC), eq(false)))
                    .thenReturn(null);

            // Act
            ResultAndMessage result = validationService.validateProcessCode(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation, EnumTypes.MODULE_NAME.NC, false);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @ParameterizedTest
        @EnumSource(value = EnumTypes.MODULE_NAME.class, names = {"CA", "NC", "RI", "DM"})
        @DisplayName("Should validate process codes for different modules")
        void validateProcessCode_DifferentModules_ValidatesCorrectly(EnumTypes.MODULE_NAME moduleName) {
            // Arrange
            GProcessCodes mockProcessCode = mock(GProcessCodes.class);
            when(mockProcessCode.getProcessCode()).thenReturn(TEST_VALUE);
            
            when(gProcessCodesDAO.getProcessCode(eq(TEST_VALUE), eq(testBusinessUnits), 
                    eq(moduleName), anyBoolean()))
                    .thenReturn(mockProcessCode);

            // Act
            ResultAndMessage result = validationService.validateProcessCode(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation, moduleName, true);

            // Assert
            assertTrue(result.isSuccessful);
            verify(gProcessCodesDAO).getProcessCode(TEST_VALUE, testBusinessUnits, moduleName, true);
        }

        @ParameterizedTest
        @ValueSource(booleans = {true, false})
        @DisplayName("Should handle isNcIdent parameter correctly")
        void validateProcessCode_IsNcIdentParameter_HandledCorrectly(boolean isNcIdent) {
            // Arrange
            GProcessCodes mockProcessCode = mock(GProcessCodes.class);
            when(mockProcessCode.getProcessCode()).thenReturn(TEST_VALUE);
            
            when(gProcessCodesDAO.getProcessCode(eq(TEST_VALUE), eq(testBusinessUnits), 
                    eq(EnumTypes.MODULE_NAME.NC), eq(isNcIdent)))
                    .thenReturn(mockProcessCode);

            // Act
            ResultAndMessage result = validationService.validateProcessCode(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation, EnumTypes.MODULE_NAME.NC, isNcIdent);

            // Assert
            assertTrue(result.isSuccessful);
            verify(gProcessCodesDAO).getProcessCode(TEST_VALUE, testBusinessUnits, 
                    EnumTypes.MODULE_NAME.NC, isNcIdent);
        }

        @Test
        @DisplayName("Should return failure when process code doesn't match")
        void validateProcessCode_CodeMismatch_ReturnsFailure() {
            // Arrange
            GProcessCodes mockProcessCode = mock(GProcessCodes.class);
            when(mockProcessCode.getProcessCode()).thenReturn("DIFFERENT_CODE");
            
            when(gProcessCodesDAO.getProcessCode(eq(TEST_VALUE), eq(testBusinessUnits), 
                    eq(EnumTypes.MODULE_NAME.NC), eq(false)))
                    .thenReturn(mockProcessCode);

            // Act
            ResultAndMessage result = validationService.validateProcessCode(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation, EnumTypes.MODULE_NAME.NC, false);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }
    }

    @Nested
    @DisplayName("ValidateBinLocationCode Method Tests")
    class ValidateBinLocationCodeTests {

        @Test
        @DisplayName("Should return successful when ValidationType is Off")
        void validateBinLocationCode_ValidationType_Off_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage result = validationService.validateBinLocationCode(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Off);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
        }

        @Test
        @DisplayName("Should return successful when bin location code exists")
        void validateBinLocationCode_ValidBinLocationCode_ReturnsSuccessful() {
            // Arrange
            GBinLocationCodes mockBinLocationCode = mock(GBinLocationCodes.class);
            when(mockBinLocationCode.getBinLocationCode()).thenReturn(TEST_VALUE);
            
            when(gBinLocationCodesDAO.getBinLocationCode(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockBinLocationCode);

            // Act
            ResultAndMessage result = validationService.validateBinLocationCode(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertTrue(result.isSuccessful);
            verify(gBinLocationCodesDAO).getBinLocationCode(TEST_VALUE, testBusinessUnits);
        }

        @Test
        @DisplayName("Should return failure when bin location code not found")
        void validateBinLocationCode_BinLocationCodeNotFound_ReturnsFailure() {
            // Arrange
            when(gBinLocationCodesDAO.getBinLocationCode(eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(null);

            // Act
            ResultAndMessage result = validationService.validateBinLocationCode(TEST_VALUE, 
                    testBusinessUnits, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            assertNotNull(result.message);
            assertEquals("ENTER_VALID_VARIABLE", result.message);
        }

        @Test
        @DisplayName("Should handle empty business unit list")
        void validateBinLocationCode_EmptyBusinessUnitList_HandledCorrectly() {
            // Arrange
            List<String> emptyBusinessUnits = Collections.emptyList();
            when(gBinLocationCodesDAO.getBinLocationCode(eq(TEST_VALUE), eq(emptyBusinessUnits)))
                    .thenReturn(null);

            // Act
            ResultAndMessage result = validationService.validateBinLocationCode(TEST_VALUE, 
                    emptyBusinessUnits, ValidationType.Validation);

            // Assert
            assertNotNull(result);
            assertFalse(result.isSuccessful);
            verify(gBinLocationCodesDAO).getBinLocationCode(TEST_VALUE, emptyBusinessUnits);
        }
    }

    @Nested
    @DisplayName("Edge Cases and Error Conditions")
    class EdgeCasesAndErrorConditions {

        @Test
        @DisplayName("Should throw exception when ValidationType is null")
        void validateMethods_NullValidationType_ThrowsException() {
            // Assert
            assertThrows(IllegalArgumentException.class, () -> 
                validationService.validateFactory(mockSession, TEST_VALUE, TEST_BUSINESS_UNIT, null, EnumTypes.MODULE_NAME.NC));
            
            assertThrows(IllegalArgumentException.class, () -> 
                validationService.validateLocation(mockSession, TEST_VALUE, TEST_BUSINESS_UNIT, null, EnumTypes.MODULE_NAME.NC, "T", "CONTRACT"));
            
            assertThrows(IllegalArgumentException.class, () -> 
                validationService.validatePartCriticality(TEST_VALUE, TEST_BUSINESS_UNIT, null));
            
            assertThrows(IllegalArgumentException.class, () -> 
                validationService.validateWorkCenter(TEST_VALUE, TEST_BUSINESS_UNIT, null));
        }

        @Test
        @DisplayName("Should handle NullAllow validation type with empty values")
        void validateMethods_NullAllowWithEmptyValues_ReturnsSuccessful() {
            // Arrange & Act
            ResultAndMessage factoryResult = validationService.validateFactory(mockSession, "", 
                    TEST_BUSINESS_UNIT, ValidationType.NullAllow, EnumTypes.MODULE_NAME.NC);
            
            ResultAndMessage partCriticalityResult = validationService.validatePartCriticality("", 
                    TEST_BUSINESS_UNIT, ValidationType.NullAllow);
            
            ResultAndMessage workCenterResult = validationService.validateWorkCenter("", 
                    TEST_BUSINESS_UNIT, ValidationType.NullAllow);

            // Assert
            assertTrue(factoryResult.isSuccessful);
            assertTrue(partCriticalityResult.isSuccessful);
            assertTrue(workCenterResult.isSuccessful);
        }

        @Test
        @DisplayName("Should handle Lookup validation type correctly")
        void validateMethods_LookupValidationType_HandledCorrectly() {
            // Arrange
            GFactoryCode mockFactory = mock(GFactoryCode.class);
            when(mockFactory.getFactoryCode()).thenReturn(TEST_VALUE);
            when(mockFactory.getRStatus()).thenReturn("A");
            when(mockFactory.getAppliesToNc()).thenReturn("T");
            
            when(factoryDAO.getFactory(eq(mockSession), eq(TEST_VALUE), eq(testBusinessUnits)))
                    .thenReturn(mockFactory);

            // Act
            ResultAndMessage result = validationService.validateFactory(mockSession, TEST_VALUE, 
                    TEST_BUSINESS_UNIT, ValidationType.Lookup, EnumTypes.MODULE_NAME.NC);

            // Assert
            assertTrue(result.isSuccessful);
            verify(factoryDAO).getFactory(mockSession, TEST_VALUE, testBusinessUnits);
        }
    }
}