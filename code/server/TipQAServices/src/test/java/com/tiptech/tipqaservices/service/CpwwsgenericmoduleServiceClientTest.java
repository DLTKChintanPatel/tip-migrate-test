package com.tiptech.tipqaservices.service;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.lang.reflect.Method;
import java.math.BigDecimal;
import java.util.Date;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Unit tests for CpwwsgenericmoduleServiceClient covering all conditional paths
 * of the processXMLStringForDocumentOfMaterialTransactionInsert method.
 * 
 * This test class focuses on testing the core functionality related to PBI-1986529
 * which involves TCM Interface line number processing.
 */
@DisplayName("CpwwsgenericmoduleServiceClient processXMLStringForDocumentOfMaterialTransactionInsert Tests")
class CpwwsgenericmoduleServiceClientTest extends BaseServiceTest {

    private CpwwsgenericmoduleServiceClient serviceClient;
    private Method privateMethod;

    void setUp() throws Exception {
        serviceClient = new CpwwsgenericmoduleServiceClient();
        privateMethod = CpwwsgenericmoduleServiceClient.class.getDeclaredMethod(
            "processXMLStringForDocumentOfMaterialTransactionInsert", 
            GHostTrans.class, GHostTransDisp.class, Date.class);
        privateMethod.setAccessible(true);
    }

    @Test
    @DisplayName("Should generate XML without MMMSRLT section when gHostTransDisp is null")
    void shouldGenerateXMLWithoutMMMSRLTWhenGHostTransDispIsNull() throws Exception {
        setUp();
        GHostTrans materialRecord = createBasicMaterialTransactionRecord();
        Date currentDate = new Date();

        String result = (String) privateMethod.invoke(serviceClient, materialRecord, null, currentDate);

        assertTrue(result.contains("<PCMMOISS_INVTTRN_HDR tranType=\"INSERT\">"));
        assertTrue(result.contains("<RQMT_LN_KEY>12345</RQMT_LN_KEY>"));
        assertFalse(result.contains("<MMMSRLT tranType='INSERT'>"));
        assertTrue(result.contains("</PCMMOISS_INVTTRNLN_CTW>"));
    }

    @Test
    @DisplayName("Should generate XML without MMMSRLT when both lotCode and serialNum are null")
    void shouldGenerateXMLWithoutMMMSRLTWhenBothLotCodeAndSerialNumAreNull() throws Exception {
        setUp();
        GHostTrans materialRecord = createBasicMaterialTransactionRecord();
        GHostTransDisp gHostTransDisp = new GHostTransDisp();
        gHostTransDisp.setLotCode(null);
        gHostTransDisp.setSerialNum(null);
        gHostTransDisp.setQuantity(BigDecimal.valueOf(10));
        Date currentDate = new Date();

        String result = (String) privateMethod.invoke(serviceClient, materialRecord, gHostTransDisp, currentDate);

        assertFalse(result.contains("<MMMSRLT tranType='INSERT'>"));
    }

    @Test
    @DisplayName("Should generate XML without MMMSRLT when both lotCode and serialNum are empty")
    void shouldGenerateXMLWithoutMMMSRLTWhenBothLotCodeAndSerialNumAreEmpty() throws Exception {
        setUp();
        GHostTrans materialRecord = createBasicMaterialTransactionRecord();
        GHostTransDisp gHostTransDisp = new GHostTransDisp();
        gHostTransDisp.setLotCode("");
        gHostTransDisp.setSerialNum("");
        gHostTransDisp.setQuantity(BigDecimal.valueOf(10));
        Date currentDate = new Date();

        String result = (String) privateMethod.invoke(serviceClient, materialRecord, gHostTransDisp, currentDate);

        assertFalse(result.contains("<MMMSRLT tranType='INSERT'>"));
    }

    @Test
    @DisplayName("Should generate XML with MMMSRLT when lotCode is present")
    void shouldGenerateXMLWithMMMSRLTWhenLotCodeIsPresent() throws Exception {
        setUp();
        GHostTrans materialRecord = createBasicMaterialTransactionRecord();
        GHostTransDisp gHostTransDisp = new GHostTransDisp();
        gHostTransDisp.setLotCode("LOT001");
        gHostTransDisp.setSerialNum(null);
        gHostTransDisp.setQuantity(BigDecimal.valueOf(10));
        Date currentDate = new Date();

        String result = (String) privateMethod.invoke(serviceClient, materialRecord, gHostTransDisp, currentDate);

        assertTrue(result.contains("<MMMSRLT tranType='INSERT'>"));
        assertTrue(result.contains("<LOT_ID>LOT001</LOT_ID>"));
        assertTrue(result.contains("<LOT_ID_TO>LOT001</LOT_ID_TO>"));
        assertTrue(result.contains("<SERIAL_ID></SERIAL_ID>"));
        assertTrue(result.contains("<MMMSRLT_TRN_QTY>-10</MMMSRLT_TRN_QTY>"));
    }

    @Test
    @DisplayName("Should generate XML with MMMSRLT when serialNum is present")
    void shouldGenerateXMLWithMMMSRLTWhenSerialNumIsPresent() throws Exception {
        setUp();
        GHostTrans materialRecord = createBasicMaterialTransactionRecord();
        GHostTransDisp gHostTransDisp = new GHostTransDisp();
        gHostTransDisp.setLotCode(null);
        gHostTransDisp.setSerialNum("SN123456");
        gHostTransDisp.setQuantity(BigDecimal.valueOf(5));
        Date currentDate = new Date();

        String result = (String) privateMethod.invoke(serviceClient, materialRecord, gHostTransDisp, currentDate);

        assertTrue(result.contains("<MMMSRLT tranType='INSERT'>"));
        assertTrue(result.contains("<SERIAL_ID>SN123456</SERIAL_ID>"));
        assertTrue(result.contains("<SERIAL_ID_TO>SN123456</SERIAL_ID_TO>"));
        assertTrue(result.contains("<LOT_ID></LOT_ID>"));
        assertTrue(result.contains("<MMMSRLT_TRN_QTY>-5</MMMSRLT_TRN_QTY>"));
    }

