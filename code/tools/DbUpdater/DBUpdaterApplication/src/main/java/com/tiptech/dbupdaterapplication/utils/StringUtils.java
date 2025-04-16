// LINT_TAG 39C06FE0D7853C35B2FFEFC4449AD85DB750C850DC517219AEC0027EB7A4B48E
package com.tiptech.dbupdaterapplication.utils;

public class StringUtils {
    public static String toStringValue(Object obj) {
        return obj == null ? null: String.valueOf(obj);
    }

    public static boolean isNullOrEmpty(String aValue) {
        return org.apache.commons.lang3.StringUtils.isEmpty(aValue);
    }
}
