// LINT_TAG 1618D6FA83EE45CC77ECAD7E5009473289339AB971B659519FFF638BB05B4489
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class GetCalRecordRequestDTO extends BaseRequestDTO {
    private Long gtsn;

    public GetCalRecordRequestDTO(Long gtsn) {
        this.gtsn = gtsn;
    }

    public GetCalRecordRequestDTO() {
    }

    public Long getGtsn() {
        return gtsn;
    }

    public void setGtsn(Long gtsn) {
        this.gtsn = gtsn;
    }
}
