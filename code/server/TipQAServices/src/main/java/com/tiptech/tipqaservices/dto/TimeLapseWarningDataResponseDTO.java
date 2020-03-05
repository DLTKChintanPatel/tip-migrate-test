// LINT_TAG 60FA06435CA622A1B0E1141D50818BCFC3FC146C525D78BE8DA7663964026427
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;
import java.util.List;

public class TimeLapseWarningDataResponseDTO extends BaseDTO{
    private List<TimeLapseOperationDataForAllBatchesResponseDTO> timeLapseEventsData;
    @JsonSerialize( using = JsonDateDetailedSerializer.class )
    @JsonDeserialize( using = JsonDateDetailedDeserializer.class )
    private Date currentDate;
    
    private boolean showTimeLapseWarning;
    private List<Long> nonCompletableTimeLapseOpStepKeys;

    public List<Long> getNonCompletableTimeLapseOpStepKeys() {
        return nonCompletableTimeLapseOpStepKeys;
    }

    public void setNonCompletableTimeLapseOpStepKeys(List<Long> nonCompletableTimeLapseOpStepKeys) {
        this.nonCompletableTimeLapseOpStepKeys = nonCompletableTimeLapseOpStepKeys;
    }

    public boolean isShowTimeLapseWarning() {
        return showTimeLapseWarning;
    }

    public void setShowTimeLapseWarning(boolean showTimeLapseWarning) {
        this.showTimeLapseWarning = showTimeLapseWarning;
    }

    public Date getCurrentDate() {
        return currentDate;
    }

    public void setCurrentDate(Date currentDate) {
        this.currentDate = currentDate;
    }
    
    public List<TimeLapseOperationDataForAllBatchesResponseDTO> getTimeLapseEventsData() {
        return timeLapseEventsData;
    }

    public void setTimeLapseEventsData(List<TimeLapseOperationDataForAllBatchesResponseDTO> timeLapseEventsData) {
        this.timeLapseEventsData = timeLapseEventsData;
    }
}
