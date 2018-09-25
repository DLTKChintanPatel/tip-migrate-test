// LINT_TAG 412B9B98C79CCC6B0708D02AD37A14EABAF060672ABCE65F8AF9CDCC11FF19A9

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
