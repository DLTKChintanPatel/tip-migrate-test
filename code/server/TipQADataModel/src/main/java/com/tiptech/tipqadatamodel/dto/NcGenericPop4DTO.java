package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcGenericPop1;
import lombok.Getter;
import lombok.Setter;

/// Application uses NC_GENERIC_POP1 table for NC Generic Popup 4
@Setter
@Getter
public class NcGenericPop4DTO extends NcGenericPop1 {
    private String defectCode;
    private String causeCode;
    private String qualDateFailureForReport;

}
