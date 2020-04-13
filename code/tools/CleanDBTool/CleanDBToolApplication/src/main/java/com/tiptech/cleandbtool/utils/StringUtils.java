// LINT_TAG C6506A30D182339162024AC9BA63DF5727A31A4D0EC7524D881BA1BA97E5825F
package com.tiptech.cleandbtool.utils;

public class StringUtils {
    public static String toStringValue(Object obj) {
        return obj == null ? null: String.valueOf(obj);
    }

    public static boolean isNullorEmpty(String str) {
        return str == null || str.length() == 0;
    }
}
