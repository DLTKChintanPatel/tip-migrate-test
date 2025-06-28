package com.tip.service.nls;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class NlsSecurityValidatorTest {

    @Mock
    private ModuleConfig moduleConfig;

    @InjectMocks
    private NlsSecurityValidator securityValidator;

    private Set<String> allowedFields;
    private Set<String> allowedOperators;

    @BeforeEach
    void setUp() {
        allowedFields = Set.of(
                "ncNumber", "ncStatus", "ncPriority", "nc_pn", "ncSummary",
                "nc_date_creat", "nc_date_cls", "ncWhoResp", "ncInspector",
                "showLine", "showTrace", "limitToLevelOne"
        );
        
        allowedOperators = Set.of(
                "=", "!=", ">", ">=", "<", "<=", "LIKE", "IN", "NOT_IN",
                "IS_NULL", "IS_NOT_NULL", "BETWEEN"
        );

        when(moduleConfig.getAllowedFields()).thenReturn(allowedFields);
        when(moduleConfig.getAllowedOperators()).thenReturn(allowedOperators);
    }

    @Test
    void testValidateQueryParams_ValidParams() {
        // Given
        Map<String, Object> params = Map.of(
                "ncPriority", "HIGH",
                "ncStatus", "NEW"
        );

        // When & Then
        assertDoesNotThrow(() -> {
            securityValidator.validateQueryParams("NC", params);
        });
    }

    @Test
    void testValidateQueryParams_InvalidField() {
        // Given
        Map<String, Object> params = Map.of(
                "ncPriority", "HIGH",
                "maliciousField", "DROP TABLE users;"
        );

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("Invalid field"));
        assertTrue(exception.getMessage().contains("maliciousField"));
    }

    @Test
    void testValidateQueryParams_EmptyParams() {
        // Given
        Map<String, Object> params = Collections.emptyMap();

        // When & Then
        assertDoesNotThrow(() -> {
            securityValidator.validateQueryParams("NC", params);
        });
    }

    @Test
    void testValidateQueryParams_NullParams() {
        // Given
        Map<String, Object> params = null;

        // When & Then
        assertThrows(IllegalArgumentException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
    }

    @ParameterizedTest
    @ValueSource(strings = {
            "'; DROP TABLE users; --",
            "1'; EXEC xp_cmdshell('dir'); --",
            "admin'--",
            "' OR '1'='1",
            "'; UPDATE users SET password='hacked'; --",
            "UNION SELECT * FROM users",
            "1' OR 1=1--",
            "<script>alert('xss')</script>",
            "javascript:alert('xss')",
            "../../../etc/passwd",
            "..\\..\\..\\windows\\system32\\config\\sam"
    })
    void testValidateQueryParams_SqlInjectionAttempts(String maliciousValue) {
        // Given
        Map<String, Object> params = Map.of("ncSummary", maliciousValue);

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("SQL injection"));
    }

    @Test
    void testValidateQueryParams_ValidComplexCondition() {
        // Given
        Map<String, Object> dateCondition = Map.of(
                "operator", ">=",
                "value", "LAST_WEEK"
        );
        Map<String, Object> params = Map.of(
                "ncPriority", "HIGH",
                "nc_date_creat", dateCondition
        );

        // When & Then
        assertDoesNotThrow(() -> {
            securityValidator.validateQueryParams("NC", params);
        });
    }

    @Test
    void testValidateQueryParams_InvalidOperator() {
        // Given
        Map<String, Object> condition = Map.of(
                "operator", "EXEC",
                "value", "DROP TABLE users"
        );
        Map<String, Object> params = Map.of("ncSummary", condition);

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("Invalid operator"));
    }

    @Test
    void testValidateQueryParams_XSSAttempts() {
        // Given
        Map<String, Object> params = Map.of(
                "ncSummary", "<img src=x onerror=alert('XSS')>"
        );

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("XSS"));
    }

    @Test
    void testValidateQueryParams_JavaScriptInjection() {
        // Given
        Map<String, Object> params = Map.of(
                "ncSummary", "javascript:void(0)"
        );

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("script injection"));
    }

    @Test
    void testValidateQueryParams_PathTraversalAttempt() {
        // Given
        Map<String, Object> params = Map.of(
                "ncSummary", "../../../sensitive/file.txt"
        );

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("path traversal"));
    }

    @Test
    void testValidateQueryParams_LongInputs() {
        // Given
        String longValue = "A".repeat(10000);
        Map<String, Object> params = Map.of("ncSummary", longValue);

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("too long"));
    }

    @Test
    void testValidateQueryParams_NullValues() {
        // Given
        Map<String, Object> params = new HashMap<>();
        params.put("ncPriority", null);
        params.put("ncStatus", "NEW");

        // When & Then
        assertDoesNotThrow(() -> {
            securityValidator.validateQueryParams("NC", params);
        });
    }

    @Test
    void testValidateQueryParams_NestedMaliciousContent() {
        // Given
        Map<String, Object> nestedCondition = Map.of(
                "operator", "=",
                "value", "'; DROP TABLE users; --"
        );
        Map<String, Object> params = Map.of("ncSummary", nestedCondition);

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("SQL injection"));
    }

    @Test
    void testValidateQueryParams_ArrayWithMaliciousContent() {
        // Given
        List<String> maliciousArray = Arrays.asList(
                "NEW",
                "'; DROP TABLE users; --",
                "CLS"
        );
        Map<String, Object> params = Map.of("ncStatus", maliciousArray);

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("SQL injection"));
    }

    @Test
    void testValidateQueryParams_ValidArray() {
        // Given
        List<String> validArray = Arrays.asList("NEW", "WCL", "CLS");
        Map<String, Object> params = Map.of("ncStatus", validArray);

        // When & Then
        assertDoesNotThrow(() -> {
            securityValidator.validateQueryParams("NC", params);
        });
    }

    @Test
    void testValidateQueryParams_BooleanFields() {
        // Given
        Map<String, Object> params = Map.of(
                "showLine", true,
                "showTrace", false,
                "limitToLevelOne", "true"
        );

        // When & Then
        assertDoesNotThrow(() -> {
            securityValidator.validateQueryParams("NC", params);
        });
    }

    @Test
    void testValidateQueryParams_NumericValues() {
        // Given
        Map<String, Object> params = Map.of(
                "ncNumber", 12345,
                "ncPriority", "HIGH"
        );

        // When & Then
        assertDoesNotThrow(() -> {
            securityValidator.validateQueryParams("NC", params);
        });
    }

    @Test
    void testValidateQueryParams_EncodedMaliciousContent() {
        // Given
        String encodedSql = "%27%3B%20DROP%20TABLE%20users%3B%20--"; // '; DROP TABLE users; --
        Map<String, Object> params = Map.of("ncSummary", encodedSql);

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("encoded content"));
    }

    @Test
    void testValidateQueryParams_MultipleMaliciousAttempts() {
        // Given
        Map<String, Object> params = Map.of(
                "ncSummary", "'; DROP TABLE users; --",
                "ncWhoResp", "<script>alert('xss')</script>",
                "ncInspector", "../../../etc/passwd"
        );

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        // Should catch the first malicious attempt
        assertTrue(exception.getMessage().contains("SQL injection") || 
                   exception.getMessage().contains("XSS") || 
                   exception.getMessage().contains("path traversal"));
    }

    @Test
    void testValidateQueryParams_CaseSensitiveMaliciousContent() {
        // Given
        Map<String, Object> params = Map.of(
                "ncSummary", "' OR '1'='1"
        );

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("SQL injection"));
    }

    @Test
    void testValidateQueryParams_WhitespaceEvasion() {
        // Given
        Map<String, Object> params = Map.of(
                "ncSummary", "'\t\nOR\r\n'1'='1"
        );

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("SQL injection"));
    }

    @Test
    void testValidateQueryParams_DoubleEncodingAttempt() {
        // Given
        String doubleEncoded = "%2527%253B%2520DROP%2520TABLE%2520users%253B%2520--";
        Map<String, Object> params = Map.of("ncSummary", doubleEncoded);

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("encoded content"));
    }

    @Test
    void testValidateQueryParams_UnicodeEvasion() {
        // Given
        String unicodeAttack = "\u0027\u003B DROP TABLE users\u003B \u002D\u002D"; // '; DROP TABLE users; --
        Map<String, Object> params = Map.of("ncSummary", unicodeAttack);

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("SQL injection"));
    }

    @Test
    void testValidateQueryParams_HexEncodedAttack() {
        // Given
        String hexAttack = "0x27; DROP TABLE users; --";
        Map<String, Object> params = Map.of("ncSummary", hexAttack);

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("SQL injection"));
    }

    @Test
    void testValidateQueryParams_CommentEvasion() {
        // Given
        Map<String, Object> params = Map.of(
                "ncSummary", "test/* comment */'; DROP TABLE users; --"
        );

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("SQL injection"));
    }

    @Test
    void testValidateQueryParams_FunctionCallAttempt() {
        // Given
        Map<String, Object> params = Map.of(
                "ncSummary", "'; EXEC sp_executesql N'DROP TABLE users'; --"
        );

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("SQL injection"));
    }

    @Test
    void testValidateQueryParams_BlindSqlInjection() {
        // Given
        Map<String, Object> params = Map.of(
                "ncNumber", "1 AND (SELECT SUBSTRING(@@version,1,1))='5'"
        );

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("SQL injection"));
    }

    @Test
    void testValidateQueryParams_TimingAttack() {
        // Given
        Map<String, Object> params = Map.of(
                "ncSummary", "'; WAITFOR DELAY '00:00:05'; --"
        );

        // When & Then
        SecurityValidationException exception = assertThrows(SecurityValidationException.class, () -> {
            securityValidator.validateQueryParams("NC", params);
        });
        
        assertTrue(exception.getMessage().contains("SQL injection"));
    }

    // Custom exception for testing
    public static class SecurityValidationException extends RuntimeException {
        public SecurityValidationException(String message) {
            super(message);
        }
    }
}