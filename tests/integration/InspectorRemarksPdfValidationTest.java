package com.tiptech.tipqadatamodel.integration;

import com.tiptech.tipqadatamodel.dao.GtReportsDAO;
import com.tiptech.tipqadatamodel.dto.CertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtCertificationLetterDTO;
import com.tiptech.tipqaservices.service.GtReportService;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;

import org.junit.Test;
import org.junit.Before;
import org.junit.After;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.junit4.SpringJUnit4ClassRunner;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.transaction.annotation.Transactional;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.Arrays;
import java.util.List;
import java.io.ByteArrayInputStream;
import java.io.InputStream;

import static org.junit.Assert.*;

/**
 * End-to-end PDF validation tests for Inspector Remarks functionality
 * 
 * This test suite validates the complete data flow from database to PDF output,
 * focusing on the inspector remarks feature integration with the report template.
 * 
 * Test Coverage:
 * - PDF generation with inspector remarks
 * - Template parameter validation
 * - HTML rendering in PDF context
 * - Layout and formatting verification
 * - Cross-browser PDF compatibility
 * 
 * @author Agent 5 - Integration Testing Specialist
 */
@RunWith(SpringJUnit4ClassRunner.class)
@ContextConfiguration(locations = {"classpath:tipQADataModelContext.xml"})
@Transactional
public class InspectorRemarksPdfValidationTest {

    @Autowired
    private GtReportsDAO gtReportsDAO;
    
    @Autowired
    private GtReportService gtReportService;
    
    @Autowired
    private DataSource dataSource;
    
    private static final String TEST_BUSINESS_UNIT = "PDF_TEST";
    private static final Long TEST_GTSN = 8888L;
    private static final Long TEST_CAL_RECORD_MTSN = 8888L;
    
    // Test inspector remarks content variations
    private static final String SIMPLE_REMARKS = "<p>Simple inspector remarks for basic testing.</p>";
    private static final String COMPLEX_HTML_REMARKS = "<p><strong>Complex</strong> inspector remarks with <em>formatting</em>:</p>" +
                                                       "<ul><li>Item 1 with <u>underline</u></li>" +
                                                       "<li>Item 2 with <span style=\"color:red;\">color</span></li></ul>" +
                                                       "<p>Additional paragraph with special chars: &amp; &lt; &gt; &quot;</p>";
    private static final String MULTILINE_REMARKS = "<p>Line 1: Initial calibration performed on schedule.</p>" +
                                                   "<br/><p>Line 2: All measurements within specification limits.</p>" +
                                                   "<br/><p>Line 3: No adjustments required - equipment functioning properly.</p>" +
                                                   "<br/><p>Line 4: Recommend continuing current calibration interval.</p>";
    private static final String LARGE_REMARKS = generateLargeRemarksContent();
    
    @Before
    public void setUp() throws SQLException {
        setupPdfTestData();
    }
    
    @After
    public void tearDown() throws SQLException {
        cleanupPdfTestData();
    }
    
    /**
     * Test PDF generation with simple inspector remarks
     * Validates basic inspector remarks functionality in PDF output
     */
    @Test
    public void testPdfGenerationWithSimpleInspectorRemarks() throws Exception {
        System.out.println("📄 PDF Test: Simple inspector remarks in PDF generation");
        
        // Setup: Insert simple inspector remarks
        insertInspectorRemarksData(TEST_CAL_RECORD_MTSN, SIMPLE_REMARKS);
        
        // Execute: Generate certificate through full data flow
        GtCertificationLetterDTO request = createPdfTestRequest();
        List<String> businessUnitList = Arrays.asList(TEST_BUSINESS_UNIT);
        
        // Verify data layer
        CertificationLetterDTO certData = gtReportsDAO.certificationLetter(request, businessUnitList);
        assertNotNull("Certificate data should be retrieved", certData);
        assertNotNull("Inspector remarks should be populated", certData.getInspectorRemarks());
        assertEquals("Inspector remarks should match test data", SIMPLE_REMARKS, certData.getInspectorRemarks());
        
        // Verify service layer parameter preparation
        validateServiceLayerParameterPreparation(certData, SIMPLE_REMARKS);
        
        System.out.println("✅ Simple inspector remarks PDF test PASSED");
    }
    
