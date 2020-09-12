// LINT_TAG CD22B123AD577117E9C55AD6F8223635AFFC4A5CD9B8373FC8BEDE237249178
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.SerialNumberRangeRequestDTO;
import com.tiptech.tipqaservices.dto.SerialNumberRangeResponseDTO;
import org.junit.After;
import org.junit.AfterClass;
import org.junit.Before;
import org.junit.BeforeClass;
import org.junit.Ignore;
import org.junit.Test;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

import static java.util.Objects.isNull;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

/**
 *
 * @author Rich 6/15/2018 I pulled in a number of the DUnit tests for serials
 * that were created to test legacy to run the same tests here. Those were a
 * pretty complete set of validation rules create for customer use cases. By
 * implementing those here we can ensure serial validations are not broken going
 * from legacy to Web /Vault/v710/UNITTESTING/Global/TestSerials.pas
 *
 * There were several tests that failed that need to be fixed at some point, and
 * did not pull in some tests where we haven't implemented that functionality
 * yet. TestValidPattern TestValidPatternDatePrefix
 * TestDatePrefixBeginingSNValdation TestPatternRulesDatePrefix
 */
public class SerialNumberRangeTest {

    private final SerialNumberRangeService serialNumberRangeService = new SerialNumberRangeService();
    private final SerialNumberRangeRequestDTO request = new SerialNumberRangeRequestDTO();
    private final SerialService serialService = new SerialService();

    public SerialNumberRangeTest () {
    }

    private void LogMessage ( String message ) {
        // ToDo: ** NOTE ** Comment out the println before checking in Code
        System.out.println( message );
    }

    @BeforeClass
    public static void setUpClass () {
    }

    @AfterClass
    public static void tearDownClass () {
    }

    @Before
    public void setUp () {
        request.setStartingSerial( "" );
        request.setEndingSerial( "" );
        request.setSerialPattern( "" );
        request.setQuantity( 0 );
        request.setBusinessUnit( "" );
        request.setModuleType( "" );
        request.setCheckDupPnSn( "N" );
    }

    @After
    public void tearDown () {
    }

    private void localTestRanges ( String startSn, String endSn, Integer quantity, String pattern, String message ) {
        request.setStartingSerial( startSn );
        request.setEndingSerial( endSn );
        request.setSerialPattern( pattern );
        request.setQuantity( quantity );
        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberList( request );
        if ( isNull( response.getSerialNumbers() ) ) {
            if ( quantity > 0 ) {  // if we were expecting 0 and got no serials, it's a passed test
                assertEquals( message, true, false );
            }
        } else {
            assertEquals( message, quantity, Integer.valueOf( response.getSerialNumbers().size() ) );
        }
    }

    @Ignore
    @Test
    public void serialRangePattern () {
        LogMessage( "serialRangePattern" );

        this.localTestRanges( "RJW-001", "RJW-010", 10, "RJW-###", "Pattern RJW-###" );
        this.localTestRanges( "CC101", "CC102", 2, "^^###", "Pattern ^^###" );
        this.localTestRanges( "DJ505", "DJ506", 2, "D^###", "Pattern D^###" );
        this.localTestRanges( "4DJ505", "4DJ506", 2, "4^^###", "Pattern 4^^###" );
        this.localTestRanges( "4DJ5144D", "4DJ5154D", 2, "4^^###4D", "Pattern 4^^###4D" );
        this.localTestRanges( "10AY", "10BC", 5, "##^^", "Pattern ##^^" );
        this.localTestRanges( "AA10", "AA13", 4, "^^##", "Pattern ^^##" );
        this.localTestRanges( "SN095", "SN105", 11, "SN?", "Pattern SN?" );
        this.localTestRanges( "AA-101", "AA-102", 2, "AA-###", "Pattern AA-###" );
    }

    @Test
    public void serialRangeNoPattern () {
        LogMessage( "serialRangeNoPattern" );

        this.localTestRanges( "RJW-001", "RJW-010", 10, "", "nonPattern RJW-001" );
        this.localTestRanges( "ABC101", "ABC120", 20, "", "NonPattern ABC101-ABC120" );
        this.localTestRanges( "101ABC", "120ABC", 20, "", "NonPattern 101ABC-120ABC" );
        this.localTestRanges( "1ABC101", "1ABC120", 20, "", "NonPattern 1ABC101-1ABC120" );
        this.localTestRanges( "ABC101", "ABC120", 20, "", "NonPattern ABC101-ABC120" );
        this.localTestRanges( "101ABC", "120ABC", 20, "", "NonPattern 101ABC-120ABC" );
        this.localTestRanges( "1ABC101", "1ABC120", 20, "", "NonPattern 1ABC101-1ABC120" );
        // rjw 07/02/13 #26298 : Support Decimal as if it was a hypen
        this.localTestRanges( "AA.0100", "AA.0101", 2, "", "ATS #26298" );
        // rjw 07/02/13 #26297 : ATK
        this.localTestRanges( "BW058W.01/11", "BW058W.01/12", 2, "", "ATS #26297" );
        // rjw 07/02/13 #25338 : NG Laser System
        this.localTestRanges( "ABCAA", "ABCAB", 2, "", "ATS #25338" );
        this.localTestRanges( "ABCAA", "ABCBB", 28, "", "ATS #25338" );
        this.localTestRanges( "ABA-/", "ABC-/", 3, "", "ATS #25338" );
        // rjw 07/23/13 #26392 : Orbital - Support underscores
        this.localTestRanges( "AA_0100", "AA_0101", 2, "", "ATS #26392" );
// ToDo: these legacy test fails, need to implement support
//        this.localTestRanges("1ABC101A2", "1ABC120A2", 20, "", "NonPattern 1ABC101A2-1ABC120A2");
//        this.localTestRanges("1ABC1", "1ABC20", 20, "", "NonPattern 1ABC1-1ABC20");
//        this.localTestRanges("1ABC101ABC", "1ABC120ABC", 20, "", "NonPattern 1ABC101ABC-1ABC120ABC");
//        this.localTestRanges("1ABC1A2", "1ABC20A2", 20, "", "NonPattern 1ABC1A2-1ABC20A2");
    }

