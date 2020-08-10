// LINT_TAG 2D01F4058BE9D7B2C359153668C3E93D4D926E0D7B3224EC631CCA2E857C7E69
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import org.apache.commons.lang.StringUtils;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static java.util.Objects.isNull;

/**
 *
 * @author lgh
 */
public final class StringHelper {
    
    public static final String EMPTY_STRING = "";
    
    public static final String NEWLINE = "\n";
    
    //lgh - 12/9/2015: reimplemented existing Pascal method from uUtilsGlobal. 
    //TODO Reimplement to be simpler and easier to read (less nested if statements).
    public static String IncRevLetter(String aLetter) {
        String tempLetter;
        
        if (isNullorEmpty(aLetter)) {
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
    
    public static boolean areEqual(String one, String two) {
        if ( ( !isNull(one) && !one.equals(two) ) ||
             ( !isNull(two) && !two.equals(one) )
           ) 
        {
            return false;
        }
        return true;
    }
    
    public static String stringListToSQLString(List<String> inList) {
        StringBuilder build = new StringBuilder(2000);
        if ( inList != null ) {
            for ( String item : inList ) {
                // escape single quotes
                String ins = item.replace("'", "''");
                if (build.length() == 0) {
                    build.append("'");
                } else {
                    build.append(", '");
                }
                build.append(ins);
                build.append("'");
            }
        }
        return build.toString();
    }
    
    public static String stringToSQLString(String in) {
        StringBuilder out = new StringBuilder(1024);
        out.append("'");
        out.append(in.replace("'", "''"));
        out.append("'");
        return out.toString();
    }
    
    public static String toInitialCaps(String aValue) {
        return org.apache.commons.lang.WordUtils.capitalizeFully(aValue);
    }
    
    public static String formatAppliesTo(String aModule) {
        return "appliesTo" + StringHelper.toInitialCaps(aModule);
    }
    
    public static String getConcatenatedString(String string1, String string2) {
        StringBuilder resultString = new StringBuilder(25);
        if(string1 != null) {
            resultString.append(string1.trim());
            resultString.append(" ");
        }
        if(string2 != null) {
            resultString.append(string2.trim());
        }
        return (resultString.toString().trim());
    }
    
    public static String getConcatenatedString(List<String> list, String delim) {
        StringBuilder sb = new StringBuilder(128);
        if(list == null || list.isEmpty()) {
            return "";
        }
        for(String item : list) {
            if(StringUtils.isNotEmpty(item)) {
                if(sb.length() > 0) {
                    sb.append(delim);
                }
                sb.append(item);
            }
        }
        return sb.toString();
    }
    
    // true if all alphabetic characters are upper case. 
    // Ignores non-alpha characters for determination
    public static boolean isUpperCase( String str ) {
        for( char c : str.toCharArray() ) {
            if( Character.isLowerCase(c) ) {
                return false;
            }
        }
        return true;
    }
    
    // make property key for menu item
    public static String removeSymbolsAndReplaceSpaceWithUnderScore(String str) {
        if (str == null) {
            throw new IllegalStateException("The Input Parameter cannot be NULL");
        }
        String newString = str.trim();
        List<Character> list = new ArrayList<Character>();

        for (int i = 0; i < str.length(); i++) {
            Character ch = str.charAt(i);
            if (!(Character.isSpaceChar(ch) || Character.isLetter(ch) || Character.isDigit(ch) || '_' == ch)) {
                list.add(ch);
            }
        }

        for (Character ch : list) {
            newString = newString.replace("" + ch, "");
        }

        newString = newString.toUpperCase();
        newString = newString.replace("   ", " ");
        newString = newString.replace("  ", " ");
        newString = newString.replace(' ', '_');

        return newString;
    }
    
    public static boolean stringListHasSubstring(List<String> list, String findStr) {
        if(list == null || StringUtils.isEmpty(findStr)) {
            return false;
        }
        for(String str : list) {
            if(str == null) {
                continue;
            }
            if(str.contains(findStr)) {
                return true;
            }
        }
        return false;
    }
    
    public static String extractEndingNumber(String source) {
        if(source == null || source.length() == 0) {
            return null;
        }
        boolean found = false;
        int idx;
        // find first non-zero number in string
        char[] arr = source.toCharArray();
        for(idx = 0; idx < arr.length; idx++) {
            if(Character.isDigit(arr[idx]) && arr[idx] != '0') {
                found = true;
                break;
            }
        }
        if(found) {
            return source.substring(idx);
        } else {
            return null;
        }
    }
    
    public static boolean isValidInteger(String s) {
      boolean isValidInteger = false;
      if(s != null) {
        try {
           Integer.parseInt(s);
           // s is a valid integer
           isValidInteger = true;
        }
        catch (NumberFormatException ex) {
           // s is not an integer
        }
      }
      return isValidInteger;
    }

    public static String getStringValueFromQueryResult(Object queryResult) {
    return queryResult == null ? null : queryResult.toString();
    }

    public static String getStringValueFromQueryResult(Object queryResult, String replacedStr) {
        return queryResult == null ? replacedStr : (String) queryResult;
    }

    public static String filterHtmlAddBodyHtml(String memoHtml) {
        if (memoHtml == null) {
            return null;
        }
        StringBuilder start = new StringBuilder();
        StringBuilder end = new StringBuilder();
        if(!memoHtml.contains("<html")) {
            start.append("<html>");
        }
        if(!memoHtml.contains("<body")) {
            start.append("<body>");
        }
        if (start.indexOf("<body>") > -1) {
            end.append("</body>");
        }
        if (start.indexOf("<html>") > -1) {
            end.append("</html>");
        }
        start.append(memoHtml).append(end);
        return start.toString();
    }
    
    public static String filterMemoTextForPdf(String memoHtml) {
        if(memoHtml == null) {
            return null;
        }
        if(memoHtml.contains("<body>")) {
            // If the html content contains body/html tags then the html will not be rendered in pdf
            // so only taking the elements inside the body tag
            int start = memoHtml.indexOf("<body>") + 6;
            int end = memoHtml.indexOf("</body>");
            if(end == -1) {
                end = memoHtml.length();
            }
            memoHtml = memoHtml.substring(start, end);
        }
        memoHtml = convertTextSizePxToPt(memoHtml);
        return memoHtml;
    }

    public static String convertTextSizePxToPt(String text) {
        String regex = "font-size\\s*:.*?p";

        Pattern pattern = Pattern.compile(regex);
        Matcher matcher = pattern.matcher(text);
        Map<String, String> map = new HashMap<String, String>();

        while (matcher.find()) {
            String fontSizeStr = matcher.group(); // String that matches the RegEx
            if (text.charAt(matcher.end()) != 'x') { // check and continue, if is it not a pixel value
                continue;
            }
            fontSizeStr = fontSizeStr.concat("x");
            if (map.containsKey(fontSizeStr)) { // If we converted the same pixel value before, no need to do it again
                continue;
            }
            String pxStr = fontSizeStr.substring(10, fontSizeStr.length() - 2).trim(); // Parsing the pixel's numeric value as string from font size String
            Double px = Double.parseDouble(pxStr);
            Double pt = px * 0.75; // Converting the pixel value into point(pt) unit.
            pt = (double) Math.round(pt * 100) / 100;
            String newFontSizeStr = "font-size: " + String.valueOf(pt) + "pt"; // Creating a new font-size element with point(pt) unit.
            map.put(fontSizeStr, newFontSizeStr);
        }

        for (Map.Entry<String, String> entry : map.entrySet()) {
            text = text.replaceAll(entry.getKey(), entry.getValue()); // replacing font-size element pixel value to point(pt) value.
        }

        return text;
    }

    public static List<String> splitEqually(String text, int size) {
        if(text != null) {
            List<String> ret = new ArrayList<>((text.length() + size - 1) / size);

            for (int start = 0; start < text.length(); start += size) {
                ret.add(text.substring(start, Math.min(text.length(), start + size)));
            }
            return ret;
        }
        return new ArrayList<>();
    }

    public static List<String> splitEquallyWithRegex(String text, String regex, int size) {
        List<String> retList = new ArrayList<>();
        if(text != null){
            List<String> subStrings = new ArrayList<>();
            if(StringHelper.isNullorEmpty(regex)) {
                subStrings.add(text);
            } else {
                Collections.addAll(subStrings,text.split(regex));
            }
            for(String subString: subStrings) {
                retList.addAll(StringHelper.splitEqually(subString, size));
            }
        }
        return retList;
    }

    public static String nullSafeTrim(String str) {
        return str == null ? null: str.trim();
    }

}
