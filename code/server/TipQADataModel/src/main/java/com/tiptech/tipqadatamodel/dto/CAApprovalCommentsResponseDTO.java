// LINT_TAG 2E0956C2638648143FC1059B53FCB0FDC70E53BDDD6D49C66ECF55A5032759BF
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Correct;

/**
 *
 * @author Anand
 */
public class CAApprovalCommentsResponseDTO extends BaseDTO{

    private Correct caRecord;

    public Correct getCaRecord() {
        return caRecord;
    }

    public void setCaRecord(Correct caRecord) {
        this.caRecord = caRecord;
    }

    @Override
    public String toString() {
        return "CAApprovalCommentsResponseDTO{" + "caRecord=" + caRecord + '}';
    }
    
    
    
}
