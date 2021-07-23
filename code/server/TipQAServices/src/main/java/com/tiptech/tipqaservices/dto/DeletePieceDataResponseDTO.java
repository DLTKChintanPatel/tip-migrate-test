package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class DeletePieceDataResponseDTO  extends BaseDTO {
    private boolean success;

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }
}
