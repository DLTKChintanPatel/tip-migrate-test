// LINT_TAG 68540693B057F0FBEE17C0A70CC87BC9352E9CD0B646C9A069F46367B455ADA0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.enums;

/**
 *
 * @author Paul
 */
public enum ModuleMask {
    AC  (0x400, "ACCESS_CONTROL"),
    AM  (0x800, "AUDIT_MANAGEMENT"),
    CA  (0x1000, "CORRECTIVE_ACTION"),
    CH  (0x2000, "COMPLAINT_HANDLING"),
    DM  (0x4000, "DOCUMENT_MANAGEMENT"),
    GT  (0x8000, "GAGE_AND_TOOL_TRACK"),
    IP  (0x10000, "IN_PROCESS_INSPECTION"),
    NC  (0x20000, "NONCONFORM_TRACK"),
    RI  (0x40000, "RECEIVING_INSPECTION"),
    SN  (0x80000, "SERIALIZED_TEST_AND_INSPECTION"),
    SPC (0x100000, "SOFTWARE_PROCESS_CONTROL"),
    SPR (0x200000, "SOFTWARE_PROBLEM_REPORTING"),
    SR  (0x400000, "SUPPLIER_RATING"),
    TM  (0x800000, "TRAINING_MANAGEMENT");
    
    private long mask;
    private String displayKey;
    
    ModuleMask(long mask, String key) {
        this.mask = mask;
        this.displayKey = key;
    }
    
    public long getMask() {
        return this.mask;
    }
    
    public String getDisplayKey() {
        return this.displayKey;
    }
}
