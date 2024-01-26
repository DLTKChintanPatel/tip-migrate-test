// LINT_TAG 925688BEEB3E112B020BC39F98EFFD3A7E1A3BD740D1206CFF42F5E974FBC53D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GtAllowPairDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GtProcessAllowedListDTO extends BaseDTO {

    private List<GtAllowPairDTO> records;

    public GtProcessAllowedListDTO() {
    }

    public List<GtAllowPairDTO> getRecords() {
        return records;
    }

    public void setRecords(List<GtAllowPairDTO> records) {
        this.records = records;
    }

}
