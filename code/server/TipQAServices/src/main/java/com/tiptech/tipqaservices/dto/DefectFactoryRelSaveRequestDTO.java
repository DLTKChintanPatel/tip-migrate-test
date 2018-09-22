// LINT_TAG 957BE66DF7B524FD1B3D5F72DC6A79383C641194BD5D98854F0B1054F9AC4BE3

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