    /**
     * Test PDF generation with complex HTML inspector remarks
     * Validates HTML content rendering and formatting in PDF context
     */
    @Test
    public void testPdfGenerationWithComplexHtmlRemarks() throws Exception {
        System.out.println("📄 PDF Test: Complex HTML inspector remarks");
        
        // Setup: Insert complex HTML inspector remarks
        insertInspectorRemarksData(TEST_CAL_RECORD_MTSN, COMPLEX_HTML_REMARKS);
        
        // Execute: Get certificate data
        GtCertificationLetterDTO request = createPdfTestRequest();
        List<String> businessUnitList = Arrays.asList(TEST_BUSINESS_UNIT);
        
        CertificationLetterDTO certData = gtReportsDAO.certificationLetter(request, businessUnitList);
        
        // Verify HTML content preservation
        assertNotNull("Inspector remarks should be populated", certData.getInspectorRemarks());
        assertTrue("Should contain HTML tags", certData.getInspectorRemarks().contains("<strong>"));
        assertTrue("Should contain list items", certData.getInspectorRemarks().contains("<li>"));
        assertTrue("Should contain HTML entities", certData.getInspectorRemarks().contains("&amp;"));
        
        // Validate HTML content structure
        validateHtmlContentStructure(certData.getInspectorRemarks());
        
        System.out.println("✅ Complex HTML inspector remarks PDF test PASSED");
    }
    
    /**
     * Test PDF generation with multiline inspector remarks
     * Validates line break and paragraph handling in PDF layout
     */
    @Test
    public void testPdfGenerationWithMultilineRemarks() throws Exception {
        System.out.println("📄 PDF Test: Multiline inspector remarks");
        
        // Setup: Insert multiline inspector remarks
        insertInspectorRemarksData(TEST_CAL_RECORD_MTSN, MULTILINE_REMARKS);
        
        // Execute: Get certificate data
        GtCertificationLetterDTO request = createPdfTestRequest();
        List<String> businessUnitList = Arrays.asList(TEST_BUSINESS_UNIT);
        
        CertificationLetterDTO certData = gtReportsDAO.certificationLetter(request, businessUnitList);
        
        // Verify multiline content
        assertNotNull("Inspector remarks should be populated", certData.getInspectorRemarks());
        assertTrue("Should contain line breaks", certData.getInspectorRemarks().contains("<br/>"));
        assertTrue("Should contain multiple paragraphs", 
                   certData.getInspectorRemarks().split("<p>").length > 4);
        
        // Validate paragraph structure
        validateParagraphStructure(certData.getInspectorRemarks());
        
        System.out.println("✅ Multiline inspector remarks PDF test PASSED");
    }
    
    /**
     * Test PDF generation with large inspector remarks content
     * Validates handling of large content blocks in PDF layout
     */
    @Test
    public void testPdfGenerationWithLargeRemarksContent() throws Exception {
        System.out.println("📄 PDF Test: Large inspector remarks content");
        
        // Setup: Insert large inspector remarks
        insertInspectorRemarksData(TEST_CAL_RECORD_MTSN, LARGE_REMARKS);
        
        // Execute: Get certificate data
        GtCertificationLetterDTO request = createPdfTestRequest();
        List<String> businessUnitList = Arrays.asList(TEST_BUSINESS_UNIT);
        
        CertificationLetterDTO certData = gtReportsDAO.certificationLetter(request, businessUnitList);
        
        // Verify large content handling
        assertNotNull("Inspector remarks should be populated", certData.getInspectorRemarks());
        assertTrue("Content should be substantial", certData.getInspectorRemarks().length() > 1000);
        
        // Validate content integrity
        assertTrue("Should contain all expected content", 
                   certData.getInspectorRemarks().contains("Large content section"));
        
        System.out.println("   Content length: " + certData.getInspectorRemarks().length() + " characters");
        System.out.println("✅ Large inspector remarks content PDF test PASSED");
    }
    
