// LINT_TAG 36E82AF8CF7ABEA68FABC082FA0A2461A117BD2C571FE1A9243EFBDE3E79C84C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class RiNcHistoryResponseDTO extends BaseDTO {

    private List<RiRecord> riRecords;
    private List<Nonconform> nonconform;

    public RiNcHistoryResponseDTO() {
    }

    public List<RiRecord> getRiRecords() {
        return riRecords;
    }

    public void setRiRecords(List<RiRecord> riRecords) {
        this.riRecords = riRecords;
    }

    public List<Nonconform> getNonconform() {
        return nonconform;
    }

    public void setNonconform(List<Nonconform> nonconform) {
        this.nonconform = nonconform;
    }

}
