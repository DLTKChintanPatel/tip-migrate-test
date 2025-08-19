package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.ConnectionStats;

import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.hibernate.HibernateException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.ArgumentCaptor;
import org.springframework.test.util.ReflectionTestUtils;

import java.sql.SQLException;
import java.util.Arrays;
import java.util.List;
import java.util.ArrayList;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.*;

/**
 * Unit tests for BusinessUnitHelperDAO.insertDefaultHostInfo method
 * Tests focus on Oracle 11.5 version removal changes from ticket 2035919
 */
@DisplayName("BusinessUnitHelperDAO Oracle Version Tests")
@SuppressWarnings({"unchecked", "rawtypes"})
class BusinessUnitHelperDAOOracleVersionTest extends BaseDAOTest {

    @Mock
    private NativeQuery<Object> nativeQuery;
    
    @InjectMocks
    private BusinessUnitHelperDAO businessUnitHelperDAO;
    
    private String testBusinessUnit = "TEST_BU";
    
    // Oracle versions that should be EXCLUDED after Oracle 11.5 removal
    private final List<String> excludedOracleVersions = Arrays.asList(
        "V11.0", "V11.5.2", "V11.5.9", "V11.5.10"
    );
    
    // Oracle versions that should be INCLUDED after Oracle 11.5 removal
    private final List<String> includedOracleVersions = Arrays.asList(
        "R12", "R12.2.5"
    );
    
    @BeforeEach
    void setUp() throws SQLException {
        // Initialize ConnectionStats.USED_DATABASE to prevent NullPointerException
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;
        
        // Global lenient setup for common mock behaviors
        lenient().when(session.createNativeQuery(anyString())).thenReturn((NativeQuery) nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.executeUpdate()).thenReturn(1);
        
        // Use ReflectionTestUtils to inject sessionFactory into the DAO
        ReflectionTestUtils.setField(businessUnitHelperDAO, "sessionFactory", sessionFactory);
    }
    
    @Nested
    @DisplayName("insertDefaultHostInfo Oracle Version Exclusion Tests")
    class OracleVersionExclusionTests {
        
        @Test
        @DisplayName("should not include deprecated Oracle 11.5 versions in hostInfo array")
        void shouldNotIncludeDeprecatedOracle11Versions() throws SQLException {
            // Arrange
            ArgumentCaptor<String> mrpVersionCaptor = ArgumentCaptor.forClass(String.class);
            ArgumentCaptor<String> mrpTypeCaptor = ArgumentCaptor.forClass(String.class);
            
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_VERSION"), mrpVersionCaptor.capture());
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_TYPE"), mrpTypeCaptor.capture());
            
            List<String> allCapturedVersions = mrpVersionCaptor.getAllValues();
            List<String> oracleVersions = getOracleVersionsFromCaptures(mrpVersionCaptor, mrpTypeCaptor);
            
            // Verify deprecated Oracle versions are NOT present
            for (String excludedVersion : excludedOracleVersions) {
                assertThat(oracleVersions)
                    .as("Oracle version %s should be excluded from hostInfo array", excludedVersion)
                    .doesNotContain(excludedVersion);
            }
        }
        
        @Test
        @DisplayName("should include only supported Oracle versions R12 and R12.2.5")
        void shouldIncludeOnlySupportedOracleVersions() throws SQLException {
            // Arrange
            ArgumentCaptor<String> mrpVersionCaptor = ArgumentCaptor.forClass(String.class);
            ArgumentCaptor<String> mrpTypeCaptor = ArgumentCaptor.forClass(String.class);
            
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_VERSION"), mrpVersionCaptor.capture());
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_TYPE"), mrpTypeCaptor.capture());
            
            List<String> oracleVersions = getOracleVersionsFromCaptures(mrpVersionCaptor, mrpTypeCaptor);
            
            // Verify only supported Oracle versions are present
            assertThat(oracleVersions)
                .as("Only supported Oracle versions should be included")
                .containsExactlyInAnyOrderElementsOf(includedOracleVersions);
        }
        