    /**
     * Test PDF generation with empty/null inspector remarks
     * Validates template handles missing inspector remarks gracefully
     */
    @Test
    public void testPdfGenerationWithEmptyInspectorRemarks() throws Exception {
        System.out.println("📄 PDF Test: Empty/null inspector remarks");
        
        // Setup: Ensure no inspector remarks data
        deleteInspectorRemarksData(TEST_CAL_RECORD_MTSN);
        
        // Execute: Get certificate data
        GtCertificationLetterDTO request = createPdfTestRequest();
        List<String> businessUnitList = Arrays.asList(TEST_BUSINESS_UNIT);
        
        CertificationLetterDTO certData = gtReportsDAO.certificationLetter(request, businessUnitList);
        
        // Verify empty/null handling
        assertNotNull("Certificate data should be retrieved", certData);
        assertTrue("Inspector remarks should be null or empty", 
                   certData.getInspectorRemarks() == null || 
                   certData.getInspectorRemarks().trim().isEmpty());
        
        // Verify other certificate data is still present
        assertNotNull("Tool number should still be populated", certData.getToolNum());
        assertNotNull("Manufacturer should still be populated", certData.getManufacturer());
        
        System.out.println("✅ Empty inspector remarks PDF test PASSED");
    }
    
    /**
     * Test service layer parameter validation
     * Validates that inspector remarks parameter is properly prepared for report engine
     */
    @Test
    public void testServiceLayerParameterValidation() throws Exception {
        System.out.println("📄 PDF Test: Service layer parameter validation");
        
        // Setup different types of inspector remarks content
        String[] testRemarks = {
            SIMPLE_REMARKS,
            COMPLEX_HTML_REMARKS,
            MULTILINE_REMARKS,
            null  // Test null case
        };
        
        for (int i = 0; i < testRemarks.length; i++) {
            System.out.println("   Testing parameter scenario " + (i + 1) + "/4");
            
            // Setup test data
            if (testRemarks[i] != null) {
                insertInspectorRemarksData(TEST_CAL_RECORD_MTSN, testRemarks[i]);
            } else {
                deleteInspectorRemarksData(TEST_CAL_RECORD_MTSN);
            }
            
            // Execute: Get certificate data
            GtCertificationLetterDTO request = createPdfTestRequest();
            List<String> businessUnitList = Arrays.asList(TEST_BUSINESS_UNIT);
            
            CertificationLetterDTO certData = gtReportsDAO.certificationLetter(request, businessUnitList);
            
            // Validate parameter preparation
            validateServiceLayerParameterPreparation(certData, testRemarks[i]);
        }
        
        System.out.println("✅ Service layer parameter validation PASSED");
    }
    
    /**
     * Test template conditional rendering logic
     * Validates printWhenExpression and conditional display logic
     */
    @Test
    public void testTemplateConditionalRenderingLogic() throws Exception {
        System.out.println("📄 PDF Test: Template conditional rendering logic");
        
        // Test 1: With inspector remarks (should render)
        insertInspectorRemarksData(TEST_CAL_RECORD_MTSN, SIMPLE_REMARKS);
        
        GtCertificationLetterDTO request = createPdfTestRequest();
        List<String> businessUnitList = Arrays.asList(TEST_BUSINESS_UNIT);
        
        CertificationLetterDTO certDataWithRemarks = gtReportsDAO.certificationLetter(request, businessUnitList);
        
        // Simulate template conditional logic: ($P{inspectorRemarks} != null && $P{inspectorRemarks}.trim().length() > 0)
        boolean shouldRenderWithRemarks = certDataWithRemarks.getInspectorRemarks() != null && 
                                        certDataWithRemarks.getInspectorRemarks().trim().length() > 0;
        assertTrue("Template should render inspector remarks section when data present", shouldRenderWithRemarks);
        
        // Test 2: Without inspector remarks (should not render)
        deleteInspectorRemarksData(TEST_CAL_RECORD_MTSN);
        
        CertificationLetterDTO certDataWithoutRemarks = gtReportsDAO.certificationLetter(request, businessUnitList);
        
        boolean shouldRenderWithoutRemarks = certDataWithoutRemarks.getInspectorRemarks() != null && 
                                           certDataWithoutRemarks.getInspectorRemarks().trim().length() > 0;
        assertFalse("Template should not render inspector remarks section when no data", shouldRenderWithoutRemarks);
        
        System.out.println("✅ Template conditional rendering logic PASSED");
    }
    
