// LINT_TAG C8F1F17A1C25B00F0A177F66693417FA7E4EEA1DB4A588DBABC2BF205760C066
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;
import java.util.List;

public class TimeLapseWarningDataResponseDTO extends BaseDTO{
    private List<TimeLapseOperationDataResponseDTO> timeLapseEventsData;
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
    
    public List<TimeLapseOperationDataResponseDTO> getTimeLapseEventsData() {
        return timeLapseEventsData;
    }

    public void setTimeLapseEventsData(List<TimeLapseOperationDataResponseDTO> timeLapseEventsData) {
        this.timeLapseEventsData = timeLapseEventsData;
    }
}
