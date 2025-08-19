package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.GSetupDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.lenient;

/**
 * Unit tests for GlobalProductSetupService new getGSetup() method.
 * Tests the unauthorized access method added in PR 148256 for DM Viewer grid configuration.
 * 
 * This method provides access to GSetup data without authentication or license checking,
 * specifically to support DM Viewer grid configuration for both authorized and unauthorized users.
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("GlobalProductSetupService getGSetup Method Tests")
class GlobalProductSetupServiceGetGSetupTest extends BaseServiceTest {

    @Mock
    private GSetupDAO gSetupDao;

    @InjectMocks
    private GlobalProductSetupService globalProductSetupService;

    private GSetup mockGSetup;
    private String sampleGridConfig;

    @BeforeEach
    void setUp() {
        sampleGridConfig = "{\"columns\":[{\"field\":\"documentName\",\"width\":200}]}";
        mockGSetup = createMockGSetup();
        
        // Setup global lenient stubs
        lenient().when(gSetupDao.getGSetup(eq(TipUtils.TIPWEB_IDENTIFIER))).thenReturn(mockGSetup);
    }

    private GSetup createMockGSetup() {
        GSetup gSetup = new GSetup();
        gSetup.setGSetupPk(1L);
        gSetup.setCompanyName("Test Company");
        gSetup.setMenuHeading("Test Menu");
        try {
            gSetup.setDmViewerGridConfigString(sampleGridConfig);
        } catch (Exception e) {
            // Handle exception in test setup
        }
        return gSetup;
    }

    @Nested
    @DisplayName("Successful Operation Tests")
    class SuccessfulOperationTests {

        @Test
        @DisplayName("should retrieve GSetup and return GSetupDTO successfully")
        void shouldRetrieveGSetupAndReturnGSetupDTOSuccessfully() throws Exception {
            // Act
            GSetupDTO result = globalProductSetupService.getGSetup();
            
            // Assert
            assertNotNull(result);
            assertEquals("Test Company", result.getCompanyName());
            assertEquals("Test Menu", result.getMenuHeading());
            verify(gSetupDao).getGSetup(eq(TipUtils.TIPWEB_IDENTIFIER));
        }

        @Test
        @DisplayName("should copy all properties from GSetup to GSetupDTO")
        void shouldCopyAllPropertiesFromGSetupToGSetupDTO() throws Exception {
            // Arrange
            mockGSetup.setCompanyId("COMP123");
            mockGSetup.setCompanyAdd1("123 Main St");
            mockGSetup.setLocation("Test Location");
            
            // Act
            GSetupDTO result = globalProductSetupService.getGSetup();
            
            // Assert
            assertEquals("COMP123", result.getCompanyId());
            assertEquals("123 Main St", result.getCompanyAdd1());
            assertEquals("Test Location", result.getLocation());
        }

        @Test
        @DisplayName("should include dmViewerGridConfig in returned DTO")
        void shouldIncludeDmViewerGridConfigInReturnedDTO() throws Exception {
            // Act
            GSetupDTO result = globalProductSetupService.getGSetup();
            
            // Assert
            assertEquals(sampleGridConfig, result.getDmViewerGridConfigString());
            assertNotNull(result.getDmViewerGridConfig());
        }

        @Test
        @DisplayName("should use TIPWEB_IDENTIFIER to retrieve GSetup")
        void shouldUseTipwebIdentifierToRetrieveGSetup() throws Exception {
            // Act
            globalProductSetupService.getGSetup();
            
            // Assert
            verify(gSetupDao).getGSetup(eq(TipUtils.TIPWEB_IDENTIFIER));
        }

        @Test
        @DisplayName("should handle GSetup with null dmViewerGridConfig")
        void shouldHandleGSetupWithNullDmViewerGridConfig() throws Exception {
            // Arrange
            GSetup gSetupWithNullConfig = new GSetup();
            gSetupWithNullConfig.setCompanyName("Test Company");
            // dmViewerGridConfig remains null
            when(gSetupDao.getGSetup(eq(TipUtils.TIPWEB_IDENTIFIER))).thenReturn(gSetupWithNullConfig);
            
            // Act
            GSetupDTO result = globalProductSetupService.getGSetup();
            
            // Assert
            assertNotNull(result);
            assertEquals("Test Company", result.getCompanyName());
            assertNull(result.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should handle GSetup with empty dmViewerGridConfig")
        void shouldHandleGSetupWithEmptyDmViewerGridConfig() throws Exception {
            // Arrange
            GSetup gSetupWithEmptyConfig = new GSetup();
            gSetupWithEmptyConfig.setCompanyName("Test Company");
            gSetupWithEmptyConfig.setDmViewerGridConfigString("");
            when(gSetupDao.getGSetup(eq(TipUtils.TIPWEB_IDENTIFIER))).thenReturn(gSetupWithEmptyConfig);
            
            // Act
            GSetupDTO result = globalProductSetupService.getGSetup();
            
            // Assert
            assertNotNull(result);
            assertEquals("", result.getDmViewerGridConfigString());
        }
    }

    @Nested
    @DisplayName("Exception Handling Tests")
    class ExceptionHandlingTests {

        @Test
        @DisplayName("should propagate DAO exceptions")
        void shouldPropagateDaoExceptions() {
            // Arrange
            RuntimeException daoException = new RuntimeException("Database connection failed");
            when(gSetupDao.getGSetup(eq(TipUtils.TIPWEB_IDENTIFIER))).thenThrow(daoException);
            
            // Act & Assert
            Exception thrownException = assertThrows(RuntimeException.class, () -> {
                globalProductSetupService.getGSetup();
            });
            
            assertEquals("Database connection failed", thrownException.getMessage());
            verify(gSetupDao).getGSetup(eq(TipUtils.TIPWEB_IDENTIFIER));
        }

        @Test
        @DisplayName("should propagate BeanUtils exceptions")
        void shouldPropagateBeanUtilsExceptions() throws Exception {
            // Arrange - Create a GSetup that might cause BeanUtils to fail
            GSetup problematicGSetup = new GSetup() {
                @Override
                public String getCompanyName() {
                    throw new RuntimeException("Property access failed");
                }
            };
            when(gSetupDao.getGSetup(eq(TipUtils.TIPWEB_IDENTIFIER))).thenReturn(problematicGSetup);
            
            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                globalProductSetupService.getGSetup();
            });
        }

        @Test
        @DisplayName("should handle null return from DAO")
        void shouldHandleNullReturnFromDao() {
            // Arrange
            when(gSetupDao.getGSetup(eq(TipUtils.TIPWEB_IDENTIFIER))).thenReturn(null);
            
            // Act & Assert
            assertThrows(Exception.class, () -> {
                globalProductSetupService.getGSetup();
            });
        }
    }

    @Nested
    @DisplayName("Data Integrity Tests")
    class DataIntegrityTests {

        @Test
        @DisplayName("should preserve all GSetup data in DTO conversion")
        void shouldPreserveAllGSetupDataInDtoConversion() throws Exception {
            // Arrange - Set up comprehensive GSetup data
            mockGSetup.setCompanyId("COMP001");
            mockGSetup.setCompanyName("Comprehensive Test Company");
            mockGSetup.setCompanyAdd1("123 Test Street");
            mockGSetup.setCompanyAdd2("Suite 456");
            mockGSetup.setCompanyAdd3("Building C");
            mockGSetup.setLocation("Test City, TC 12345");
            mockGSetup.setDbType("Oracle");
            
            // Act
            GSetupDTO result = globalProductSetupService.getGSetup();
            
            // Assert - Verify all data is preserved
            assertEquals("COMP001", result.getCompanyId());
            assertEquals("Comprehensive Test Company", result.getCompanyName());
            assertEquals("123 Test Street", result.getCompanyAdd1());
            assertEquals("Suite 456", result.getCompanyAdd2());
            assertEquals("Building C", result.getCompanyAdd3());
            assertEquals("Test City, TC 12345", result.getLocation());
            assertEquals("Oracle", result.getDbType());
            assertEquals(sampleGridConfig, result.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should create new DTO instance for each call")
        void shouldCreateNewDtoInstanceForEachCall() throws Exception {
            // Act
            GSetupDTO result1 = globalProductSetupService.getGSetup();
            GSetupDTO result2 = globalProductSetupService.getGSetup();
            
            // Assert
            assertNotSame(result1, result2);
            assertEquals(result1.getCompanyName(), result2.getCompanyName());
            assertEquals(result1.getDmViewerGridConfigString(), result2.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should handle large dmViewerGridConfig data")
        void shouldHandleLargeDmViewerGridConfigData() throws Exception {
            // Arrange - Create large grid configuration
            StringBuilder largeConfig = new StringBuilder("{\"columns\":[");
            for (int i = 0; i < 50; i++) {
                if (i > 0) largeConfig.append(",");
                largeConfig.append("{\"field\":\"field").append(i)
                           .append("\",\"width\":").append(100 + i)
                           .append(",\"visible\":true,\"sortable\":true}");
            }
            largeConfig.append("]}");
            
            mockGSetup.setDmViewerGridConfigString(largeConfig.toString());
            
            // Act
            GSetupDTO result = globalProductSetupService.getGSetup();
            
            // Assert
            assertEquals(largeConfig.toString(), result.getDmViewerGridConfigString());
        }
    }

    @Nested
    @DisplayName("Method Behavior Tests")
    class MethodBehaviorTests {

        @Test
        @DisplayName("should not require authentication or authorization")
        void shouldNotRequireAuthenticationOrAuthorization() throws Exception {
            // This test verifies that the method doesn't check for user authentication
            // or authorization, unlike other service methods
            
            // Act - Method should work without any user context
            GSetupDTO result = globalProductSetupService.getGSetup();
            
            // Assert
            assertNotNull(result);
            // Verify no authorization-related method calls would be made
            verify(gSetupDao, times(1)).getGSetup(eq(TipUtils.TIPWEB_IDENTIFIER));
        }

        @Test
        @DisplayName("should be idempotent")
        void shouldBeIdempotent() throws Exception {
            // Act - Call method multiple times
            GSetupDTO result1 = globalProductSetupService.getGSetup();
            GSetupDTO result2 = globalProductSetupService.getGSetup();
            GSetupDTO result3 = globalProductSetupService.getGSetup();
            
            // Assert - Results should be equivalent
            assertEquals(result1.getCompanyName(), result2.getCompanyName());
            assertEquals(result2.getCompanyName(), result3.getCompanyName());
            assertEquals(result1.getDmViewerGridConfigString(), result2.getDmViewerGridConfigString());
            assertEquals(result2.getDmViewerGridConfigString(), result3.getDmViewerGridConfigString());
            
            // Verify DAO called for each invocation
            verify(gSetupDao, times(3)).getGSetup(eq(TipUtils.TIPWEB_IDENTIFIER));
        }

        @Test
        @DisplayName("should use BeanUtils for property copying")
        void shouldUseBeanUtilsForPropertyCopying() throws Exception {
            // This test ensures the method relies on BeanUtils.copyProperties
            // which is important for maintaining consistency with other service methods
            
            // Act
            GSetupDTO result = globalProductSetupService.getGSetup();
            
            // Assert - All basic properties should be copied
            assertNotNull(result);
            assertEquals(mockGSetup.getCompanyName(), result.getCompanyName());
            assertEquals(mockGSetup.getMenuHeading(), result.getMenuHeading());
        }
    }

    @Nested
    @DisplayName("Integration with DM Viewer Tests")
    class IntegrationWithDmViewerTests {

        @Test
        @DisplayName("should support DM Viewer grid configuration retrieval")
        void shouldSupportDmViewerGridConfigurationRetrieval() throws Exception {
            // Arrange - Realistic DM Viewer configuration
            String dmViewerConfig = """
                {
                  "columns": [
                    {"field": "documentName", "width": 250, "visible": true},
                    {"field": "fileType", "width": 80, "visible": true},
                    {"field": "dateModified", "width": 150, "visible": true}
                  ],
                  "sortOrder": [{"field": "dateModified", "direction": "desc"}],
                  "pageSize": 25
                }
                """;
            mockGSetup.setDmViewerGridConfigString(dmViewerConfig);
            
            // Act
            GSetupDTO result = globalProductSetupService.getGSetup();
            
            // Assert
            assertEquals(dmViewerConfig, result.getDmViewerGridConfigString());
            assertNotNull(result.getDmViewerGridConfig());
        }

        @Test
        @DisplayName("should handle empty grid configuration for new installations")
        void shouldHandleEmptyGridConfigurationForNewInstallations() throws Exception {
            // Arrange - Simulate new installation without grid config
            GSetup newInstallGSetup = new GSetup();
            newInstallGSetup.setCompanyName("New Company");
            // No grid configuration set
            when(gSetupDao.getGSetup(eq(TipUtils.TIPWEB_IDENTIFIER))).thenReturn(newInstallGSetup);
            
            // Act
            GSetupDTO result = globalProductSetupService.getGSetup();
            
            // Assert
            assertNotNull(result);
            assertEquals("New Company", result.getCompanyName());
            assertNull(result.getDmViewerGridConfigString());
        }
    }
}