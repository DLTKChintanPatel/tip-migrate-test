/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.UidDTO;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;
import org.junit.Test;

/**
 *
 * @author Paul
 */
public class SerialServiceTest {

    private final SerialService serialService = new SerialService();

    public SerialServiceTest () {
    }

    private void LogMessage ( String message ) {
        // ToDo: ** NOTE ** Comment out the println before checking in Code
        System.out.println( message );
    }

    @Test
    public void getRegexFromCommaStringTest () {

        String cs = "#,(,)";

        Pattern pat = serialService.getRegexFromCommaString( cs );

        String sn = "Why is the cat #blue?";
        Matcher m = pat.matcher( sn );
        assertTrue( sn, m.find() );

        String sn1 = "Why is the cat blue?";
        Matcher m1 = pat.matcher( sn1 );
        assertFalse( sn1, m1.find() );

        String sn2 = "Wise (why is) the cat clueless?";
        Matcher m2 = pat.matcher( sn2 );
        assertTrue( sn2, m2.find() );
    }

    @Test
    public void buildUidTest () {
        
        UidDTO res;

        String agencyCode1 = "D";
        String agencyCode2 = "LD";
        String agencyCode3 = "UN";
        String agencyCode4 = "N";

        String entId = "36452";
        String partNum = "TK-457";
        String serialNum = "QT08465";
        String GS = "~d029";  // "\035"
        String RS = "~d030";  // "\036"
        String EOT = "~d004"; // "\004"

        String store1 = "[)>0617V" + entId + "1P" + partNum + "S" + serialNum;
        String store2 = "[)>067L" + entId + "1P" + partNum + "S" + serialNum;
        String store3 = "[)>0612V" + entId + "1P" + partNum + "S" + serialNum;
        String raw1 = "[)>" + RS + "06" + GS + "17V" + entId + GS + "1P" + partNum + GS + "S" + serialNum + RS + EOT;
        String raw2 = "[)>" + RS + "06" + GS + "7L" + entId + GS + "1P" + partNum + GS + "S" + serialNum + RS + EOT;
        String raw3 = "[)>" + RS + "06" + GS + "12V" + entId + GS + "1P" + partNum + GS + "S" + serialNum + RS + EOT;
        String con1 = agencyCode1 + entId + partNum + serialNum;
        String con2 = agencyCode2 + entId + partNum + serialNum;
        String con3 = agencyCode3 + entId + partNum + serialNum;

        res = serialService.buildUid( agencyCode1, entId, partNum, serialNum );
        assertEquals( "agencyCode1", store1, res.getStoredUid() );
        assertEquals( "agencyCode1", raw1, res.getRawUid() );
        assertEquals( "agencyCode1", con1, res.getConcatenatedUid() );
        
        res = serialService.buildUid( agencyCode2, entId, partNum, serialNum );
        assertEquals( "agencyCode2", store2, res.getStoredUid() );
        assertEquals( "agencyCode2", raw2, res.getRawUid() );
        assertEquals( "agencyCode2", con2, res.getConcatenatedUid() );
        
        res = serialService.buildUid( agencyCode3, entId, partNum, serialNum );
        assertEquals( "agencyCode3", store3, res.getStoredUid() );
        assertEquals( "agencyCode3", raw3, res.getRawUid() );
        assertEquals( "agencyCode3", con3, res.getConcatenatedUid() );
        
        res = serialService.buildUid( agencyCode4, entId, partNum, serialNum );
        assertNull( "agencyCode4", res.getStoredUid() );
        assertNull( "agencyCode4", res.getRawUid() );
        assertNull( "agencyCode4", res.getConcatenatedUid() );
    }
    
    @Test
    public void deconstructUidTest () {
        
        String entId = "36452";
        String partNum = "TK-457";
        String serialNum = "QT08465";
        String GS = "~d029";  // "\035"
        String RS = "~d030";  // "\036"
        String EOT = "~d004"; // "\004"
        
        String agencyCode1 = "D";
        String agencyCode2 = "LD";
        String agencyCode3 = "UN";
        
        String store1 = "[)>0617V" + entId + "1P" + partNum + "S" + serialNum;
        String store2 = "[)>067L" + entId + "1P" + partNum + "S" + serialNum;
        String store3 = "[)>0612V" + entId + "1P" + partNum + "S" + serialNum;
        String raw1 = "[)>" + RS + "06" + GS + "17V" + entId + GS + "1P" + partNum + GS + "S" + serialNum + RS + EOT;
        String raw2 = "[)>067L" + entId + GS + "1P" + partNum + GS + "S" + serialNum + RS + EOT;
        String raw3 = "[)>" + RS + "06" + GS + "12V" + entId + GS + "1P" + partNum + GS + "S" + serialNum + RS + EOT;
        String con1 = agencyCode1 + entId + partNum + serialNum;
        String con2 = agencyCode2 + entId + partNum + serialNum;
        String con3 = "[)>06" + agencyCode3 + entId + partNum + serialNum;
        
        UidDTO req;
        Map<String,String> res;
        
        req = new UidDTO();
        req.setStoredUid( store1 );
        req.setRawUid( raw1 );
        req.setConcatenatedUid( con1 );
        
        res = serialService.deconstructUid( req );
        LogMessage("enterpriseId:" + entId + ":");
        LogMessage("enterpriseId:" + res.get( "enterpriseId" ) + ":");
        assertEquals( "agencyCode1", agencyCode1, res.get( "agencyCode" ) );
        assertEquals( "agencyCode1", entId, res.get( "enterpriseId" ) );
        assertEquals( "agencyCode1", partNum, res.get( "partNumber" ) );
        assertEquals( "agencyCode1", serialNum, res.get( "serialNumber" ) );
        
        req = new UidDTO();
        req.setStoredUid( store2 );
        req.setRawUid( raw2 );
        req.setConcatenatedUid( con2 );
        
        res = serialService.deconstructUid( req );
        assertEquals( "agencyCode2", res.get( "agencyCode" ), agencyCode2 );
        assertEquals( "agencyCode2", res.get( "enterpriseId" ), entId );
        assertEquals( "agencyCode2", res.get( "partNumber" ), partNum );
        assertEquals( "agencyCode2", res.get( "serialNumber" ), serialNum );
        
        req = new UidDTO();
        req.setStoredUid( store3 );
        req.setRawUid( raw3 );
        req.setConcatenatedUid( con3 );
        
        res = serialService.deconstructUid( req );
        assertEquals( "agencyCode3", res.get( "agencyCode" ), agencyCode3 );
        assertEquals( "agencyCode3", res.get( "enterpriseId" ), entId );
        assertEquals( "agencyCode3", res.get( "partNumber" ), partNum );
        assertEquals( "agencyCode3", res.get( "serialNumber" ), serialNum );
    }

}
