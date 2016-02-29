
package com.tiptech.tipqaweb.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Date;

public class NonconformanceTaskSaveResponseDTO extends BaseDTO{
    
    private Long tpsn;
    private Long resultMtsn;
    private Date dateCompleted;
    private Date dateInspected;

    public Long getTpsn() {
        return tpsn;
    }

    public void setTpsn(Long tpsn) {
        this.tpsn = tpsn;
    }

    public Long getResultMtsn() {
        return resultMtsn;
    }

    public void setResultMtsn(Long resultMtsn) {
        this.resultMtsn = resultMtsn;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public Date getDateInspected() {
        return dateInspected;
    }

    public void setDateInspected(Date dateInspected) {
        this.dateInspected = dateInspected;
    }
}
