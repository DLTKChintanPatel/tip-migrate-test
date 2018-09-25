// LINT_TAG CAB4BC3A42DB21FE7AE22400F32FBDF45CAB8D7985C6B6798BAEC110DC3F521D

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
