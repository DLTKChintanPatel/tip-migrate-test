// LINT_TAG AF7CA46FF3118733BBDC96D669EEECA1142BB10E448575F1F35F5CFE98E1EAE6
package com.tiptech.cleandbtool.utils;

public class StringUtils {
    public static String toStringValue(Object obj) {
        return obj == null ? null: String.valueOf(obj);
    }

    public static boolean isNullorEmpty(String str) {
        return str == null || str.length() == 0;
    }
}
