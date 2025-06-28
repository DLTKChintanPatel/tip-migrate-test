// LINT_TAG CD75AA4ADD561E3FE98917FDC175A3C779284ED94458F25D1AA47EC97397B32
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.ComponentPartFromBOMRequestDTO;
import com.tiptech.tipqaservices.dto.ComponentPartFromBOMResponseDTO;
import com.tiptech.tipqaservices.dto.ComponentRefDesFromBOMRequestDTO;
import com.tiptech.tipqaservices.dto.ComponentRefDesFromBOMResponseDTO;
import com.tiptech.tipqaservices.dto.SerialReworkRequestDTO;
import com.tiptech.tipqaservices.dto.SerialReworkResponseDTO;
import com.tiptech.tipqaservices.dto.SerialScrapRequestDTO;
import com.tiptech.tipqaservices.dto.SerialScrapResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierFromReceiverRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierFromReceiverResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodesRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodesResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectCreateSetupRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectCreateSetupResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectSaveRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectSaveResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Ignore;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
@Ignore
public class TestInspectControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetSetup = "testGetSetup";
//    /private final String testGetSerialReworkOrScrap = "testGetSerialReworkOrScrap";
    private final String testGetSerialScrap = "testGetSerialScrap";
    private final String testGetSerialRework = "testGetSerialRework";
    private final String testGetComponentRefDesFromBOM = "testGetComponentRefDesFromBOM";
    private final String testGetComponentPartFromBOM = "testGetComponentPartFromBOM";
    private final String testGetSupplierFromReceiver = "testGetSupplierFromReceiver";
    private final String testGetSupplierSiteCodes = "testGetSupplierSiteCodes";
    private final String testSaveTestInspect = "testSaveTestInspect";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public TestInspectControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getSetup method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetSetup() {
        try {
            //Arrange
            TestInspectCreateSetupRequestDTO request = null;
            TestInspectController instance = new TestInspectController();
            TestInspectCreateSetupResponseDTO expResult = null;

            //Act
            TestInspectCreateSetupResponseDTO result = instance.getSetup(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSetup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSetup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getSetup method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetSetup_EmptyRequest() {
        try {
            //Arrange
            TestInspectCreateSetupRequestDTO request = new TestInspectCreateSetupRequestDTO();
            TestInspectController instance = new TestInspectController();

            //Act
            TestInspectCreateSetupResponseDTO result = instance.getSetup(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSetup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSetup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSerialReworkOrScrap method, of class TestInspectController.
     */
    //@Ignore
//    @Test
//    public void testGetSerialReworkOrScrap() {
//        try {
//            //Arrange
//            SerialReworkScrapRequestDTO request = null;
//            TestInspectController instance = new TestInspectController();
//            SerialReworkScrapResponseDTO expResult = null;
//
//            //Act
//            SerialReworkScrapResponseDTO result = instance.getSerialReworkOrScrap(request);
//
//            //Assert
//            assertEquals(expResult, result);
//            System.out.println(testGetSerialReworkOrScrap + nullRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testGetSerialReworkOrScrap + nullRequest + testFailed + e);
//        }
//    }

    /**
     * Test of getSerialReworkOrScrap method, of class TestInspectController.
     */
    //@Ignore
//    @Test
//    public void testGetSerialReworkOrScrap_EmptyRequest() {
//        try {
//            //Arrange
//            SerialReworkScrapRequestDTO request = new SerialReworkScrapRequestDTO();
//            TestInspectController instance = new TestInspectController();
//
//            //Act
//            SerialReworkScrapResponseDTO result = instance.getSerialReworkOrScrap(request);
//            resultValue = result.getMessage();
//
//            //Assert
//            assertTrue(resultValue.contains(expValue));
//            System.out.println(testGetSerialReworkOrScrap + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testGetSerialReworkOrScrap + emptyRequest + testFailed + e);
//        }
//    }

    /**
     * Test of getSerialScrap method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetSerialScrap() {
        try {
            //Arrange
            SerialScrapRequestDTO request = null;
            TestInspectController instance = new TestInspectController();
            SerialScrapResponseDTO expResult = null;

            //Act
            SerialScrapResponseDTO result = instance.getSerialScrap(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSerialScrap + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSerialScrap + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getSerialScrap method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetSerialScrap_EmptyRequest() {
        try {
            //Arrange
            SerialScrapRequestDTO request = new SerialScrapRequestDTO();
            TestInspectController instance = new TestInspectController();

            //Act
            SerialScrapResponseDTO result = instance.getSerialScrap(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSerialScrap + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSerialScrap + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSerialRework method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetSerialRework() {
        try {
            //Arrange
            SerialReworkRequestDTO request = null;
            TestInspectController instance = new TestInspectController();
            SerialReworkResponseDTO expResult = null;

            //Act
            SerialReworkResponseDTO result = instance.getSerialRework(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSerialRework + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSerialRework + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getSerialRework method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetSerialRework_EmptyRequest() {
        try {
            //Arrange
            SerialReworkRequestDTO request = new SerialReworkRequestDTO();
            TestInspectController instance = new TestInspectController();

            //Act
            SerialReworkResponseDTO result = instance.getSerialRework(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSerialRework + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSerialRework + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getComponentRefDesFromBOM method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetComponentRefDesFromBOM() {
        try {
            //Arrange
            ComponentRefDesFromBOMRequestDTO request = null;
            TestInspectController instance = new TestInspectController();
            ComponentRefDesFromBOMResponseDTO expResult = null;

            //Act
            ComponentRefDesFromBOMResponseDTO result = instance.getComponentRefDesFromBOM(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetComponentRefDesFromBOM + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetComponentRefDesFromBOM + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getComponentRefDesFromBOM method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetComponentRefDesFromBOM_EmptyRequest() {
        try {
            //Arrange
            ComponentRefDesFromBOMRequestDTO request = new ComponentRefDesFromBOMRequestDTO();
            TestInspectController instance = new TestInspectController();

            //Act
            ComponentRefDesFromBOMResponseDTO result = instance.getComponentRefDesFromBOM(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetComponentRefDesFromBOM + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetComponentRefDesFromBOM + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getComponentPartFromBOM method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetComponentPartFromBOM() {
        try {
            //Arrange
            ComponentPartFromBOMRequestDTO request = null;
            TestInspectController instance = new TestInspectController();
            ComponentPartFromBOMResponseDTO expResult = null;

            //Act
            ComponentPartFromBOMResponseDTO result = instance.getComponentPartFromBOM(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetComponentPartFromBOM + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetComponentPartFromBOM + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getComponentPartFromBOM method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetComponentPartFromBOM_EmptyRequest() {
        try {
            //Arrange
            ComponentPartFromBOMRequestDTO request = new ComponentPartFromBOMRequestDTO();
            TestInspectController instance = new TestInspectController();

            //Act
            ComponentPartFromBOMResponseDTO result = instance.getComponentPartFromBOM(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetComponentPartFromBOM + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetComponentPartFromBOM + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierFromReceiver method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetSupplierFromReceiver() {
        try {
            //Arrange
            SupplierFromReceiverRequestDTO request = null;
            TestInspectController instance = new TestInspectController();
            SupplierFromReceiverResponseDTO expResult = null;

            //Act
            SupplierFromReceiverResponseDTO result = instance.getSupplierFromReceiver(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierFromReceiver + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierFromReceiver + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierFromReceiver method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetSupplierFromReceiver_EmptyRequest() {
        try {
            //Arrange
            SupplierFromReceiverRequestDTO request = new SupplierFromReceiverRequestDTO();
            TestInspectController instance = new TestInspectController();

            //Act
            SupplierFromReceiverResponseDTO result = instance.getSupplierFromReceiver(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierFromReceiver + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierFromReceiver + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierSiteCodes method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetSupplierSiteCodes() {
        try {
            //Arrange
            SupplierSiteCodesRequestDTO request = null;
            TestInspectController instance = new TestInspectController();
            SupplierSiteCodesResponseDTO expResult = null;

            //Act
            SupplierSiteCodesResponseDTO result = instance.getSupplierSiteCodes(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierSiteCodes + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierSiteCodes + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierSiteCodes method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testGetSupplierSiteCodes_EmptyRequest() {
        try {
            //Arrange
            SupplierSiteCodesRequestDTO request = new SupplierSiteCodesRequestDTO();
            TestInspectController instance = new TestInspectController();

            //Act
            SupplierSiteCodesResponseDTO result = instance.getSupplierSiteCodes(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierSiteCodes + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierSiteCodes + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveTestInspect method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testSaveTestInspect() {
        try {
            //Arrange
            TestInspectSaveRequestDTO request = null;
            TestInspectController instance = new TestInspectController();
            TestInspectSaveResponseDTO expResult = null;

            //Act
            TestInspectSaveResponseDTO result = instance.saveTestInspect(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveTestInspect + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveTestInspect + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveTestInspect method, of class TestInspectController.
     */
    //@Ignore
    @Test
    public void testSaveTestInspect_EmptyRequest() {
        try {
            //Arrange
            TestInspectSaveRequestDTO request = new TestInspectSaveRequestDTO();
            TestInspectController instance = new TestInspectController();

            //Act
            TestInspectSaveResponseDTO result = instance.saveTestInspect(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveTestInspect + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveTestInspect + emptyRequest + testFailed + e);
        }
    }

}
