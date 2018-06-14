package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.service.SerialNumberRangeService;
import com.tiptech.tipqaservices.dto.SerialNumberRangeRequestDTO;
import com.tiptech.tipqaservices.dto.SerialNumberRangeResponseDTO;
import org.junit.After;
import org.junit.AfterClass;
import org.junit.Before;
import org.junit.BeforeClass;
import org.junit.Test;
import static org.junit.Assert.*;

/**
 *
 * @author rjw 
 *   We should consider reviewing the DUnit tests for serials that were created
 *   to test legacy, and including same tests here.  Those were a pretty complete
 *   set of validation rules create for customer use cases. By implementing those 
 *   here we can ensure serial validations are not broken going from legacy to Web
 *   /Vault/v710/UNITTESTING/Global/TestSerials*
 */

public class SerialNumberRangeTest {
    private final SerialNumberRangeService serialNumberRangeService = new SerialNumberRangeService();
    private final SerialNumberRangeRequestDTO request = new SerialNumberRangeRequestDTO();
    
    public SerialNumberRangeTest() {
    }
    
    private void LogMessage(String message) {
        // ToDo: ** NOTE ** Comment out the println before checking in Code
        System.out.println(message);
    }
    
    @BeforeClass
    public static void setUpClass() {
    }
    
    @AfterClass
    public static void tearDownClass() {
    }
    
    @Before
    public void setUp() {
//        LogMessage("SerialNumberRangeTest setUp");
        request.setStartingSerial("");
        request.setEndingSerial("");
        request.setSerialPattern("");
        request.setQuantity(0);
        request.setBusinessUnit("");
        request.setModuleType("");
        request.setCheckDupPnSn("N");        
    }
    
    @After
    public void tearDown() {
    }

    @Test
    public void serialRangeNoPattern() {
        LogMessage("serialRangeNoPattern");
        
        request.setStartingSerial("RJW-001");
        request.setEndingSerial("RJW-010");
        request.setQuantity(10);
        
        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberRange(request);
        assertEquals(10, response.getSerialNumbers().size());        
    }

    @Test
    public void serialRangeNoPatternBadQty() {
        LogMessage("serialRangeNoPatternBadQty");
        
        request.setStartingSerial("RJW-001");
        request.setEndingSerial("RJW-010");
        request.setQuantity(20);
        
        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberRange(request);
//        LogMessage(response.getMessage());
        assertEquals(true, response.getMessageCode() == 1);
    }
    
    @Test
    public void serialRangePattern() {
        LogMessage("serialRangePattern");

        request.setStartingSerial("RJW-001");
        request.setEndingSerial("RJW-010");
        request.setSerialPattern("RJW-###");
        request.setQuantity(10);
        
        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberRange(request);
        assertEquals(10, response.getSerialNumbers().size());        
    }

    @Test
    public void serialRangeEndSnPatternInvalid() {
        LogMessage("serialRangeEndSnPatternInvalid");

        request.setStartingSerial("RJW-001");
        request.setEndingSerial("RJX-010");
        request.setSerialPattern("RJW-###");
        request.setQuantity(10);
        
        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberRange(request);
//        LogMessage(response.getMessage());
        assertEquals(true, response.getMessageCode() == 3);
    }
    
    @Test
    public void serialRangePatternInvalid() {
        LogMessage("serialRangePatternInvalid");

        request.setStartingSerial("RJW-001");
        request.setEndingSerial("RJW-010");
        request.setSerialPattern("ABC-###");
        request.setQuantity(10);
        
        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberRange(request);
//        LogMessage(response.getMessage());
        assertEquals(true, response.getMessageCode() == 2);
    }

    @Test
    public void serialRangeAutoAssignLastUsed() {
        LogMessage("serialRangeAutoAssignLastUsed");

        request.setStartingSerial("RJW-001");  // last serial # used
//        request.setEndingSerial("RJW-010");
        request.setSerialPattern("RJW-###");
        request.setQuantity(11);  // we want it to be 1 greater than needed, since we're including last Serial # used
        
        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberRange(request);
        if (response.getSerialNumbers().size() == 11) {
            response.getSerialNumbers().remove(0);
        }
        
//        LogMessage(response.getSerialNumbers().toString());
        assertEquals(true, response.getSerialNumbers().size() == 10 && "RJW-011".equals(response.getSerialNumbers().get(9)));
    }
    
}
