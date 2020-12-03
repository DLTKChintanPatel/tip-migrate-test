package com.tiptech.dbupdaterapplication.entities;

import java.util.Arrays;
import java.util.List;

public class IgnoreColumnsToCompareWithHibernate {
    public static List<String> columnList = Arrays.asList(
            "RI_SETUP:CUSTOM2_LOCK",
            "RI_SETUP:CUSTOM3_LOCK",
            "RI_SETUP:CUSTOM1_LOCK",
            "RI_SETUP:CUSTOM2_LABEL",
            "RI_SETUP:CUSTOM3_LABEL",
            "RI_SETUP:CUSTOM1_LABEL",
            "RI_TRANSACT:CUSTOM1",
            "RI_TRANSACT:CUSTOM2",
            "RI_TRANSACT:CUSTOM3",
            "STG_RECEIVER:CUSTOM3",
            "STG_RECEIVER:CUSTOM1",
            "STG_RECEIVER:CUSTOM2",
            "STG_SERIAL_NUM:CUSTOM2",
            "STG_SERIAL_NUM:CUSTOM1",
            "STG_SERIAL_NUM:CUSTOM3"
    );
}