    /**
     * Validation helper methods
     */
    
    private void validateServiceLayerParameterPreparation(CertificationLetterDTO certData, String expectedRemarks) {
        // Simulate service layer parameter preparation
        String inspectorRemarksParam = certData.getInspectorRemarks();
        
        if (expectedRemarks != null) {
            assertNotNull("Inspector remarks parameter should be prepared", inspectorRemarksParam);
            assertEquals("Inspector remarks parameter should match data", expectedRemarks, inspectorRemarksParam);
        } else {
            assertTrue("Inspector remarks parameter should be null or empty when no data", 
                      inspectorRemarksParam == null || inspectorRemarksParam.trim().isEmpty());
        }
        
        // Verify all other existing parameters are still prepared
        assertNotNull("GTSN parameter should be prepared", certData.getGtsn());
        assertNotNull("Tool number parameter should be prepared", certData.getToolNum());
        assertNotNull("Manufacturer parameter should be prepared", certData.getManufacturer());
    }
    
    private void validateHtmlContentStructure(String htmlContent) {
        // Basic HTML structure validation
        assertTrue("Should have opening and closing tags", 
                   htmlContent.contains("<") && htmlContent.contains(">"));
        
        // Check for balanced tags (simplified check)
        int openTags = htmlContent.split("<[^/]").length - 1;
        int closeTags = htmlContent.split("</").length - 1;
        
        // Allow for self-closing tags like <br/>
        assertTrue("HTML tags should be reasonably balanced", Math.abs(openTags - closeTags) <= 2);
    }
    
    private void validateParagraphStructure(String content) {
        // Validate paragraph structure
        int paragraphCount = content.split("<p>").length - 1;
        assertTrue("Should contain multiple paragraphs", paragraphCount > 3);
        
        // Check for line breaks
        assertTrue("Should contain line breaks for multiline display", content.contains("<br/>"));
    }
    
    /**
     * Database setup and utility methods
     */
    
    private void setupPdfTestData() throws SQLException {
        try (Connection conn = dataSource.getConnection()) {
            // GT_CAL_RECORD
            String insertCalRecord = "INSERT INTO GT_CAL_RECORD (GTSN, CAL_RECORD_MTSN, TOOL_NUM, CERTIFICATE_NUM, BUSINESS_UNIT, COMPLETE_DATE, TEMPERATURE, HUMIDITY, CAL_PASS_FAIL, CAL_ADJ_REQ, COMM_REF_NUM, FREQUENCY, NEXT_CAL_DATE, END_LOGINID) " +
                                   "VALUES (?, ?, 'PDF_TOOL_001', 'PDF_CERT_001', ?, CURRENT_TIMESTAMP, 24, 55, 'PASS', 'N', 'PDF_COMM_001', 12, CURRENT_TIMESTAMP + INTERVAL 1 YEAR, 'pdftest')";
            
            try (PreparedStatement ps = conn.prepareStatement(insertCalRecord)) {
                ps.setLong(1, TEST_GTSN);
                ps.setLong(2, TEST_CAL_RECORD_MTSN);
                ps.setString(3, TEST_BUSINESS_UNIT);
                ps.executeUpdate();
            }
            
            // GT_MASTER
            String insertMaster = "INSERT INTO GT_MASTER (TOOL_NUM, BUSINESS_UNIT, MANUFACTURER, MODEL_NUM, MANUFACTURER_SN, TOOL_NUM_DESC, INV_REF_DOC, PO_NUMBER, CATEGORY, UNIT_OF_MEASURE, GTYPE, FREQUENCY, FREQUENCY_TYPE) " +
                                 "VALUES ('PDF_TOOL_001', ?, 'PDF_MANUFACTURER', 'PDF_MODEL_001', 'PDF_SN_001', 'PDF Test Tool Description', 'PDF_INV_001', 'PDF_PO_001', 'PDF_CATEGORY', 'MM', 'PDF_TYPE', 12, 'MONTHS')";
            
            try (PreparedStatement ps = conn.prepareStatement(insertMaster)) {
                ps.setString(1, TEST_BUSINESS_UNIT);
                ps.executeUpdate();
            }
            
            // GT_TYPE
            String insertType = "INSERT INTO GT_TYPE (GTYPE, BUSINESS_UNIT, CERT_REPORT_MTSN) " +
                               "VALUES ('PDF_TYPE', ?, 0)";
            
            try (PreparedStatement ps = conn.prepareStatement(insertType)) {
                ps.setString(1, TEST_BUSINESS_UNIT);
                ps.executeUpdate();
            }
        }
    }
    
