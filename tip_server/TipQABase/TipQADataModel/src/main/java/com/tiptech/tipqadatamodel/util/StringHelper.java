/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import org.apache.commons.lang.StringUtils;

/**
 *
 * @author lgh
 */
public final class StringHelper {
    
    public static final String EMPTY_STRING = "";
    
    //lgh - 12/9/2015: reimplemented existing Pascal method from uUtilsGlobal. 
    //TODO Reimplement to be simpler and easier to read (less nested if statements).
    public static String IncRevLetter(String aLetter) {
        String tempLetter;
        
        if (aLetter.equals("")) {
            tempLetter = "A";
        } else {
            tempLetter = aLetter.toUpperCase();
            
            if (tempLetter.length() > 2) {
                tempLetter = tempLetter.substring(0, 1);
            }
            
            if (aLetter.length() < 2) { //dealing with one character
                char c1 = tempLetter.charAt(0);
                if (c1 < 'Z') {
                    tempLetter = "" + (char) (c1 + 1);
                } else {
                    tempLetter = "AA";
                }
            } else {
                char c1 = tempLetter.charAt(0);
                char c2 = tempLetter.charAt(1);
                
                if (c2 < 'Z') {
                    tempLetter = "" + c1;
                    tempLetter = tempLetter + (char) (c2 + 1);
                } else if (c1 < 'Z') {
                    tempLetter = "" + (char) (c1 + 1);
                    tempLetter = tempLetter + "A";
                } else {
                    tempLetter = "  "; //if this is returned, it must be dealt with at the caller because no more identifiers are allowed
                }
            }
        }
        
        return tempLetter;
    }
    
    public static String booleanToSimpleString(boolean aValue) {
        return Boolean.toString(aValue).substring(0, 1).toUpperCase();
    }
    
    public static boolean simpleStringToBoolean(String aValue) {
        return "T".equalsIgnoreCase(aValue);
    }
    
    public static boolean isNullorEmpty(String aValue) {
        return StringUtils.isEmpty(aValue);
    }

    public static String denull(String s) {
        if (s == null) {
            return "";
        } else {
            return s;
        }
    }
    
    public static String dupl(String s, int cnt) {
        StringBuilder sb = new StringBuilder(s.length() * cnt);
        for (int i = 0; i < cnt; i++) {
            sb.append(s);
        }
        return sb.toString();
    }
    
    public static String getConcatenatedString(String string1, String string2) {
        StringBuilder resultString = new StringBuilder(25);
        if(string1 != null) {
            resultString.append(string1);
            resultString.append(" ");
        }
        if(string2 != null) {
            resultString.append(string2);
        }
        return (resultString.toString().trim());
    }
}
