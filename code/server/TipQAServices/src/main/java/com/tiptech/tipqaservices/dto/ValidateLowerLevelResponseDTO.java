package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class ValidateLowerLevelResponseDTO extends BaseDTO {
    
    static public class LlCheckRows {
        UlLlDupCheckResponseDTO ulLlDupCheckResponseDTO;
        LowerConfigurationDTO lowerConfigurationRecord;
        
        public UlLlDupCheckResponseDTO getUlLlDupCheckResponseDTO() {
            return ulLlDupCheckResponseDTO;
        }

        public void setUlLlDupCheckResponseDTO(UlLlDupCheckResponseDTO ulLlDupCheckResponseDTO) {
            this.ulLlDupCheckResponseDTO = ulLlDupCheckResponseDTO;
        }

        public LowerConfigurationDTO getLowerConfigurationRecord() {
            return lowerConfigurationRecord;
        }

        public void setLowerConfigurationRecord(LowerConfigurationDTO lowerConfigurationRecord) {
            this.lowerConfigurationRecord = lowerConfigurationRecord;
        }
    }
    
    LowerLevelRowValidationResponseDTO lowerLevelRowValidationResponseDTO;
    String llPartNumber; 
    List<LlCheckRows> llCheckRows;

    public LowerLevelRowValidationResponseDTO getLowerLevelRowValidationResponseDTO() {
        return lowerLevelRowValidationResponseDTO;
    }

    public void setLowerLevelRowValidationResponseDTO(LowerLevelRowValidationResponseDTO lowerLevelRowValidationResponseDTO) {
        this.lowerLevelRowValidationResponseDTO = lowerLevelRowValidationResponseDTO;
    }
    
    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }
    
    public List<LlCheckRows> getLlCheckRows() {
        return llCheckRows;
    }

    public void setLlCheckRows(List<LlCheckRows> llCheckRows) {
        this.llCheckRows = llCheckRows;
    }    
}
