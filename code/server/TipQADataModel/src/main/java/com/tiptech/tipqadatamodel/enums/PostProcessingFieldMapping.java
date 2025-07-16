package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;

/**
 * Enum for post-processing field mappings with union aliases
 */
public enum PostProcessingFieldMapping {
    CUSTOMER("SHAND_GTAT_CUSTOMER", "CUSTOMER_NAME"),
    AUTH_DATE("SHAND_GTAT_AUTH_DATE", "CONTRACT_AUTH_DATE"),
    AUTH_DOC("SHAND_GTAT_AUTH_DOC", "CONTRACT_AUTH_DOC"),
    CNTRCT_POSTED("SHAND_GTAT_CNTRCT_POSTED", "CONTRACT_DATE"),
    DUE_DATE("SHAND_GTAT_DUE_DATE", "DUE_DATE"),
    WORK_ORDER("SHAND_GTAT_WORK_ORDER", "WORK_ORDER"),
    PROJECT("SHAND_GTAT_PROJECT", "PROJECT"),
    FACTORY_CODE("SHAND_GTAT_FACTORY_CODE", "FACTORY_CODE"),
    WORK_CENTER("SHAND_GTAT_WORK_CENTER", "WORK_CENTER"),
    PROGRAM_CODE("SHAND_GTAT_PROGRAM_CODE", "PROGRAM_CODE"),
    SUPPLIER("SHAND_GTAT_SUPPLIER", "V_NUMBER"),
    PO_NUMBER("SHAND_GTAT_PO_NUMBER", "PO_NUMBER"),
    PO_LINE_NUMBER("SHAND_GTAT_PO_LINE_NUMBER", "LINE_NUMBER"),
    PO_RELEASE_NUM("SHAND_GTAT_PO_RELEASE_NUM", "RELEASE_NUM"),
    OWNING_CONTRACT("SHAND_GTAT_OWNING_CONTRACT", "OWNING_CONTRACT"),
    RECEIVING_DOCUMENT("SHAND_GTAT_RECEIVING_DOCUMENT", "RECEIVING_DOCUMENT"),
    CONTRACT("SHAND_GTAT_CONTRACT", "CONTRACT");
    
    private final String fieldIdentifier;
    private final String unionAlias;
    
    PostProcessingFieldMapping(String fieldIdentifier, String unionAlias) {
        this.fieldIdentifier = fieldIdentifier;
        this.unionAlias = unionAlias;
    }
    
    public String getFieldIdentifier() {
        return fieldIdentifier;
    }
    
    public String getUnionAlias() {
        return unionAlias;
    }
    
    public static PostProcessingFieldMapping fromFieldIdentifier(String fieldIdentifier) {
        return Arrays.stream(values())
                .filter(mapping -> mapping.getFieldIdentifier().equals(fieldIdentifier))
                .findFirst()
                .orElse(null);
    }
}