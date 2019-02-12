// LINT_TAG DDC28E48F50F252851453AEF37E50C3C0AAA1636260ED873B66D41E20FBDC7D8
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