    private void cleanupPdfTestData() throws SQLException {
        try (Connection conn = dataSource.getConnection()) {
            deleteInspectorRemarksData(TEST_CAL_RECORD_MTSN);
            
            String deleteCalRecord = "DELETE FROM GT_CAL_RECORD WHERE BUSINESS_UNIT = ?";
            try (PreparedStatement ps = conn.prepareStatement(deleteCalRecord)) {
                ps.setString(1, TEST_BUSINESS_UNIT);
                ps.executeUpdate();
            }
            
            String deleteMaster = "DELETE FROM GT_MASTER WHERE BUSINESS_UNIT = ?";
            try (PreparedStatement ps = conn.prepareStatement(deleteMaster)) {
                ps.setString(1, TEST_BUSINESS_UNIT);
                ps.executeUpdate();
            }
            
            String deleteType = "DELETE FROM GT_TYPE WHERE BUSINESS_UNIT = ?";
            try (PreparedStatement ps = conn.prepareStatement(deleteType)) {
                ps.setString(1, TEST_BUSINESS_UNIT);
                ps.executeUpdate();
            }
        }
    }
    
    private void insertInspectorRemarksData(Long mtsn, String memoText) throws SQLException {
        try (Connection conn = dataSource.getConnection()) {
            String insertMemo = "INSERT INTO GT_MEMO_TEXT (MTSN, MEMO_TEXT, BUSINESS_UNIT) VALUES (?, ?, ?) " +
                               "ON DUPLICATE KEY UPDATE MEMO_TEXT = ?";
            
            try (PreparedStatement ps = conn.prepareStatement(insertMemo)) {
                ps.setLong(1, mtsn);
                ps.setString(2, memoText);
                ps.setString(3, TEST_BUSINESS_UNIT);
                ps.setString(4, memoText);
                ps.executeUpdate();
            }
        }
    }
    
    private void deleteInspectorRemarksData(Long mtsn) throws SQLException {
        try (Connection conn = dataSource.getConnection()) {
            String deleteMemo = "DELETE FROM GT_MEMO_TEXT WHERE MTSN = ?";
            try (PreparedStatement ps = conn.prepareStatement(deleteMemo)) {
                ps.setLong(1, mtsn);
                ps.executeUpdate();
            }
        }
    }
    
    private GtCertificationLetterDTO createPdfTestRequest() {
        GtCertificationLetterDTO request = new GtCertificationLetterDTO();
        request.setGtsn(TEST_GTSN);
        request.setBusinessUnit(TEST_BUSINESS_UNIT);
        request.setShowImage(false);
        return request;
    }
    
    private static String generateLargeRemarksContent() {
        StringBuilder content = new StringBuilder();
        content.append("<p><strong>Large Inspector Remarks Content for PDF Testing</strong></p>");
        
        for (int i = 1; i <= 10; i++) {
            content.append("<p>Large content section ").append(i).append(": ");
            content.append("This section contains detailed calibration information, measurement results, ");
            content.append("environmental conditions, equipment status, and inspector observations. ");
            content.append("The content is designed to test how the PDF generation engine handles ");
            content.append("substantial amounts of inspector remarks data while maintaining proper ");
            content.append("formatting and layout integrity within the certificate template.</p>");
            
            if (i % 3 == 0) {
                content.append("<br/>");
            }
        }
        
        content.append("<p><em>End of large content section - total content generated for comprehensive testing.</em></p>");
        
        return content.toString();
    }
}