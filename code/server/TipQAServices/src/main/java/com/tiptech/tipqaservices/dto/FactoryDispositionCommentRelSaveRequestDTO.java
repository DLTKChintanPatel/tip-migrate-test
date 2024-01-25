// LINT_TAG EC3836DA4443B0AFB393ADFFCAFDF34231234485F8D563ECB79F1FF179C84AAE

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.FactoryDisposionCommentRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class FactoryDispositionCommentRelSaveRequestDTO extends BaseRequestDTO {
    private List<FactoryDisposionCommentRelDTO> gFactoryDispositionRel;
    private String factoryCode;
    private long oldRecordKey;

    public List<FactoryDisposionCommentRelDTO> getgFactoryDispositionRel() {
        return gFactoryDispositionRel;
    }

    public void setgFactoryDispositionRel(List<FactoryDisposionCommentRelDTO> gFactoryDispositionRel) {
        this.gFactoryDispositionRel = gFactoryDispositionRel;
    }
    
    
    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public long getOldRecordKey() {
        return oldRecordKey;
    }

    public void setOldRecordKey(long oldRecordKey) {
        this.oldRecordKey = oldRecordKey;
    }
    
    
}
