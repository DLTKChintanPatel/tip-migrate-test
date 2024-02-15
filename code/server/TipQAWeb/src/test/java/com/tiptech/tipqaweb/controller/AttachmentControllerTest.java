// LINT_TAG 7D4273C64A6F643F02BC2A8180A2C887095EC591ED5D6A86697AEDF0D3880FCF
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Ignore;
import org.junit.Test;
import org.springframework.http.ResponseEntity;

import java.util.List;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
@Ignore
public class AttachmentControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "expects a value for";
    private final String expHTTPCode = "500";
    private final long expLong = 0L;

    private final String testGetAttachmentList = "testGetAttachmentList";
    private final String testGetAttachment = "testGetAttachment";
    private final String testDownloadAttachment = "testDownloadAttachment";
    private final String testDownloadDMDocument = "testDownloadDMDocument";
    private final String testDMDocument = "testDMDocument";
    private final String testUpdateAttachment = "testUpdateAttachment";
    private final String testCopyAttachments = "testCopyAttachments";
    private final String testDownloadDMDocumentGET = "testDownloadDMDocumentGET";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public AttachmentControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getAttachmentList method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testGetAttachmentList() {
        try {
            //Arrange
            AttachmentRequestDTO req = null;
            AttachmentController instance = new AttachmentController();
            List<AttachmentResponseDTO> expResult = null;
            //Act
            List<AttachmentResponseDTO> result = instance.getAttachmentList(req);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetAttachmentList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAttachmentList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getAttachment method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testGetAttachment() {
        try {
            //Arrange
            AttachmentRequestDTO req = null;
            AttachmentController instance = new AttachmentController();
            AttachmentResponseDTO expResult = null;
            //Act
            AttachmentResponseDTO result = instance.getAttachment(req);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetAttachment + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAttachment + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadAttachment method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testDownloadAttachment() {
        try {
            //Arrange
            AttachmentRequestDTO req = null;
            AttachmentController instance = new AttachmentController();
            ResponseEntity expResult = null;
            //Act
            ResponseEntity result = instance.downloadAttachment(req);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDownloadAttachment + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadAttachment + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadDMDocument method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testDownloadDMDocument() throws Throwable {
        try {
            //Arrange
            long dmsn = 0L;
            String docRev = null;
            String fileName = null;
            String businessUnit = null;
            AttachmentController instance = new AttachmentController();
            ResponseEntity expResult = null;
            String supplier = null;
            String siteCode = null;
            String loginId = null;
            String customer = null;
            //Act
            ResponseEntity result = instance.downloadDMDocument(dmsn, docRev, fileName, businessUnit, false, supplier, siteCode, loginId, customer, false, "");
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDownloadDMDocument + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadDMDocument + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of DMDocument method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testDMDocument() {
        try {
            //Arrange
            long dmsn = 0L;
            String docRev = null;
            String fileName = null;
            String businessUnit = null;
            AttachmentController instance = new AttachmentController();
            ResponseEntity expResult = null;
            //Act
            ResponseEntity result = instance.DMDocument(dmsn, docRev, fileName, businessUnit,"");
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDMDocument + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDMDocument + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateAttachment method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testUpdateAttachment() {
        try {
            //Arrange
            AttachmentUpdateRequestDTO req = null;
            AttachmentController instance = new AttachmentController();
            AttachmentResponseDTO expResult = null;
            //Act
            AttachmentResponseDTO result = instance.updateAttachment(req);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateAttachment + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateAttachment + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of copyAttachments method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testCopyAttachments() {
        try {
            //Arrange
            AttachmentCopyRequestDTO request = null;
            AttachmentController instance = new AttachmentController();
            long expResult = 0L;
            //Act
            long result = instance.copyAttachments(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testCopyAttachments + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCopyAttachments + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadDMDocumentGET method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testDownloadDMDocumentGET() {
        try {
            //Arrange
            long dmsn = 0L;
            String docRev = null;
            String fileName = null;
            String businessUnit = null;
            AttachmentController instance = new AttachmentController();
            ResponseEntity<byte[]> expResult = null;
            //Act
            ResponseEntity<byte[]> result = instance.downloadDMDocumentGET(dmsn, docRev, fileName, businessUnit);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDownloadDMDocumentGET + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadDMDocumentGET + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getAttachmentList method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testGetAttachmentList_EmptyRequest() {
        try {
            //Arrange
            AttachmentRequestDTO req = new AttachmentRequestDTO();
            
            AttachmentController instance = new AttachmentController();
            //Act
            List<AttachmentResponseDTO> result = instance.getAttachmentList(req);
            
            resultValue = result.get(0).getMessage();
                 
            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetAttachmentList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAttachmentList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getAttachment method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testGetAttachment_EmptyRequest() {
        try {
            //Arrange
            AttachmentRequestDTO req = new AttachmentRequestDTO();
            AttachmentController instance = new AttachmentController();
            //Act
            AttachmentResponseDTO result = instance.getAttachment(req);
            
            resultValue = result.getMessage();
            
            //System.out.println("this is the result value: " + resultValue);
            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetAttachment + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAttachment + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadAttachment method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testDownloadAttachment_EmptyRequest() {
        try {
            //Arrange
            AttachmentRequestDTO req = new AttachmentRequestDTO();
            AttachmentController instance = new AttachmentController();
            //Act
            ResponseEntity result = instance.downloadAttachment(req);
            
            resultValue = result.getStatusCode().toString();
            
            //Assert
            assertTrue(resultValue.contains(expHTTPCode));
            System.out.println(testDownloadAttachment + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadAttachment + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadDMDocument method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testDownloadDMDocument_EmptyRequest() throws Throwable{
        try {
            //Arrange
            long dmsn = 0L;
            String docRev = "";
            String fileName = "";
            String businessUnit = "";
            String supplier = "";
            String siteCode = "";
            String loginId = "";
            String customer = "";
            boolean fromfromDMViewer = false;
            AttachmentController instance = new AttachmentController();
            //Act
            ResponseEntity result = instance.downloadDMDocument(dmsn, docRev, fileName, businessUnit, false, supplier, siteCode, loginId, customer, fromfromDMViewer, "");
            
            resultValue = result.getStatusCode().toString();

            //Assert
            assertTrue(resultValue.contains(expHTTPCode));
            System.out.println(testDownloadDMDocument + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadDMDocument + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of DMDocument method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testDMDocument_EmptyRequest() {
        try {
            //Arrange
            long dmsn = 0L;
            String docRev = "";
            String fileName = "";
            String businessUnit = "";
            AttachmentController instance = new AttachmentController();

            //Act
            ResponseEntity result = instance.DMDocument(dmsn, docRev, fileName, businessUnit, "");
            
            resultValue = result.getStatusCode().toString();
            
            //Assert
            assertTrue(resultValue.contains(expHTTPCode));
            System.out.println(testDownloadDMDocument + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadDMDocument + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateAttachment method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testUpdateAttachment_EmptyRequest() {
        try {
            //Arrange
            AttachmentUpdateRequestDTO req = new AttachmentUpdateRequestDTO();
            AttachmentController instance = new AttachmentController();
            
            //Act
            AttachmentResponseDTO result = instance.updateAttachment(req);
            
            resultValue = result.getMessage();
            
            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateAttachment + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateAttachment + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of copyAttachments method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testCopyAttachments_EmptyRequest() {
        try {
            //Arrange
            AttachmentCopyRequestDTO request = new AttachmentCopyRequestDTO();
            AttachmentController instance = new AttachmentController();
            
            //Act
            long result = instance.copyAttachments(request);
                        
            //Assert
            assertEquals(result, expLong);
            System.out.println(testCopyAttachments + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCopyAttachments + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadDMDocumentGET method, of class AttachmentController.
     */
    //@Ignore
    @Test
    public void testDownloadDMDocumentGET_EmptyRequest() {
        try {
            //Arrange
            long dmsn = 0L;
            String docRev = "";
            String fileName = "";
            String businessUnit = "";
            AttachmentController instance = new AttachmentController();
            
            //Act
            ResponseEntity<byte[]> result = instance.downloadDMDocumentGET(dmsn, docRev, fileName, businessUnit);
            
            resultValue = result.getStatusCode().toString();
            
            //Assert
            assertTrue(resultValue.contains(expHTTPCode));
            System.out.println(testDownloadDMDocumentGET + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadDMDocumentGET + emptyRequest + testFailed + e);
        }
    }

}
