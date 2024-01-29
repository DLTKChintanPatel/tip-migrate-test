// LINT_TAG C863C9D56A7D7CDE69197714088C86378A4E09429E7650F633894F24472AB8C3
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
