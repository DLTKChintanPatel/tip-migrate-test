// LINT_TAG AA6128FADACC3B35948CAB12BBBC1C4388C9ACE3AA930045ACD7DF29E7DA6216

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDefectLocRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class DefectLocationDefectRelSaveRequestDTO extends BaseRequestDTO{
    
    private List<GDefectLocRel> gDefectLocationDefectRel;
    private String defectLocation;
    private long oldRecordKey;

    public List<GDefectLocRel> getgDefectLocationDefectRel() {
        return gDefectLocationDefectRel;
    }

    public void setgDefectLocationDefectRel(List<GDefectLocRel> gDefectLocationDefectRel) {
        this.gDefectLocationDefectRel = gDefectLocationDefectRel;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public long getOldRecordKey() {
        return oldRecordKey;
    }

    public void setOldRecordKey(long oldRecordKey) {
        this.oldRecordKey = oldRecordKey;
    }
    
}
