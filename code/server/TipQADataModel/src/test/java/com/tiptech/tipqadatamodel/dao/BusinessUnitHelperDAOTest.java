package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;

import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.test.util.ReflectionTestUtils;

import java.sql.CallableStatement;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.sql.Timestamp;
import java.util.Arrays;
import java.util.List;

import static org.assertj.core.api.Assertions.*;
import org.mockito.ArgumentCaptor;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.atLeast;

/**
 * Unit tests for BusinessUnitHelperDAO changes in PR 150427
 * Tests focus on the modified insertDefaultSapOutboundAgents method that now includes VendorApproval
 */
@DisplayName("BusinessUnitHelperDAO Tests")
class BusinessUnitHelperDAOTest extends BaseDAOTest {

    @Mock
    private DateUtils dateUtils;
    
    @Mock
    private BusinessUnitDAO businessUnitDAO;
    
    @Mock
    private SecurityDAO securityDAO;
    
    @Mock
    private Connection connection;
    
    @Mock
    private PreparedStatement preparedStatement;
    
    @Mock
    private CallableStatement callableStatement;
    
    @Mock
    private ResultSet resultSet;
    
    @Mock
    private Transaction transaction;
    
    @Mock
    private NativeQuery<Object> nativeQuery;
    
    @InjectMocks
    private BusinessUnitHelperDAO businessUnitHelperDAO;
    
    private String testBusinessUnit = "TEST_BU";
    private Long testAgentServerPk = 123L;
    private Timestamp testCreationDate = new Timestamp(System.currentTimeMillis());
    
