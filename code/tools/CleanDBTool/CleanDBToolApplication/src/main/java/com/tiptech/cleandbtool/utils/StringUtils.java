// LINT_TAG AD62A6E6BC8C2344841AFCAC2C131A182E75EB7FB3B9A162A5C774DBE8E6AD41
package com.tiptech.cleandbtool.utils;

public class StringUtils {
    public static String toStringValue(Object obj) {
        return obj == null ? null: String.valueOf(obj);
    }

    public static boolean isNullorEmpty(String str) {
        return str == null || str.length() == 0;
    }
}
