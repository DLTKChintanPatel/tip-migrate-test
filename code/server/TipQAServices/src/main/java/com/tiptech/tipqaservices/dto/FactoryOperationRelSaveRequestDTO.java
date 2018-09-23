// LINT_TAG 4A62718C4C9AACF17FF80F7BF5A412F20EECE820821A58714F4928EB88223699

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GFactoryOperationRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class FactoryOperationRelSaveRequestDTO extends BaseRequestDTO{
    private List<GFactoryOperationRel> gFactoryOperationRel;
    private String factoryCode;
    private long oldRecordKey;

    public List<GFactoryOperationRel> getgFactoryOperationRel() {
        return gFactoryOperationRel;
    }

    public void setgFactoryOperationRel(List<GFactoryOperationRel> gFactoryOperationRel) {
        this.gFactoryOperationRel = gFactoryOperationRel;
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
