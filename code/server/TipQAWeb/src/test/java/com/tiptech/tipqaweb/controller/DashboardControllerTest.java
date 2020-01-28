// LINT_TAG 5A33E6CBD682DA301C172C8E6101593E5A55C24EAE75BF43435F386C4D3A0DAE
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ChartDTO;
import com.tiptech.tipqadatamodel.dto.DashboardDrillDownDTO;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import com.tiptech.tipqadatamodel.dto.DashboardResponseDTO;
import com.tiptech.tipqadatamodel.dto.QFieldDTO;
import com.tiptech.tipqaservices.dto.SupplierDashboardReponseDTO;
import com.tiptech.tipqaservices.dto.SupplierDashboardRequestDTO;
import java.util.List;
import java.util.Map;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import org.junit.Ignore;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
public class DashboardControllerTest {

    private String resultValue;
    private final String expValue = "request expects a value for the following";

//    private final String testGetDatasets = "testGetDatasets";
//    private final String testGetDataset = "testGetDataset";
//    private final String testDeleteDataset = "testDeleteDataset";
//    private final String testSaveDataset = "testSaveDataset";
//    private final String testUpdateDataset = "testUpdateDataset";
//    private final String testGetChart = "testGetChart";
//    private final String testSaveChart = "testSaveChart";
//    private final String testUpdateChart = "testUpdateChart";
//    private final String testGetCharts = "testGetCharts";
//    private final String testListAllCharts = "testListAllCharts";
//    private final String testGetDashboardPreferences = "testGetDashboardPreferences";
//    private final String testDisableChart = "testDisableChart";
//    private final String testAddChartToDashboard = "testAddChartToDashboard";
//    private final String testRemoveChartFromDashboard = "testRemoveChartFromDashboard";
//    private final String testAssignChartToChart = "testAssignChartToChart";
    private final String testLoadChartData = "testLoadChartData";
    private final String testDrillDownChart = "testDrillDownChart";
    private final String testGetQueryTypes = "testGetQueryTypes";
    private final String testGetFieldsForQueryType = "testGetFieldsForQueryType";
    private final String testGetFieldsOperators = "testGetFieldsOperators";
    private final String testGetSupplierRatingSummary = "testGetSupplierRatingSummary";

//    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";

