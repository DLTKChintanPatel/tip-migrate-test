// LINT_TAG B93746C445F15CF0002CF5E1029DF8128DF1CD3F7FC27243A2AB40F07B7730B2

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GProcessToDefectRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

/**
 *
 * @author Anand
 */
public class ProcessDefectRelSaveRequestDTO extends BaseRequestDTO {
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
