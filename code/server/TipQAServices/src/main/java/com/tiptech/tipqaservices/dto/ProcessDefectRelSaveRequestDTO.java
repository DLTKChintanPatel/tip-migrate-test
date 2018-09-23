// LINT_TAG 73958083D870C4B337D3C5F90330398CF80ABA7E0CADC6FEBB1F78B389A1E1BB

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
