package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Anand
 */
public class NCApprovalCommentsResponseDTO extends BaseDTO{
    private Nonconform ncRecord;

    public Nonconform getNcRecord() {
        return ncRecord;
    }

    public void setNcRecord(Nonconform ncRecord) {
        this.ncRecord = ncRecord;
    }

    @Override
    public String toString() {
        return "NCApprovalCommentsResponseDTO{" + "ncRecord=" + ncRecord + '}';
    }
    
    
    
}
