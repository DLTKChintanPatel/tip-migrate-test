package com.tiptech.tipqadatamodel.util;

public class StringTrimmingHelper {
    public static void main(String[] args) {
        if (args.length == 1) {
            String originalString = args[0];
            String trimmedString = originalString != null ? originalString.trim(): "";
            System.out.println(trimmedString);
        } else {
            System.out.println("Exactly one argument is required: <original-string>");
        }
    }
}
