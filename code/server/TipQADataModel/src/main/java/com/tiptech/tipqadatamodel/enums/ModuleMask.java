// LINT_TAG C389014F091EA67B5FB3CDE412F667C2707C92CA76E6A187358145657677DD34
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
    SPC (0x100000, "STATISTICAL_PROCESS_CONTROL"),
    SPR (0x200000, "SOFTWARE_PROBLEM_REPORTING"),
    SM  (0x400000, "SUPPLIER_MANAGEMENT"),
    TM  (0x800000, "TRAINING_MANAGEMENT"),
    TCM  (0x1000000, "TEMPERATURE_CONTROLLED_MATERIAL"),
   // APQ  (0x2000000, "ADVANCE_PRODUCT_QUALITY"),
    RSK  (0x2000000, "RISK_MANAGEMENT"),
    FME  (0x8000000, "FAILURE_MODE_EFFECTS"),;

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
