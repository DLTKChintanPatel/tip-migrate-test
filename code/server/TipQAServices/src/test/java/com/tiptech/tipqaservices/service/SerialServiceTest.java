/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import java.util.regex.Matcher;
import java.util.regex.Pattern;
import static org.junit.Assert.assertFalse;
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

}
