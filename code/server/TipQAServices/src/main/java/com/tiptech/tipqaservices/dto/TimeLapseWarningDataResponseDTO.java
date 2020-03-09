// LINT_TAG C2CC10BD0BC534B9DEB7190E6688C93D4B2432F61A1E9A22F0AF70B8DC4E5BD2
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
