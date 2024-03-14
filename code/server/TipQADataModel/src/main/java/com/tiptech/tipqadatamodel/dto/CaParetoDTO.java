// LINT_TAG 352570C7F60F903147681F0245EDFE01E91EF2AB7E292D1F102BE7BC3BFE097B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

/**
 *
 * @author rs
 */
public class CaParetoDTO {
    private Long headerValue1;
    private String headerValue2;
    private String headerValue3;
    private List<CaParetoListDTO> caParetoList;

    public CaParetoDTO(Long headerValue1, String headerValue2, String headerValue3, List<CaParetoListDTO> caParetoList) {
        this.headerValue1 = headerValue1;
        this.headerValue2 = headerValue2;
        this.headerValue3 = headerValue3;
        this.caParetoList = caParetoList;
    }

    public CaParetoDTO() {
    }

    public Long getHeaderValue1() {
        return headerValue1;
    }

    public void setHeaderValue1(Long headerValue1) {
        this.headerValue1 = headerValue1;
    }

    public String getHeaderValue2() {
        return headerValue2;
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

    public List<CaParetoListDTO> getCaParetoList() {
        return caParetoList;
    }

    public void setCaParetoList(List<CaParetoListDTO> caParetoList) {
        this.caParetoList = caParetoList;
    }
}