        @Test
        @DisplayName("should verify exact Oracle R12 version is included")
        void shouldVerifyExactOracleR12VersionIsIncluded() throws SQLException {
            // Arrange
            ArgumentCaptor<String> mrpVersionCaptor = ArgumentCaptor.forClass(String.class);
            ArgumentCaptor<String> mrpTypeCaptor = ArgumentCaptor.forClass(String.class);
            
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_VERSION"), mrpVersionCaptor.capture());
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_TYPE"), mrpTypeCaptor.capture());
            
            List<String> oracleVersions = getOracleVersionsFromCaptures(mrpVersionCaptor, mrpTypeCaptor);
            
            assertThat(oracleVersions)
                .as("Oracle R12 version should be included")
                .contains("R12");
        }
        
        @Test
        @DisplayName("should verify exact Oracle R12.2.5 version is included")
        void shouldVerifyExactOracleR1225VersionIsIncluded() throws SQLException {
            // Arrange
            ArgumentCaptor<String> mrpVersionCaptor = ArgumentCaptor.forClass(String.class);
            ArgumentCaptor<String> mrpTypeCaptor = ArgumentCaptor.forClass(String.class);
            
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_VERSION"), mrpVersionCaptor.capture());
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_TYPE"), mrpTypeCaptor.capture());
            
            List<String> oracleVersions = getOracleVersionsFromCaptures(mrpVersionCaptor, mrpTypeCaptor);
            
            assertThat(oracleVersions)
                .as("Oracle R12.2.5 version should be included")
                .contains("R12.2.5");
        }
        
        @Test
        @DisplayName("should verify Oracle has exactly 2 supported versions")
        void shouldVerifyOracleHasExactlyTwoSupportedVersions() throws SQLException {
            // Arrange
            ArgumentCaptor<String> mrpVersionCaptor = ArgumentCaptor.forClass(String.class);
            ArgumentCaptor<String> mrpTypeCaptor = ArgumentCaptor.forClass(String.class);
            
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_VERSION"), mrpVersionCaptor.capture());
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_TYPE"), mrpTypeCaptor.capture());
            
            List<String> oracleVersions = getOracleVersionsFromCaptures(mrpVersionCaptor, mrpTypeCaptor);
            
            assertThat(oracleVersions)
                .as("Oracle should have exactly 2 supported versions")
                .hasSize(2);
        }
        
        private List<String> getOracleVersionsFromCaptures(ArgumentCaptor<String> versionCaptor, ArgumentCaptor<String> typeCaptor) {
            List<String> versions = versionCaptor.getAllValues();
            List<String> types = typeCaptor.getAllValues();
            
            List<String> oracleVersions = new ArrayList<>();
            for (int i = 0; i < versions.size() && i < types.size(); i++) {
                if ("ORACLE".equals(types.get(i))) {
                    oracleVersions.add(versions.get(i));
                }
            }
            return oracleVersions;
        }
    }
    
    @Nested
    @DisplayName("insertDefaultHostInfo Database Interaction Tests")
    class DatabaseInteractionTests {
        
        @Test
        @DisplayName("should execute correct SQL INSERT statement")
        void shouldExecuteCorrectSqlInsertStatement() throws SQLException {
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            verify(session).createNativeQuery(contains("INSERT INTO G_HOST_INFO"));
            verify(session).createNativeQuery(contains("MRP_TYPE"));
            verify(session).createNativeQuery(contains("MRP_VERSION"));
            verify(session).createNativeQuery(contains("BUSINESS_UNIT"));
        }
        
        @Test
        @DisplayName("should bind business unit parameter correctly for all entries")
        void shouldBindBusinessUnitParameterCorrectlyForAllEntries() throws SQLException {
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            // Verify business unit parameter is set for all hostInfo entries
            verify(nativeQuery, atLeastOnce()).setParameter(eq("BUSINESS_UNIT"), eq(testBusinessUnit));
        }
        
