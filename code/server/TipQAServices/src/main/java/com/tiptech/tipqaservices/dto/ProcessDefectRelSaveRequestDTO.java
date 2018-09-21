// LINT_TAG 870CA85A93AFF6F3432C4B99ADD9249DF99613F7C68DF5658A447241D27AFFC9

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
