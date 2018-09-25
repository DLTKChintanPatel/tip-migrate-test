// LINT_TAG 61065A60C13B07F324013EBE371258025B5842516DC7EB08F12A93269A7BA629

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