        @Test
        @DisplayName("should execute database updates for all hostInfo entries")
        void shouldExecuteDatabaseUpdatesForAllHostInfoEntries() throws SQLException {
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            // Verify executeUpdate is called multiple times (once for each hostInfo entry)
            verify(nativeQuery, atLeast(10)).executeUpdate(); // Should be at least 10+ entries total
        }
        
        @Test
        @DisplayName("should use correct parameter names in query")
        void shouldUseCorrectParameterNamesInQuery() throws SQLException {
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_TYPE"), anyString());
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_VERSION"), anyString());
            verify(nativeQuery, atLeastOnce()).setParameter(eq("BUSINESS_UNIT"), anyString());
        }
    }
    
    @Nested
    @DisplayName("insertDefaultHostInfo Business Logic Tests")
    class BusinessLogicTests {
        
        @Test
        @DisplayName("should include all major MRP types")
        void shouldIncludeAllMajorMrpTypes() throws SQLException {
            // Arrange
            ArgumentCaptor<String> mrpTypeCaptor = ArgumentCaptor.forClass(String.class);
            List<String> expectedMrpTypes = Arrays.asList("INFOR", "MANUGISTICS", "TIPQA", "ORACLE", "DELTEK", "SAP", "D365", "MSDAX");
            
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_TYPE"), mrpTypeCaptor.capture());
            
            List<String> capturedTypes = mrpTypeCaptor.getAllValues();
            
            for (String expectedType : expectedMrpTypes) {
                assertThat(capturedTypes)
                    .as("MRP type %s should be included", expectedType)
                    .contains(expectedType);
            }
        }
        
        @Test
        @DisplayName("should maintain INFOR versions unchanged")
        void shouldMaintainInforVersionsUnchanged() throws SQLException {
            // Arrange
            ArgumentCaptor<String> mrpVersionCaptor = ArgumentCaptor.forClass(String.class);
            ArgumentCaptor<String> mrpTypeCaptor = ArgumentCaptor.forClass(String.class);
            List<String> expectedInforVersions = Arrays.asList("BAAN 2.2b", "BAAN 7.1c", "ERP LN FP3", "ERP LN FP5", "ERP LN 10.4");
            
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_VERSION"), mrpVersionCaptor.capture());
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_TYPE"), mrpTypeCaptor.capture());
            
            List<String> inforVersions = getVersionsForMrpType(mrpVersionCaptor, mrpTypeCaptor, "INFOR");
            
            for (String expectedVersion : expectedInforVersions) {
                assertThat(inforVersions)
                    .as("INFOR version %s should be included", expectedVersion)
                    .contains(expectedVersion);
            }
        }
        
        @Test
        @DisplayName("should maintain DELTEK versions unchanged")
        void shouldMaintainDeltekVersionsUnchanged() throws SQLException {
            // Arrange
            ArgumentCaptor<String> mrpVersionCaptor = ArgumentCaptor.forClass(String.class);
            ArgumentCaptor<String> mrpTypeCaptor = ArgumentCaptor.forClass(String.class);
            List<String> expectedDeltekVersions = Arrays.asList("V7.0", "V7.1", "V7.1.1.42", "V8.0");
            
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_VERSION"), mrpVersionCaptor.capture());
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_TYPE"), mrpTypeCaptor.capture());
            
            List<String> deltekVersions = getVersionsForMrpType(mrpVersionCaptor, mrpTypeCaptor, "DELTEK");
            
            for (String expectedVersion : expectedDeltekVersions) {
                assertThat(deltekVersions)
                    .as("DELTEK version %s should be included", expectedVersion)
                    .contains(expectedVersion);
            }
        }
        
