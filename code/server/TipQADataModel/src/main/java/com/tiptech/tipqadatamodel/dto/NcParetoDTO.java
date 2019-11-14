// LINT_TAG EE2F4CACDF029406ABB9F4AA9096E8B5AE20D12101DD7F09736CB3670EB64F88
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;


import java.util.List;
import static java.util.Objects.isNull;

/**
 *
 * @author rs
 */
public class NcParetoDTO {
    private Long headerValue1;
    private String headerValue2;
    private String headerValue3;
    private List<NcParetoListDTO> ncParetoList;

    public NcParetoDTO(Long headerValue1, String headerValue2, String headerValue3, List<NcParetoListDTO> ncParetoList) {
        this.headerValue1 = headerValue1;
        this.headerValue2 = headerValue2;
        this.headerValue3 = headerValue3;
        this.ncParetoList = ncParetoList;
    }

    public NcParetoDTO() {
    }

    public Long getHeaderValue1() {
        return isNull(headerValue1) ? 0 : headerValue1;
    }

    public void setHeaderValue1(Long headerValue1) {
        this.headerValue1 = headerValue1;
    }

    public String getHeaderValue2() {
        return isNull(headerValue2) ? "" : headerValue2;
    }

    public void setHeaderValue2(String headerValue2) {
        this.headerValue2 = headerValue2;
    }

    public String getHeaderValue3() {
        return headerValue3;
    }

    public void setHeaderValue3(String headerValue3) {
        this.headerValue3 = headerValue3;
    }

    public List<NcParetoListDTO> getNcParetoList() {
        return ncParetoList;
    }

    public void setNcParetoList(List<NcParetoListDTO> ncParetoList) {
        this.ncParetoList = ncParetoList;
    }
}
