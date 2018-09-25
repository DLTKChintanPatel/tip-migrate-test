// LINT_TAG A943E221C0A54F7CD0ADB63FA153704B880C3A60A7A70874804B6EF5DA608CB7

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
