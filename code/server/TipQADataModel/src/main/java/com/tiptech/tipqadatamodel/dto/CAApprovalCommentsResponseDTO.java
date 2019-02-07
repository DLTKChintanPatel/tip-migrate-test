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
