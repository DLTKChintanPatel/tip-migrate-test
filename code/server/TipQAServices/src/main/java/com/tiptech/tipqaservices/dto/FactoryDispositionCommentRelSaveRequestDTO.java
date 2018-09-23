// LINT_TAG 13C187E5359A2E907AC4B53A38CFFCCCE39BFC0557990EB8DDEE167E7BE9579B

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FactoryDisposionCommentRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class FactoryDispositionCommentRelSaveRequestDTO {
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
