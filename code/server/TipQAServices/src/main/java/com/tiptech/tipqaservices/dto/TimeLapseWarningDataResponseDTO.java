// LINT_TAG B50AAC48698B7563547482E29BE2D8D024ADAB7B7E08D16E90F3A67483727949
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
    private List<NonCompletableOpStepBatchDTO> nonCompletableTimeLapseOpStepKeys;

    public List<NonCompletableOpStepBatchDTO> getNonCompletableTimeLapseOpStepKeys() {
        return nonCompletableTimeLapseOpStepKeys;
    }

    public void setNonCompletableTimeLapseOpStepKeys(List<NonCompletableOpStepBatchDTO> nonCompletableTimeLapseOpStepKeys) {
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
