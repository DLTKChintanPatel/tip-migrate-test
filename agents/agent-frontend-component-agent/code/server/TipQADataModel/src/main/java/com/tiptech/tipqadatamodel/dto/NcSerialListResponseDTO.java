// LINT_TAG 92DF95CCB7F6C99F68495ABA547E90FA776655636B6F8EF83D2B0C10867534FE
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcSerialList;

import java.util.List;

public class NcSerialListResponseDTO extends BaseDTO {
    List<NcSerialList> serialList;

    public List<NcSerialList> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<NcSerialList> serialList) {
        this.serialList = serialList;
    }



}