    @BeforeEach
    void setUp() throws SQLException {
        // Initialize ConnectionStats.USED_DATABASE to prevent NullPointerException
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;
        
        // Global lenient setup for common mock behaviors
        lenient().when(session.beginTransaction()).thenReturn(transaction);
        lenient().when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        lenient().when(connection.prepareStatement(anyString(), eq(Statement.RETURN_GENERATED_KEYS))).thenReturn(preparedStatement);
        lenient().when(connection.prepareCall(anyString())).thenReturn(callableStatement);
        lenient().when(preparedStatement.executeQuery()).thenReturn(resultSet);
        lenient().when(preparedStatement.executeUpdate()).thenReturn(1);
        lenient().when(preparedStatement.getGeneratedKeys()).thenReturn(resultSet);
        lenient().when(callableStatement.getLong("AGENT_OPTIONS_PK")).thenReturn(12345L);
        lenient().doNothing().when(callableStatement).setString(anyString(), anyString());
        lenient().doNothing().when(callableStatement).setTimestamp(anyString(), any(Timestamp.class));
        lenient().doNothing().when(callableStatement).registerOutParameter(anyString(), anyInt());
        lenient().when(callableStatement.execute()).thenReturn(true);
        lenient().when(resultSet.next()).thenReturn(true, false);
        lenient().when(resultSet.getLong(1)).thenReturn(1L);
        
        // Mock the insertAgentOptions method to return a test value
        lenient().when(session.createNativeQuery(contains("SELECT LAST_INSERT_ID()"), eq(Long.class)))
                .thenReturn((NativeQuery) nativeQuery);
        lenient().when(session.createNativeQuery(anyString(), eq(Object.class))).thenReturn(nativeQuery);
        lenient().when(session.createNativeQuery(contains("INSERT INTO G_AGENT_OPTIONS"), eq(Object.class))).thenReturn(nativeQuery);
        lenient().when(session.createNativeQuery(contains("INSERT INTO G_AGENTS"), eq(Object.class))).thenReturn(nativeQuery);
        lenient().when(session.createNativeQuery(contains("INSERT INTO G_AGENT_STATUS"), eq(Object.class))).thenReturn(nativeQuery);
        
        // Mock the getAgentSettings method query that's causing null pointer
        lenient().when(session.createNativeQuery(contains("SELECT G_AGENTS.* FROM G_AGENTS WHERE BUSINESS_UNIT"))).thenReturn(nativeQuery);
        lenient().when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.getSingleResult()).thenReturn(100L);
        lenient().when(nativeQuery.executeUpdate()).thenReturn(1);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.addEntity(any(Class.class))).thenReturn(nativeQuery);
        lenient().when(nativeQuery.uniqueResult()).thenReturn(null); // getAgentSettings returns null when no existing agent
        
        // Use ReflectionTestUtils to inject sessionFactory into the DAO
        ReflectionTestUtils.setField(businessUnitHelperDAO, "sessionFactory", sessionFactory);
    }
    
    @Nested
    @DisplayName("insertDefaultSapOutboundAgents Tests")
    class InsertDefaultSapOutboundAgentsTests {
        
        @BeforeEach
        void setUpNested() {
            // Ensure ConnectionStats.USED_DATABASE is initialized for nested tests
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;
        }
        
        @Test
        @DisplayName("should insert all four SAP outbound agent types including VendorApproval when called")
        void shouldInsertAllFourSapOutboundAgentTypesIncludingVendorApprovalWhenCalled() throws SQLException {
            // Arrange - All stubbing is handled in global setUp method
            
            // Act
            businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, testBusinessUnit, testAgentServerPk, connection, testCreationDate);
            
            // Assert
            // Verify that G_AGENTS insert was called 1 time (single query object reused)
            verify(session).createNativeQuery(contains("INSERT INTO G_AGENTS"));
            
            // Verify that getAgentSettings was called multiple times to check existing agents
            verify(session, atLeast(4)).createNativeQuery(contains("SELECT G_AGENTS.*"));
            
            // Verify that G_AGENT_STATUS insert was called 4 times
            verify(session, times(4)).createNativeQuery(contains("INSERT INTO G_AGENT_STATUS"));
            
            // Verify that insertAgentOptions was called via JDBC connection (Oracle path)
            verify(connection, atLeast(1)).prepareCall(contains("INSERT INTO G_AGENT_OPTIONS"));
        }
        
        @Test
        @DisplayName("should include VendorApproval in the agent types array")
        void shouldIncludeVendorApprovalInTheAgentTypesArray() throws SQLException {
            // Arrange
            ArgumentCaptor<String> queryCaptor = ArgumentCaptor.forClass(String.class);
            
            // Act
            businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, testBusinessUnit, testAgentServerPk, connection, testCreationDate);
            
            // Assert
            verify(session, atLeastOnce()).createNativeQuery(queryCaptor.capture());
            verify(nativeQuery, atLeastOnce()).setParameter(eq("AGENT_TYPE"), eq("VendorApproval"));
        }
        
        @Test
        @DisplayName("should include all expected SAP outbound agent types")
        void shouldIncludeAllExpectedSapOutboundAgentTypes() throws SQLException {
            // Arrange
            List<String> expectedAgentTypes = Arrays.asList("ReceiverOut", "MaterialTransactions", "Operation", "VendorApproval");
            
            // Act
            businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, testBusinessUnit, testAgentServerPk, connection, testCreationDate);
            
            // Assert
            for (String agentType : expectedAgentTypes) {
                verify(nativeQuery).setParameter(eq("AGENT_TYPE"), eq(agentType));
            }
        }
        
        @Test
        @DisplayName("should use correct interface type for SAP outbound agents")
        void shouldUseCorrectInterfaceTypeForSapOutboundAgents() throws SQLException {
            // Arrange - All stubbing is handled in global setUp method
            
            // Act
            businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, testBusinessUnit, testAgentServerPk, connection, testCreationDate);
            
            // Assert
            verify(nativeQuery, atLeastOnce()).setParameter(eq("INTERFACE_TYPE"), eq(EnumTypes.INTERFACE_TYPE.QATOSAP.getValue()));
        }
        
        @Test
        @DisplayName("should use provided business unit for all agent insertions")
        void shouldUseProvidedBusinessUnitForAllAgentInsertions() throws SQLException {
            // Arrange - All stubbing is handled in global setUp method
            
            // Act
            businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, testBusinessUnit, testAgentServerPk, connection, testCreationDate);
            
            // Assert
            verify(nativeQuery, times(4)).setParameter(eq("BUSINESS_UNIT"), eq(testBusinessUnit));
        }
        
        @Test
        @DisplayName("should handle Hibernate exceptions gracefully")
        void shouldHandleHibernateExceptionsGracefully() throws SQLException {
            // Arrange
            when(nativeQuery.executeUpdate()).thenThrow(new HibernateException("Database error"));
            
            // Act & Assert
            assertThatThrownBy(() -> 
                businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, testBusinessUnit, testAgentServerPk, connection, testCreationDate)
            ).isInstanceOf(HibernateException.class)
             .hasMessage("Database error");
        }
        
        @Test
        @DisplayName("should handle null business unit parameter")
        void shouldHandleNullBusinessUnitParameter() throws SQLException {
            // Arrange - All stubbing is handled in global setUp method
            
            // Act
            businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, null, testAgentServerPk, connection, testCreationDate);
            
            // Assert
            verify(nativeQuery, times(4)).setParameter(eq("BUSINESS_UNIT"), isNull());
        }
        
        @Test
        @DisplayName("should handle null session parameter")
        void shouldHandleNullSessionParameter() {
            // Act & Assert
            assertThatThrownBy(() -> 
                businessUnitHelperDAO.insertDefaultSapOutboundAgents(null, testBusinessUnit, testAgentServerPk, connection, testCreationDate)
            ).isInstanceOf(NullPointerException.class);
        }
        
        @Test
        @DisplayName("should handle null connection parameter")
        void shouldHandleNullConnectionParameter() {
            // Act & Assert
            assertThatThrownBy(() -> 
                businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, testBusinessUnit, testAgentServerPk, null, testCreationDate)
            ).isInstanceOf(NullPointerException.class);
        }
        
        @Test
        @DisplayName("should maintain correct agent type order")
        void shouldMaintainCorrectAgentTypeOrder() throws SQLException {
            // Arrange
            ArgumentCaptor<String> agentTypeCaptor = ArgumentCaptor.forClass(String.class);
            when(nativeQuery.setParameter(eq("AGENT_TYPE"), agentTypeCaptor.capture())).thenReturn(nativeQuery);
            
            // Act
            businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, testBusinessUnit, testAgentServerPk, connection, testCreationDate);
            
            // Assert
            List<String> capturedAgentTypes = agentTypeCaptor.getAllValues();
            List<String> expectedOrder = Arrays.asList("ReceiverOut", "MaterialTransactions", "Operation", "VendorApproval");
            assertThat(capturedAgentTypes).containsExactlyElementsOf(expectedOrder);
        }
    }
    
    @Nested
    @DisplayName("Edge Cases Tests")
    class EdgeCasesTests {
        
        @BeforeEach
        void setUpNested() {
            // Ensure ConnectionStats.USED_DATABASE is initialized for nested tests
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;
        }
        
        @Test
        @DisplayName("should handle zero agent server primary key")
        void shouldHandleZeroAgentServerPrimaryKey() throws SQLException {
            // Arrange - All stubbing is handled in global setUp method
            
            // Act
            businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, testBusinessUnit, 0L, connection, testCreationDate);
            
            // Assert
            verify(session).createNativeQuery(contains("INSERT INTO G_AGENTS"));
        }
        
        @Test
        @DisplayName("should handle negative agent server primary key")
        void shouldHandleNegativeAgentServerPrimaryKey() throws SQLException {
            // Arrange - All stubbing is handled in global setUp method
            
            // Act
            businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, testBusinessUnit, -1L, connection, testCreationDate);
            
            // Assert
            verify(session).createNativeQuery(contains("INSERT INTO G_AGENTS"));
        }
        
        @Test
        @DisplayName("should handle empty business unit string")
        void shouldHandleEmptyBusinessUnitString() throws SQLException {
            // Arrange - All stubbing is handled in global setUp method
            
            // Act
            businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, "", testAgentServerPk, connection, testCreationDate);
            
            // Assert
            verify(nativeQuery, times(4)).setParameter(eq("BUSINESS_UNIT"), eq(""));
        }
        
        @Test
        @DisplayName("should handle very long business unit string")
        void shouldHandleVeryLongBusinessUnitString() throws SQLException {
            // Arrange
            String longBusinessUnit = "A".repeat(1000);
            
            // Act
            businessUnitHelperDAO.insertDefaultSapOutboundAgents(session, longBusinessUnit, testAgentServerPk, connection, testCreationDate);
            
            // Assert
            verify(nativeQuery, times(4)).setParameter(eq("BUSINESS_UNIT"), eq(longBusinessUnit));
        }
    }
}