    public DashboardControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getDatasets method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testGetDatasets() {
        System.out.println("getDatasets");
        DashboardController instance = new DashboardController();
        List<DashboardResponseDTO> expResult = null;
        List<DashboardResponseDTO> result = instance.getDatasets();
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getDataset method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testGetDataset() {
        System.out.println("getDataset");
        DashboardQueryDTO query = null;
        DashboardController instance = new DashboardController();
        DashboardResponseDTO expResult = null;
        DashboardResponseDTO result = instance.getDataset(query);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of deleteDataset method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testDeleteDataset() {
        System.out.println("deleteDataset");
        DashboardQueryDTO query = null;
        DashboardController instance = new DashboardController();
        boolean expResult = false;
        boolean result = instance.deleteDataset(query);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of saveDataset method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testSaveDataset() {
        System.out.println("saveDataset");
        DashboardQueryDTO query = null;
        DashboardController instance = new DashboardController();
        boolean expResult = false;
        boolean result = instance.saveDataset(query);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of updateDataset method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testUpdateDataset() {
        System.out.println("updateDataset");
        DashboardQueryDTO query = null;
        DashboardController instance = new DashboardController();
        boolean expResult = false;
        boolean result = instance.updateDataset(query);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getChart method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testGetChart() {
        System.out.println("getChart");
        DashboardQueryDTO request = null;
        DashboardController instance = new DashboardController();
        DashboardResponseDTO expResult = null;
        DashboardResponseDTO result = instance.getChart(request);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of saveChart method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testSaveChart() {
        System.out.println("saveChart");
        DashboardQueryDTO request = null;
        DashboardController instance = new DashboardController();
        boolean expResult = false;
        boolean result = instance.saveChart(request);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of updateChart method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testUpdateChart() {
        System.out.println("updateChart");
        DashboardQueryDTO request = null;
        DashboardController instance = new DashboardController();
        boolean expResult = false;
        boolean result = instance.updateChart(request);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getCharts method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testGetCharts() {
        System.out.println("getCharts");
        DashboardQueryDTO request = null;
        DashboardController instance = new DashboardController();
        List<DashboardResponseDTO> expResult = null;
        List<DashboardResponseDTO> result = instance.getCharts(request);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of listAllCharts method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testListAllCharts() {
        System.out.println("listAllCharts");
        DashboardQueryDTO request = null;
        DashboardController instance = new DashboardController();
        List<DashboardResponseDTO> expResult = null;
        List<DashboardResponseDTO> result = instance.listAllCharts(request);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getDashboardPreferences method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testGetDashboardPreferences() {
        System.out.println("getDashboardPreferences");
        DashboardQueryDTO request = null;
        DashboardController instance = new DashboardController();
        List<ChartDTO> expResult = null;
        List<ChartDTO> result = instance.getDashboardPreferences(request);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of disableChart method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testDisableChart() {
        System.out.println("disableChart");
        DashboardQueryDTO request = null;
        DashboardController instance = new DashboardController();
        boolean expResult = false;
        boolean result = instance.disableChart(request);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of addChartToDashboard method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testAddChartToDashboard() {
        System.out.println("addChartToDashboard");
        DashboardQueryDTO request = null;
        DashboardController instance = new DashboardController();
        boolean expResult = false;
        boolean result = instance.addChartToDashboard(request);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of removeChartFromDashboard method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testRemoveChartFromDashboard() {
        System.out.println("removeChartFromDashboard");
        DashboardQueryDTO request = null;
        DashboardController instance = new DashboardController();
        boolean expResult = false;
        boolean result = instance.removeChartFromDashboard(request);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of assignChartToChart method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testAssignChartToChart() {
        System.out.println("assignChartToChart");
        DashboardQueryDTO request = null;
        DashboardController instance = new DashboardController();
        String expResult = "";
        String result = instance.assignChartToChart(request);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of loadChartData method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testLoadChartData_NullRequest() {
        try {
            //Arrange
            DashboardQueryDTO request = null;
        DashboardController instance = new DashboardController();
        List<Map<String, Object>> expResult = null;

            //Act
            List<Map<String, Object>> result = instance.loadChartData(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testLoadChartData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLoadChartData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of loadChartData method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testLoadChartData_EmptyRequest() {
        try {
            //Arrange
//            DashboardQueryDTO request = new DashboardQueryDTO();
//            DashboardController instance = new DashboardController();
//
//            //Act
//            List<Map<String, Object>> result = instance.loadChartData(request);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testLoadChartData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLoadChartData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of drillDownChart method, of class DashboardController.
     */
    //@Ignore
    @Test
    public void testDrillDownChart_NullRequest() {
        try {
            //Arrange
            DashboardQueryDTO request = null;
            DashboardController instance = new DashboardController();
            DashboardDrillDownDTO expResult = null;

            //Act
            DashboardDrillDownDTO result = instance.drillDownChart(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDrillDownChart + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDrillDownChart + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of drillDownChart method, of class DashboardController.
     */
    //@Ignore
    @Test
    public void testDrillDownChart_EmptyRequest() {
        try {
            //Arrange
            DashboardQueryDTO request = new DashboardQueryDTO();
            DashboardController instance = new DashboardController();

            //Act
            DashboardDrillDownDTO result = instance.drillDownChart(request);

            //Assert
            assertNotNull(result);
            System.out.println(testDrillDownChart + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDrillDownChart + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getQueryTypes method, of class DashboardController.
     */
    //@Ignore
    @Test
    public void testGetQueryTypes_NullRequest() {
        try {
            //Arrange
            DashboardQueryDTO request = null;
            DashboardController instance = new DashboardController();
            DashboardResponseDTO expResult = null;

            //Act
            DashboardResponseDTO result = instance.getQueryTypes(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetQueryTypes + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetQueryTypes + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getQueryTypes method, of class DashboardController.
     */
    //@Ignore
    @Test
    public void testGetQueryTypes_EmptyRequest() {
        try {
            //Arrange
            DashboardQueryDTO request = new DashboardQueryDTO();
            DashboardController instance = new DashboardController();

            //Act
            DashboardResponseDTO result = instance.getQueryTypes(request);

            //resultValue = result.getMessage();
            //Assert
            assertNotNull(result);
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testGetQueryTypes + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetQueryTypes + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getFieldsForQueryType method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testGetFieldsForQueryType_NullRequest() {
        try {
            //Arrange
            DashboardQueryDTO request = null;
            DashboardController instance = new DashboardController();
            List<QFieldDTO> expResult = null;

            //Act
            List<QFieldDTO> result = instance.getFieldsForQueryType(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetFieldsForQueryType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetFieldsForQueryType + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getFieldsForQueryType method, of class DashboardController.
     */
    @Ignore
    @Test
    public void testGetFieldsForQueryType_EmptyRequest() {
        try {
            //Arrange
//            DashboardQueryDTO request = new DashboardQueryDTO();
//            DashboardController instance = new DashboardController();
//
//            //Act
//            List<QFieldDTO> result = instance.getFieldsForQueryType(request);

            //resultValue = result.getMessage();
            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testGetFieldsForQueryType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetFieldsForQueryType + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getFieldsOperators method, of class DashboardController.
     */
    //@Ignore
    @Test
    public void testGetFieldsOperators() {
        try {
            //Arrange
            DashboardController instance = new DashboardController();

            //Act
            DashboardResponseDTO result = instance.getFieldsOperators();

            //Assert
            assertNotNull(result);
            System.out.println(testGetFieldsOperators + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetFieldsOperators + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierRatingSummary method, of class DashboardController.
     */
    //@Ignore
    @Test
    public void testGetSupplierRatingSummary_NullRequest() throws Exception {
        try {
            //Arrange
            SupplierDashboardRequestDTO request = null;
            DashboardController instance = new DashboardController();
            SupplierDashboardReponseDTO expResult = null;

            //Act
            SupplierDashboardReponseDTO result = instance.getSupplierRatingSummary(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierRatingSummary + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierRatingSummary + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierRatingSummary method, of class DashboardController.
     */
    //@Ignore
    @Test
    public void testGetSupplierRatingSummary_EmptyRequest() throws Exception {
        try {
            //Arrange
            SupplierDashboardRequestDTO request = new SupplierDashboardRequestDTO();
            DashboardController instance = new DashboardController();

            //Act
            SupplierDashboardReponseDTO result = instance.getSupplierRatingSummary(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierRatingSummary + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierRatingSummary + emptyRequest + testFailed + e);
        }
    }

}
