// LINT_TAG DAE36B21B4AB3F390D5733D02AA315749AD397D7708224B326A81C924B80B7C0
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
