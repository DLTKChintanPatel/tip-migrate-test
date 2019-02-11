// LINT_TAG F28CD13D1DEE9B486B6C716502434DB5B5C40D5BE2A3A012CACB298BA26BB40
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToProgramCode;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ChTypeToProgramSaveUpdateRequestDTO extends BaseRequestDTO {
    private List<ChTypeToProgramCode> chTypeToProgramList;

    public List<ChTypeToProgramCode> getChTypeToProgramList() {
        return chTypeToProgramList;
    }

    public void setChTypeToProgramList(List<ChTypeToProgramCode> chTypeToProgramList) {
        this.chTypeToProgramList = chTypeToProgramList;
    }
}
