// LINT_TAG 870C586E62B097B1371F26A60E3C99D12328FA66AC65B525E3147CE9FBA2FAAC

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