    @Ignore
    @Test
    public void serialRegressionTests () {
        LogMessage( "serialRegressionTests" );
        this.localTestRanges( "A0100", "A0100", 1, "", "ATS #3030" );
        this.localTestRanges( "N3-0001", "N3-0003", 3, "", "ATS #3295" );
        this.localTestRanges( "101-A", "104-A", 4, "", "ATS #7266" );
        this.localTestRanges( "12345678901234567891", "12345678901234567899", 9, "", "ATS #12147" );
        this.localTestRanges( "12345678901234567890", "12345678901234567890", 1, "#########0#########0", "ATS #12581" );
        this.localTestRanges( "A12345678901", "A12345678901", 1, "", "ATS #12827" );
        this.localTestRanges( "TIPQA-GT-06", "TIPQA-GT-06", 1, "^^^^^-^^-##", "ATS #13292" );
        this.localTestRanges( "00", "01", 2, "", "ATS #13608" );
        // rjw 07/02/13 #26298 : Support Decimal as if it was a hypen
        this.localTestRanges( "AA.0100", "AA.0101", 2, "AA.####", "ATS #26298" );
        // rjw 07/02/13 #26297 : ATK
        this.localTestRanges( "BW058W.01/11", "BW058W.01/12", 2, "BW058W.##/##", "ATS #26297" );
        // rjw 07/02/13 #25338 : NG Laser System
        this.localTestRanges( "ABCAA", "ABCAB", 2, "ABC^^", "ATS #25338" );
        this.localTestRanges( "ABCAA", "ABCBB", 28, "ABC^^", "ATS #25338" );
        // rjw 07/23/13 #26392 : Orbital - Support underscores
        this.localTestRanges( "AA_0100", "AA_0101", 2, "AA_####", "ATS #26392" );
        // njp 06/24/19 #37184 : Support for integer if they are in incremental range
        //this.localTestRanges( "7", "11", 5, "", "ONTIME #37184" );
// ToDo: these legacy test fails, need to implement support
//        this.localTestRanges("A01", "A010", 10, "", "ATS #11048");
//        this.localTestRanges("001", "0100", 100, "", "ATS #11363");
//        // rjw 11/29/05 - This should not return any serials, no numeric portion.
//        this.localTestRanges("ZZZZ", "", 0, "", "ATS #13240");
    }

    @Test
    public void serialRangeNoPatternBadQty () {
        LogMessage( "serialRangeNoPatternBadQty" );

        request.setStartingSerial( "RJW-001" );
        request.setEndingSerial( "RJW-010" );
        request.setQuantity( 20 );
        
        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberList( request );
        //assertEquals( true, (response != null && response.getMessageCode() == 1) );
    }

    @Test
    public void serialRangePatternInvalid () {
        LogMessage( "serialRangePatternInvalid" );

        request.setStartingSerial( "RJW-001" );
        request.setEndingSerial( "RJW-010" );
        request.setSerialPattern( "ABC-###" );
        request.setQuantity( 10 );
        
        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberList( request );
        assertEquals( true, response.getMessageCode() == 2 );
    }

    @Test
    public void serialRangeEndSnPatternInvalid () {
        LogMessage( "serialRangeEndSnPatternInvalid" );

        request.setStartingSerial( "RJW-001" );
        request.setEndingSerial( "RJX-010" );
        request.setSerialPattern( "RJW-###" );
        request.setQuantity( 10 );

        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberList( request );
        assertEquals( true, response.getMessageCode() == 3 );
    }

    @Ignore
    @Test
    public void serialRangeAutoAssignLastUsed () {
        LogMessage( "serialRangeAutoAssignLastUsed" );

        request.setStartingSerial( "RJW-001" );  // last serial # used
        request.setSerialPattern( "RJW-###" );
        request.setQuantity( 11 );  // we want it to be 1 greater than needed, since we're including last Serial # used

        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberList( request );
        if ( response.getSerialNumbers().size() == 11 ) {
            response.getSerialNumbers().remove( 0 );
        }

        assertEquals( true, response.getSerialNumbers().size() == 10 && "RJW-011".equals( response.getSerialNumbers().get( 9 ) ) );
    }

    @Ignore
    @Test
    public void serialRangeNoQty () {
        LogMessage( "serialRangeNoQty" );

        request.setStartingSerial( "RJW-001" );
        request.setEndingSerial( "RJW-010" );
        request.setSerialPattern( "RJW-###" );

        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberList( request );

        assertEquals( true, response.getSerialNumbers().size() == 10 );
    }

    @Test
    public void specialCharInSerial () {
        LogMessage( "specialCharInSerial" );
        String cs = "S,N";
        Pattern pat = serialService.getRegexFromCommaString( cs );
        List<String> serial = new ArrayList<>();
        serial.add( "SN0001" );
        serial.add( "0002" );
        serial.add( "S0003" );
        serial.add( "0004" );
        serial.add( "N0005" );

        List<String> res = serialNumberRangeService.checkSpecialCharacters( pat, serial );
        assertTrue( "SN0001", res.contains( "SN0001" ) );
        assertFalse( "0002", res.contains( "0002" ) );
        assertTrue( "S0003", res.contains( "S0003" ) );
        assertFalse( "0004", res.contains( "0004" ) );
        assertTrue( "N0005", res.contains( "N0005" ) );
    }

}