        @Test
        @DisplayName("should maintain SAP versions unchanged")
        void shouldMaintainSapVersionsUnchanged() throws SQLException {
            // Arrange
            ArgumentCaptor<String> mrpVersionCaptor = ArgumentCaptor.forClass(String.class);
            ArgumentCaptor<String> mrpTypeCaptor = ArgumentCaptor.forClass(String.class);
            List<String> expectedSapVersions = Arrays.asList("S/4 HANA - 1909 Cloud", "ECC6.0-EhP7");
            
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_VERSION"), mrpVersionCaptor.capture());
            verify(nativeQuery, atLeastOnce()).setParameter(eq("MRP_TYPE"), mrpTypeCaptor.capture());
            
            List<String> sapVersions = getVersionsForMrpType(mrpVersionCaptor, mrpTypeCaptor, "SAP");
            
            for (String expectedVersion : expectedSapVersions) {
                assertThat(sapVersions)
                    .as("SAP version %s should be included", expectedVersion)
                    .contains(expectedVersion);
            }
        }
        
        private List<String> getVersionsForMrpType(ArgumentCaptor<String> versionCaptor, ArgumentCaptor<String> typeCaptor, String targetMrpType) {
            List<String> versions = versionCaptor.getAllValues();
            List<String> types = typeCaptor.getAllValues();
            
            List<String> filteredVersions = new ArrayList<>();
            for (int i = 0; i < versions.size() && i < types.size(); i++) {
                if (targetMrpType.equals(types.get(i))) {
                    filteredVersions.add(versions.get(i));
                }
            }
            return filteredVersions;
        }
    }
    
    @Nested
    @DisplayName("insertDefaultHostInfo Error Handling Tests")
    class ErrorHandlingTests {
        
        @Test
        @DisplayName("should handle null business unit parameter")
        void shouldHandleNullBusinessUnitParameter() throws SQLException {
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, null);
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("BUSINESS_UNIT"), isNull());
        }
        
        @Test
        @DisplayName("should handle empty business unit parameter")
        void shouldHandleEmptyBusinessUnitParameter() throws SQLException {
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, "");
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("BUSINESS_UNIT"), eq(""));
        }
        
        @Test
        @DisplayName("should handle null session parameter")
        void shouldHandleNullSessionParameter() {
            // Act & Assert
            assertThatThrownBy(() -> 
                businessUnitHelperDAO.insertDefaultHostInfo(null, testBusinessUnit)
            ).isInstanceOf(NullPointerException.class);
        }
        
        @Test
        @DisplayName("should propagate Hibernate exceptions")
        void shouldPropagateHibernateExceptions() throws SQLException {
            // Arrange
            when(nativeQuery.executeUpdate()).thenThrow(new HibernateException("Database connection error"));
            
            // Act & Assert
            assertThatThrownBy(() -> 
                businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit)
            ).isInstanceOf(HibernateException.class)
             .hasMessage("Database connection error");
        }
    }
    
    @Nested
    @DisplayName("insertDefaultHostInfo Integration Tests")
    class IntegrationTests {
        
        @Test
        @DisplayName("should complete successfully with valid parameters")
        void shouldCompleteSuccessfullyWithValidParameters() throws SQLException {
            // Act & Assert
            assertThatCode(() -> 
                businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit)
            ).doesNotThrowAnyException();
        }
        
        @Test
        @DisplayName("should execute expected number of database operations")
        void shouldExecuteExpectedNumberOfDatabaseOperations() throws SQLException {
            // Act
            businessUnitHelperDAO.insertDefaultHostInfo(session, testBusinessUnit);
            
            // Assert
            // Verify session.createNativeQuery is called exactly once
            verify(session, times(1)).createNativeQuery(anyString());
            
            // Verify multiple parameter bindings and executions
            verify(nativeQuery, atLeast(10)).setParameter(anyString(), anyString());
            verify(nativeQuery, atLeast(10)).executeUpdate();
        }
    }
}