// LINT_TAG 2277E740FBFD87A0BD363F55D6247B92A7AFAF596EFAA49A71A8FF394BA2F9ED
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindAssigneeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCustomerListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCustomerRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormLocationCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPoListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormProgramListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormProjectListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormProjectListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindSupplierRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetContractRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.FactoryCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.FactoryCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.FindAssigneeResponseDTO;
import com.tiptech.tipqaservices.dto.FindPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.FindSupplierResponseDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO;
import com.tiptech.tipqaservices.dto.GetContractListRequestDTO;
import com.tiptech.tipqaservices.dto.LocationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.LocationCodeResponseListDTO;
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
public class LookupControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "expects a value for";

    private final String testFindPartNumbers = "testFindPartNumbers";
    private final String testFindSupplierList = "testFindSupplierList";
    private final String testFindAssigneeList = "testFindAssigneeList";
    private final String testFindContractList = "testFindContractList";
    private final String testFindCustomerList = "testFindCustomerList";
    private final String testGetLocationCodesListBasedOnModule_LocationCodeRequestDTO = "testGetLocationCodesListBasedOnModule_LocationCodeRequestDTO";
    private final String testGetFactoryCodesListBasedOnModule = "testGetFactoryCodesListBasedOnModule";
    private final String testGetActiveorDeactiveFracasIdentifiers = "testGetActiveorDeactiveFracasIdentifiers";
    private final String testGetLocationCodesListBasedOnModule_FindFormLocationCodeRequestDTO = "testGetLocationCodesListBasedOnModule_FindFormLocationCodeRequestDTO";
    private final String testGetFactoryCodesListPerModule = "testGetFactoryCodesListPerModule";
    private final String testGetProgramCodesPerModule = "testGetProgramCodesPerModule";
    private final String testGetProjectCodesPerModule = "testGetProjectCodesPerModule";
    private final String testGetPoNumberPerModule = "testGetPoNumberPerModule";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public LookupControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of findPartNumbers method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testFindPartNumbers() throws Exception {
        try {
            //Arrange
            FindPartNumberRequestDTO req = null;
            LookupController instance = new LookupController();
            FindPartNumberResponseDTO expResult = null;

            //Act
            FindPartNumberResponseDTO result = instance.findPartNumbers(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testFindPartNumbers + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindPartNumbers + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of findPartNumbers method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testFindPartNumbers_EmptyRequest() throws Exception {
        try {
            //Arrange
            FindPartNumberRequestDTO req = new FindPartNumberRequestDTO();
            LookupController instance = new LookupController();

            //Act
            FindPartNumberResponseDTO result = instance.findPartNumbers(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testFindPartNumbers + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindPartNumbers + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of findSupplierList method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testFindSupplierList() throws Exception {
        try {
            //Arrange
            FindSupplierRequestDTO req = null;
            LookupController instance = new LookupController();
            FindSupplierResponseDTO expResult = null;

            //Act
            FindSupplierResponseDTO result = instance.findSupplierList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testFindSupplierList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindSupplierList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of findSupplierList method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testFindSupplierList_EmptyRequest() throws Exception {
        try {
            //Arrange
            FindSupplierRequestDTO req = new FindSupplierRequestDTO();
            LookupController instance = new LookupController();

            //Act
            FindSupplierResponseDTO result = instance.findSupplierList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testFindSupplierList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindSupplierList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of findAssigneeList method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testFindAssigneeList() throws Exception {
        try {
            //Arrange
            FindAssigneeRequestDTO req = null;
            LookupController instance = new LookupController();
            FindAssigneeResponseDTO expResult = null;

            //Act
            FindAssigneeResponseDTO result = instance.findAssigneeList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testFindAssigneeList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindAssigneeList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of findAssigneeList method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testFindAssigneeList_EmptyRequest() throws Exception {
        try {
            //Arrange
            FindAssigneeRequestDTO req = new FindAssigneeRequestDTO();
            LookupController instance = new LookupController();

            //Act
            FindAssigneeResponseDTO result = instance.findAssigneeList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testFindAssigneeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindAssigneeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of findContractList method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testFindContractList() throws Exception {
        try {
            //Arrange
            GetContractRequestDTO req = null;
            LookupController instance = new LookupController();
            GetContractListRequestDTO expResult = null;

            //Act
            GetContractListRequestDTO result = instance.findContractList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testFindContractList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindContractList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of findContractList method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testFindContractList_EmptyRequest() throws Exception {
        try {
            //Arrange
            GetContractRequestDTO req = new GetContractRequestDTO();
            LookupController instance = new LookupController();

            //Act
            GetContractListRequestDTO result = instance.findContractList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testFindContractList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindContractList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of findCustomerList method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testFindCustomerList() {
        try {
            //Arrange
            FindFormCustomerRequestDTO req = null;
            LookupController instance = new LookupController();
            FindFormCustomerListResponseDTO expResult = null;

            //Act
            FindFormCustomerListResponseDTO result = instance.findCustomerList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testFindCustomerList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindCustomerList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of findCustomerList method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testFindCustomerList_EmptyRequest() {
        try {
            //Arrange
            FindFormCustomerRequestDTO req = new FindFormCustomerRequestDTO();
            LookupController instance = new LookupController();

            //Act
            FindFormCustomerListResponseDTO result = instance.findCustomerList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testFindCustomerList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testFindCustomerList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getLocationCodesListBasedOnModule method, of class
     * LookupController.
     */
    //@Ignore
    @Test
    public void testGetLocationCodesListBasedOnModule_LocationCodeRequestDTO() {
        try {
            //Arrange
            LocationCodeRequestDTO req = null;
            LookupController instance = new LookupController();
            LocationCodeResponseListDTO expResult = null;

            //Act
            LocationCodeResponseListDTO result = instance.getLocationCodesListBasedOnModule(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetLocationCodesListBasedOnModule_LocationCodeRequestDTO + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLocationCodesListBasedOnModule_LocationCodeRequestDTO + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getLocationCodesListBasedOnModule method, of class
     * LookupController.
     */
    //@Ignore
    @Test
    public void testGetLocationCodesListBasedOnModule_LocationCodeRequestDTO_EmptyRequest() {
        try {
            //Arrange
            LocationCodeRequestDTO req = new LocationCodeRequestDTO();
            LookupController instance = new LookupController();

            //Act
            LocationCodeResponseListDTO result = instance.getLocationCodesListBasedOnModule(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetLocationCodesListBasedOnModule_LocationCodeRequestDTO + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLocationCodesListBasedOnModule_LocationCodeRequestDTO + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getFactoryCodesListBasedOnModule method, of class
     * LookupController.
     */
    //@Ignore
    @Test
    public void testGetFactoryCodesListBasedOnModule() {
        try {
            //Arrange
            FactoryCodeListRequestDTO req = null;
            LookupController instance = new LookupController();
            FactoryCodeListResponseDTO expResult = null;

            //Act
            FactoryCodeListResponseDTO result = instance.getFactoryCodesListBasedOnModule(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetFactoryCodesListBasedOnModule + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetFactoryCodesListBasedOnModule + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getFactoryCodesListBasedOnModule method, of class
     * LookupController.
     */
    //@Ignore
    @Test
    public void testGetFactoryCodesListBasedOnModule_EmptyRequest() {
        try {
            //Arrange
            FactoryCodeListRequestDTO req = new FactoryCodeListRequestDTO();
            LookupController instance = new LookupController();

            //Act
            FactoryCodeListResponseDTO result = instance.getFactoryCodesListBasedOnModule(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetFactoryCodesListBasedOnModule + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetFactoryCodesListBasedOnModule + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getActiveorDeactiveFracasIdentifiers method, of class
     * LookupController.
     */
    //@Ignore
    @Test
    public void testGetActiveorDeactiveFracasIdentifiers() {
        try {
            //Arrange
            BaseRequestDTO req = null;
            LookupController instance = new LookupController();
            FracasIdentifierListResponseDTO expResult = null;

            //Act
            FracasIdentifierListResponseDTO result = instance.getActiveorDeactiveFracasIdentifiers(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetActiveorDeactiveFracasIdentifiers + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetActiveorDeactiveFracasIdentifiers + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getActiveorDeactiveFracasIdentifiers method, of class
     * LookupController.
     */
    //@Ignore
    @Test
    public void testGetActiveorDeactiveFracasIdentifiers_EmptyRequest() {
        try {
            //Arrange
            BaseRequestDTO req = new BaseRequestDTO();
            LookupController instance = new LookupController();

            //Act
            FracasIdentifierListResponseDTO result = instance.getActiveorDeactiveFracasIdentifiers(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetActiveorDeactiveFracasIdentifiers + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetActiveorDeactiveFracasIdentifiers + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getLocationCodesListBasedOnModule method, of class
     * LookupController.
     */
    //@Ignore
    @Test
    public void testGetLocationCodesListBasedOnModule_FindFormLocationCodeRequestDTO() {
        try {
            //Arrange
            FindFormLocationCodeRequestDTO req = null;
            LookupController instance = new LookupController();
            LocationCodeResponseListDTO expResult = null;

            //Act
            LocationCodeResponseListDTO result = instance.getLocationCodesListBasedOnModule(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetLocationCodesListBasedOnModule_FindFormLocationCodeRequestDTO + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLocationCodesListBasedOnModule_FindFormLocationCodeRequestDTO + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getLocationCodesListBasedOnModule method, of class
     * LookupController.
     */
    //@Ignore
    @Test
    public void testGetLocationCodesListBasedOnModule_FindFormLocationCodeRequestDTO_EmptyRequest() {
        try {
            //Arrange
            FindFormLocationCodeRequestDTO req = new FindFormLocationCodeRequestDTO();
            LookupController instance = new LookupController();

            //Act
            LocationCodeResponseListDTO result = instance.getLocationCodesListBasedOnModule(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetLocationCodesListBasedOnModule_FindFormLocationCodeRequestDTO + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLocationCodesListBasedOnModule_FindFormLocationCodeRequestDTO + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getFactoryCodesListPerModule method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testGetFactoryCodesListPerModule() {
        try {
            //Arrange
            FindFormFactoryCodeRequestDTO req = null;
            LookupController instance = new LookupController();
            FactoryCodeListResponseDTO expResult = null;

            //Act
            FactoryCodeListResponseDTO result = instance.getFactoryCodesListPerModule(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetFactoryCodesListPerModule + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetFactoryCodesListPerModule + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getFactoryCodesListPerModule method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testGetFactoryCodesListPerModule_EmptyRequest() {
        try {
            //Arrange
            FindFormFactoryCodeRequestDTO req = new FindFormFactoryCodeRequestDTO();
            LookupController instance = new LookupController();

            //Act
            FactoryCodeListResponseDTO result = instance.getFactoryCodesListPerModule(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetFactoryCodesListPerModule + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetFactoryCodesListPerModule + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getProgramCodesPerModule method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testGetProgramCodesPerModule() {
        try {
            //Arrange
            FindFormProgramListRequestDTO req = null;
            LookupController instance = new LookupController();
            ProgramCodeListResponseDTO expResult = null;

            //Act
            ProgramCodeListResponseDTO result = instance.getProgramCodesPerModule(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetProgramCodesPerModule + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetProgramCodesPerModule + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getProgramCodesPerModule method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testGetProgramCodesPerModule_EmptyRequest() {
        try {
            //Arrange
            FindFormProgramListRequestDTO req = new FindFormProgramListRequestDTO();
            LookupController instance = new LookupController();

            //Act
            ProgramCodeListResponseDTO result = instance.getProgramCodesPerModule(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetProgramCodesPerModule + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetProgramCodesPerModule + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getProjectCodesPerModule method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testGetProjectCodesPerModule() {
        try {
            //Arrange
            FindFormProjectListRequestDTO req = null;
            LookupController instance = new LookupController();
            FindFormProjectListResponseDTO expResult = null;

            //Act
            FindFormProjectListResponseDTO result = instance.getProjectCodesPerModule(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetProjectCodesPerModule + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetProjectCodesPerModule + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getProjectCodesPerModule method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testGetProjectCodesPerModule_EmptyRequest() {
        try {
            //Arrange
            FindFormProjectListRequestDTO req = new FindFormProjectListRequestDTO();
            LookupController instance = new LookupController();

            //Act
            FindFormProjectListResponseDTO result = instance.getProjectCodesPerModule(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetProjectCodesPerModule + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetProjectCodesPerModule + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPoNumberPerModule method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testGetPoNumberPerModule() {
        try {
            //Arrange
            FindFormPoListRequestDTO req = null;
            LookupController instance = new LookupController();
            FindFormPoListResponseDTO expResult = null;

            //Act
            FindFormPoListResponseDTO result = instance.getPoNumberPerModule(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPoNumberPerModule + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPoNumberPerModule + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getPoNumberPerModule method, of class LookupController.
     */
    //@Ignore
    @Test
    public void testGetPoNumberPerModule_EmptyRequest() {
        try {
            //Arrange
            FindFormPoListRequestDTO req = new FindFormPoListRequestDTO();
            LookupController instance = new LookupController();

            //Act
            FindFormPoListResponseDTO result = instance.getPoNumberPerModule(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPoNumberPerModule + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPoNumberPerModule + emptyRequest + testFailed + e);
        }
    }

}