    @Test
    @DisplayName("Should generate XML with MMMSRLT when both lotCode and serialNum are present")
    void shouldGenerateXMLWithMMMSRLTWhenBothLotCodeAndSerialNumArePresent() throws Exception {
        setUp();
        GHostTrans materialRecord = createBasicMaterialTransactionRecord();
        GHostTransDisp gHostTransDisp = new GHostTransDisp();
        gHostTransDisp.setLotCode("LOT001");
        gHostTransDisp.setSerialNum("SN123456");
        gHostTransDisp.setQuantity(BigDecimal.valueOf(15));
        Date currentDate = new Date();

        String result = (String) privateMethod.invoke(serviceClient, materialRecord, gHostTransDisp, currentDate);

        assertTrue(result.contains("<MMMSRLT tranType='INSERT'>"));
        assertTrue(result.contains("<LOT_ID>LOT001</LOT_ID>"));
        assertTrue(result.contains("<LOT_ID_TO>LOT001</LOT_ID_TO>"));
        assertTrue(result.contains("<SERIAL_ID>SN123456</SERIAL_ID>"));
        assertTrue(result.contains("<SERIAL_ID_TO>SN123456</SERIAL_ID_TO>"));
        assertTrue(result.contains("<MMMSRLT_TRN_QTY>-15</MMMSRLT_TRN_QTY>"));
    }

    @Test
    @DisplayName("Should handle null locatorId by using empty string")
    void shouldHandleNullLocatorIdByUsingEmptyString() throws Exception {
        setUp();
        GHostTrans materialRecord = createBasicMaterialTransactionRecord();
        materialRecord.setLocatorId(null);
        Date currentDate = new Date();

        String result = (String) privateMethod.invoke(serviceClient, materialRecord, null, currentDate);

        assertTrue(result.contains("<INVT_LOC_ID_FR></INVT_LOC_ID_FR>"));
    }

    @Test
    @DisplayName("Should handle non-null locatorId by converting to string")
    void shouldHandleNonNullLocatorIdByConvertingToString() throws Exception {
        setUp();
        GHostTrans materialRecord = createBasicMaterialTransactionRecord();
        materialRecord.setLocatorId("999");
        Date currentDate = new Date();

        String result = (String) privateMethod.invoke(serviceClient, materialRecord, null, currentDate);

        assertTrue(result.contains("<INVT_LOC_ID_FR>999</INVT_LOC_ID_FR>"));
    }

    @Test
    @DisplayName("Should handle null partRevision by using empty string")
    void shouldHandleNullPartRevisionByUsingEmptyString() throws Exception {
        setUp();
        GHostTrans materialRecord = createBasicMaterialTransactionRecord();
        materialRecord.setPartRevision(null);
        Date currentDate = new Date();

        String result = (String) privateMethod.invoke(serviceClient, materialRecord, null, currentDate);

        assertTrue(result.contains("<ITEM_RVSN_ID></ITEM_RVSN_ID>"));
    }

    @Test
    @DisplayName("Should handle non-null partRevision")
    void shouldHandleNonNullPartRevision() throws Exception {
        setUp();
        GHostTrans materialRecord = createBasicMaterialTransactionRecord();
        materialRecord.setPartRevision("REV-B");
        Date currentDate = new Date();

        String result = (String) privateMethod.invoke(serviceClient, materialRecord, null, currentDate);

        assertTrue(result.contains("<ITEM_RVSN_ID>REV-B</ITEM_RVSN_ID>"));
    }

    @Test
    @DisplayName("Should handle null lineNumber by using default value 0 (PBI-1986529)")
    void shouldHandleNullLineNumberByUsingDefaultValue() throws Exception {
        setUp();
        GHostTrans materialRecord = createBasicMaterialTransactionRecord();
        materialRecord.setLineNumber(null);
        Date currentDate = new Date();

        String result = (String) privateMethod.invoke(serviceClient, materialRecord, null, currentDate);

        assertTrue(result.contains("<RQMT_LN_KEY>0</RQMT_LN_KEY>"));
    }

    @Test
    @DisplayName("Should handle non-null lineNumber value (PBI-1986529 TCM Interface)")
    void shouldHandleNonNullLineNumberValue() throws Exception {
        setUp();
        GHostTrans materialRecord = createBasicMaterialTransactionRecord();
        materialRecord.setLineNumber(12345L);
        Date currentDate = new Date();

        String result = (String) privateMethod.invoke(serviceClient, materialRecord, null, currentDate);

        assertTrue(result.contains("<RQMT_LN_KEY>12345</RQMT_LN_KEY>"));
    }

    private GHostTrans createBasicMaterialTransactionRecord() {
        GHostTrans record = new GHostTrans();
        record.setPersonnelId("EMP001");
        record.setQaOrderNumber("WO12345");
        record.setWarehouse("WH01");
        record.setInvAbbrev("INV");
        record.setLocatorId("100");
        record.setPartNumber("PART001");
        record.setPartRevision("REV-A");
        record.setQtyAccepted(BigDecimal.valueOf(20));
        record.setLineNumber(12345L);
        return record;
    }
}