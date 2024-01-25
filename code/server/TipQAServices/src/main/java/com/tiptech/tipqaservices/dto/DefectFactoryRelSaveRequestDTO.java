// LINT_TAG DEAC9537DC0F9683486EF1836C77C6CDAD87E8052E5B22CC346EDFDE12E7514B

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GFctryDfctRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class DefectFactoryRelSaveRequestDTO extends BaseRequestDTO{
    private List<GFctryDfctRel> gFctryDfctRel;
    private String defectCode;
    private String factoryCode;
    private long oldRecordKey;

    public List<GFctryDfctRel> getgFctryDfctRel() {
        return gFctryDfctRel;
    }

    public void setgFctryDfctRel(List<GFctryDfctRel> gFctryDfctRel) {
        this.gFctryDfctRel = gFctryDfctRel;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }
    
    public long getOldRecordKey() {
        return oldRecordKey;
    }

    public void setOldRecordKey(long oldRecordKey) {
        this.oldRecordKey = oldRecordKey;
    }
    
}
