//package com.tiptech.tipqaweb.controller;
//
//import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
//import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
//import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
//import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
//import java.util.List;
//import org.junit.AfterClass;
//import org.junit.BeforeClass;
//import org.junit.Test;
//import static org.junit.Assert.*;
//import org.springframework.http.ResponseEntity;
//
///**
// *
// * @author Benjamin Holewinski<benh@tiptech.com>
// */
//public class AttachmentControllerTest {
//    
//    public AttachmentControllerTest() {
//    }
//    
//    @BeforeClass
//    public static void setUpClass() {
//    }
//    
//    @AfterClass
//    public static void tearDownClass() {
//    }
//
//    /**
//     * Test of getAttachmentList method, of class AttachmentController.
//     */
//    @Test
//    public void testGetAttachmentList_NullRequest() {
//        System.out.println("testGetAttachmentList_NullRequest");
//        AttachmentRequestDTO req = null;
//        AttachmentController instance = new AttachmentController();
//        List<AttachmentResponseDTO> expResult = null;
//        List<AttachmentResponseDTO> result = instance.getAttachmentList(req);
//        
//        try {
//            assertEquals(expResult, result);
//            System.out.println("testGetAttachmentList_NullRequest Test Passed");
//        } catch (AssertionError e) {
//            fail("testGetAttachmentList_NullRequest Test failed: " + e);
//        }
//    }
//
//    /**
//     * Test of getAttachment method, of class AttachmentController.
//     */
//    @Test
//    public void testGetAttachment() {
//        System.out.println("getAttachment");
//        AttachmentRequestDTO req = null;
//        AttachmentController instance = new AttachmentController();
//        AttachmentResponseDTO expResult = null;
//        AttachmentResponseDTO result = instance.getAttachment(req);
//        assertEquals(expResult, result);
//        // TODO review the generated test code and remove the default call to fail.
//        fail("The test case is a prototype.");
//    }
//
//    /**
//     * Test of downloadAttachment method, of class AttachmentController.
//     */
//    @Test
//    public void testDownloadAttachment() {
//        System.out.println("downloadAttachment");
//        AttachmentRequestDTO req = null;
//        AttachmentController instance = new AttachmentController();
//        ResponseEntity expResult = null;
//        ResponseEntity result = instance.downloadAttachment(req);
//        assertEquals(expResult, result);
//        // TODO review the generated test code and remove the default call to fail.
//        fail("The test case is a prototype.");
//    }
//
//    /**
//     * Test of downloadDMDocument method, of class AttachmentController.
//     */
//    @Test
//    public void testDownloadDMDocument() {
//        System.out.println("downloadDMDocument");
//        long dmsn = 0L;
//        String docRev = "";
//        String fileName = "";
//        String businessUnit = "";
//        AttachmentController instance = new AttachmentController();
//        ResponseEntity expResult = null;
//        ResponseEntity result = instance.downloadDMDocument(dmsn, docRev, fileName, businessUnit);
//        assertEquals(expResult, result);
//        // TODO review the generated test code and remove the default call to fail.
//        fail("The test case is a prototype.");
//    }
//
//    /**
//     * Test of DMDocument method, of class AttachmentController.
//     */
//    @Test
//    public void testDMDocument() {
//        System.out.println("DMDocument");
//        long dmsn = 0L;
//        String docRev = "";
//        String fileName = "";
//        String businessUnit = "";
//        AttachmentController instance = new AttachmentController();
//        ResponseEntity expResult = null;
//        ResponseEntity result = instance.DMDocument(dmsn, docRev, fileName, businessUnit);
//        assertEquals(expResult, result);
//        // TODO review the generated test code and remove the default call to fail.
//        fail("The test case is a prototype.");
//    }
//
//    /**
//     * Test of updateAttachment method, of class AttachmentController.
//     */
//    @Test
//    public void testUpdateAttachment() {
//        System.out.println("updateAttachment");
//        AttachmentUpdateRequestDTO req = null;
//        AttachmentController instance = new AttachmentController();
//        AttachmentResponseDTO expResult = null;
//        AttachmentResponseDTO result = instance.updateAttachment(req);
//        assertEquals(expResult, result);
//        // TODO review the generated test code and remove the default call to fail.
//        fail("The test case is a prototype.");
//    }
//
//    /**
//     * Test of copyAttachments method, of class AttachmentController.
//     */
//    @Test
//    public void testCopyAttachments() {
//        System.out.println("copyAttachments");
//        AttachmentCopyRequestDTO request = null;
//        AttachmentController instance = new AttachmentController();
//        long expResult = 0L;
//        long result = instance.copyAttachments(request);
//        assertEquals(expResult, result);
//        // TODO review the generated test code and remove the default call to fail.
//        fail("The test case is a prototype.");
//    }
//
//    /**
//     * Test of downloadDMDocumentGET method, of class AttachmentController.
//     */
//    @Test
//    public void testDownloadDMDocumentGET() {
//        System.out.println("downloadDMDocumentGET");
//        long dmsn = 0L;
//        String docRev = "";
//        String fileName = "";
//        String businessUnit = "";
//        AttachmentController instance = new AttachmentController();
//        ResponseEntity expResult = null;
//        ResponseEntity result = instance.downloadDMDocumentGET(dmsn, docRev, fileName, businessUnit);
//        assertEquals(expResult, result);
//        // TODO review the generated test code and remove the default call to fail.
//        fail("The test case is a prototype.");
//    }
//    
//}
