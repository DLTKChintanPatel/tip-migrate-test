package com.tiptech.sqlviewutility.utils;

public class StringUtils {
    public static String toStringValue(Object obj) {
        return obj == null ? null : String.valueOf(obj);
    }

    public static boolean isNullorEmpty(String str) {
        return str == null || str.length() == 0;
    }
}
