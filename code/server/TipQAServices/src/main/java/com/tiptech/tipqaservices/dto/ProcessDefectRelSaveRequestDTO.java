// LINT_TAG 1E8E872872B330403188B8C16BEDF311C44692A82DB6D1D352EF74489EF8E099

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GProcessToDefectRel;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProcessDefectRelSaveRequestDTO {
    private List<GProcessToDefectRel> gProcessToDefectRel;
    private String processCode;
    private long oldRecordKey;

    public List<GProcessToDefectRel> getgProcessToDefectRel() {
        return gProcessToDefectRel;
    }

    public void setgProcessToDefectRel(List<GProcessToDefectRel> gProcessToDefectRel) {
        this.gProcessToDefectRel = gProcessToDefectRel;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public long getOldRecordKey() {
        return oldRecordKey;
    }

    public void setOldRecordKey(long oldRecordKey) {
        this.oldRecordKey = oldRecordKey;
    }
    
}
